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
          if is_valid_rpc_id(v) {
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
  match payload {
    Arr(items) =>
      if items.length() == 0 {
        [{ kind: Invalid, id: "", method_name: "", is_error: false, }]
      } else {
        let out : Array[RpcMessage] = []
        for item in items {
          out.push(classify_one(item))
        }
        out
      }
    _ => [classify_one(payload)]
  }
}
