///|
/// Custom state-machine rules, as a small line-based DSL:
///
///   # comments start with #
///   initial connected
///   require auth before * dir=out
///   require_ok auth before trade.* dir=out
///   on auth dir=out from connected to authing
///   on_ok auth from authing to authed
///   on_error auth from authing to connected
///   on subscribe dir=out from authed to streaming
///   forbid trade.* in connected,authing
///   expect * jsonrpc == "2.0"
///   expect auth params.token exists dir=out
///   seq params.seq monotonic dir=in reset_on reconnect
///   max_gap tick 5000 dir=in
///
/// - require A before B: B (exact, prefix glob like `trade.*`, or `*`)
///   may not appear before A has been seen. A itself is exempt.
/// - require_ok A before B: B may not appear before a successful
///   (non-error) response to request A has been observed. A is exempt.
/// - on M from S to T: state transitions on method M. `from *` matches
///   any state; comma-separated states like `from a,b` match any listed.
/// - on_ok M from S to T: state transitions when a successful response
///   arrives for request method M.
/// - on_error M from S to T: state transitions when an error response
///   arrives for request method M.
/// - forbid M in S: M may not appear while in state S (supports comma list).
/// - expect M PATH exists|== VALUE|!= VALUE: payload field assertion on
///   matching method frames (VALUE is parsed as JSON).
/// - max_gap METHOD MS: consecutive METHOD frames (in the given
///   direction) may not be more than MS apart; catches stalled
///   push streams and custom heartbeats.
/// - seq PATH monotonic: numeric field at PATH (dotted, inside
///   the payload, including batch elements) must increase by exactly 1
///   per message in the given direction; gaps, duplicates and regressions
///   are violations. reset_on M clears the baseline when M appears.
/// dir=in|out restricts a rule to one direction; omitted = both.

///|
#derive(Eq)
pub(all) enum FieldOp {
  Exists
  Eq
  Ne
}

///|
pub(all) enum Rule {
  RequireBefore(String, String, String)
  RequireOkBefore(String, String, String)
  Transition(String, String, String, String)
  ResponseOkTransition(String, String, String, String)
  ResponseErrorTransition(String, String, String, String)
  ForbidInState(String, String, String)
  SeqMonotonic(String, String, String)
  MaxGap(String, Double, String)
  ExpectField(String, String, FieldOp, Value, String)
}

///|
pub(all) struct RuleSet {
  initial_state : String
  rules : Array[Rule]
}

///|
pub fn empty_rules() -> RuleSet {
  { initial_state: "initial", rules: [], }
}

///|
/// Split a rule line into whitespace-delimited words, keeping quoted
/// JSON strings like `"not authed"` intact as a single token.
fn split_words(line : String) -> Array[String] {
  let chars = line.to_array()
  let out : Array[String] = []
  let buf = StringBuilder()
  let mut has_token = false
  let mut in_quote = false
  let mut escaped = false
  for i = 0; i < chars.length(); i = i + 1 {
    let c = chars[i]
    if in_quote {
      buf.write_char(c)
      has_token = true
      if escaped {
        escaped = false
      } else if c == '\\' {
        escaped = true
      } else if c == '"' {
        in_quote = false
      }
    } else if c == ' ' || c == '\t' {
      if has_token {
        out.push(buf.to_string())
        buf.reset()
        has_token = false
      }
    } else {
      if c == '"' && !has_token {
        in_quote = true
      }
      buf.write_char(c)
      has_token = true
    }
  }
  if has_token {
    out.push(buf.to_string())
  }
  out
}

///|
/// Extract optional `dir=in|out` and return `(dir, remaining_words)`.
/// Returns `Err(msg)` if a malformed or duplicate `dir=...` token is present.
fn strip_dir_option(
  words : Array[String],
) -> Result[(String, Array[String]), String] {
  let mut dir = ""
  let rest : Array[String] = []
  for w in words {
    if w.has_prefix("dir=") {
      if dir.length() > 0 {
        return Err("duplicate direction option \"" + w + "\"")
      }
      if w == "dir=in" {
        dir = "in"
      } else if w == "dir=out" {
        dir = "out"
      } else {
        return Err(
          "invalid direction option \"" + w + "\" (expected dir=in or dir=out)",
        )
      }
    } else {
      rest.push(w)
    }
  }
  Ok((dir, rest))
}

