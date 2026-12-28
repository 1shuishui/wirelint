///|
/// Frame model and JSONL log parsing.
///
/// Input format: one JSON object per line, e.g.
///   {"ts": 1735689600123, "dir": "out", "payload": {"jsonrpc":"2.0","id":1,"method":"auth","params":{}}}
/// Field aliases: ts/timestamp/time, dir/direction
/// (in/out, send/recv, client/server), payload/data/message.
/// The payload may also be a JSON string containing the frame body.
/// If no payload field exists, the whole line is the payload.

///|
#derive(Eq)
pub(all) enum Dir {
  In
  Out
}

///|
pub fn Dir::name(self : Dir) -> String {
  match self {
    In => "in"
    Out => "out"
  }
}

///|
pub fn Dir::opposite(self : Dir) -> Dir {
  match self {
    In => Out
    Out => In
  }
}

///|
pub(all) struct Frame {
  /// Original 1-based JSONL line, including skipped lines.
  index : Int32
  /// WebSocket control event, or the empty string for application data.
  control : String
  /// Timestamp in milliseconds (epoch or relative).
  ts_ms : Double
  dir : Dir
  payload : Value
  raw : String
}

///|
pub(all) struct ParseIssue {
  line : Int32
  message : String
}

///|
fn split_lines(text : String) -> Iter[String] {
  let mut pos = if text.has_prefix("\uFEFF") { 1 } else { 0 }
  Iter(fn() {
    if pos >= text.length() {
      return None
    }
    let start = pos
    while pos < text.length() && text[pos] != 10 && text[pos] != 13 {
      pos += 1
    }
    let line = text[start:pos].to_owned()
    if pos < text.length() {
      let cr = text[pos] == 13
      pos += 1
      if cr && pos < text.length() && text[pos] == 10 {
        pos += 1
      }
    }
    Some(line)
  })
}

///|
fn trim(text : String) -> String {
  text.trim(chars=" \t").to_owned()
}

///|
fn first_field(v : Value, names : Array[String]) -> Value? {
  for name in names {
    match v.get_field(name) {
      Some(x) => return Some(x)
      None => ()
    }
  }
  None
}

///|
fn to_lower_ascii(text : String) -> String {
  let buf = StringBuilder()
  for c in text {
    if c >= 'A' && c <= 'Z' {
      buf.write_char(Int32::unsafe_to_char(c.to_int() + 32))
    } else {
      buf.write_char(c)
    }
  }
  buf.to_string()
}

///|
fn parse_dir(text : String) -> Dir? {
  match to_lower_ascii(text) {
    "out" | "send" | "sent" | "client" | "c2s" | "request" => Some(Out)
    "in" | "recv" | "received" | "server" | "s2c" | "response" => Some(In)
    _ => None
  }
}

///|
/// Parse a JSONL message log into frames plus per-line issues.
/// Blank lines are skipped; malformed lines become issues, not
/// hard failures, so a mostly-good log still analyzes.
pub fn parse_jsonl(text : String) -> (Array[Frame], Array[ParseIssue]) {
  let issues : Array[ParseIssue] = []
  (jsonl_frames(text, issues).collect(), issues)
}

///|
fn jsonl_frames(text : String, issues : Array[ParseIssue]) -> Iter[Frame] {
  let mut number = 0
  split_lines(text).filter_map(fn(raw) {
    number += 1
    let line = trim(raw)
    if line.length() == 0 {
      return None
    }
    match parse_json(line) {
      None => {
        issues.push({ line: number, message: "line is not valid JSON", })
        None
      }
      Some(doc) => {
        let ts = match first_field(doc, ["ts", "timestamp", "time"]) {
          Some(v) =>
            match v.as_double() {
              // Epoch seconds (float/int) vs milliseconds: values in (1e9, 1e11)
              // are modern Unix seconds (2001..5138) and auto-scale to ms.
              Some(d) if d > 9007199254740991.0 || d < -9007199254740991.0 => {
                issues.push({
                  line: number,
                  message: "timestamp outside safe millisecond range, assumed 0",
                })
                0.0
              }
              Some(d) => if d > 1.0e9 && d < 1.0e11 { d * 1000.0 } else { d }
              None =>
                match v {
                  Str(s) =>
                    match parse_iso8601_ms(s) {
                      Some(d) => d
                      None => {
                        issues.push({
                          line: number,
                          message: "invalid timestamp \"" + s + "\", assumed 0",
                        })
                        0.0
                      }
                    }
                  _ => {
                    issues.push({
                      line: number,
                      message: "non-numeric/non-string timestamp, assumed 0",
                    })
                    0.0
                  }
                }
            }
          None => 0.0
        }
        let dir = match first_field(doc, ["dir", "direction"]) {
          Some(Str(s)) =>
            match parse_dir(s) {
              Some(d) => d
              None => {
                issues.push({
                  line: number,
                  message: "unknown direction \"" + s + "\", assumed out",
                })
                Out
              }
            }
          Some(_) => {
            issues.push({
              line: number,
              message: "non-string direction, assumed out",
            })
            Out
          }
          None => Out
        }
        let control = match doc.get_field("type") {
          Some(Str(kind)) => {
            let name = to_lower_ascii(kind)
            match name {
              "ping" | "pong" | "close" | "disconnect" => name
              _ => ""
            }
          }
          _ => ""
        }
        let payload = if control == "close" && doc.get_field("code") is Some(_) {
          doc
        } else {
          match first_field(doc, ["payload", "data", "message"]) {
            Some(Str(s)) =>
              match parse_json(s) {
                Some(inner) => inner
                None => Str(s)
              }
            Some(v) => v
            None => doc
          }
        }
        Some({ index: number, control, ts_ms: ts, dir, payload, raw: line, })
      }
    }
  })
}

