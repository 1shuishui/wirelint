///|
fn kinds(report : @wirelint.Report) -> String {
  let mut out = ""
  for v in report.violations {
    if out.length() > 0 {
      out = out + ","
    }
    out = out + v.kind + "@" + v.frame.to_string()
  }
  out
}

///|
fn run(log : String, rules : String) -> @wirelint.Report {
  let (report, _, _) = @wirelint.analyze_jsonl(
    log,
    rules,
    @wirelint.default_config(),
  )
  report
}

///|
test "clean session has no violations" {
  let log =
    #|{"ts":0,"dir":"out","payload":{"jsonrpc":"2.0","id":1,"method":"auth"}}
    #|{"ts":50,"dir":"in","payload":{"jsonrpc":"2.0","id":1,"result":{"ok":true}}}
    #|{"ts":100,"dir":"out","payload":{"jsonrpc":"2.0","method":"ping"}}
  debug_inspect(kinds(run(log, "")), content="\"\"")
}

///|
test "orphan request pinned to its frame" {
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"auth"}}
    #|{"ts":50,"dir":"in","payload":{"id":1,"result":true}}
    #|{"ts":100,"dir":"out","payload":{"id":2,"method":"trade.place"}}
  debug_inspect(kinds(run(log, "")), content="\"orphan_request@3\"")
}

///|
test "duplicate response and response without request" {
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"auth"}}
    #|{"ts":50,"dir":"in","payload":{"id":1,"result":true}}
    #|{"ts":60,"dir":"in","payload":{"id":1,"result":true}}
    #|{"ts":70,"dir":"in","payload":{"id":9,"result":true}}
  debug_inspect(
    kinds(run(log, "")),
    content="\"duplicate_response@3,response_without_request@4\"",
  )
}

///|
test "duplicate in-flight request id" {
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"a"}}
    #|{"ts":10,"dir":"out","payload":{"id":1,"method":"b"}}
    #|{"ts":20,"dir":"in","payload":{"id":1,"result":true}}
  debug_inspect(kinds(run(log, "")), content="\"duplicate_request_id@2\"")
}

///|
test "timeout and slowest top N" {
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"slow"}}
    #|{"ts":10,"dir":"out","payload":{"id":2,"method":"fast"}}
    #|{"ts":110,"dir":"in","payload":{"id":2,"result":true}}
    #|{"ts":9000,"dir":"in","payload":{"id":1,"result":true}}
  let report = run(log, "")
  debug_inspect(kinds(report), content="\"timeout@4\"")
  debug_inspect(report.slow[0].method_name, content="\"slow\"")
  debug_inspect(report.slow[0].latency_ms, content="9000")
}

///|
test "heartbeat gap" {
  let log =
    #|{"ts":0,"dir":"out","payload":{"method":"ping"}}
    #|{"ts":10000,"dir":"out","payload":{"method":"ping"}}
    #|{"ts":60000,"dir":"out","payload":{"method":"ping"}}
  debug_inspect(kinds(run(log, "")), content="\"heartbeat_gap@3\"")
}

///|
test "require auth before business frames" {
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"trade.place"}}
    #|{"ts":10,"dir":"in","payload":{"id":1,"error":{"code":-32000}}}
    #|{"ts":20,"dir":"out","payload":{"id":2,"method":"auth"}}
    #|{"ts":30,"dir":"in","payload":{"id":2,"result":true}}
    #|{"ts":40,"dir":"out","payload":{"id":3,"method":"trade.place"}}
    #|{"ts":50,"dir":"in","payload":{"id":3,"result":true}}
  debug_inspect(
    kinds(run(log, "require auth before * dir=out")),
    content="\"require_before@1\"",
  )
}

///|
test "state machine illegal transition" {
  let rules =
    #|initial connected
    #|on auth from connected to authed
    #|on subscribe from authed to streaming
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"subscribe"}}
    #|{"ts":10,"dir":"in","payload":{"id":1,"error":{}}}
  debug_inspect(kinds(run(log, rules)), content="\"illegal_transition@1\"")
}

