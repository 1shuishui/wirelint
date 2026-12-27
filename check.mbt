///|
/// Core stream checks: orphan requests, duplicate ids, response
/// latency / timeouts, heartbeat gaps, invalid frames and
/// timestamp regressions. State-machine rules live in rules.mbt
/// and are merged into the same report.

///|
pub(all) struct Config {
  /// Latency above this is a timeout violation.
  timeout_ms : Double
  /// Methods treated as heartbeats (either direction).
  heartbeat_methods : Array[String]
  /// Gap between heartbeats above this is a violation.
  heartbeat_gap_ms : Double
  /// How many slowest completed calls to list.
  slow_top_n : Int32
}

///|
pub fn default_config() -> Config {
  {
    timeout_ms: 5000.0,
    heartbeat_methods: ["ping", "heartbeat", "keepalive"],
    heartbeat_gap_ms: 30000.0,
    slow_top_n: 10,
  }
}

///|
pub(all) struct Violation {
  kind : String
  /// 1-based frame number the violation is pinned to.
  frame : Int32
  ts_ms : Double
  detail : String
}

///|
pub(all) struct SlowCall {
  id : String
  method_name : String
  frame : Int32
  latency_ms : Double
}

///|
pub(all) struct Report {
  frames : Int32
  requests : Int32
  responses : Int32
  notifications : Int32
  violations : Array[Violation]
  slow : Array[SlowCall]
  /// Completed-call latency percentiles (0 when no calls).
  latency_p50_ms : Double
  latency_p95_ms : Double
}

///|
priv struct Pending {
  id : String
  method_name : String
  frame : Int32
  ts_ms : Double
  dir : Dir
}

///|
/// Analyze a frame stream. Violations are sorted by frame
/// number so the report reads along the timeline.
pub fn analyze(
  frames : Array[Frame],
  config : Config,
  ruleset : RuleSet,
) -> Report {
  let violations : Array[Violation] = []
  let pending : Array[Pending] = []
  let completed_ids : Array[String] = [] // "dir|id" of answered requests
  let calls : Array[SlowCall] = []
  let mut requests = 0
  let mut responses = 0
  let mut notifications = 0
  let mut prev_ts = -1.0e18
  // heartbeat last-seen per "dir|method"
  let hb_keys : Array[String] = []
  let hb_last : Array[Double] = []
  let hb_frame : Array[Int32] = []
  for frame in frames {
    if frame.ts_ms < prev_ts {
      violations.push({
        kind: "timestamp_regression",
        frame: frame.index,
        ts_ms: frame.ts_ms,
        detail: "timestamp moved backwards by " +
        (prev_ts - frame.ts_ms).to_string() +
        " ms",
      })
    }
    if frame.ts_ms > prev_ts {
      prev_ts = frame.ts_ms
    }
    for msg in classify(frame.payload) {
      match msg.kind {
        Invalid =>
          violations.push({
            kind: "invalid_frame",
            frame: frame.index,
            ts_ms: frame.ts_ms,
            detail: "payload is not a JSON-RPC request/response/notification",
          })
        Notification => notifications = notifications + 1
        Request => {
          requests = requests + 1
          let mut duplicate = false
          for p in pending {
            if p.id == msg.id && p.dir == frame.dir {
              duplicate = true
            }
          }
          if duplicate {
            violations.push({
              kind: "duplicate_request_id",
              frame: frame.index,
              ts_ms: frame.ts_ms,
              detail: "request id " +
              msg.id +
              " reused while still in flight (" +
              msg.method_name +
              ")",
            })
          } else {
            pending.push({
              id: msg.id,
              method_name: msg.method_name,
              frame: frame.index,
              ts_ms: frame.ts_ms,
              dir: frame.dir,
            })
          }
        }
        Response => {
          responses = responses + 1
          let key = frame.dir.opposite().name() + "|" + msg.id
          let mut found = -1
          for i = 0; i < pending.length(); i = i + 1 {
            if pending[i].id == msg.id &&
              pending[i].dir == frame.dir.opposite() &&
              found < 0 {
              found = i
            }
          }
          if found >= 0 {
            let p = pending[found]
            ignore(pending.remove(found))
            completed_ids.push(key)
            let latency = frame.ts_ms - p.ts_ms
            calls.push({
              id: msg.id,
              method_name: p.method_name,
              frame: p.frame,
              latency_ms: latency,
            })
            if latency > config.timeout_ms {
              violations.push({
                kind: "timeout",
                frame: frame.index,
                ts_ms: frame.ts_ms,
                detail: "request id " +
                msg.id +
                " (" +
                p.method_name +
                ", frame " +
                p.frame.to_string() +
                ") took " +
                latency.to_string() +
                " ms > " +
                config.timeout_ms.to_string() +
                " ms",
              })
            }
          } else if completed_ids.contains(key) {
            violations.push({
              kind: "duplicate_response",
              frame: frame.index,
              ts_ms: frame.ts_ms,
              detail: "duplicate response for id " + msg.id,
            })
          } else {
            violations.push({
              kind: "response_without_request",
              frame: frame.index,
              ts_ms: frame.ts_ms,
              detail: "response id " + msg.id + " has no matching request",
            })
          }
        }
      }
      if config.heartbeat_methods.contains(msg.method_name) {
        let key = frame.dir.name() + "|" + msg.method_name
        let mut idx = -1
        for i = 0; i < hb_keys.length(); i = i + 1 {
          if hb_keys[i] == key {
            idx = i
          }
        }
        if idx >= 0 {
          let gap = frame.ts_ms - hb_last[idx]
          if gap > config.heartbeat_gap_ms {
            violations.push({
              kind: "heartbeat_gap",
              frame: frame.index,
              ts_ms: frame.ts_ms,
              detail: "heartbeat \"" +
              msg.method_name +
              "\" (" +
              frame.dir.name() +
              ") gap " +
              gap.to_string() +
              " ms since frame " +
              hb_frame[idx].to_string() +
              " > " +
              config.heartbeat_gap_ms.to_string() +
              " ms",
            })
          }
          hb_last[idx] = frame.ts_ms
          hb_frame[idx] = frame.index
        } else {
          hb_keys.push(key)
          hb_last.push(frame.ts_ms)
          hb_frame.push(frame.index)
        }
      }
    }
  }
  for p in pending {
    violations.push({
      kind: "orphan_request",
      frame: p.frame,
      ts_ms: p.ts_ms,
      detail: "request id " +
      p.id +
      " (" +
      p.method_name +
      ", " +
      p.dir.name() +
      ") never got a response",
    })
  }
  for v in apply_rules(frames, ruleset) {
    violations.push(v)
  }
  // sort violations by frame (insertion sort; reports are small)
  for i = 1; i < violations.length(); i = i + 1 {
    let mut j = i
    while j > 0 && violations[j].frame < violations[j - 1].frame {
      let tmp = violations[j]
      violations[j] = violations[j - 1]
      violations[j - 1] = tmp
      j = j - 1
    }
  }
  // slowest calls first
  for i = 1; i < calls.length(); i = i + 1 {
    let mut j = i
    while j > 0 && calls[j].latency_ms > calls[j - 1].latency_ms {
      let tmp = calls[j]
      calls[j] = calls[j - 1]
      calls[j - 1] = tmp
      j = j - 1
    }
  }
  let slow : Array[SlowCall] = []
  for i = 0; i < calls.length() && i < config.slow_top_n; i = i + 1 {
    slow.push(calls[i])
  }
  // calls are sorted slowest-first; percentile index from the end
  let percentile = fn(p : Double) -> Double {
    if calls.length() == 0 {
      0.0
    } else {
      let rank = (p * calls.length().to_double()).to_int()
      let idx = calls.length() - 1 - rank
      calls[if idx < 0 { 0 } else { idx }].latency_ms
    }
  }
  {
    frames: frames.length(),
    requests,
    responses,
    notifications,
    violations,
    slow,
    latency_p50_ms: percentile(0.5),
    latency_p95_ms: percentile(0.95),
  }
}

