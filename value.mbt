///|
/// MoonWireCheck: WebSocket / JSON-RPC message-stream violation
/// checker. Pure MoonBit, zero third-party dependencies, runs on
/// wasm/js/native so the same analyzer can run offline in a web
/// page (drag a JSONL log in) or in CI.

///|
/// A document value. Documents are insertion-ordered field lists.
pub(all) enum Value {
  Null
  Bool(Bool)
  Int(Int32)
  Double(Double)
  Str(String)
  Arr(Array[Value])
  Doc(Array[(String, Value)])
}

///|
/// Build a document from field pairs.
pub fn doc(fields : Array[(String, Value)]) -> Value {
  Doc(fields)
}

///|
/// Type rank for cross-type ordering (MongoDB-like):
/// Null < number < string < document < array < bool.
fn type_rank(v : Value) -> Int32 {
  match v {
    Null => 0
    Int(_) | Double(_) => 1
    Str(_) => 2
    Doc(_) => 3
    Arr(_) => 4
    Bool(_) => 5
  }
}

///|
/// Numeric value as Double, if numeric.
pub fn Value::as_double(self : Value) -> Double? {
  match self {
    Int(i) => Some(i.to_double())
    Double(d) => Some(d)
    _ => None
  }
}

///|
/// Total order over values: -1, 0 or 1. Int and Double compare
/// numerically across types; documents compare field by field;
/// arrays element by element, then by length.
pub fn compare_values(a : Value, b : Value) -> Int32 {
  let ra = type_rank(a)
  let rb = type_rank(b)
  if ra != rb {
    if ra < rb {
      -1
    } else {
      1
    }
  } else {
    match (a, b) {
      (Null, Null) => 0
      (Bool(x), Bool(y)) => if x == y { 0 } else if !x { -1 } else { 1 }
      (Str(x), Str(y)) => if x == y { 0 } else if x < y { -1 } else { 1 }
      (Arr(xs), Arr(ys)) => {
        let mut result = 0
        let mut i = 0
        while result == 0 && i < xs.length() && i < ys.length() {
          result = compare_values(xs[i], ys[i])
          i = i + 1
        }
        if result != 0 {
          result
        } else if xs.length() < ys.length() {
          -1
        } else if xs.length() > ys.length() {
          1
        } else {
          0
        }
      }
      (Doc(xs), Doc(ys)) => {
        let mut result = 0
        let mut i = 0
        while result == 0 && i < xs.length() && i < ys.length() {
          if xs[i].0 != ys[i].0 {
            result = if xs[i].0 < ys[i].0 { -1 } else { 1 }
          } else {
            result = compare_values(xs[i].1, ys[i].1)
          }
          i = i + 1
        }
        if result != 0 {
          result
        } else if xs.length() < ys.length() {
          -1
        } else if xs.length() > ys.length() {
          1
        } else {
          0
        }
      }
      _ => {
        // both numeric
        let x = a.as_double().unwrap()
        let y = b.as_double().unwrap()
        if x < y {
          -1
        } else if x > y {
          1
        } else {
          0
        }
      }
    }
  }
}

///|
/// Structural equality (Int 1 equals Double 1.0).
pub fn values_equal(a : Value, b : Value) -> Bool {
  compare_values(a, b) == 0
}

///|
/// Field lookup on a document value.
pub fn Value::get_field(self : Value, name : String) -> Value? {
  match self {
    Doc(fields) => {
      let mut found : Value? = None
      for pair in fields {
        if pair.0 == name {
          found = Some(pair.1)
        }
      }
      found
    }
    _ => None
  }
}

///|
/// Split a dotted path "a.b.c" into segments.
pub fn split_path(path : String) -> Array[String] {
  let parts : Array[String] = []
  let mut current = ""
  for c in path.to_array() {
    if c == '.' {
      parts.push(current)
      current = ""
    } else {
      current = current + c.to_string()
    }
  }
  parts.push(current)
  parts
}

///|
/// Resolve a dotted path inside a document. Arrays are traversed:
/// "tags.name" collects `name` from every element document and
/// returns them as an Arr (MongoDB dot-notation semantics).
pub fn Value::get_path(self : Value, path : String) -> Value? {
  let parts = split_path(path)
  get_parts(self, parts, 0)
}

///|
fn get_parts(v : Value, parts : Array[String], i : Int32) -> Value? {
  if i >= parts.length() {
    Some(v)
  } else {
    match v {
      Doc(_) =>
        match v.get_field(parts[i]) {
          Some(next) => get_parts(next, parts, i + 1)
          None => None
        }
      Arr(items) => {
        let collected : Array[Value] = []
        for item in items {
          match get_parts(item, parts, i) {
            Some(found) => collected.push(found)
            None => ()
          }
        }
        if collected.length() == 0 {
          None
        } else {
          Some(Arr(collected))
        }
      }
      _ => None
    }
  }
}

///|
/// Set a dotted path, creating intermediate documents. Returns the
/// updated document (values are immutable; arrays along the path
/// are not traversed for writes).
pub fn Value::set_path(self : Value, path : String, value : Value) -> Value {
  let parts = split_path(path)
  set_parts(self, parts, 0, value)
}

///|
fn set_parts(
  v : Value,
  parts : Array[String],
  i : Int32,
  value : Value,
) -> Value {
  let fields = match v {
    Doc(fs) => fs.copy()
    _ => []
  }
  let key = parts[i]
  let next = if i == parts.length() - 1 {
    value
  } else {
    let existing = match v.get_field(key) {
      Some(e) => e
      None => Doc([])
    }
    set_parts(existing, parts, i + 1, value)
  }
  let mut replaced = false
  for j = 0; j < fields.length(); j = j + 1 {
    if fields[j].0 == key {
      fields[j] = (key, next)
      replaced = true
    }
  }
  if !replaced {
    fields.push((key, next))
  }
  Doc(fields)
}

///|
/// Remove a dotted path if present.
pub fn Value::unset_path(self : Value, path : String) -> Value {
  let parts = split_path(path)
  unset_parts(self, parts, 0)
}

///|
fn unset_parts(v : Value, parts : Array[String], i : Int32) -> Value {
  match v {
    Doc(fs) => {
      let out : Array[(String, Value)] = []
      for pair in fs {
        if pair.0 == parts[i] {
          if i < parts.length() - 1 {
            out.push((pair.0, unset_parts(pair.1, parts, i + 1)))
          }
          // last segment: drop the field
        } else {
          out.push(pair)
        }
      }
      Doc(out)
    }
    _ => v
  }
}