///|
test "seq gap duplicate regression and reset" {
  let rules = "seq params.seq monotonic dir=in reset_on reconnect"
  let log =
    #|{"ts":0,"dir":"in","payload":{"method":"tick","params":{"seq":1}}}
    #|{"ts":10,"dir":"in","payload":{"method":"tick","params":{"seq":2}}}
    #|{"ts":20,"dir":"in","payload":{"method":"tick","params":{"seq":5}}}
    #|{"ts":30,"dir":"in","payload":{"method":"tick","params":{"seq":5}}}
    #|{"ts":40,"dir":"in","payload":{"method":"tick","params":{"seq":3}}}
    #|{"ts":50,"dir":"out","payload":{"method":"reconnect"}}
    #|{"ts":60,"dir":"in","payload":{"method":"tick","params":{"seq":1}}}
  debug_inspect(
    kinds(run(log, rules)),
    content="\"seq_gap@3,seq_duplicate@4,seq_regression@5\"",
  )
}

///|
test "batch frames and string payloads and aliases" {
  let log =
    #|{"timestamp":0,"direction":"send","data":"{\"id\":1,\"method\":\"auth\"}"}
    #|{"timestamp":10,"direction":"recv","data":[{"id":1,"result":true},{"method":"notice"}]}
  let report = run(log, "")
  debug_inspect(kinds(report), content="\"\"")
  debug_inspect(report.notifications, content="1")
}

///|
test "invalid frame and timestamp regression and parse issue" {
  let log =
    #|{"ts":100,"dir":"out","payload":{"hello":"world"}}
    #|not json
    #|{"ts":50,"dir":"out","payload":{"method":"ping"}}
  let (report, issues, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  debug_inspect(
    kinds(report),
    content="\"invalid_frame@1,timestamp_regression@2\"",
  )
  debug_inspect(issues.length(), content="1")
}

///|
test "rule parse errors reported" {
  let (_, errors) = @wirelint.parse_rules("frobnicate x\nrequire auth")
  debug_inspect(errors.length(), content="2")
}

///|
test "report json and text render" {
  let log = "{\"ts\":0,\"dir\":\"out\",\"payload\":{\"id\":1,\"method\":\"a\"}}"
  let report = run(log, "")
  let json = @wirelint.report_to_json(report)
  debug_inspect(json.contains("orphan_request"), content="true")
  let text = @wirelint.report_to_text(report)
  debug_inspect(text.contains("[frame 1"), content="true")
}

///|
test "severity grading and markdown summary" {
  debug_inspect(@wirelint.severity_of("orphan_request"), content="\"error\"")
  debug_inspect(@wirelint.severity_of("timeout"), content="\"warning\"")
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"auth"}}
    #|{"ts":9000,"dir":"in","payload":{"id":1,"result":true}}
    #|{"ts":9100,"dir":"out","payload":{"id":2,"method":"query"}}
  let (report, _, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  let (errors, warnings) = @wirelint.severity_counts(report)
  debug_inspect(errors, content="1")
  debug_inspect(warnings, content="1")
  debug_inspect(@wirelint.exit_code(report), content="1")
  let md = @wirelint.report_to_markdown(report)
  debug_inspect(md.contains("# WireLint incident summary"), content="true")
  debug_inspect(md.contains("1 errors, 1 warnings"), content="true")
  debug_inspect(md.contains("| error | 3 |"), content="true")
  debug_inspect(md.contains("orphan_request"), content="true")
  let clean_log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"auth"}}
    #|{"ts":10,"dir":"in","payload":{"id":1,"result":true}}
  let (clean, _, _) = @wirelint.analyze_jsonl(
    clean_log,
    "",
    @wirelint.default_config(),
  )
  debug_inspect(@wirelint.exit_code(clean), content="0")
  debug_inspect(
    @wirelint.report_to_markdown(clean).contains("No violations"),
    content="true",
  )
}

