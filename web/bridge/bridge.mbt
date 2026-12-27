///|
/// Browser JS/WASM bridge for WireLint.
/// Compiles the real MoonBit analyzer to a zero-dependency ES module
/// exporting `analyze_session(...) -> String` (JSON).

///|
fn split_csv(text : String) -> Array[String] {
  let out : Array[String] = []
  let buf = StringBuilder()
  let mut has_chars = false
  for c in text {
    if c == ',' || c == '\n' {
      if has_chars {
        let s = trim_ws(buf.to_string())
        if s.length() > 0 {
          out.push(s)
        }
        buf.reset()
        has_chars = false
      }
    } else {
      buf.write_char(c)
      has_chars = true
    }
  }
  if has_chars {
    let s = trim_ws(buf.to_string())
    if s.length() > 0 {
      out.push(s)
    }
  }
  out
}

///|
fn trim_ws(text : String) -> String {
  let chars = text.to_array()
  let mut start = 0
  let mut end = chars.length()
  while start < end && (chars[start] == ' ' || chars[start] == '\t') {
    start = start + 1
  }
  while end > start && (chars[end - 1] == ' ' || chars[end - 1] == '\t') {
    end = end - 1
  }
  let buf = StringBuilder()
  for i = start; i < end; i = i + 1 {
    buf.write_char(chars[i])
  }
  buf.to_string()
}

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
) -> String {
  let defaults = @lib.default_config()
  let hb_methods = split_csv(heartbeat_methods_csv)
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
  let report = @lib.analyze(frames, cfg, ruleset)
  let (errors, warnings) = @lib.severity_counts(report)
  let violations_json : Array[@lib.Value] = []
  for v in report.violations {
    violations_json.push(
      @lib.doc([
        ("kind", Str(v.kind)),
        ("severity", Str(@lib.severity_of(v.kind))),
        ("frame", Int(v.frame)),
        ("ts_ms", Double(v.ts_ms)),
        ("detail", Str(v.detail)),
      ]),
    )
  }
  let slow_json : Array[@lib.Value] = []
  for c in report.slow {
    slow_json.push(
      @lib.doc([
        ("id", Str(c.id)),
        ("method", Str(c.method_name)),
        ("frame", Int(c.frame)),
        ("latency_ms", Double(c.latency_ms)),
      ]),
    )
  }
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
  let l = report.latency
  let latency_json = @lib.doc([
    ("count", Int(l.count)),
    ("min_ms", Double(l.min_ms)),
    ("avg_ms", Double(l.avg_ms)),
    ("p50_ms", Double(l.p50_ms)),
    ("p95_ms", Double(l.p95_ms)),
    ("p99_ms", Double(l.p99_ms)),
    ("max_ms", Double(l.max_ms)),
  ])
  let report_doc = @lib.doc([
    ("frames", Int(report.frames)),
    ("errors", Int(errors)),
    ("warnings", Int(warnings)),
    ("requests", Int(report.requests)),
    ("responses", Int(report.responses)),
    ("error_responses", Int(report.error_responses)),
    ("notifications", Int(report.notifications)),
    ("latency", latency_json),
    ("violations", Arr(violations_json)),
    ("slow", Arr(slow_json)),
  ])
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
    ("report_json", Str(@lib.report_to_json(report))),
    ("frames_meta", Arr(frames_meta)),
  ]).to_json()
}
