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
test "WebSocket control frames do not enter RPC rules or counts" {
  let log =
    #|{"ts":0,"dir":"out","type":"Ping"}
    #|{"ts":1,"dir":"in","type":"ping"}
    #|{"ts":2,"dir":"out","type":"pong"}
    #|{"ts":30000,"dir":"in","type":"pong"}
    #|{"ts":30001,"type":"close"}
    #|{"ts":30002,"type":"disconnect"}
  let report = run(log, "require auth before *")
  debug_inspect(kinds(report), content="\"\"")
  debug_inspect(report.notifications, content="0")
  debug_inspect(report.frames, content="6")
}

///|
test "timeout uses opposite direction and original source lines" {
  let log =
    #|broken
    #|
    #|{"ts":0,"dir":"out","type":"ping"}
    #|{"ts":1,"dir":"out","type":"pong"}
    #|{"ts":30001,"type":"disconnect"}
    #|{"ts":30002,"payload":{"method":"tick"}}
  let report = run(log, "")
  debug_inspect(
    kinds(report),
    content="\"pong_timeout@3,abnormal_disconnect@5,data_after_close@6\"",
  )
  debug_inspect(@wirelint.severity_counts(report), content="(2, 1)")
  let abnormal =
    #|{"ts":10,"type":"close","payload":{"code":1006}}
  debug_inspect(kinds(run(abnormal, "")), content="\"abnormal_disconnect@1\"")
  debug_inspect(kinds(run("{\"ts\":0,\"type\":\"ping\"}", "")), content="\"\"")
}

///|
test "QuickCheck: paired calls preserve direction and source lines" {
  @quickcheck.check((directions : Array[Bool]) => {
    let log = StringBuilder()
    for outgoing in directions {
      let (src, dst) = if outgoing { ("out", "in") } else { ("in", "out") }
      log.write_string("{\"dir\":\"\{src}\",\"id\":1,\"method\":\"m\"}\n\n")
      log.write_string("{\"dir\":\"\{dst}\",\"id\":1,\"result\":null}\n")
    }
    let report = run(log.to_string(), "")
    report.violations.length() == 0 &&
    report.latency.count == directions.length()
  })
}

///|
test "version rule covers batch responses and malformed methods cannot complete calls" {
  let log =
    #|{"dir":"out","jsonrpc":"2.0","method":"auth","id":1}
    #|{"dir":"in","payload":[{"id":1,"method":false,"result":true},{"id":1,"result":true}]}
  let report = run(log, "expect * jsonrpc == \"2.0\"")
  debug_inspect(report.responses, content="1")
  debug_inspect(
    kinds(report),
    content="\"invalid_frame@2,field_assertion_failed@2\"",
  )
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
    content="\"invalid_frame@1,timestamp_regression@3\"",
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
test "json parser handles epoch ms, unicode escapes, and rejects malformed input" {
  // 13-digit epoch ms must not overflow Int32
  let log =
    #|{"ts":1735689600000,"dir":"out","payload":{"jsonrpc":"2.0","id":1,"method":"auth"}}
    #|{"ts":1735689600150,"dir":"in","payload":{"jsonrpc":"2.0","id":1,"result":{"ok":true}}}
  let report = run(log, "")
  debug_inspect(report.violations.length(), content="0")
  debug_inspect(report.latency.min_ms, content="150")
  // Int32 boundaries & scientific notation with '+'
  debug_inspect(
    @wirelint.parse_json("2147483647").unwrap().as_double().unwrap(),
    content="2147483647",
  )
  debug_inspect(
    @wirelint.parse_json("-2147483648").unwrap().as_double().unwrap(),
    content="-2147483648",
  )
  debug_inspect(
    @wirelint.parse_json("1.5e+3").unwrap().as_double().unwrap(),
    content="1500",
  )
  debug_inspect(
    @wirelint.parse_json("2.5e-2").unwrap().as_double().unwrap(),
    content="0.025",
  )
  // Unicode escapes including BMP and surrogate pair
  let u = @wirelint.parse_json("\"\\u0041\\u4e2d\\uD83D\\uDE00\\/\\b\\f\"").unwrap()
  match u {
    Str(s) => {
      debug_inspect(s.contains("A中😀/"), content="true")
      // Round-trip control characters through to_json -> parse_json
      let rt = @wirelint.parse_json(u.to_json()).unwrap()
      debug_inspect(@wirelint.values_equal(u, rt), content="true")
    }
    _ => panic()
  }
  // Reject malformed JSON
  debug_inspect(@wirelint.parse_json("{a: 1}") is None, content="true")
  debug_inspect(@wirelint.parse_json("01") is None, content="true")
  debug_inspect(@wirelint.parse_json("1-2") is None, content="true")
  debug_inspect(@wirelint.parse_json("\"\\uD800\"") is None, content="true")
  debug_inspect(@wirelint.parse_json("\"\\uDC00\"") is None, content="true")
  debug_inspect(@wirelint.parse_json("[1,]") is None, content="true")
}

///|
test "iso8601 compact offset and invalid timestamp issue" {
  // Compact +0800 offset (no colon) matches +08:00
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T08:00:00.500+0800").unwrap(),
    content="1767225600500",
  )
  // Invalid offsets / trailing garbage rejected
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00+25:00") is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00Zextra") is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00.Z") is None,
    content="true",
  )
  // Unparseable timestamp string records a ParseIssue
  let log = "{\"ts\":\"not-a-date\",\"dir\":\"out\",\"payload\":{\"method\":\"ping\"}}"
  let (_, issues, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  debug_inspect(issues.length(), content="1")
  debug_inspect(issues[0].message.contains("invalid timestamp"), content="true")
}