///|
/// Deterministic LCG for property tests (no external deps).
fn lcg_next(state : Int32) -> Int32 {
  (state * 1103515245 + 12345) & 0x7fffffff
}

///|
test "property: random streams keep report invariants" {
  let mut state = 42
  for trial = 0; trial < 200; trial = trial + 1 {
    state = lcg_next(state)
    let n = state % 30
    let mut log = ""
    let mut ts = 0
    for i = 0; i < n; i = i + 1 {
      state = lcg_next(state)
      ts = ts + state % 2000
      let id = state % 5 + 1
      let dir = if state % 3 == 0 { "in" } else { "out" }
      let payload = if state % 4 == 0 {
        "{\"id\":" + id.to_string() + ",\"result\":true}"
      } else if state % 4 == 1 {
        "{\"method\":\"ping\"}"
      } else {
        "{\"id\":" + id.to_string() + ",\"method\":\"m" + id.to_string() + "\"}"
      }
      log = log +
        "{\"ts\":" +
        ts.to_string() +
        ",\"dir\":\"" +
        dir +
        "\",\"payload\":" +
        payload +
        "}\n"
    }
    let (report, _, _) = @wirelint.analyze_jsonl(
      log,
      "",
      @wirelint.default_config(),
    )
    // frame numbers legal and sorted along the timeline
    let mut prev_frame = 0
    for v in report.violations {
      debug_inspect(v.frame >= 1 && v.frame <= report.frames, content="true")
      debug_inspect(v.frame >= prev_frame, content="true")
      prev_frame = v.frame
    }
    // severity aggregation is exhaustive
    let (errors, warnings) = @wirelint.severity_counts(report)
    debug_inspect(
      errors + warnings == report.violations.length(),
      content="true",
    )
    // exit code agrees with violation presence
    debug_inspect(
      @wirelint.exit_code(report) ==
      (if report.violations.length() > 0 { 1 } else { 0 }),
      content="true",
    )
    // markdown renders for every random report
    debug_inspect(
      @wirelint.report_to_markdown(report).contains("WireLint"),
      content="true",
    )
  }
}

///|
test "property: fully answered streams have no orphans" {
  let mut state = 7
  for trial = 0; trial < 100; trial = trial + 1 {
    state = lcg_next(state)
    let n = state % 20 + 1
    let mut log = ""
    for i = 1; i <= n; i = i + 1 {
      let ts = i * 100
      log = log +
        "{\"ts\":" +
        ts.to_string() +
        ",\"dir\":\"out\",\"payload\":{\"id\":" +
        i.to_string() +
        ",\"method\":\"m\"}}\n" +
        "{\"ts\":" +
        (ts + 10).to_string() +
        ",\"dir\":\"in\",\"payload\":{\"id\":" +
        i.to_string() +
        ",\"result\":true}}\n"
    }
    let (report, _, _) = @wirelint.analyze_jsonl(
      log,
      "",
      @wirelint.default_config(),
    )
    debug_inspect(report.violations.length(), content="0")
    debug_inspect(@wirelint.exit_code(report), content="0")
  }
}

///|
test "iso8601 timestamps in real logs" {
  // 2026-01-01T00:00:00Z == 1767225600000 epoch ms
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00Z").unwrap(),
    content="1767225600000",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T08:00:00.500+08:00").unwrap(),
    content="1767225600500",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("not a date") is None,
    content="true",
  )
  let log =
    #|{"timestamp":"2026-01-01T00:00:00Z","dir":"out","payload":{"id":1,"method":"auth"}}
    #|{"timestamp":"2026-01-01T00:00:09Z","dir":"in","payload":{"id":1,"result":true}}
  let (report, _, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  // 9s latency exceeds the 5s default timeout
  debug_inspect(report.violations.length(), content="1")
  debug_inspect(report.violations[0].kind, content="\"timeout\"")
}

