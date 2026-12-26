///|
/// JSON encoding/decoding for Value.

///|
fn write_json_to(v : Value, buf : StringBuilder) -> Unit {
  match v {
    Null => buf.write_string("null")
    Bool(b) => buf.write_string(if b { "true" } else { "false" })
    Int(i) => buf.write_string(i.to_string())
    Double(d) => buf.write_string(d.to_string())
    Str(s) => {
      buf.write_char('"')
      write_escaped_json_string(s, buf)
      buf.write_char('"')
    }
    Arr(items) => {
      buf.write_char('[')
      for i = 0; i < items.length(); i = i + 1 {
        if i > 0 {
          buf.write_char(',')
        }
        write_json_to(items[i], buf)
      }
      buf.write_char(']')
    }
    Doc(fields) => {
      buf.write_char('{')
      for i = 0; i < fields.length(); i = i + 1 {
        if i > 0 {
          buf.write_char(',')
        }
        buf.write_char('"')
        write_escaped_json_string(fields[i].0, buf)
        buf.write_string("\":")
        write_json_to(fields[i].1, buf)
      }
      buf.write_char('}')
    }
  }
}

///|
/// Encode a value as compact JSON.
pub fn Value::to_json(self : Value) -> String {
  let buf = StringBuilder()
  write_json_to(self, buf)
  buf.to_string()
}

///|
fn hex_digit_char(n : Int32) -> Char {
  if n < 10 {
    Int32::unsafe_to_char('0'.to_int() + n)
  } else {
    Int32::unsafe_to_char('a'.to_int() + (n - 10))
  }
}

///|
fn write_escaped_json_string(s : String, buf : StringBuilder) -> Unit {
  for c in s {
    let code = c.to_int()
    if c == '"' {
      buf.write_string("\\\"")
    } else if c == '\\' {
      buf.write_string("\\\\")
    } else if c == '\n' {
      buf.write_string("\\n")
    } else if c == '\r' {
      buf.write_string("\\r")
    } else if c == '\t' {
      buf.write_string("\\t")
    } else if code == 0x08 {
      buf.write_string("\\b")
    } else if code == 0x0C {
      buf.write_string("\\f")
    } else if code >= 0 && code < 0x20 {
      buf.write_string("\\u00")
      buf.write_char(hex_digit_char((code >> 4) & 0xF))
      buf.write_char(hex_digit_char(code & 0xF))
    } else {
      buf.write_char(c)
    }
  }
}

///|
/// Parse JSON text into a Value. Integers within Int32 range become Int,
/// larger integers and floats become Double. Returns None on malformed input.
pub fn parse_json(text : String) -> Value? {
  let parser = { chars: text.to_array(), pos: 0, depth: 0, }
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
  mut depth : Int32
}

///|
const MAX_JSON_DEPTH : Int32 = 256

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
    Some(c) =>
      if c == '-' || (c >= '0' && c <= '9') {
        parse_number(p)
      } else {
        None
      }
    None => None
  }
}

///|
fn parse_literal(p : JsonParser, word : String, value : Value) -> Value? {
  let letters = word.to_array()
  if p.pos + letters.length() > p.chars.length() {
    return None
  }
  for i = 0; i < letters.length(); i = i + 1 {
    if p.chars[p.pos + i] != letters[i] {
      return None
    }
  }
  p.pos = p.pos + letters.length()
  Some(value)
}

///|
fn hex_val(c : Char) -> Int32? {
  if c >= '0' && c <= '9' {
    Some(c.to_int() - '0'.to_int())
  } else if c >= 'a' && c <= 'f' {
    Some(c.to_int() - 'a'.to_int() + 10)
  } else if c >= 'A' && c <= 'F' {
    Some(c.to_int() - 'A'.to_int() + 10)
  } else {
    None
  }
}

///|
fn parse_hex4(p : JsonParser) -> Int32? {
  if p.pos + 4 > p.chars.length() {
    return None
  }
  let mut val = 0
  for i = 0; i < 4; i = i + 1 {
    match hex_val(p.chars[p.pos + i]) {
      Some(d) => val = (val << 4) | d
      None => return None
    }
  }
  p.pos = p.pos + 4
  Some(val)
}