///|
fn digits_to_int(chars : Array[Char], start : Int32, len : Int32) -> Int32? {
  if start + len > chars.length() {
    return None
  }
  let mut value = 0
  for i = 0; i < len; i = i + 1 {
    let c = chars[start + i]
    if c < '0' || c > '9' {
      return None
    }
    value = value * 10 + (c.to_int() - '0'.to_int())
  }
  Some(value)
}

///|
fn days_in_month(year : Int32, month : Int32) -> Int32 {
  match month {
    1 | 3 | 5 | 7 | 8 | 10 | 12 => 31
    4 | 6 | 9 | 11 => 30
    2 =>
      if (year % 4 == 0 && year % 100 != 0) || year % 400 == 0 {
        29
      } else {
        28
      }
    _ => 0
  }
}

///|
/// Parse an ISO-8601 timestamp ("2026-12-25T08:00:00.123Z",
/// "+08:00", or "+0800") to epoch milliseconds. Many real log
/// exporters emit ISO strings instead of epoch numbers.
pub fn parse_iso8601_ms(text : String) -> Double? {
  let chars = text.to_array()
  let len = chars.length()
  if len < 19 ||
    chars[4] != '-' ||
    chars[7] != '-' ||
    (chars[10] != 'T' && chars[10] != 't' && chars[10] != ' ') ||
    chars[13] != ':' ||
    chars[16] != ':' {
    return None
  }
  let year = digits_to_int(chars, 0, 4).unwrap_or(-1)
  let month = digits_to_int(chars, 5, 2).unwrap_or(-1)
  let day = digits_to_int(chars, 8, 2).unwrap_or(-1)
  let hour = digits_to_int(chars, 11, 2).unwrap_or(-1)
  let minute = digits_to_int(chars, 14, 2).unwrap_or(-1)
  let second = digits_to_int(chars, 17, 2).unwrap_or(-1)
  if year < 0 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > days_in_month(year, month) ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59 ||
    second < 0 ||
    second > 60 {
    return None
  }
  let mut idx = 19
  let mut frac_ms = 0
  if idx < len && chars[idx] == '.' {
    idx = idx + 1
    let mut digits = 0
    let mut scale = 100
    while idx < len && chars[idx] >= '0' && chars[idx] <= '9' {
      if scale > 0 {
        frac_ms = frac_ms + (chars[idx].to_int() - '0'.to_int()) * scale
        scale = scale / 10
      }
      digits = digits + 1
      idx = idx + 1
    }
    if digits == 0 {
      return None
    }
  }
  let mut offset_min = 0
  if idx < len {
    if chars[idx] == 'Z' || chars[idx] == 'z' {
      idx = idx + 1
    } else if chars[idx] == '+' || chars[idx] == '-' {
      let sign = if chars[idx] == '-' { -1 } else { 1 }
      idx = idx + 1
      let oh = match digits_to_int(chars, idx, 2) {
        Some(v) => v
        None => return None
      }
      idx = idx + 2
      if idx < len && chars[idx] == ':' {
        idx = idx + 1
      }
      let om = match digits_to_int(chars, idx, 2) {
        Some(v) => v
        None => return None
      }
      idx = idx + 2
      if oh > 23 || om > 59 {
        return None
      }
      offset_min = sign * (oh * 60 + om)
    } else {
      return None
    }
  }
  if idx != len {
    return None
  }
  // days-from-civil (Howard Hinnant's algorithm)
  let y = if month <= 2 { year - 1 } else { year }
  let era = (if y >= 0 { y } else { y - 399 }) / 400
  let yoe = y - era * 400
  let mp = if month > 2 { month - 3 } else { month + 9 }
  let doy = (153 * mp + 2) / 5 + day - 1
  let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy
  let days = era * 146097 + doe - 719468
  let local_ms = (
      (days.to_double() * 24.0 + hour.to_double()) * 60.0 + minute.to_double()
    ) *
    60000.0 +
    second.to_double() * 1000.0 +
    frac_ms.to_double()
  Some(local_ms - offset_min.to_double() * 60000.0)
}
