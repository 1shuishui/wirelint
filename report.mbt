///|
/// Report rendering: human text along the timeline, JSON for
/// tooling / web UI, and Markdown incident summaries.

///|
fn write_md_cell(text : String, buf : StringBuilder) -> Unit {
  for c in text {
    if c == '|' {
      buf.write_string("\\|")
    } else if c == '\n' || c == '\r' {
      buf.write_char(' ')
    } else {
      buf.write_char(c)
    }
  }
}

///|
pub fn report_to_text(report : Report) -> String {
  let (errors, warnings) = severity_counts(report)
  let buf = StringBuilder()
  buf.write_string("WireLint report\n")
  buf.write_string("frames=")
  buf.write_string(report.frames.to_string())
  buf.write_string(" requests=")
  buf.write_string(report.requests.to_string())
  buf.write_string(" responses=")
  buf.write_string(report.responses.to_string())
  buf.write_string(" error_responses=")
  buf.write_string(report.error_responses.to_string())
  buf.write_string(" notifications=")
  buf.write_string(report.notifications.to_string())
  buf.write_string(" violations=")
  buf.write_string(report.violations.length().to_string())
  buf.write_string(" errors=")
  buf.write_string(errors.to_string())
  buf.write_string(" warnings=")
  buf.write_string(warnings.to_string())
  buf.write_char('\n')
  if report.latency.count > 0 {
    let l = report.latency
    buf.write_string("latency (ms): count=")
    buf.write_string(l.count.to_string())
    buf.write_string(" min=")
    buf.write_string(l.min_ms.to_string())
    buf.write_string(" avg=")
    buf.write_string(l.avg_ms.to_string())
    buf.write_string(" p50=")
    buf.write_string(l.p50_ms.to_string())
    buf.write_string(" p95=")
    buf.write_string(l.p95_ms.to_string())
    buf.write_string(" p99=")
    buf.write_string(l.p99_ms.to_string())
    buf.write_string(" max=")
    buf.write_string(l.max_ms.to_string())
    buf.write_char('\n')
  }
  if report.violations.length() == 0 {
    buf.write_string("no violations\n")
  } else {
    buf.write_string("by kind:")
    for pair in kind_counts(report) {
      buf.write_char(' ')
      buf.write_string(pair.0)
      buf.write_char('=')
      buf.write_string(pair.1.to_string())
    }
    buf.write_char('\n')
  }
  for v in report.violations {
    buf.write_string("[frame ")
    buf.write_string(v.frame.to_string())
    buf.write_string(" @ ")
    buf.write_string(v.ts_ms.to_string())
    buf.write_string(" ms] ")
    buf.write_string(severity_of(v.kind))
    buf.write_char(' ')
    buf.write_string(v.kind)
    if v.id != "" {
      buf.write_string(" [id " + v.id + "]")
    }
    buf.write_string(": ")
    buf.write_string(v.detail)
    buf.write_char('\n')
  }
  if report.slow.length() > 0 {
    buf.write_string("slowest calls:\n")
    for c in report.slow {
      buf.write_string("  id ")
      buf.write_string(c.id)
      buf.write_char(' ')
      buf.write_string(c.method_name)
      buf.write_string(" (frame ")
      buf.write_string(c.frame.to_string())
      buf.write_string(") ")
      buf.write_string(c.latency_ms.to_string())
      buf.write_string(" ms\n")
    }
  }
  buf.to_string()
}

///|
pub fn report_to_json(report : Report) -> String {
  report_value(report).to_json()
}

