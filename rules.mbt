///|
/// Custom state-machine rules, as a small line-based DSL:
///
///   # comments start with #
///   initial connected
///   require auth before * dir=out
///   on auth dir=out from connected to authed
///   on subscribe dir=out from authed to streaming
///   forbid trade.place in connected
///   seq params.seq monotonic dir=in reset_on reconnect
///   max_gap tick 5000 dir=in
///
/// - require A before B: B (or any method for *) may not appear
///   before A has been seen. A itself is exempt.
/// - on M from S to T: state transitions. If transitions exist
///   for M but none matches the current state, the frame is an
///   illegal transition. `from *` matches any state.
/// - forbid M in S: M may not appear while in state S.
/// - max_gap METHOD MS: consecutive METHOD frames (in the given
///   direction) may not be more than MS apart; catches stalled
///   push streams and custom heartbeats the built-in check
///   does not know about.
/// - seq PATH monotonic: numeric field at PATH (dotted, inside
///   the payload) must increase by exactly 1 per frame in the
///   given direction; gaps, duplicates and regressions are
///   violations. reset_on M clears the baseline when M appears
///   (e.g. after reconnect).
/// dir=in|out restricts a rule to one direction; omitted = both.

///|
pub(all) enum Rule {
  RequireBefore(String, String, String)
  Transition(String, String, String, String)
  ForbidInState(String, String, String)
  SeqMonotonic(String, String, String)
  MaxGap(String, Double, String)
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
fn split_words(line : String) -> Array[String] {
  let chars = line.to_array()
  let out : Array[String] = []
  let mut cur = ""
  for i = 0; i < chars.length(); i = i + 1 {
    let c = chars[i]
    if c == ' ' || c == '\t' {
      if cur.length() > 0 {
        out.push(cur)
        cur = ""
      }
    } else {
      cur = cur + c.to_string()
    }
  }
  if cur.length() > 0 {
    out.push(cur)
  }
  out
}

///|
fn dir_option(words : Array[String]) -> String {
  for w in words {
    if w == "dir=in" {
      return "in"
    }
    if w == "dir=out" {
      return "out"
    }
  }
  ""
}

///|
/// Parse rule DSL text. Returns the rule set plus error strings
/// (with line numbers) for lines that do not parse.
pub fn parse_rules(text : String) -> (RuleSet, Array[String]) {
  let mut initial = "initial"
  let rules : Array[Rule] = []
  let errors : Array[String] = []
  let lines = split_lines(text)
  for li = 0; li < lines.length(); li = li + 1 {
    let line = trim(lines[li])
    if line.length() == 0 || line.to_array()[0] == '#' {
      continue
    }
    let w = split_words(line)
    let bad = fn(msg : String) -> Unit {
      errors.push("line " + (li + 1).to_string() + ": " + msg)
    }
    match w[0] {
      "initial" =>
        if w.length() == 2 {
          initial = w[1]
        } else {
          bad("expected: initial <state>")
        }
      "require" =>
        if w.length() >= 4 && w[2] == "before" {
          rules.push(RequireBefore(w[1], w[3], dir_option(w)))
        } else {
          bad("expected: require <method> before <method|*> [dir=in|out]")
        }
      "on" => {
        // on <method> [dir=..] from <state|*> to <state>
        let mut from_state = ""
        let mut to_state = ""
        for i = 0; i < w.length(); i = i + 1 {
          if w[i] == "from" && i + 1 < w.length() {
            from_state = w[i + 1]
          }
          if w[i] == "to" && i + 1 < w.length() {
            to_state = w[i + 1]
          }
        }
        if w.length() >= 6 && from_state.length() > 0 && to_state.length() > 0 {
          rules.push(Transition(w[1], from_state, to_state, dir_option(w)))
        } else {
          bad("expected: on <method> [dir=in|out] from <state|*> to <state>")
        }
      }
      "forbid" =>
        if w.length() >= 4 && w[2] == "in" {
          rules.push(ForbidInState(w[1], w[3], dir_option(w)))
        } else {
          bad("expected: forbid <method|*> in <state> [dir=in|out]")
        }
      "seq" => {
        let mut reset_on = ""
        for i = 0; i < w.length(); i = i + 1 {
          if w[i] == "reset_on" && i + 1 < w.length() {
            reset_on = w[i + 1]
          }
        }
        if w.length() >= 3 && w[2] == "monotonic" {
          rules.push(SeqMonotonic(w[1], dir_option(w), reset_on))
        } else {
          bad("expected: seq <path> monotonic [dir=in|out] [reset_on <method>]")
        }
      }
      "max_gap" => {
        let ms = if w.length() >= 3 {
          parse_json(w[2])
          .map(fn(v) { v.as_double().unwrap_or(-1.0) })
          .unwrap_or(-1.0)
        } else {
          -1.0
        }
        if w.length() >= 3 && ms > 0.0 {
          rules.push(MaxGap(w[1], ms, dir_option(w)))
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
fn method_matches(pattern : String, name : String) -> Bool {
  pattern == "*" || pattern == name
}

///|
/// Apply state-machine rules over the frame stream.
pub fn apply_rules(
  frames : Array[Frame],
  ruleset : RuleSet,
) -> Array[Violation] {
  let violations : Array[Violation] = []
  let mut state = ruleset.initial_state
  let seen_methods : Array[String] = []
  // seq baselines: (rule index, last value); -1e18 = unset
  let seq_last : Array[Double] = []
  let gap_last_ts : Array[Double] = []
  for _ in ruleset.rules {
    seq_last.push(-1.0e18)
    gap_last_ts.push(-1.0e18)
  }
  for frame in frames {
    let messages = classify(frame.payload)
    for msg in messages {
      if msg.method_name.length() == 0 {
        continue
      }
      for ri = 0; ri < ruleset.rules.length(); ri = ri + 1 {
        match ruleset.rules[ri] {
          RequireBefore(before, target, rule_dir) =>
            if dir_matches(rule_dir, frame.dir) &&
              method_matches(target, msg.method_name) &&
              msg.method_name != before &&
              !seen_methods.contains(before) {
              violations.push({
                kind: "require_before",
                frame: frame.index,
                ts_ms: frame.ts_ms,
                detail: "method \"" +
                msg.method_name +
                "\" sent before required \"" +
                before +
                "\"",
              })
            }
          ForbidInState(pattern, forbid_state, rule_dir) =>
            if dir_matches(rule_dir, frame.dir) &&
              method_matches(pattern, msg.method_name) &&
              state == forbid_state {
              violations.push({
                kind: "forbidden_in_state",
                frame: frame.index,
                ts_ms: frame.ts_ms,
                detail: "method \"" +
                msg.method_name +
                "\" is forbidden in state \"" +
                state +
                "\"",
              })
            }
          MaxGap(gap_method, max_ms, rule_dir) =>
            if dir_matches(rule_dir, frame.dir) && msg.method_name == gap_method {
              let last = gap_last_ts[ri]
              if last > -1.0e17 && frame.ts_ms - last > max_ms {
                violations.push({
                  kind: "max_gap_exceeded",
                  frame: frame.index,
                  ts_ms: frame.ts_ms,
                  detail: "method \"" +
                  gap_method +
                  "\" gap " +
                  (frame.ts_ms - last).to_string() +
                  " ms exceeds max_gap " +
                  max_ms.to_string() +
                  " ms",
                })
              }
              gap_last_ts[ri] = frame.ts_ms
            }
          Transition(_, _, _, _) => ()
          SeqMonotonic(_, _, reset_on) =>
            if reset_on.length() > 0 && msg.method_name == reset_on {
              seq_last[ri] = -1.0e18
            }
        }
      }
      // transitions: if any transition rule covers this method,
      // one of them must match the current state
      let mut covered = false
      let mut matched_to = ""
      for rule in ruleset.rules {
        match rule {
          Transition(pattern, from_state, to_state, rule_dir) =>
            if dir_matches(rule_dir, frame.dir) &&
              method_matches(pattern, msg.method_name) {
              covered = true
              if from_state == "*" || from_state == state {
                matched_to = to_state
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
            detail: "method \"" +
            msg.method_name +
            "\" not allowed in state \"" +
            state +
            "\"",
          })
        }
      }
      if !seen_methods.contains(msg.method_name) {
        seen_methods.push(msg.method_name)
      }
    }
    // sequence checks read the payload field directly
    for ri = 0; ri < ruleset.rules.length(); ri = ri + 1 {
      match ruleset.rules[ri] {
        SeqMonotonic(path, rule_dir, _) =>
          if dir_matches(rule_dir, frame.dir) {
            match frame.payload.get_path(path) {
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
                          detail: path + " repeated value " + seq.to_string(),
                        })
                      } else if seq < last {
                        violations.push({
                          kind: "seq_regression",
                          frame: frame.index,
                          ts_ms: frame.ts_ms,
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
  violations
}
