///|
/// JSON encoding/decoding for Value.

///|
/// Encode a value as compact JSON.
pub fn Value::to_json(self : Value) -> String {
  match self {
    Null => "null"
    Bool(b) => if b { "true" } else { "false" }
    Int(i) => i.to_string()
    Double(d) => d.to_string()
    Str(s) => "\"" + escape_json_string(s) + "\""
    Arr(items) => {
      let mut out = "["
      for i = 0; i < items.length(); i = i + 1 {
        if i > 0 {
          out = out + ","
        }
        out = out + items[i].to_json()
      }
      out + "]"
    }
    Doc(fields) => {
      let mut out = "{"
      for i = 0; i < fields.length(); i = i + 1 {
        if i > 0 {
          out = out + ","
        }
        out = out +
          "\"" +
          escape_json_string(fields[i].0) +
          "\":" +
          fields[i].1.to_json()
      }
      out + "}"
    }
  }
}

///|
fn escape_json_string(s : String) -> String {
  let mut out = ""
  for c in s.to_array() {
    if c == '"' {
      out = out + "\\\""
    } else if c == '\\' {
      out = out + "\\\\"
    } else if c == '\n' {
      out = out + "\\n"
    } else if c == '\r' {
      out = out + "\\r"
    } else if c == '\t' {
      out = out + "\\t"
    } else {
      out = out + c.to_string()
    }
  }
  out
}

///|
/// Parse JSON text into a Value. Numbers without '.'/'e' become Int,
/// others Double. Returns None on malformed input.
pub fn parse_json(text : String) -> Value? {
  let parser = { chars: text.to_array(), pos: 0, }
  let value = parse_value(parser)
  skip_ws(parser)
  match value {
    Some(v) => if parser.pos == parser.chars.length() { Some(v) } else { None }
    None => None
  }
}

///|
priv struct JsonParser {
  chars : Array[Char]
  mut pos : Int32
}

///|
fn skip_ws(p : JsonParser) -> Unit {
  while p.pos < p.chars.length() &&
        (
          p.chars[p.pos] == ' ' ||
          p.chars[p.pos] == '\n' ||
          p.chars[p.pos] == '\t' ||
          p.chars[p.pos] == '\r'
        ) {
    p.pos = p.pos + 1
  }
}

///|
fn peek(p : JsonParser) -> Char? {
  if p.pos < p.chars.length() {
    Some(p.chars[p.pos])
  } else {
    None
  }
}

///|
fn parse_value(p : JsonParser) -> Value? {
  skip_ws(p)
  match peek(p) {
    Some('{') => parse_object(p)
    Some('[') => parse_array(p)
    Some('"') =>
      match parse_string(p) {
        Some(s) => Some(Str(s))
        None => None
      }
    Some('t') => parse_literal(p, "true", Bool(true))
    Some('f') => parse_literal(p, "false", Bool(false))
    Some('n') => parse_literal(p, "null", Null)
    Some(_) => parse_number(p)
    None => None
  }
}

///|
fn parse_literal(p : JsonParser, word : String, value : Value) -> Value? {
  let letters = word.to_array()
  let mut ok = true
  for i = 0; i < letters.length(); i = i + 1 {
    if p.pos + i >= p.chars.length() || p.chars[p.pos + i] != letters[i] {
      ok = false
    }
  }
  if ok {
    p.pos = p.pos + letters.length()
    Some(value)
  } else {
    None
  }
}

///|
fn parse_string(p : JsonParser) -> String? {
  // assumes current char is '"'
  p.pos = p.pos + 1
  let mut out = ""
  let mut closed = false
  while p.pos < p.chars.length() && !closed {
    let c = p.chars[p.pos]
    if c == '"' {
      closed = true
      p.pos = p.pos + 1
    } else if c == '\\' && p.pos + 1 < p.chars.length() {
      let e = p.chars[p.pos + 1]
      if e == 'n' {
        out = out + "\n"
      } else if e == 't' {
        out = out + "\t"
      } else if e == 'r' {
        out = out + "\r"
      } else {
        out = out + e.to_string()
      }
      p.pos = p.pos + 2
    } else {
      out = out + c.to_string()
      p.pos = p.pos + 1
    }
  }
  if closed {
    Some(out)
  } else {
    None
  }
}