///|
/// Parse either the line DSL or a JSON state machine.
pub fn parse_rules(text : String) -> (RuleSet, Array[String]) {
  let lines = split_lines(text).collect()
  for line in lines {
    let first = trim(line)
    if first == "" {
      continue
    }
    if first.has_prefix("{") {
      return parse_machine(lines.join("\n"))
    }
    break
  }
  parse_rule_lines(lines)
}

///|
fn parse_machine(text : String) -> (RuleSet, Array[String]) {
  guard parse_json(text) is Some(config) && config is Doc(fields) else {
    return (empty_rules(), ["invalid JSON state machine"])
  }
  let errors : Array[String] = []
  let rules : Array[Rule] = []
  let mut initial = "initial"
  let seen : Map[String, Bool] = Map([])
  for (key, value) in fields {
    if seen.contains(key) {
      errors.push("duplicate state machine key: " + key)
      continue
    }
    seen.set(key, true)
    match (key, value) {
      ("initial", Str(name)) if trim(name) != "" => initial = name
      ("transitions", Arr(items)) =>
        for i, item in items {
          match parse_transition(item) {
            Ok(rule) => rules.push(rule)
            Err(msg) => errors.push("transitions[\{i}]: " + msg)
          }
        }
      ("rules", Arr(items)) =>
        for i, item in items {
          if item is Str(line) {
            let (parsed, issues) = parse_rule_lines([line])
            if parsed.rules.length() == 1 && issues.is_empty() {
              rules.push(parsed.rules[0])
              continue
            }
          }
          errors.push("rules[\{i}]: expected a single DSL rule")
        }
      _ => errors.push("unknown or invalid state machine field: " + key)
    }
  }
  if !seen.contains("rules") && !seen.contains("transitions") {
    errors.push("expected transitions or rules array")
  }
  ({ initial_state: initial, rules, }, errors)
}

///|
fn parse_transition(item : Value) -> Result[Rule, String] {
  guard item is Doc(fields) else { return Err("expected an object") }
  let parts : Map[String, String] = Map([])
  for (key, value) in fields {
    match key {
      "method" | "from" | "to" | "dir" | "event" => ()
      _ => return Err("unknown field: " + key)
    }
    guard value is Str(s) && trim(s) != "" && !parts.contains(key) else {
      return Err("invalid or duplicate field: " + key)
    }
    parts.set(key, s)
  }
  guard parts.get("method") is Some(pattern) &&
    parts.get("from") is Some(source) &&
    parts.get("to") is Some(target) else {
    return Err("method, from and to are required")
  }
  let dir = parts.get("dir").unwrap_or("")
  if dir != "" && dir != "in" && dir != "out" {
    return Err("dir must be in or out")
  }
  match parts.get("event").unwrap_or("on") {
    "on" => Ok(Transition(pattern, source, target, dir))
    "on_ok" => Ok(ResponseOkTransition(pattern, source, target, dir))
    "on_error" => Ok(ResponseErrorTransition(pattern, source, target, dir))
    _ => Err("event must be on, on_ok or on_error")
  }
}

