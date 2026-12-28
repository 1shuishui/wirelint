///|
/// Browser JS/WASM bridge for WireLint.
/// Compiles the analyzer to WASM-GC and a fallback ES module
/// exporting `analyze_session(...) -> String` (JSON).

///|
/// Analyze a JSONL session log with rule DSL text and custom config.
/// Returns a single JSON payload containing the parsed report, frame
/// metadata (for exact click-to-frame highlighting), kind counts,
/// parse issues, rule errors, CI exit codes, and text/Markdown exports.
#export_name("analyze_session")
pub fn analyze_session(
  log_text : String,
  rules_text : String,
  timeout_ms : Double,
  heartbeat_gap_ms : Double,
  heartbeat_methods_csv : String,
  slow_top_n : Int32,
  relaxed_rpc : Int32,
) -> String {
  let defaults = @lib.default_config()
  let hb_methods = @lib.parse_heartbeat_methods(heartbeat_methods_csv)
  let cfg : @lib.Config = {
    timeout_ms: if timeout_ms >= 0.0 {
      timeout_ms
    } else {
      defaults.timeout_ms
    },
    heartbeat_methods: hb_methods,
    heartbeat_gap_ms: if heartbeat_gap_ms >= 0.0 {
      heartbeat_gap_ms
    } else {
      defaults.heartbeat_gap_ms
    },
    slow_top_n: if slow_top_n >= 0 {
      slow_top_n
    } else {
      defaults.slow_top_n
    },
  }
  let (frames, parse_issues) = @lib.parse_jsonl(log_text)
  let (ruleset, rule_errors) = @lib.parse_rules(rules_text)
  let report = @lib.analyze(frames, cfg, ruleset, strict_rpc=relaxed_rpc != 1)
  let kinds_json : Array[@lib.Value] = []
  for pair in @lib.kind_counts(report) {
    kinds_json.push(
      @lib.doc([
        ("kind", Str(pair.0)),
        ("count", Int(pair.1)),
        ("severity", Str(@lib.severity_of(pair.0))),
      ]),
    )
  }
  let issues_json : Array[@lib.Value] = []
  for issue in parse_issues {
    issues_json.push(
      @lib.doc([("line", Int(issue.line)), ("message", Str(issue.message))]),
    )
  }
  let rerrs_json : Array[@lib.Value] = []
  for err in rule_errors {
    rerrs_json.push(Str(err))
  }
  let frames_meta : Array[@lib.Value] = []
  for f in frames {
    frames_meta.push(
      @lib.doc([
        ("index", Int(f.index)),
        ("ts_ms", Double(f.ts_ms)),
        ("dir", Str(f.dir.name())),
        ("raw", Str(f.raw)),
      ]),
    )
  }
  let report_doc = @lib.report_value(report)
  @lib.doc([
    ("report", report_doc),
    ("kind_counts", Arr(kinds_json)),
    ("parse_issues", Arr(issues_json)),
    ("rule_errors", Arr(rerrs_json)),
    ("exit_code_any", Int(@lib.exit_code(report))),
    (
      "exit_code_errors",
      Int(@lib.exit_code_with(report, @lib.FailOn::ErrorsOnly)),
    ),
    ("text", Str(@lib.report_to_text(report))),
    ("markdown", Str(@lib.report_to_markdown(report))),
    ("report_json", Str(report_doc.to_json())),
    ("rule_count", Int(ruleset.rules.length())),
    ("frames_meta", Arr(frames_meta)),
  ]).to_json()
}