///|
/// One-call convenience: JSONL text + rule DSL text -> report.
/// Parse issues and rule errors are returned alongside.
pub fn analyze_jsonl(
  log_text : String,
  rules_text : String,
  config : Config,
) -> (Report, Array[ParseIssue], Array[String]) {
  let (frames, issues) = parse_jsonl(log_text)
  let (ruleset, rule_errors) = parse_rules(rules_text)
  (analyze(frames, config, ruleset), issues, rule_errors)
}

///|
/// Severity of a violation kind: protocol-breaking kinds are
/// "error", quality/timing kinds are "warning".
pub fn severity_of(kind : String) -> String {
  match kind {
    "timeout"
    | "heartbeat_gap"
    | "timestamp_regression"
    | "seq_gap"
    | "seq_duplicate"
    | "seq_regression"
    | "max_gap_exceeded" => "warning"
    _ => "error"
  }
}

///|
/// (errors, warnings) counts for a report.
pub fn severity_counts(report : Report) -> (Int32, Int32) {
  let mut errors = 0
  let mut warnings = 0
  for v in report.violations {
    if severity_of(v.kind) == "error" {
      errors = errors + 1
    } else {
      warnings = warnings + 1
    }
  }
  (errors, warnings)
}

///|
/// Process exit code for CI gates: 0 when clean, 1 when any
/// violation exists.
pub fn exit_code(report : Report) -> Int32 {
  if report.violations.length() > 0 {
    1
  } else {
    0
  }
}

///|
/// Violation counts grouped by kind, sorted by count descending
/// then kind name, for report summaries.
pub fn kind_counts(report : Report) -> Array[(String, Int32)] {
  let kinds : Array[String] = []
  let counts : Array[Int32] = []
  for v in report.violations {
    let mut at = -1
    for i = 0; i < kinds.length(); i = i + 1 {
      if kinds[i] == v.kind {
        at = i
      }
    }
    if at < 0 {
      kinds.push(v.kind)
      counts.push(0)
      at = kinds.length() - 1
    }
    counts[at] = counts[at] + 1
  }
  for i = 1; i < kinds.length(); i = i + 1 {
    let mut j = i
    while j > 0 &&
          (
            counts[j] > counts[j - 1] ||
            (counts[j] == counts[j - 1] && kinds[j] < kinds[j - 1])
          ) {
      let tk = kinds[j]
      kinds[j] = kinds[j - 1]
      kinds[j - 1] = tk
      let tc = counts[j]
      counts[j] = counts[j - 1]
      counts[j - 1] = tc
      j = j - 1
    }
  }
  let out : Array[(String, Int32)] = []
  for i = 0; i < kinds.length(); i = i + 1 {
    out.push((kinds[i], counts[i]))
  }
  out
}