///|
fn parse_rule_lines(lines : Array[String]) -> (RuleSet, Array[String]) {
  let mut initial = "initial"
  let rules : Array[Rule] = []
  let errors : Array[String] = []
  for li = 0; li < lines.length(); li = li + 1 {
    let line = trim(lines[li])
    if line.length() == 0 || line.to_array()[0] == '#' {
      continue
    }
    let raw_words = split_words(line)
    let bad = fn(msg : String) -> Unit {
      errors.push("line " + (li + 1).to_string() + ": " + msg)
    }
    let (dir, w) = match strip_dir_option(raw_words) {
      Ok(pair) => pair
      Err(msg) => {
        bad(msg)
        continue
      }
    }
    if w.length() == 0 {
      bad("missing rule keyword")
      continue
    }
    match w[0] {
      "initial" =>
        if w.length() == 2 && dir.length() == 0 {
          initial = w[1]
        } else {
          bad("expected: initial <state>")
        }
      "require" =>
        if w.length() == 4 && w[2] == "before" {
          rules.push(RequireBefore(w[1], w[3], dir))
        } else {
          bad("expected: require <method> before <method|*> [dir=in|out]")
        }
      "require_ok" =>
        if w.length() == 4 && w[2] == "before" {
          rules.push(RequireOkBefore(w[1], w[3], dir))
        } else {
          bad("expected: require_ok <method> before <method|*> [dir=in|out]")
        }
      "on" =>
        if w.length() == 6 && w[2] == "from" && w[4] == "to" {
          rules.push(Transition(w[1], w[3], w[5], dir))
        } else {
          bad("expected: on <method> [dir=in|out] from <state|*> to <state>")
        }
      "on_ok" =>
        if w.length() == 6 && w[2] == "from" && w[4] == "to" {
          rules.push(ResponseOkTransition(w[1], w[3], w[5], dir))
        } else {
          bad("expected: on_ok <method> [dir=in|out] from <state|*> to <state>")
        }
      "on_error" =>
        if w.length() == 6 && w[2] == "from" && w[4] == "to" {
          rules.push(ResponseErrorTransition(w[1], w[3], w[5], dir))
        } else {
          bad(
            "expected: on_error <method> [dir=in|out] from <state|*> to <state>",
          )
        }
      "forbid" =>
        if w.length() == 4 && w[2] == "in" {
          rules.push(ForbidInState(w[1], w[3], dir))
        } else {
          bad("expected: forbid <method|*> in <state> [dir=in|out]")
        }
      "expect" =>
        if w.length() == 4 && w[3] == "exists" {
          rules.push(ExpectField(w[1], w[2], Exists, Null, dir))
        } else if w.length() == 5 && (w[3] == "==" || w[3] == "!=") {
          let op = if w[3] == "==" { Eq } else { Ne }
          match parse_json(w[4]) {
            Some(expected) =>
              rules.push(ExpectField(w[1], w[2], op, expected, dir))
            None => bad("invalid JSON value \"" + w[4] + "\" in expect rule")
          }
        } else {
          bad(
            "expected: expect <method|*> <path> (exists | == <json> | != <json>) [dir=in|out]",
          )
        }
      "seq" =>
        if w.length() == 3 && w[2] == "monotonic" {
          rules.push(SeqMonotonic(w[1], dir, ""))
        } else if w.length() == 5 && w[2] == "monotonic" && w[3] == "reset_on" {
          rules.push(SeqMonotonic(w[1], dir, w[4]))
        } else {
          bad("expected: seq <path> monotonic [dir=in|out] [reset_on <method>]")
        }
      "max_gap" => {
        let ms = if w.length() == 3 {
          parse_json(w[2])
          .map(fn(v) { v.as_double().unwrap_or(-1.0) })
          .unwrap_or(-1.0)
        } else {
          -1.0
        }
        if w.length() == 3 && ms > 0.0 {
          rules.push(MaxGap(w[1], ms, dir))
        } else {
          bad("expected: max_gap <method> <ms> [dir=in|out]")
        }
      }
      other => bad("unknown rule \"" + other + "\"")
    }
  }
  ({ initial_state: initial, rules, }, errors)
}

///|
fn dir_matches(rule_dir : String, frame_dir : Dir) -> Bool {
  rule_dir.length() == 0 || rule_dir == frame_dir.name()
}

///|
/// Match a method name against `*`, prefix glob (`trade.*`), or exact string.
fn method_matches(pattern : String, name : String) -> Bool {
  if pattern == "*" || pattern == name {
    return true
  }
  if pattern.has_suffix("*") && pattern.length() > 1 {
    let pchars = pattern.to_array()
    let nchars = name.to_array()
    let prefix_len = pchars.length() - 1
    if nchars.length() < prefix_len {
      return false
    }
    for i = 0; i < prefix_len; i = i + 1 {
      if pchars[i] != nchars[i] {
        return false
      }
    }
    return true
  }
  false
}