///|
test "json-rpc 2.0 invalid edge cases and error_responses count" {
  let log =
    #|{"ts":0,"dir":"out","payload":[]}
    #|{"ts":10,"dir":"out","payload":{"id":1,"method":"a"}}
    #|{"ts":20,"dir":"in","payload":{"id":1,"result":1,"error":{"code":-1}}}
    #|{"ts":30,"dir":"out","payload":{"id":2,"method":"b","result":1}}
    #|{"ts":40,"dir":"out","payload":{"id":3,"method":"c"}}
    #|{"ts":50,"dir":"in","payload":{"id":3,"error":{"code":-32000,"message":"fail"}}}
  let report = run(log, "")
  debug_inspect(
    kinds(report),
    content="\"invalid_frame@1,orphan_request@2,invalid_frame@3,invalid_frame@4\"",
  )
  debug_inspect(report.error_responses, content="1")
  debug_inspect(
    @wirelint.report_to_json(report).contains("\"error_responses\":1"),
    content="true",
  )
}

///|
test "latency stats percentiles and graded CI exit_code_with" {
  // 10 completed calls with latencies 10, 20, ..., 90, 6000 (1 timeout warning, 0 errors)
  let buf = StringBuilder()
  for i = 1; i <= 10; i = i + 1 {
    let start = i * 10000
    let lat = if i == 10 { 6000 } else { i * 10 }
    buf.write_string("{\"ts\":")
    buf.write_string(start.to_string())
    buf.write_string(",\"dir\":\"out\",\"payload\":{\"id\":")
    buf.write_string(i.to_string())
    buf.write_string(",\"method\":\"m\"}}\n")
    buf.write_string("{\"ts\":")
    buf.write_string((start + lat).to_string())
    buf.write_string(",\"dir\":\"in\",\"payload\":{\"id\":")
    buf.write_string(i.to_string())
    buf.write_string(",\"result\":true}}\n")
  }
  let report = run(buf.to_string(), "")
  debug_inspect(report.latency.count, content="10")
  debug_inspect(report.latency.min_ms, content="10")
  debug_inspect(report.latency.p50_ms, content="50")
  debug_inspect(report.latency.p95_ms, content="6000")
  debug_inspect(report.latency.p99_ms, content="6000")
  debug_inspect(report.latency.max_ms, content="6000")
  // Only a timeout warning exists: Any -> 1, ErrorsOnly -> 0
  debug_inspect(@wirelint.exit_code(report), content="1")
  debug_inspect(
    @wirelint.exit_code_with(report, @wirelint.FailOn::Any),
    content="1",
  )
  debug_inspect(
    @wirelint.exit_code_with(report, @wirelint.FailOn::ErrorsOnly),
    content="0",
  )
  debug_inspect(
    @wirelint.report_to_text(report).contains("p50=50"),
    content="true",
  )
  debug_inspect(
    @wirelint.report_to_markdown(report).contains("p50 50"),
    content="true",
  )
}

