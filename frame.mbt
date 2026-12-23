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
  /// 1-based frame number in the log, used in reports.
  index : Int32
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
fn split_lines(text : String) -> Array[String] {
  let chars = text.to_array()
  let out : Array[String] = []
  let mut cur = ""
  for i = 0; i < chars.length(); i = i + 1 {
    if chars[i] == '\n' {
      out.push(cur)
      cur = ""
    } else if chars[i] != '\r' {
      cur = cur + chars[i].to_string()
    }
  }
  if cur.length() > 0 {
    out.push(cur)
  }
  out
}

///|
fn trim(text : String) -> String {
  let chars = text.to_array()
  let mut start = 0
  let mut end = chars.length()
  while start < end && (chars[start] == ' ' || chars[start] == '\t') {
    start = start + 1
  }
  while end > start && (chars[end - 1] == ' ' || chars[end - 1] == '\t') {
    end = end - 1
  }
  let mut out = ""
  for i = start; i < end; i = i + 1 {
    out = out + chars[i].to_string()
  }
  out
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
fn parse_dir(text : String) -> Dir? {
  match text {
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
  let frames : Array[Frame] = []
  let issues : Array[ParseIssue] = []
  let lines = split_lines(text)
  for li = 0; li < lines.length(); li = li + 1 {
    let line = trim(lines[li])
    if line.length() == 0 {
      continue
    }
    match parse_json(line) {
      None => issues.push({ line: li + 1, message: "line is not valid JSON", })
      Some(doc) => {
        let ts = match first_field(doc, ["ts", "timestamp", "time"]) {
          Some(v) =>
            match v.as_double() {
              Some(d) => d
              None => 0.0
            }
          None => 0.0
        }
        let dir = match first_field(doc, ["dir", "direction"]) {
          Some(Str(s)) =>
            match parse_dir(s) {
              Some(d) => d
              None => {
                issues.push({
                  line: li + 1,
                  message: "unknown direction \"" + s + "\", assumed out",
                })
                Out
              }
            }
          _ => Out
        }
        let payload = match first_field(doc, ["payload", "data", "message"]) {
          Some(Str(s)) =>
            match parse_json(s) {
              Some(inner) => inner
              None => Str(s)
            }
          Some(v) => v
          None => doc
        }
        frames.push({
          index: frames.length() + 1,
          ts_ms: ts,
          dir,
          payload,
          raw: line,
        })
      }
    }
  }
  (frames, issues)
}