///|
/// Match a state against `*` or a comma-separated list of states like `a,b`.
fn state_matches(pattern : String, state : String) -> Bool {
  if pattern == "*" || pattern == state {
    return true
  }
  let buf = StringBuilder()
  for c in pattern {
    if c == ',' {
      if buf.to_string() == state {
        return true
      }
      buf.reset()
    } else {
      buf.write_char(c)
    }
  }
  buf.to_string() == state
}

///|
fn check_expect_rule(
  path : String,
  op : FieldOp,
  expected : Value,
  method_name : String,
  item_payload : Value,
  id : String,
  frame : Frame,
  violations : Array[Violation],
) -> Unit {
  let actual = item_payload.get_path(path)
  match op {
    Exists =>
      match actual {
        Some(_) => ()
        None =>
          violations.push({
            kind: "field_assertion_failed",
            frame: frame.index,
            ts_ms: frame.ts_ms,
            id,
            detail: "method \"" +
            method_name +
            "\" missing required field \"" +
            path +
            "\"",
          })
      }
    Eq =>
      match actual {
        Some(v) =>
          if !values_equal(v, expected) {
            violations.push({
              kind: "field_assertion_failed",
              frame: frame.index,
              ts_ms: frame.ts_ms,
              id,
              detail: "method \"" +
              method_name +
              "\" field \"" +
              path +
              "\" was " +
              v.to_json() +
              ", expected == " +
              expected.to_json(),
            })
          }
        None =>
          violations.push({
            kind: "field_assertion_failed",
            frame: frame.index,
            ts_ms: frame.ts_ms,
            id,
            detail: "method \"" +
            method_name +
            "\" missing field \"" +
            path +
            "\" (expected == " +
            expected.to_json() +
            ")",
          })
      }
    Ne =>
      match actual {
        Some(v) =>
          if values_equal(v, expected) {
            violations.push({
              kind: "field_assertion_failed",
              frame: frame.index,
              ts_ms: frame.ts_ms,
              id,
              detail: "method \"" +
              method_name +
              "\" field \"" +
              path +
              "\" was " +
              v.to_json() +
              ", expected != " +
              expected.to_json(),
            })
          }
        None => ()
      }
  }
}

///|
/// Apply state-machine rules over the frame stream.
pub fn apply_rules(
  frames : Array[Frame],
  ruleset : RuleSet,
  strict_rpc~ : Bool = false,
) -> Array[Violation] {
  let violations : Array[Violation] = []
  if ruleset.rules.length() == 0 {
    return violations
  }
  let visit = rule_checker(ruleset, violations)
  for frame in frames {
    if frame.control == "" {
      for (msg, item) in frame_items(frame.payload) {
        if !strict_rpc || rpc_problem(item, msg) is None {
          visit(frame, msg, item)
        }
      }
    }
  }
  violations
}

