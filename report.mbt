///|
/// Report rendering: human text along the timeline, and JSON
/// for tooling / web UI.

///|
pub fn report_to_text(report : Report) -> String {
  let (errors, warnings) = severity_counts(report)
  let mut out = "WireLint report\n"
  out = out +
    "frames=" +
    report.frames.to_string() +
    " requests=" +
    report.requests.to_string() +
    " responses=" +
    report.responses.to_string() +
    " notifications=" +
    report.notifications.to_string() +
    " violations=" +
    report.violations.length().to_string() +
    " errors=" +
    errors.to_string() +
    " warnings=" +
    warnings.to_string() +
    " p50=" +
    report.latency_p50_ms.to_string() +
    "ms p95=" +
    report.latency_p95_ms.to_string() +
    "ms\n"
  if report.violations.length() == 0 {
    out = out + "no violations\n"
  } else {
    out = out + "by kind:"
    for pair in kind_counts(report) {
      out = out + " " + pair.0 + "=" + pair.1.to_string()
    }
    out = out + "\n"
  }
  for v in report.violations {
    out = out +
      "[frame " +
      v.frame.to_string() +
      " @ " +
      v.ts_ms.to_string() +
      " ms] " +
      severity_of(v.kind) +
      " " +
      v.kind +
      ": " +
      v.detail +
      "\n"
  }
  if report.slow.length() > 0 {
    out = out + "slowest calls:\n"
    for c in report.slow {
      out = out +
        "  id " +
        c.id +
        " " +
        c.method_name +
        " (frame " +
        c.frame.to_string() +
        ") " +
        c.latency_ms.to_string() +
        " ms\n"
    }
  }
  out
}

///|
pub fn report_to_json(report : Report) -> String {
  let violations : Array[Value] = []
  for v in report.violations {
    violations.push(
      doc([
        ("kind", Str(v.kind)),
        ("severity", Str(severity_of(v.kind))),
        ("frame", Int(v.frame)),
        ("ts_ms", Double(v.ts_ms)),
        ("detail", Str(v.detail)),
      ]),
    )
  }
  let slow : Array[Value] = []
  for c in report.slow {
    slow.push(
      doc([
        ("id", Str(c.id)),
        ("method", Str(c.method_name)),
        ("frame", Int(c.frame)),
        ("latency_ms", Double(c.latency_ms)),
      ]),
    )
  }
  let (errors, warnings) = severity_counts(report)
  doc([
    ("frames", Int(report.frames)),
    ("errors", Int(errors)),
    ("latency_p50_ms", Double(report.latency_p50_ms)),
    ("latency_p95_ms", Double(report.latency_p95_ms)),
    ("warnings", Int(warnings)),
    ("requests", Int(report.requests)),
    ("responses", Int(report.responses)),
    ("notifications", Int(report.notifications)),
    ("violations", Arr(violations)),
    ("slow", Arr(slow)),
  ]).to_json()
}

///|
/// Markdown incident summary: headline counts by severity, a
/// violations table pinned to frames, and slowest calls.
pub fn report_to_markdown(report : Report) -> String {
  let (errors, warnings) = severity_counts(report)
  let mut out = "# WireLint incident summary\n\n"
  out = out +
    "- Frames: " +
    report.frames.to_string() +
    " (requests " +
    report.requests.to_string() +
    ", responses " +
    report.responses.to_string() +
    ", notifications " +
    report.notifications.to_string() +
    ")\n"
  out = out +
    "- Violations: " +
    report.violations.length().to_string() +
    " (" +
    errors.to_string() +
    " errors, " +
    warnings.to_string() +
    " warnings)\n" +
    "- Latency: p50 " +
    report.latency_p50_ms.to_string() +
    " ms, p95 " +
    report.latency_p95_ms.to_string() +
    " ms\n\n"
  if report.violations.length() == 0 {
    out = out + "No violations. Session is clean.\n"
  } else {
    out = out + "By kind:"
    for pair in kind_counts(report) {
      out = out + " " + pair.0 + " x" + pair.1.to_string() + ";"
    }
    out = out + "\n\n"
    out = out + "| Severity | Frame | Time (ms) | Kind | Detail |\n"
    out = out + "| --- | ---: | ---: | --- | --- |\n"
    for v in report.violations {
      out = out +
        "| " +
        severity_of(v.kind) +
        " | " +
        v.frame.to_string() +
        " | " +
        v.ts_ms.to_string() +
        " | " +
        v.kind +
        " | " +
        v.detail +
        " |\n"
    }
  }
  if report.slow.length() > 0 {
    out = out + "\n## Slowest calls\n\n"
    out = out + "| ID | Method | Frame | Latency (ms) |\n"
    out = out + "| --- | --- | ---: | ---: |\n"
    for c in report.slow {
      out = out +
        "| " +
        c.id +
        " | " +
        c.method_name +
        " | " +
        c.frame.to_string() +
        " | " +
        c.latency_ms.to_string() +
        " |\n"
    }
  }
  out
}