///|
test "response-triggered transitions on_ok, on_error, require_ok, and wildcards" {
  let rules =
    #|initial connected
    #|on auth dir=out from connected to authing
    #|on_error auth from authing to connected
    #|on_ok auth from authing to authed
    #|require_ok auth before trade.* dir=out
    #|forbid trade.* in connected,authing dir=out
  // Attempt 1: auth fails -> returns to connected; trade.place fails both require_ok and forbid
  // Attempt 2: auth succeeds -> authed; trade.cancel succeeds
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"auth"}}
    #|{"ts":10,"dir":"in","payload":{"id":1,"error":{"code":-1,"message":"bad token"}}}
    #|{"ts":20,"dir":"out","payload":{"id":2,"method":"trade.place"}}
    #|{"ts":30,"dir":"in","payload":{"id":2,"error":{"code":-2}}}
    #|{"ts":40,"dir":"out","payload":{"id":3,"method":"auth"}}
    #|{"ts":50,"dir":"in","payload":{"id":3,"result":{"ok":true}}}
    #|{"ts":60,"dir":"out","payload":{"id":4,"method":"trade.cancel"}}
    #|{"ts":70,"dir":"in","payload":{"id":4,"result":{"ok":true}}}
  let (report, _, rule_errors) = @wirelint.analyze_jsonl(
    log,
    rules,
    @wirelint.default_config(),
  )
  debug_inspect(rule_errors.length(), content="0")
  debug_inspect(
    kinds(report),
    content="\"require_ok_before@3,forbidden_in_state@3\"",
  )
}

///|
test "expect field assertions, quoted values, and dir validation" {
  let rules =
    #|expect * jsonrpc == "2.0"
    #|expect auth params.token exists dir=out
    #|expect trade.* params.side != "invalid side" dir=out
  let log =
    #|{"ts":0,"dir":"out","payload":{"jsonrpc":"1.0","id":1,"method":"auth","params":{}}}
    #|{"ts":10,"dir":"in","payload":{"jsonrpc":"2.0","id":1,"result":true}}
    #|{"ts":20,"dir":"out","payload":{"jsonrpc":"2.0","id":2,"method":"trade.place","params":{"side":"invalid side"}}}
    #|{"ts":30,"dir":"in","payload":{"jsonrpc":"2.0","id":2,"result":true}}
  let (report, _, rule_errors) = @wirelint.analyze_jsonl(
    log,
    rules,
    @wirelint.default_config(),
  )
  debug_inspect(rule_errors.length(), content="0")
  debug_inspect(
    kinds(report),
    content="\"field_assertion_failed@1,field_assertion_failed@1,field_assertion_failed@3\"",
  )
  // Malformed dir= option should report a rule parse error
  let (_, bad_dir_errors) = @wirelint.parse_rules("forbid x in s dir=outbound")
  debug_inspect(bad_dir_errors.length(), content="1")
}

///|
test "batch frame seq monotonicity and reset_on" {
  let rules = "seq params.seq monotonic dir=in reset_on reconnect"
  let log =
    #|{"ts":0,"dir":"in","payload":[{"method":"tick","params":{"seq":1}},{"method":"tick","params":{"seq":2}},{"method":"tick","params":{"seq":4}}]}
    #|{"ts":10,"dir":"in","payload":[{"method":"reconnect"},{"method":"tick","params":{"seq":1}},{"method":"tick","params":{"seq":2}}]}
  let report = run(log, rules)
  debug_inspect(kinds(report), content="\"seq_gap@1\"")
}

///|
test "markdown report escapes pipe characters in details" {
  let log = "{\"ts\":0,\"dir\":\"out\",\"payload\":{\"id\":\"a|b\",\"method\":\"m|n\"}}"
  let report = run(log, "")
  let md = @wirelint.report_to_markdown(report)
  debug_inspect(md.contains("a\\|b"), content="true")
  debug_inspect(md.contains("m\\|n"), content="true")
}