///|
fn parse_string(p : JsonParser) -> String? {
  if peek(p) != Some('"') {
    return None
  }
  p.pos = p.pos + 1
  let buf = StringBuilder()
  while p.pos < p.chars.length() {
    let c = p.chars[p.pos]
    if c == '"' {
      p.pos = p.pos + 1
      return Some(buf.to_string())
    } else if c == '\\' {
      if p.pos + 1 >= p.chars.length() {
        return None
      }
      let e = p.chars[p.pos + 1]
      p.pos = p.pos + 2
      match e {
        '"' => buf.write_char('"')
        '\\' => buf.write_char('\\')
        '/' => buf.write_char('/')
        'b' => buf.write_char(Int32::unsafe_to_char(0x08))
        'f' => buf.write_char(Int32::unsafe_to_char(0x0C))
        'n' => buf.write_char('\n')
        'r' => buf.write_char('\r')
        't' => buf.write_char('\t')
        'u' =>
          match parse_hex4(p) {
            Some(code) =>
              if code >= 0xD800 && code <= 0xDBFF {
                // High surrogate: must be followed by \uXXXX low surrogate
                if p.pos + 2 <= p.chars.length() &&
                  p.chars[p.pos] == '\\' &&
                  p.chars[p.pos + 1] == 'u' {
                  p.pos = p.pos + 2
                  match parse_hex4(p) {
                    Some(low) =>
                      if low >= 0xDC00 && low <= 0xDFFF {
                        let cp = 0x10000 +
                          ((code - 0xD800) << 10) +
                          (low - 0xDC00)
                        buf.write_char(Int32::unsafe_to_char(cp))
                      } else {
                        return None
                      }
                    None => return None
                  }
                } else {
                  return None
                }
              } else if code >= 0xDC00 && code <= 0xDFFF {
                // Lone low surrogate is invalid JSON
                return None
              } else {
                buf.write_char(Int32::unsafe_to_char(code))
              }
            None => return None
          }
        _ => return None
      }
    } else if c.to_int() < 0x20 {
      // Unescaped control characters are invalid in JSON strings
      return None
    } else {
      buf.write_char(c)
      p.pos = p.pos + 1
    }
  }
  None
}

///|
fn parse_object(p : JsonParser) -> Value? {
  if p.depth >= MAX_JSON_DEPTH {
    return None
  }
  p.depth = p.depth + 1
  p.pos = p.pos + 1 // '{'
  let fields : Array[(String, Value)] = []
  skip_ws(p)
  if peek(p) == Some('}') {
    p.pos = p.pos + 1
    p.depth = p.depth - 1
    return Some(Doc(fields))
  }
  while true {
    skip_ws(p)
    match parse_string(p) {
      Some(key) => {
        skip_ws(p)
        if peek(p) != Some(':') {
          p.depth = p.depth - 1
          return None
        }
        p.pos = p.pos + 1
        match parse_value(p) {
          Some(v) => fields.push((key, v))
          None => {
            p.depth = p.depth - 1
            return None
          }
        }
      }
      None => {
        p.depth = p.depth - 1
        return None
      }
    }
    skip_ws(p)
    match peek(p) {
      Some(',') => p.pos = p.pos + 1
      Some('}') => {
        p.pos = p.pos + 1
        p.depth = p.depth - 1
        return Some(Doc(fields))
      }
      _ => {
        p.depth = p.depth - 1
        return None
      }
    }
  }
  p.depth = p.depth - 1
  None
}

///|
fn parse_array(p : JsonParser) -> Value? {
  if p.depth >= MAX_JSON_DEPTH {
    return None
  }
  p.depth = p.depth + 1
  p.pos = p.pos + 1 // '['
  let items : Array[Value] = []
  skip_ws(p)
  if peek(p) == Some(']') {
    p.pos = p.pos + 1
    p.depth = p.depth - 1
    return Some(Arr(items))
  }
  while true {
    match parse_value(p) {
      Some(v) => items.push(v)
      None => {
        p.depth = p.depth - 1
        return None
      }
    }
    skip_ws(p)
    match peek(p) {
      Some(',') => p.pos = p.pos + 1
      Some(']') => {
        p.pos = p.pos + 1
        p.depth = p.depth - 1
        return Some(Arr(items))
      }
      _ => {
        p.depth = p.depth - 1
        return None
      }
    }
  }
  p.depth = p.depth - 1
  None
}

