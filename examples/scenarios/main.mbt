///|
/// Scenario examples:
/// 1. CI gate: fail when a recorded session has violations.
/// 2. Custom thresholds: stricter timeout / heartbeat budget.
/// 3. JSON report for a web UI (WASM host drags a log in).

///|
fn main {
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"auth"}}
    #|{"ts":80,"dir":"in","payload":{"id":1,"result":true}}
    #|{"ts":100,"dir":"out","payload":{"id":2,"method":"query"}}
  // 1. CI gate
  let (report, _, _) = @lib.analyze_jsonl(log, "", @lib.default_config())
  let code = @lib.exit_code(report)
  let verdict = if code != 0 {
    "FAIL (" + report.violations.length().to_string() + " violations)"
  } else {
    "PASS"
  }
  println("ci gate: " + verdict + " exit_code=" + code.to_string())
  println(@lib.report_to_markdown(report))
  // 2. custom thresholds
  let strict : @lib.Config = {
    timeout_ms: 1000.0,
    heartbeat_methods: ["ping"],
    heartbeat_gap_ms: 15000.0,
    slow_top_n: 3,
  }
  let (report2, _, _) = @lib.analyze_jsonl(log, "", strict)
  println(@lib.report_to_text(report2))
  // 3. JSON for tooling / web UI
  println(@lib.report_to_json(report))
}
