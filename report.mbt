///|
/// Report rendering: human text along the timeline, and JSON
/// for tooling / web UI.

///|
pub fn report_to_text(report : Report) -> String {
  let mut out = "MoonWireCheck report\n"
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
    "\n"
  if report.violations.length() == 0 {
    out = out + "no violations\n"
  }
  for v in report.violations {
    out = out +
      "[frame " +
      v.frame.to_string() +
      " @ " +
      v.ts_ms.to_string() +
      " ms] " +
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
  doc([
    ("frames", Int(report.frames)),
    ("requests", Int(report.requests)),
    ("responses", Int(report.responses)),
    ("notifications", Int(report.notifications)),
    ("violations", Arr(violations)),
    ("slow", Arr(slow)),
  ]).to_json()
}