///|
test "max_gap rule catches stalled push stream" {
  let log =
    #|{"ts":0,"dir":"in","payload":{"method":"tick","params":{"seq":1}}}
    #|{"ts":1000,"dir":"in","payload":{"method":"tick","params":{"seq":2}}}
    #|{"ts":9000,"dir":"in","payload":{"method":"tick","params":{"seq":3}}}
  let (report, _, errors) = @wirelint.analyze_jsonl(
    log,
    "max_gap tick 5000 dir=in",
    @wirelint.default_config(),
  )
  debug_inspect(errors.length(), content="0")
  debug_inspect(report.violations.length(), content="1")
  debug_inspect(report.violations[0].kind, content="\"max_gap_exceeded\"")
  debug_inspect(report.violations[0].frame, content="3")
  debug_inspect(
    @wirelint.severity_of("max_gap_exceeded"),
    content="\"warning\"",
  )
  let (_, _, bad) = @wirelint.analyze_jsonl(
    log,
    "max_gap tick",
    @wirelint.default_config(),
  )
  debug_inspect(bad.length(), content="1")
}

///|
test "kind counts aggregate violations" {
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"a"}}
    #|{"ts":10,"dir":"out","payload":{"id":2,"method":"b"}}
    #|{"ts":20,"dir":"in","payload":{"id":9,"result":true}}
  let (report, _, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  let counts = @wirelint.kind_counts(report)
  debug_inspect(counts.length(), content="2")
  debug_inspect(counts[0].0, content="\"orphan_request\"")
  debug_inspect(counts[0].1, content="2")
  debug_inspect(
    @wirelint.report_to_text(report).contains("orphan_request=2"),
    content="true",
  )
  debug_inspect(
    @wirelint.report_to_markdown(report).contains("orphan_request x2"),
    content="true",
  )
}

///|
test "epoch seconds timestamps auto-scale to ms" {
  let log =
    #|{"ts":1767225600.0,"dir":"out","payload":{"id":1,"method":"auth"}}
    #|{"ts":1767225609.5,"dir":"in","payload":{"id":1,"result":true}}
  let (report, _, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  // 9.5s latency > 5s timeout, only visible after scaling
  debug_inspect(report.violations.length(), content="1")
  debug_inspect(report.violations[0].kind, content="\"timeout\"")
  // relative small timestamps stay as-is
  let rel =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"auth"}}
    #|{"ts":100,"dir":"in","payload":{"id":1,"result":true}}
  let (rel_report, _, _) = @wirelint.analyze_jsonl(
    rel,
    "",
    @wirelint.default_config(),
  )
  debug_inspect(rel_report.violations.length(), content="0")
}

///|
test "null id is an invalid frame" {
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":null,"method":"auth"}}
    #|{"ts":10,"dir":"in","payload":{"id":null,"result":true}}
    #|{"ts":20,"dir":"out","payload":{"id":1,"method":"auth"}}
    #|{"ts":30,"dir":"in","payload":{"id":1,"result":true}}
  let (report, _, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  debug_inspect(report.violations.length(), content="2")
  debug_inspect(report.violations[0].kind, content="\"invalid_frame\"")
  debug_inspect(report.violations[1].kind, content="\"invalid_frame\"")
}

///|
test "latency percentiles in report" {
  let mut log = ""
  for i = 1; i <= 20; i = i + 1 {
    log = log +
      "{\"ts\":0,\"dir\":\"out\",\"payload\":{\"id\":" +
      i.to_string() +
      ",\"method\":\"m\"}}\n" +
      "{\"ts\":" +
      (i * 100).to_string() +
      ",\"dir\":\"in\",\"payload\":{\"id\":" +
      i.to_string() +
      ",\"result\":true}}\n"
  }
  let (report, _, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  // latencies 100..2000 step 100
  debug_inspect(report.latency_p50_ms, content="1100")
  debug_inspect(report.latency_p95_ms, content="2000")
  debug_inspect(
    @wirelint.report_to_markdown(report).contains("p95 2000"),
    content="true",
  )
}