///|
pub fn report_value(report : Report) -> Value {
  let violations : Array[Value] = []
  for v in report.violations {
    violations.push(
      doc([
        ("kind", Str(v.kind)),
        ("severity", Str(severity_of(v.kind))),
        ("frame", Int(v.frame)),
        ("id", if v.id == "" { Null } else { parse_json(v.id).unwrap_or(Null) }),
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
  let l = report.latency
  let latency = doc([
    ("count", Int(l.count)),
    ("min_ms", Double(l.min_ms)),
    ("avg_ms", Double(l.avg_ms)),
    ("p50_ms", Double(l.p50_ms)),
    ("p95_ms", Double(l.p95_ms)),
    ("p99_ms", Double(l.p99_ms)),
    ("max_ms", Double(l.max_ms)),
  ])
  let (errors, warnings) = severity_counts(report)
  doc([
    ("frames", Int(report.frames)),
    ("errors", Int(errors)),
    ("warnings", Int(warnings)),
    ("requests", Int(report.requests)),
    ("responses", Int(report.responses)),
    ("error_responses", Int(report.error_responses)),
    ("notifications", Int(report.notifications)),
    ("latency", latency),
    ("violations", Arr(violations)),
    ("slow", Arr(slow)),
  ])
}

///|
/// Markdown incident summary: headline counts by severity,
/// latency distribution, a violations table pinned to frames,
/// and slowest calls.
pub fn report_to_markdown(report : Report) -> String {
  let (errors, warnings) = severity_counts(report)
  let buf = StringBuilder()
  buf.write_string("# WireLint incident summary\n\n")
  buf.write_string("- Frames: ")
  buf.write_string(report.frames.to_string())
  buf.write_string(" (requests ")
  buf.write_string(report.requests.to_string())
  buf.write_string(", responses ")
  buf.write_string(report.responses.to_string())
  if report.error_responses > 0 {
    buf.write_string(" [")
    buf.write_string(report.error_responses.to_string())
    buf.write_string(" errors]")
  }
  buf.write_string(", notifications ")
  buf.write_string(report.notifications.to_string())
  buf.write_string(")\n")
  buf.write_string("- Violations: ")
  buf.write_string(report.violations.length().to_string())
  buf.write_string(" (")
  buf.write_string(errors.to_string())
  buf.write_string(" errors, ")
  buf.write_string(warnings.to_string())
  buf.write_string(" warnings)\n")
  if report.latency.count > 0 {
    let l = report.latency
    buf.write_string("- Latency (ms, n=")
    buf.write_string(l.count.to_string())
    buf.write_string("): min ")
    buf.write_string(l.min_ms.to_string())
    buf.write_string(", avg ")
    buf.write_string(l.avg_ms.to_string())
    buf.write_string(", p50 ")
    buf.write_string(l.p50_ms.to_string())
    buf.write_string(", p95 ")
    buf.write_string(l.p95_ms.to_string())
    buf.write_string(", p99 ")
    buf.write_string(l.p99_ms.to_string())
    buf.write_string(", max ")
    buf.write_string(l.max_ms.to_string())
    buf.write_char('\n')
  }
  buf.write_char('\n')
  if report.violations.length() == 0 {
    buf.write_string("No violations. Session is clean.\n")
  } else {
    buf.write_string("By kind:")
    for pair in kind_counts(report) {
      buf.write_char(' ')
      buf.write_string(pair.0)
      buf.write_string(" x")
      buf.write_string(pair.1.to_string())
      buf.write_char(';')
    }
    buf.write_string("\n\n")
    buf.write_string("| Severity | Frame | Time (ms) | ID | Kind | Detail |\n")
    buf.write_string("| --- | ---: | ---: | --- | --- | --- |\n")
    for v in report.violations {
      buf.write_string("| ")
      buf.write_string(severity_of(v.kind))
      buf.write_string(" | ")
      buf.write_string(v.frame.to_string())
      buf.write_string(" | ")
      buf.write_string(v.ts_ms.to_string())
      buf.write_string(" | ")
      write_md_cell(v.id, buf)
      buf.write_string(" | ")
      write_md_cell(v.kind, buf)
      buf.write_string(" | ")
      write_md_cell(v.detail, buf)
      buf.write_string(" |\n")
    }
  }
  if report.slow.length() > 0 {
    buf.write_string("\n## Slowest calls\n\n")
    buf.write_string("| ID | Method | Frame | Latency (ms) |\n")
    buf.write_string("| --- | --- | ---: | ---: |\n")
    for c in report.slow {
      buf.write_string("| ")
      write_md_cell(c.id, buf)
      buf.write_string(" | ")
      write_md_cell(c.method_name, buf)
      buf.write_string(" | ")
      buf.write_string(c.frame.to_string())
      buf.write_string(" | ")
      buf.write_string(c.latency_ms.to_string())
      buf.write_string(" |\n")
    }
  }
  buf.to_string()
}
