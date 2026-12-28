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
pub(all) struct LatencyStats {
  count : Int32
  min_ms : Double
  avg_ms : Double
  p50_ms : Double
  p95_ms : Double
  p99_ms : Double
  max_ms : Double
}

///|
pub fn empty_latency_stats() -> LatencyStats {
  {
    count: 0,
    min_ms: 0.0,
    avg_ms: 0.0,
    p50_ms: 0.0,
    p95_ms: 0.0,
    p99_ms: 0.0,
    max_ms: 0.0,
  }
}

///|
pub(all) struct Report {
  frames : Int32
  requests : Int32
  responses : Int32
  error_responses : Int32
  notifications : Int32
  violations : Array[Violation]
  slow : Array[SlowCall]
  latency : LatencyStats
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
fn percentile_sorted(sorted : Array[Double], pct : Int32) -> Double {
  let n = sorted.length()
  if n == 0 {
    return 0.0
  }
  let rank = (pct.to_int64() * n.to_int64() + 99L) / 100L - 1L
  let idx = if rank < 0L {
    0
  } else if rank >= n.to_int64() {
    n - 1
  } else {
    rank.to_int()
  }
  sorted[idx]
}

///|
fn compute_latency_stats(calls : Array[SlowCall]) -> LatencyStats {
  let n = calls.length()
  if n == 0 {
    return empty_latency_stats()
  }
  let lats : Array[Double] = []
  let mut sum = 0.0
  for c in calls {
    lats.push(c.latency_ms)
    sum = sum + c.latency_ms
  }
  lats.sort_by(fn(a, b) { if a < b { -1 } else if a > b { 1 } else { 0 } })
  {
    count: n,
    min_ms: lats[0],
    avg_ms: sum / n.to_double(),
    p50_ms: percentile_sorted(lats, 50),
    p95_ms: percentile_sorted(lats, 95),
    p99_ms: percentile_sorted(lats, 99),
    max_ms: lats[n - 1],
  }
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
  let pending : Map[String, Pending] = Map([])
  let completed_ids : Map[String, Bool] = Map([])
  let calls : Array[SlowCall] = []
  let mut requests = 0
  let mut responses = 0
  let mut error_responses = 0
  let mut notifications = 0
  let mut prev_ts = -1.0e18
  // heartbeat lookup set and last-seen (ts_ms, frame) per "dir|method"
  let hb_set : Map[String, Bool] = Map([])
  for m in config.heartbeat_methods {
    hb_set.set(m, true)
  }
  let hb_state : Map[String, (Double, Int32)] = Map([])
  // Track the oldest unanswered ping in each direction. RFC 6455
  // allows one pong to acknowledge several outstanding pings.
  let pings : Map[String, Frame] = Map([])
  let directions = ["in", "out"]
  let mut closed = false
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
    for dir in directions {
      if pings.get(dir) is Some(ping) &&
        frame.ts_ms - ping.ts_ms > config.heartbeat_gap_ms {
        violations.push({
          kind: "pong_timeout",
          frame: ping.index,
          ts_ms: ping.ts_ms,
          detail: dir +
          " ping received no opposite-direction pong within " +
          config.heartbeat_gap_ms.to_string() +
          " ms",
        })
        pings.remove(dir)
      }
    }
    match frame.control {
      "close" | "disconnect" => {
        let abnormal_code = frame.payload.get_field("code") is Some(Int(1006))
        if abnormal_code || (frame.control == "disconnect" && !closed) {
          violations.push({
            kind: "abnormal_disconnect",
            frame: frame.index,
            ts_ms: frame.ts_ms,
            detail: "connection lost without a normal close handshake",
          })
        }
        closed = true
        pings.clear()
        continue
      }
      "ping" => {
        if !pings.contains(frame.dir.name()) {
          pings.set(frame.dir.name(), frame)
        }
        continue
      }
      "pong" => {
        pings.remove(frame.dir.opposite().name())
        continue
      }
      _ => ()
    }
    if closed {
      violations.push({
        kind: "data_after_close",
        frame: frame.index,
        ts_ms: frame.ts_ms,
        detail: "application data after connection close",
      })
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
          let key = frame.dir.name() + "|" + msg.id
          if pending.contains(key) {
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
            pending.set(key, {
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
          if msg.is_error {
            error_responses = error_responses + 1
          }
          let key = frame.dir.opposite().name() + "|" + msg.id
          match pending.get(key) {
            Some(p) => {
              pending.remove(key)
              completed_ids.set(key, true)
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
            }
            None =>
              if completed_ids.contains(key) {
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
      }
      if msg.method_name.length() > 0 && hb_set.contains(msg.method_name) {
        let key = frame.dir.name() + "|" + msg.method_name
        match hb_state.get(key) {
          Some((last_ts, last_frame)) => {
            let gap = frame.ts_ms - last_ts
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
                last_frame.to_string() +
                " > " +
                config.heartbeat_gap_ms.to_string() +
                " ms",
              })
            }
            hb_state.set(key, (frame.ts_ms, frame.index))
          }
          None => hb_state.set(key, (frame.ts_ms, frame.index))
        }
      }
    }
  }
  pending.each(fn(_k, p) {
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
  })
  for v in apply_rules(frames, ruleset) {
    violations.push(v)
  }
  violations.sort_by(fn(a, b) {
    if a.frame < b.frame {
      -1
    } else if a.frame > b.frame {
      1
    } else {
      0
    }
  })
  let latency = compute_latency_stats(calls)
  calls.sort_by(fn(a, b) {
    if a.latency_ms > b.latency_ms {
      -1
    } else if a.latency_ms < b.latency_ms {
      1
    } else {
      0
    }
  })
  let slow : Array[SlowCall] = []
  for i = 0; i < calls.length() && i < config.slow_top_n; i = i + 1 {
    slow.push(calls[i])
  }
  {
    frames: frames.length(),
    requests,
    responses,
    error_responses,
    notifications,
    violations,
    slow,
    latency,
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
    | "pong_timeout"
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
/// CI gate failure policy.
#derive(Eq)
pub(all) enum FailOn {
  /// Fail on any violation (error or warning).
  Any
  /// Fail only when error-severity violations exist; warnings pass.
  ErrorsOnly
}

///|
/// Process exit code for CI gates under a chosen failure policy.
pub fn exit_code_with(report : Report, policy : FailOn) -> Int32 {
  match policy {
    Any => if report.violations.length() > 0 { 1 } else { 0 }
    ErrorsOnly => {
      let (errors, _) = severity_counts(report)
      if errors > 0 {
        1
      } else {
        0
      }
    }
  }
}

///|
/// Process exit code for CI gates: 0 when clean, 1 when any
/// violation exists.
pub fn exit_code(report : Report) -> Int32 {
  exit_code_with(report, Any)
}

///|
/// Violation counts grouped by kind, sorted by count descending
/// then kind name, for report summaries.
pub fn kind_counts(report : Report) -> Array[(String, Int32)] {
  let counts : Map[String, Int32] = Map([])
  for v in report.violations {
    let cur = counts.get(v.kind).unwrap_or(0)
    counts.set(v.kind, cur + 1)
  }
  let out : Array[(String, Int32)] = []
  counts.each(fn(k, c) { out.push((k, c)) })
  out.sort_by(fn(a, b) {
    if a.1 > b.1 {
      -1
    } else if a.1 < b.1 {
      1
    } else if a.0 < b.0 {
      -1
    } else if a.0 > b.0 {
      1
    } else {
      0
    }
  })
  out
}