///|
/// RFC 8259 compliant JSON number parser.
/// Uses Int64/Double accumulation so 13-digit epoch timestamps (e.g.
/// 1735689600123) and large numbers never overflow Int32.
fn parse_number(p : JsonParser) -> Value? {
  let len = p.chars.length()
  let mut neg = false
  if p.pos < len && p.chars[p.pos] == '-' {
    neg = true
    p.pos = p.pos + 1
  }
  if p.pos >= len {
    return None
  }
  // Integer part: either single '0' or [1-9][0-9]*
  let mut int_val : Int64 = 0L
  let mut int_overflow = false
  let mut dbl_val = 0.0
  let first = p.chars[p.pos]
  if first == '0' {
    p.pos = p.pos + 1
    // Leading zeros like 01 are forbidden in RFC 8259
    if p.pos < len && p.chars[p.pos] >= '0' && p.chars[p.pos] <= '9' {
      return None
    }
  } else if first >= '1' && first <= '9' {
    while p.pos < len && p.chars[p.pos] >= '0' && p.chars[p.pos] <= '9' {
      let d = p.chars[p.pos].to_int() - '0'.to_int()
      dbl_val = dbl_val * 10.0 + d.to_double()
      if !int_overflow {
        if int_val > 922337203685477580L {
          int_overflow = true
        } else {
          let next = int_val * 10L + d.to_int64()
          if next < 0L {
            int_overflow = true
          } else {
            int_val = next
          }
        }
      }
      p.pos = p.pos + 1
    }
  } else {
    return None
  }
  // Optional fractional part (exact powers of 10; preserve leading zeros when int == 0)
  let mut is_float = false
  let mut leading_frac_zeros = 0
  if p.pos < len && p.chars[p.pos] == '.' {
    is_float = true
    p.pos = p.pos + 1
    if p.pos >= len || p.chars[p.pos] < '0' || p.chars[p.pos] > '9' {
      return None
    }
    let mut frac_num = 0.0
    let mut frac_div = 1.0
    let mut frac_digits = 0
    while p.pos < len && p.chars[p.pos] >= '0' && p.chars[p.pos] <= '9' {
      let d = p.chars[p.pos].to_int() - '0'.to_int()
      if dbl_val == 0.0 && frac_digits == 0 && d == 0 {
        if leading_frac_zeros < 10000 {
          leading_frac_zeros = leading_frac_zeros + 1
        }
      } else if frac_digits < 18 {
        frac_num = frac_num * 10.0 + d.to_double()
        frac_div = frac_div * 10.0
        frac_digits = frac_digits + 1
      }
      p.pos = p.pos + 1
    }
    dbl_val = dbl_val + frac_num / frac_div
  }
  // Optional exponent part
  let mut exp_val = 0
  let mut exp_neg = false
  if p.pos < len && (p.chars[p.pos] == 'e' || p.chars[p.pos] == 'E') {
    is_float = true
    p.pos = p.pos + 1
    if p.pos < len && (p.chars[p.pos] == '+' || p.chars[p.pos] == '-') {
      exp_neg = p.chars[p.pos] == '-'
      p.pos = p.pos + 1
    }
    if p.pos >= len || p.chars[p.pos] < '0' || p.chars[p.pos] > '9' {
      return None
    }
    while p.pos < len && p.chars[p.pos] >= '0' && p.chars[p.pos] <= '9' {
      let d = p.chars[p.pos].to_int() - '0'.to_int()
      if exp_val < 10000 {
        exp_val = exp_val * 10 + d
      }
      p.pos = p.pos + 1
    }
  }
  if !is_float && !int_overflow {
    if !neg && int_val <= 2147483647L {
      return Some(Int(int_val.to_int()))
    }
    if neg && int_val <= 2147483648L {
      let signed = -int_val
      return Some(Int(signed.to_int()))
    }
  }
  // Compute Double using binary exponentiation; guard 0 * Infinity -> NaN
  let mut res = if !is_float && !int_overflow {
    int_val.to_double()
  } else {
    dbl_val
  }
  let net_exp = (if exp_neg { -exp_val } else { exp_val }) - leading_frac_zeros
  if net_exp != 0 && res != 0.0 {
    let pows = [
      1.0e1, 1.0e2, 1.0e4, 1.0e8, 1.0e16, 1.0e32, 1.0e64, 1.0e128, 1.0e256,
    ]
    let mut e = if net_exp < 0 { -net_exp } else { net_exp }
    if net_exp < 0 && e > 300 {
      // Split large negative exponents so subnormal doubles (1e-309..1e-324) don't underflow early
      res = res / 1.0e300
      e = e - 300
    } else if net_exp > 0 && e > 308 {
      // Handle values like 0.1e309 == 1e308 while letting true overflow reach Infinity
      res = res * 1.0e300
      e = e - 300
    }
    if e >= 512 {
      res = if net_exp < 0 { 0.0 } else { res * 1.0e308 * 1.0e308 }
    } else {
      let mut factor = 1.0
      let mut idx = 0
      while e > 0 && idx < pows.length() {
        if (e & 1) == 1 {
          factor = factor * pows[idx]
        }
        e = e >> 1
        idx = idx + 1
      }
      res = if net_exp < 0 { res / factor } else { res * factor }
    }
  }
  // Reject non-finite values (Infinity / NaN) that are not valid JSON numbers
  if res != res || res > 1.7976931348623157e308 {
    return None
  }
  Some(Double(if neg { -res } else { res }))
}