///|
/// Keep session state between frames without retaining the parsed log.
fn rule_checker(
  ruleset : RuleSet,
  violations : Array[Violation],
) -> (Frame, RpcMessage, Value) -> Unit {
  let mut state = ruleset.initial_state
  let seen_methods : Map[String, Bool] = Map([])
  let seen_ok_methods : Map[String, Bool] = Map([])
  // Map "dir|id" -> request method name for response-triggered rules
  let pending_req : Map[String, String] = Map([])
  // seq & max_gap baselines per rule index; -1e18 = unset
  let seq_last : Array[Double] = []
  let gap_last_ts : Array[Double] = []
  for _ in ruleset.rules {
    seq_last.push(-1.0e18)
    gap_last_ts.push(-1.0e18)
  }
  fn(frame, msg, item_payload) {
    // Track request/response correlation for on_ok / on_error / require_ok
    match msg.kind {
      Request => {
        let key = frame.dir.name() + "|" + msg.id
        if !pending_req.contains(key) {
          pending_req.set(key, msg.method_name)
        }
      }
      Response => {
        let req_dir = frame.dir.opposite().name()
        let key = req_dir + "|" + msg.id
        match pending_req.get(key) {
          Some(req_method) => {
            pending_req.remove(key)
            if !msg.is_error {
              seen_ok_methods.set("|" + req_method, true)
              seen_ok_methods.set(req_dir + "|" + req_method, true)
            }
            // Evaluate response-triggered transitions (on_ok / on_error)
            let mut covered = false
            let mut matched_to = ""
            let mut matched_exact = false
            for rule in ruleset.rules {
              match rule {
                ResponseOkTransition(pattern, from_state, to_state, rule_dir) =>
                  if !msg.is_error &&
                    dir_matches(rule_dir, frame.dir) &&
                    method_matches(pattern, req_method) {
                    covered = true
                    if state_matches(from_state, state) {
                      let exact = from_state != "*"
                      if matched_to.length() == 0 || (exact && !matched_exact) {
                        matched_to = to_state
                        matched_exact = exact
                      }
                    }
                  }
                ResponseErrorTransition(pattern, from_state, to_state, rule_dir) =>
                  if msg.is_error &&
                    dir_matches(rule_dir, frame.dir) &&
                    method_matches(pattern, req_method) {
                    covered = true
                    if state_matches(from_state, state) {
                      let exact = from_state != "*"
                      if matched_to.length() == 0 || (exact && !matched_exact) {
                        matched_to = to_state
                        matched_exact = exact
                      }
                    }
                  }
                _ => ()
              }
            }
            if covered {
              if matched_to.length() > 0 {
                state = matched_to
              } else {
                let resp_tag = if msg.is_error { "error" } else { "ok" }
                violations.push({
                  kind: "illegal_transition",
                  frame: frame.index,
                  ts_ms: frame.ts_ms,
                  id: msg.id,
                  detail: resp_tag +
                  " response for \"" +
                  req_method +
                  "\" not allowed in state \"" +
                  state +
                  "\"",
                })
              }
            }
          }
          None => ()
        }
      }
      _ => ()
    }
    // Protocol version assertions also cover responses without a method.
    if msg.kind == Response {
      for rule in ruleset.rules {
        if rule is ExpectField("*", "jsonrpc", op, expected, dir) &&
          dir_matches(dir, frame.dir) {
          check_expect_rule(
            "jsonrpc",
            op,
            expected,
            "response",
            item_payload,
            msg.id,
            frame,
            violations,
          )
        }
      }
    }
    // Method-bearing frames (Request / Notification)
    if msg.method_name.length() > 0 {
      for ri = 0; ri < ruleset.rules.length(); ri = ri + 1 {
        match ruleset.rules[ri] {
          RequireBefore(before, target, rule_dir) => {
            let seen_key = rule_dir + "|" + before
            if dir_matches(rule_dir, frame.dir) &&
              method_matches(target, msg.method_name) &&
              msg.method_name != before &&
              !seen_methods.contains(seen_key) {
              violations.push({
                kind: "require_before",
                frame: frame.index,
                ts_ms: frame.ts_ms,
                id: msg.id,
                detail: "method \"" +
                msg.method_name +
                "\" sent before required \"" +
                before +
                "\"",
              })
            }
          }
          RequireOkBefore(before, target, rule_dir) => {
            let seen_key = rule_dir + "|" + before
            if dir_matches(rule_dir, frame.dir) &&
              method_matches(target, msg.method_name) &&
              msg.method_name != before &&
              !seen_ok_methods.contains(seen_key) {
              violations.push({
                kind: "require_ok_before",
                frame: frame.index,
                ts_ms: frame.ts_ms,
                id: msg.id,
                detail: "method \"" +
                msg.method_name +
                "\" sent before \"" +
                before +
                "\" succeeded",
              })
            }
          }
          ForbidInState(pattern, forbid_state, rule_dir) =>
            if dir_matches(rule_dir, frame.dir) &&
              method_matches(pattern, msg.method_name) &&
              state_matches(forbid_state, state) {
              violations.push({
                kind: "forbidden_in_state",
                frame: frame.index,
                ts_ms: frame.ts_ms,
                id: msg.id,
                detail: "method \"" +
                msg.method_name +
                "\" is forbidden in state \"" +
                state +
                "\"",
              })
            }
          ExpectField(pattern, path, op, expected, rule_dir) =>
            if dir_matches(rule_dir, frame.dir) &&
              method_matches(pattern, msg.method_name) {
              check_expect_rule(
                path,
                op,
                expected,
                msg.method_name,
                item_payload,
                msg.id,
                frame,
                violations,
              )
            }
          MaxGap(gap_method, max_ms, rule_dir) =>
            if dir_matches(rule_dir, frame.dir) &&
              method_matches(gap_method, msg.method_name) {
              let last = gap_last_ts[ri]
              if last > -1.0e17 && frame.ts_ms - last > max_ms {
                violations.push({
                  kind: "max_gap_exceeded",
                  frame: frame.index,
                  ts_ms: frame.ts_ms,
                  id: msg.id,
                  detail: "method \"" +
                  msg.method_name +
                  "\" gap " +
                  (frame.ts_ms - last).to_string() +
                  " ms exceeds max_gap " +
                  max_ms.to_string() +
                  " ms",
                })
              }
              gap_last_ts[ri] = frame.ts_ms
            }
          SeqMonotonic(_, _, reset_on) =>
            if reset_on.length() > 0 &&
              method_matches(reset_on, msg.method_name) {
              seq_last[ri] = -1.0e18
            }
          Transition(_, _, _, _)
          | ResponseOkTransition(_, _, _, _)
          | ResponseErrorTransition(_, _, _, _) => ()
        }
      }
      // transitions: if any transition rule covers this method,
      // one of them must match the current state (exact match beats *)
      let mut covered = false
      let mut matched_to = ""
      let mut matched_exact = false
      for rule in ruleset.rules {
        match rule {
          Transition(pattern, from_state, to_state, rule_dir) =>
            if dir_matches(rule_dir, frame.dir) &&
              method_matches(pattern, msg.method_name) {
              covered = true
              if state_matches(from_state, state) {
                let exact = from_state != "*"
                if matched_to.length() == 0 || (exact && !matched_exact) {
                  matched_to = to_state
                  matched_exact = exact
                }
              }
            }
          _ => ()
        }
      }
      if covered {
        if matched_to.length() > 0 {
          state = matched_to
        } else {
          violations.push({
            kind: "illegal_transition",
            frame: frame.index,
            ts_ms: frame.ts_ms,
            id: msg.id,
            detail: "method \"" +
            msg.method_name +
            "\" not allowed in state \"" +
            state +
            "\"",
          })
        }
      }
      seen_methods.set("|" + msg.method_name, true)
      seen_methods.set(frame.dir.name() + "|" + msg.method_name, true)
    }
    // Sequence checks read the per-message payload (supports batch elements)
    for ri = 0; ri < ruleset.rules.length(); ri = ri + 1 {
      match ruleset.rules[ri] {
        SeqMonotonic(path, rule_dir, _) =>
          if dir_matches(rule_dir, frame.dir) {
            match item_payload.get_path(path) {
              Some(v) =>
                match v.as_double() {
                  Some(seq) => {
                    let last = seq_last[ri]
                    if last > -1.0e17 {
                      if seq == last {
                        violations.push({
                          kind: "seq_duplicate",
                          frame: frame.index,
                          ts_ms: frame.ts_ms,
                          id: msg.id,
                          detail: path + " repeated value " + seq.to_string(),
                        })
                      } else if seq < last {
                        violations.push({
                          kind: "seq_regression",
                          frame: frame.index,
                          ts_ms: frame.ts_ms,
                          id: msg.id,
                          detail: path +
                          " went backwards " +
                          last.to_string() +
                          " -> " +
                          seq.to_string(),
                        })
                      } else if seq > last + 1.0 {
                        violations.push({
                          kind: "seq_gap",
                          frame: frame.index,
                          ts_ms: frame.ts_ms,
                          id: msg.id,
                          detail: path +
                          " jumped " +
                          last.to_string() +
                          " -> " +
                          seq.to_string() +
                          " (missing " +
                          (seq - last - 1.0).to_string() +
                          ")",
                        })
                      }
                    }
                    seq_last[ri] = seq
                  }
                  None => ()
                }
              None => ()
            }
          }
        _ => ()
      }
    }
  }
}