///|
fn parse_object(p : JsonParser) -> Value? {
  p.pos = p.pos + 1 // '{'
  let fields : Array[(String, Value)] = []
  skip_ws(p)
  if peek(p) == Some('}') {
    p.pos = p.pos + 1
    return Some(Doc(fields))
  }
  let mut ok = true
  let mut done = false
  while ok && !done {
    skip_ws(p)
    match parse_string(p) {
      Some(key) => {
        skip_ws(p)
        if peek(p) != Some(':') {
          ok = false
        } else {
          p.pos = p.pos + 1
          match parse_value(p) {
            Some(v) => fields.push((key, v))
            None => ok = false
          }
        }
      }
      None => ok = false
    }
    if ok {
      skip_ws(p)
      if peek(p) == Some(',') {
        p.pos = p.pos + 1
      } else if peek(p) == Some('}') {
        p.pos = p.pos + 1
        done = true
      } else {
        ok = false
      }
    }
  }
  if ok && done {
    Some(Doc(fields))
  } else {
    None
  }
}

///|
fn parse_array(p : JsonParser) -> Value? {
  p.pos = p.pos + 1 // '['
  let items : Array[Value] = []
  skip_ws(p)
  if peek(p) == Some(']') {
    p.pos = p.pos + 1
    return Some(Arr(items))
  }
  let mut ok = true
  let mut done = false
  while ok && !done {
    match parse_value(p) {
      Some(v) => items.push(v)
      None => ok = false
    }
    if ok {
      skip_ws(p)
      if peek(p) == Some(',') {
        p.pos = p.pos + 1
      } else if peek(p) == Some(']') {
        p.pos = p.pos + 1
        done = true
      } else {
        ok = false
      }
    }
  }
  if ok && done {
    Some(Arr(items))
  } else {
    None
  }
}

///|
fn parse_number(p : JsonParser) -> Value? {
  let start = p.pos
  let mut is_double = false
  while p.pos < p.chars.length() && is_number_char(p.chars[p.pos]) {
    let c = p.chars[p.pos]
    if c == '.' || c == 'e' || c == 'E' {
      is_double = true
    }
    p.pos = p.pos + 1
  }
  if p.pos == start {
    None
  } else {
    let mut text = ""
    for i = start; i < p.pos; i = i + 1 {
      text = text + p.chars[i].to_string()
    }
    if is_double || text.length() > 10 {
      match parse_double_text(text) {
        Some(d) => Some(Double(d))
        None => None
      }
    } else {
      match parse_int_text(text) {
        Some(i) => Some(Int(i))
        None => None
      }
    }
  }
}

///|
fn is_number_char(c : Char) -> Bool {
  (c >= '0' && c <= '9') ||
  c == '-' ||
  c == '+' ||
  c == '.' ||
  c == 'e' ||
  c == 'E'
}

///|
fn parse_int_text(text : String) -> Int32? {
  let chars = text.to_array()
  let mut i = 0
  let mut sign = 1
  if chars.length() > 0 && chars[0] == '-' {
    sign = -1
    i = 1
  }
  let mut value = 0
  let mut any = false
  let mut ok = true
  while i < chars.length() {
    let c = chars[i]
    if c >= '0' && c <= '9' {
      value = value * 10 + (c.to_int() - '0'.to_int())
      any = true
    } else {
      ok = false
    }
    i = i + 1
  }
  if ok && any {
    Some(sign * value)
  } else {
    None
  }
}

///|
fn parse_double_text(text : String) -> Double? {
  // split mantissa/exponent, reuse int parsing for the parts
  let chars = text.to_array()
  let mut mantissa = ""
  let mut exponent = ""
  let mut in_exp = false
  for c in chars {
    if c == 'e' || c == 'E' {
      in_exp = true
    } else if in_exp {
      exponent = exponent + c.to_string()
    } else {
      mantissa = mantissa + c.to_string()
    }
  }
  let mut sign = 1.0
  let mchars = mantissa.to_array()
  let mut start = 0
  if mchars.length() > 0 && mchars[0] == '-' {
    sign = -1.0
    start = 1
  }
  let mut int_part = ""
  let mut frac_part = ""
  let mut in_frac = false
  for i = start; i < mchars.length(); i = i + 1 {
    if mchars[i] == '.' {
      in_frac = true
    } else if in_frac {
      frac_part = frac_part + mchars[i].to_string()
    } else {
      int_part = int_part + mchars[i].to_string()
    }
  }
  let whole = if int_part == "" { Some(0) } else { parse_int_text(int_part) }
  let frac = if frac_part == "" { Some(0) } else { parse_int_text(frac_part) }
  match (whole, frac) {
    (Some(w), Some(f)) => {
      let mut scale = 1.0
      for _ in frac_part.to_array() {
        scale = scale * 10.0
      }
      let mut value = sign * (w.to_double() + f.to_double() / scale)
      if exponent != "" {
        match parse_int_text(exponent) {
          Some(e) => {
            let mut factor = 1.0
            let steps = if e < 0 { -e } else { e }
            for step = 0; step < steps; step = step + 1 {
              factor = factor * 10.0
            }
            value = if e < 0 { value / factor } else { value * factor }
          }
          None => return None
        }
      }
      Some(value)
    }
    _ => None
  }
}
