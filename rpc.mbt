///|
/// JSON-RPC 2.0 message classification.

///|
#derive(Eq)
pub(all) enum RpcKind {
  Request
  Response
  Notification
  Invalid
}

///|
pub(all) struct RpcMessage {
  kind : RpcKind
  /// Canonical JSON text of the id ("" when absent). Numbers and
  /// strings stay distinct: 1 and "1" are different ids.
  id : String
  method_name : String
  is_error : Bool
}

///|
/// JSON-RPC 2.0: id must be a String or Number; null (discouraged in
/// spec and unpairable in practice), bool, array, and object are invalid.
fn is_valid_rpc_id(v : Value) -> Bool {
  match v {
    Str(_) | Int(_) | Double(_) => true
    Null | Bool(_) | Arr(_) | Doc(_) => false
  }
}

///|
fn classify_one(payload : Value) -> RpcMessage {
  match payload {
    Doc(_) => {
      let mut bad_id = false
      let id = match payload.get_field("id") {
        Some(v) =>
          if is_valid_rpc_id(v) ||
            (
              v is Null &&
              payload.get_field("jsonrpc") is Some(Str("2.0")) &&
              payload.get_field("method") is None &&
              payload.get_field("error") is Some(Doc(_))
            ) {
            v.to_json()
          } else {
            bad_id = true
            ""
          }
        None => ""
      }
      if bad_id {
        return { kind: Invalid, id: "", method_name: "", is_error: false, }
      }
      let mname = match payload.get_field("method") {
        Some(Str(s)) if s.length() > 0 => s
        Some(_) =>
          return { kind: Invalid, id, method_name: "", is_error: false, }
        None => ""
      }
      let has_result = match payload.get_field("result") {
        Some(_) => true
        None => false
      }
      let has_error = match payload.get_field("error") {
        Some(_) => true
        None => false
      }
      if mname.length() > 0 && (has_result || has_error) {
        // Cannot be both a request/notification and a response
        { kind: Invalid, id, method_name: "", is_error: false, }
      } else if mname.length() > 0 && id.length() > 0 {
        { kind: Request, id, method_name: mname, is_error: false, }
      } else if mname.length() > 0 {
        { kind: Notification, id: "", method_name: mname, is_error: false, }
      } else if id.length() > 0 && has_result != has_error {
        // Valid JSON-RPC 2.0 response must have exactly one of result or error
        { kind: Response, id, method_name: "", is_error: has_error, }
      } else {
        { kind: Invalid, id, method_name: mname, is_error: false, }
      }
    }
    _ => { kind: Invalid, id: "", method_name: "", is_error: false, }
  }
}

///|
/// Classify a frame payload. Batch arrays expand to one message
/// per element (an empty batch [] is invalid per JSON-RPC 2.0);
/// anything else yields exactly one message.
pub fn classify(payload : Value) -> Array[RpcMessage] {
  frame_items(payload).map(pair => pair.0)
}

///|
fn frame_items(payload : Value) -> Array[(RpcMessage, Value)] {
  match payload {
    Arr(items) =>
      if items.length() == 0 {
        [(classify_one(payload), payload)]
      } else {
        let out : Array[(RpcMessage, Value)] = []
        for item in items {
          out.push((classify_one(item), item))
        }
        out
      }
    _ => [(classify_one(payload), payload)]
  }
}

///|
/// Validate each batch element before it can affect correlation or rules.
fn rpc_problem(item : Value, msg : RpcMessage) -> String? {
  guard item is Doc(fields) else {
    return Some("expected a JSON-RPC object or non-empty batch")
  }
  let names : Map[String, Bool] = Map([])
  for (key, _) in fields {
    if names.contains(key) {
      return Some("duplicate JSON-RPC field: " + key)
    }
    names.set(key, true)
  }
  guard item.get_field("jsonrpc") is Some(Str("2.0")) else {
    return Some("jsonrpc must be the string 2.0")
  }
  if item.get_field("id") is Some(Double(id)) &&
    (id > 9007199254740991.0 || id < -9007199254740991.0) {
    return Some("numeric id exceeds safe precision; use a string id")
  }
  if msg.kind == Invalid {
    if item.get_field("id") is Some(id) && !is_valid_rpc_id(id) {
      return Some("id must be a string or number for correlation")
    }
    if item.get_field("method") is Some(_) {
      return Some(
        "method must be a non-empty string and cannot coexist with result or error",
      )
    }
    return Some("response requires id and exactly one of result or error")
  }
  if item.get_field("params") is Some(params) {
    match params {
      Doc(_) | Arr(_) => ()
      _ => return Some("params must be an object or array")
    }
  }
  if msg.is_error {
    guard item.get_field("error") is Some(err) &&
      err.get_field("message") is Some(Str(_)) &&
      err.get_field("code") is Some(code) &&
      code.as_double() is Some(n) &&
      n.is_finite() &&
      n.floor() == n else {
      return Some("error requires an integer code and a string message")
    }
  }
  None
}
