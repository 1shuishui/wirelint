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
fn classify_one(payload : Value) -> RpcMessage {
  match payload {
    Doc(_) => {
      // JSON-RPC 2.0: id must not be null (discouraged in spec,
      // and unpairable in practice); treat null id as invalid
      let id_is_null = match payload.get_field("id") {
        Some(Null) => true
        _ => false
      }
      let id = match payload.get_field("id") {
        Some(v) => v.to_json()
        None => ""
      }
      let mname = match payload.get_field("method") {
        Some(Str(s)) => s
        _ => ""
      }
      let has_result = match payload.get_field("result") {
        Some(_) => true
        None => false
      }
      let has_error = match payload.get_field("error") {
        Some(_) => true
        None => false
      }
      if id_is_null {
        { kind: Invalid, id, method_name: mname, is_error: false, }
      } else if mname.length() > 0 && id.length() > 0 {
        { kind: Request, id, method_name: mname, is_error: false, }
      } else if mname.length() > 0 {
        { kind: Notification, id: "", method_name: mname, is_error: false, }
      } else if id.length() > 0 && (has_result || has_error) {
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
/// per element; anything else yields exactly one message.
pub fn classify(payload : Value) -> Array[RpcMessage] {
  match payload {
    Arr(items) => {
      let out : Array[RpcMessage] = []
      for item in items {
        out.push(classify_one(item))
      }
      out
    }
    _ => [classify_one(payload)]
  }
}
