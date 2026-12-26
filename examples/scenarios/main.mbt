///|
/// Scenario examples:
/// 1. CI gate: strict (Any) vs errors-only (ErrorsOnly).
/// 2. Custom thresholds & response-triggered rules.
/// 3. JSON report for a web UI (WASM host drags a log in).

///|
fn main {
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"auth","params":{"token":"ok"}}}
    #|{"ts":80,"dir":"in","payload":{"id":1,"result":true}}
    #|{"ts":100,"dir":"out","payload":{"id":2,"method":"query"}}
  // 1. CI gate (Any vs ErrorsOnly)
  let (report, _, _) = @lib.analyze_jsonl(log, "", @lib.default_config())
  let code_any = @lib.exit_code(report)
  let code_err = @lib.exit_code_with(report, @lib.FailOn::ErrorsOnly)
  let verdict = if code_any != 0 {
    "FAIL (" + report.violations.length().to_string() + " violations)"
  } else {
    "PASS"
  }
  println(
    "ci gate: " +
    verdict +
    " exit_code(Any)=" +
    code_any.to_string() +
    " exit_code(ErrorsOnly)=" +
    code_err.to_string(),
  )
  println(@lib.report_to_markdown(report))
  // 2. custom thresholds & response-triggered rules
  let strict : @lib.Config = {
    timeout_ms: 50.0,
    heartbeat_methods: ["ping"],
    heartbeat_gap_ms: 15000.0,
    slow_top_n: 3,
  }
  let rules =
    #|initial connected
    #|on_ok auth from connected to authed
    #|require_ok auth before * dir=out
    #|expect auth params.token exists dir=out
  let (report2, _, _) = @lib.analyze_jsonl(log, rules, strict)
  println(@lib.report_to_text(report2))
  // 3. JSON for tooling / web UI
  println(@lib.report_to_json(report))
}