///|
test "scale: 2000-frame stream analyzes cleanly in O(n)" {
  let buf = StringBuilder()
  for i = 1; i <= 1000; i = i + 1 {
    let ts = i * 20
    buf.write_string("{\"ts\":")
    buf.write_string(ts.to_string())
    buf.write_string(
      ",\"dir\":\"out\",\"payload\":{\"jsonrpc\":\"2.0\",\"id\":",
    )
    buf.write_string(i.to_string())
    buf.write_string(",\"method\":\"ping.req\"}}\n")
    buf.write_string("{\"ts\":")
    buf.write_string((ts + 5).to_string())
    buf.write_string(",\"dir\":\"in\",\"payload\":{\"jsonrpc\":\"2.0\",\"id\":")
    buf.write_string(i.to_string())
    buf.write_string(",\"result\":{\"seq\":")
    buf.write_string(i.to_string())
    buf.write_string("}}}\n")
  }
  let rules =
    #|expect * jsonrpc == "2.0"
    #|seq result.seq monotonic dir=in
  let (report, issues, rule_errors) = @wirelint.analyze_jsonl(
    buf.to_string(),
    rules,
    @wirelint.default_config(),
  )
  debug_inspect(issues.length(), content="0")
  debug_inspect(rule_errors.length(), content="0")
  debug_inspect(report.frames, content="2000")
  debug_inspect(report.requests, content="1000")
  debug_inspect(report.responses, content="1000")
  debug_inspect(report.violations.length(), content="0")
  debug_inspect(report.latency.count, content="1000")
  debug_inspect(report.latency.p99_ms, content="5")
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
  debug_inspect(report.latency.p50_ms, content="9500")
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
test "strict validation isolates bad batch elements from pairing and rules" {
  let log =
    #|{"ts":1,"dir":"out","payload":[{"jsonrpc":"2.0","id":0,"method":"auth"},{"method":"ping"},{"jsonrpc":"1.0","method":"hello"},{"jsonrpc":"2.0","method":"x","params":false}]}
    #|{"ts":2,"dir":"in","payload":[{"jsonrpc":"2.0","id":0,"error":"oops"},{"jsonrpc":"2.0","id":0,"error":{"code":1.1,"message":"bad"}},{"jsonrpc":"2.0","id":0,"error":{"code":-1}},{"jsonrpc":"2.0","id":0,"result":null,"error":{}}]}
    #|{"ts":3,"dir":"out","payload":{"jsonrpc":"2.0","id":"0","method":"trade"}}
    #|{"ts":4,"dir":"in","payload":[{"jsonrpc":"2.0","id":0,"result":{}},{"jsonrpc":"2.0","id":"0","result":null}]}
    #|{"ts":5,"dir":"in","payload":{"jsonrpc":"2.0","id":null,"error":{"code":-32700,"message":"Parse error"}}}
  let (report, issues, errors) = @wirelint.analyze_jsonl(
    log,
    "require_ok auth before trade",
    @wirelint.default_config(),
    strict_rpc=true,
  )
  assert_true(issues.is_empty() && errors.is_empty())
  assert_eq(report.latency.count, 2)
  assert_eq(report.error_responses, 1)
  assert_eq(report.notifications, 0)
  assert_eq(report.violations.length(), 8)
  for i in 0..<7 {
    assert_eq(report.violations[i].kind, "invalid_frame")
  }
  assert_eq(report.violations[7].kind, "require_ok_before")
  assert_eq(report.violations[7].id, "\"0\"")
  let json = @wirelint.report_value(report)
  guard json.get_field("violations") is Some(Arr(entries)) else {
    fail("missing violations")
  }
  assert_true(entries[3].get_field("id") is Some(Int(0)))
  assert_true(entries[7].get_field("id") is Some(Str("0")))
  assert_true(@wirelint.report_to_text(report).contains("[id \"0\"]"))
  assert_true(
    @wirelint.report_to_markdown(report).contains("| \"0\" | require_ok_before"),
  )
}

///|
test "JSON state machine handles failed auth, retry, success and wrong states" {
  let config =
    #|{
    #| "initial":"connected",
    #| "transitions":[
    #|   {"method":"auth","from":"connected","to":"pending","dir":"out"},
    #|   {"event":"on_error","method":"auth","from":"pending","to":"connected"},
    #|   {"event":"on_ok","method":"auth","from":"pending","to":"ready"},
    #|   {"method":"trade.*","from":"ready","to":"ready"}
    #| ],
    #| "rules":["require_ok auth before trade.* dir=out"]
    #|}
  let log =
    #|{"dir":"out","jsonrpc":"2.0","method":"auth","id":1}
    #|{"dir":"in","jsonrpc":"2.0","id":1,"error":{"code":-1,"message":"denied"}}
    #|{"dir":"out","jsonrpc":"2.0","method":"trade.place"}
    #|{"dir":"out","jsonrpc":"2.0","method":"auth","id":2}
    #|{"dir":"in","jsonrpc":"2.0","id":2,"result":true}
    #|{"dir":"out","jsonrpc":"2.0","method":"trade.place"}
  let (report, _, errors) = @wirelint.analyze_jsonl(
    log,
    config,
    @wirelint.default_config(),
    strict_rpc=true,
  )
  assert_true(errors.is_empty())
  assert_eq(kinds(report), "require_ok_before@3,illegal_transition@3")
  for
    invalid in [
      "{", "{}", "{\"unknown\":true}", "{\"transitions\":[{}]}", "{\"transitions\":[{\"from\":\"a\",\"to\":\"b\",\"method\":\"auth\",\"dir\":\"wrong\"}]}",
      "{\"rules\":[\"initial forged\",42]}", "{\"rules\":[],\"rules\":[]}",
    ] {
    let (_, errors) = @wirelint.parse_rules(invalid)
    assert_false(errors.is_empty())
  }
}

///|
test "heartbeat directions, control events and error budgets" {
  let log =
    #|{"ts":0,"type":"ping","dir":"out"}
    #|{"ts":1,"type":"pong","dir":"in"}
    #|{"ts":2,"type":"ping","dir":"in"}
    #|{"ts":3,"type":"pong","dir":"out"}
    #|{"ts":40000,"type":"ping","dir":"out"}
    #|{"ts":40001,"type":"pong","dir":"in"}
    #|{"ts":40002,"type":"close","code":1006,"payload":{}}
    #|{"ts":40003,"type":"ping"}
  let report = run(log, "")
  assert_eq(
    kinds(report),
    "heartbeat_gap@5,heartbeat_gap@6,abnormal_disconnect@7,data_after_close@8",
  )
  assert_eq(@wirelint.exit_code_with(report, Any, max_violations=4), 0)
  assert_eq(@wirelint.exit_code_with(report, Any, max_violations=3), 1)
  assert_eq(@wirelint.exit_code_with(report, ErrorsOnly, max_violations=2), 0)
  assert_eq(@wirelint.exit_code_with(report, ErrorsOnly, max_violations=1), 1)
}

///|
test "QuickCheck: malformed replies never consume strict requests" {
  @quickcheck.check((ids : Array[Int32]) => {
    let buf = StringBuilder()
    for id in ids {
      buf.write_string(
        "{\"dir\":\"out\",\"jsonrpc\":\"2.0\",\"id\":\{id},\"method\":\"lookup\"}\n",
      )
      buf.write_string(
        "{\"dir\":\"in\",\"jsonrpc\":\"2.0\",\"id\":\{id},\"error\":false}\n",
      )
      buf.write_string(
        "{\"dir\":\"in\",\"jsonrpc\":\"2.0\",\"id\":\{id},\"result\":null}\n",
      )
    }
    let (report, _, _) = @wirelint.analyze_jsonl(
      buf.to_string(),
      "",
      @wirelint.default_config(),
      strict_rpc=true,
    )
    report.latency.count == ids.length() &&
    report.violations.length() == ids.length() &&
    report.violations
    .iter()
    .all(v => v.kind == "invalid_frame" && v.frame % 3 == 2)
  })
}

///|
test "strict mixed batch rejects ambiguous ids and accepts structured parameters" {
  let log =
    #|{"type":"text","payload":[[],null,{"jsonrpc":"2.0","method":"a","method":"b"},{"jsonrpc":"2.0","method":"x","id":9007199254740993},{"jsonrpc":"2.0","method":"x","id":false},{"jsonrpc":"2.0","method":42},{"jsonrpc":"2.0","method":"list","params":[]},{"jsonrpc":"2.0","method":"named","params":{}}]}
  let (report, _, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
    strict_rpc=true,
  )
  assert_eq(report.notifications, 2)
  assert_eq(report.violations.length(), 6)
  assert_true(
    report.violations.iter().all(v => v.frame == 1 && v.kind == "invalid_frame"),
  )
  let (frames, _) = @wirelint.parse_jsonl(log)
  assert_eq(@wirelint.classify(frames[0].payload).length(), 8)
}

///|
test "mixed line endings and extreme timestamps leave a valid JSON report" {
  let log = "{\"ts\":-1e308,\"id\":1,\"method\":\"t\"}\r\n\r{\"ts\":1e308,\"dir\":\"in\",\"id\":1,\"result\":null}\n{\"method\":\"orphan\",\"id\":2}"
  let (report, issues, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  assert_eq(issues.length(), 2)
  assert_eq(issues[1].line, 3)
  assert_eq(report.latency.count, 1)
  assert_eq(kinds(report), "orphan_request@4")
  assert_true(@wirelint.parse_json(@wirelint.report_to_json(report)) is Some(_))
  assert_true(@wirelint.parse_json("1e10000") is None)
  assert_true(@wirelint.parse_json("1e-10000") is Some(Double(0.0)))
}

///|
test "JSON configuration reports unknown, duplicate and unsupported transition keys" {
  let config =
    #|
    #|{"transitions":[{"typo":"auth"},{"method":"m","method":"n"},{"method":"m","from":"a","to":"b","event":"maybe"}]}
  let (rules, errors) = @wirelint.parse_rules(config)
  assert_true(rules.rules.is_empty())
  assert_eq(errors.length(), 3)
  assert_true(errors[2].contains("transitions[2]"))
}

///|
test "direction-like method names cannot satisfy an outgoing auth rule" {
  let log =
    #|{"dir":"in","method":"out|auth","id":3}
    #|{"dir":"out","result":true,"id":3}
    #|{"dir":"out","method":"trade"}
  let rules = "require auth before trade dir=out\nrequire_ok auth before trade dir=out"
  assert_eq(kinds(run(log, rules)), "require_before@3,require_ok_before@3")
}

///|
test "heartbeat list accepts pasted settings with blanks" {
  let methods = @wirelint.parse_heartbeat_methods(
    "ping,  beat ,\r\n, pong\n \t",
  )
  assert_eq(methods.join("|"), "ping|beat|pong")
  assert_true(@wirelint.parse_heartbeat_methods("").is_empty())
}

///|
test "incremental JSONL and array APIs agree on rules, batches and physical lines" {
  let log =
    #|{"dir":"out","payload":[{"id":1,"method":"auth"},{"jsonrpc":"2.0","method":"trade"}]}
    #|
    #|bad
    #|{"type":"ping","payload":{"jsonrpc":"2.0","method":"trade"}}
    #|{"dir":"out","jsonrpc":"2.0","id":2,"method":"auth"}
    #|{"dir":"in","jsonrpc":"2.0","id":2,"result":true}
    #|{"dir":"out","jsonrpc":"2.0","method":"trade"}
  let text = "require auth before trade\nrequire_ok auth before trade"
  let config = @wirelint.default_config()
  let (frames, _) = @wirelint.parse_jsonl(log)
  let (rules, _) = @wirelint.parse_rules(text)
  assert_true(@wirelint.apply_rules(frames, @wirelint.empty_rules()).is_empty())
  let issues = @wirelint.apply_rules(frames, rules, strict_rpc=true)
  assert_eq(issues.length(), 2)
  assert_true(issues.iter().all(v => v.frame == 1))
  assert_eq(@wirelint.apply_rules(frames, rules).length(), 1)
  for strict_rpc in [true, false] {
    let (stream, bad, _) = @wirelint.analyze_jsonl(
      log,
      text,
      config,
      strict_rpc~,
    )
    let array = @wirelint.analyze(frames, config, rules, strict_rpc~)
    assert_eq(bad.length(), 1)
    assert_eq(bad[0].line, 3)
    assert_eq(@wirelint.report_to_json(stream), @wirelint.report_to_json(array))
  }
}
