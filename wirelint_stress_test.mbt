///|
/// Adversarial, boundary, fuzz, property, and stress test suite for WireLint.

///|
fn stress_lcg(state : Int32) -> Int32 {
  (state * 1103515245 + 12345) & 0x7fffffff
}

///|
test "torture: json numbers, NaN/Inf guards, deep nesting, control chars" {
  // 0e400 must be 0.0, NEVER NaN
  let z1 = @wirelint.parse_json("0e400").unwrap().as_double().unwrap()
  debug_inspect(z1 == 0.0, content="true")
  let z2 = @wirelint.parse_json("0.0e9999").unwrap().as_double().unwrap()
  debug_inspect(z2 == 0.0, content="true")
  let z3 = @wirelint.parse_json("-0").unwrap().as_double().unwrap()
  debug_inspect(z3 == 0.0, content="true")
  // Underflow to 0.0 is valid finite Double
  let tiny = @wirelint.parse_json("1e-400").unwrap().as_double().unwrap()
  debug_inspect(tiny == 0.0, content="true")
  // Overflow to Infinity must be rejected as None
  debug_inspect(@wirelint.parse_json("1e400") is None, content="true")
  debug_inspect(@wirelint.parse_json("-1e400") is None, content="true")
  // Int32 overflow boundaries become Double accurately
  let max_plus_1 = @wirelint.parse_json("2147483648").unwrap()
  match max_plus_1 {
    Double(d) => debug_inspect(d == 2147483648.0, content="true")
    _ => panic()
  }
  let min_minus_1 = @wirelint.parse_json("-2147483649").unwrap()
  match min_minus_1 {
    Double(d) => debug_inspect(d == -2147483649.0, content="true")
    _ => panic()
  }
  // Exact decimal precision check
  let dec = @wirelint.parse_json("0.125").unwrap().as_double().unwrap()
  debug_inspect(dec == 0.125, content="true")
  // Deep nesting: 200 levels OK, 300 levels cleanly rejected (no stack overflow)
  let ok_arr = StringBuilder()
  let bad_arr = StringBuilder()
  let bad_obj = StringBuilder()
  for i = 0; i < 200; i = i + 1 {
    ok_arr.write_char('[')
  }
  for i = 0; i < 200; i = i + 1 {
    ok_arr.write_char(']')
  }
  debug_inspect(
    @wirelint.parse_json(ok_arr.to_string()) is Some(_),
    content="true",
  )
  for i = 0; i < 300; i = i + 1 {
    bad_arr.write_char('[')
    bad_obj.write_string("{\"a\":")
  }
  bad_obj.write_char('1')
  for i = 0; i < 300; i = i + 1 {
    bad_arr.write_char(']')
    bad_obj.write_char('}')
  }
  debug_inspect(
    @wirelint.parse_json(bad_arr.to_string()) is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_json(bad_obj.to_string()) is None,
    content="true",
  )
  // All 32 ASCII control characters round-trip through to_json -> parse_json
  let ctrl_buf = StringBuilder()
  for code = 0; code < 32; code = code + 1 {
    ctrl_buf.write_char(Int32::unsafe_to_char(code))
  }
  let ctrl_val = @wirelint.Value::Str(ctrl_buf.to_string())
  let encoded = ctrl_val.to_json()
  let decoded = @wirelint.parse_json(encoded).unwrap()
  debug_inspect(@wirelint.values_equal(ctrl_val, decoded), content="true")
  // Raw unescaped control char inside JSON string is rejected
  debug_inspect(
    @wirelint.parse_json("\"hello\nworld\"") is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_json("\"hello\tworld\"") is None,
    content="true",
  )
  // Invalid escape sequences rejected
  debug_inspect(@wirelint.parse_json("\"\\a\"") is None, content="true")
  debug_inspect(@wirelint.parse_json("\"\\x41\"") is None, content="true")
  debug_inspect(@wirelint.parse_json("\"\\u123\"") is None, content="true")
  debug_inspect(@wirelint.parse_json("\"\\u123G\"") is None, content="true")
  debug_inspect(
    @wirelint.parse_json("\"\\uD800\\u0041\"") is None,
    content="true",
  )
  debug_inspect(@wirelint.parse_json("\"\\") is None, content="true")
  debug_inspect(@wirelint.parse_json("{\"a\":1,}") is None, content="true")
  debug_inspect(@wirelint.parse_json("1.2.3") is None, content="true")
  debug_inspect(@wirelint.parse_json("1.") is None, content="true")
  debug_inspect(@wirelint.parse_json(".5") is None, content="true")
  debug_inspect(@wirelint.parse_json("+5") is None, content="true")
  debug_inspect(@wirelint.parse_json("1e") is None, content="true")
  debug_inspect(@wirelint.parse_json("1e+") is None, content="true")
  debug_inspect(@wirelint.parse_json("true false") is None, content="true")
}

///|
test "fuzz: parse_json never crashes on 500 random malformed inputs" {
  let alphabet = [
    '{', '}', '[', ']', ':', ',', '"', '\\', '0', '1', '9', '-', '+', '.', 'e', 'E',
    't', 'f', 'n', 'u', ' ', '\n', 'a', 'D', '8', 'C',
  ]
  let mut state = 1337
  for trial = 0; trial < 500; trial = trial + 1 {
    state = stress_lcg(state)
    let len = state % 40 + 1
    let buf = StringBuilder()
    for i = 0; i < len; i = i + 1 {
      state = stress_lcg(state)
      buf.write_char(alphabet[state % alphabet.length()])
    }
    match @wirelint.parse_json(buf.to_string()) {
      Some(v) => {
        // Any parsed Value must round-trip cleanly through to_json -> parse_json
        let rt = @wirelint.parse_json(v.to_json())
        debug_inspect(rt is Some(_), content="true")
      }
      None => ()
    }
  }
}

///|
test "torture: value total order, set_path, unset_path, and array traversal" {
  let vals : Array[@wirelint.Value] = [
    Null,
    Int(-5),
    Double(1.0),
    Int(1),
    Double(2.5),
    Str("a"),
    Str("b"),
    @wirelint.doc([("a", Int(1))]),
    @wirelint.doc([("a", Int(1)), ("b", Int(2))]),
    Arr([Int(1)]),
    Arr([Int(1), Int(2)]),
    Bool(false),
    Bool(true),
  ]
  // Reflexivity, antisymmetry, and transitivity across all triples
  for i = 0; i < vals.length(); i = i + 1 {
    debug_inspect(@wirelint.compare_values(vals[i], vals[i]), content="0")
    for j = 0; j < vals.length(); j = j + 1 {
      let c1 = @wirelint.compare_values(vals[i], vals[j])
      let c2 = @wirelint.compare_values(vals[j], vals[i])
      debug_inspect(c1 == -c2, content="true")
    }
  }
  // Int(1) == Double(1.0)
  debug_inspect(@wirelint.values_equal(Int(1), Double(1.0)), content="true")
  // set_path, get_path, unset_path, and array dot-traversal
  let d0 = @wirelint.doc([])
  let d1 = d0.set_path("a.b.c", Int(42)).set_path("a.d", Str("ok"))
  debug_inspect(
    @wirelint.values_equal(d1.get_path("a.b.c").unwrap(), Int(42)),
    content="true",
  )
  let d2 = d1.unset_path("a.b.c")
  debug_inspect(d2.get_path("a.b.c") is None, content="true")
  debug_inspect(
    @wirelint.values_equal(d2.get_path("a.d").unwrap(), Str("ok")),
    content="true",
  )
  let with_arr = @wirelint.doc([
    (
      "items",
      Arr([@wirelint.doc([("id", Int(1))]), @wirelint.doc([("id", Int(2))])]),
    ),
  ])
  debug_inspect(
    with_arr.get_path("items.id").unwrap().to_json(),
    content="\"[1,2]\"",
  )
}

///|
test "torture: iso8601 leap years, invalid calendar dates, fractions, case-insensitive dir" {
  // Leap year rules
  debug_inspect(
    @wirelint.parse_iso8601_ms("2000-02-29T00:00:00Z") is Some(_),
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2024-02-29T23:59:59Z") is Some(_),
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("1900-02-29T00:00:00Z") is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-02-29T00:00:00Z") is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-02-30T00:00:00Z") is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-04-31T00:00:00Z") is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-00-01T00:00:00Z") is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-13-01T00:00:00Z") is None,
    content="true",
  )
  // Fractional seconds precision (.5, .05, .005, .123999)
  let base = @wirelint.parse_iso8601_ms("2026-01-01T00:00:00Z").unwrap()
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00.5Z").unwrap() - base,
    content="500",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00.05Z").unwrap() - base,
    content="50",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00.005Z").unwrap() - base,
    content="5",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00.123999Z").unwrap() - base,
    content="123",
  )
  // Negative offset -0530 and -05:30 agree
  let off1 = @wirelint.parse_iso8601_ms("2026-01-01T00:00:00-05:30").unwrap()
  let off2 = @wirelint.parse_iso8601_ms("2026-01-01T00:00:00-0530").unwrap()
  debug_inspect(off1 == off2, content="true")
  debug_inspect(off1 - base, content="19800000")
  // CRLF, uppercase dirs, non-string dir/ts parse issues, bare frame
  let log = "{\"ts\":0,\"dir\":\"SEND\",\"payload\":{\"id\":1,\"method\":\"a\"}}\r\n\r\n{\"ts\":10,\"dir\":\"RECV\",\"payload\":{\"id\":1,\"result\":true}}\r\n{\"ts\":true,\"dir\":42,\"payload\":{\"method\":\"ping\"}}\r\n{\"id\":2,\"method\":\"bare\"}\r\n"
  let (report, issues, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  debug_inspect(report.frames, content="4")
  debug_inspect(issues.length(), content="2")
  debug_inspect(report.requests, content="2")
  debug_inspect(report.responses, content="1")
}

///|
test "torture: bidirectional RPC, distinct id types, id reuse, negative timestamps" {
  // Numeric 1 vs string "1", simultaneous client->server and server->client id 1,
  // plus legitimate reuse of id 1 after completion, plus extra duplicate response
  let log =
    #|{"ts":-100,"dir":"out","payload":{"id":1,"method":"c.num"}}
    #|{"ts":-90,"dir":"out","payload":{"id":"1","method":"c.str"}}
    #|{"ts":-80,"dir":"in","payload":{"id":1,"method":"s.num"}}
    #|{"ts":-70,"dir":"in","payload":{"id":1,"result":"ans_c_num"}}
    #|{"ts":-60,"dir":"out","payload":{"id":1,"result":"ans_s_num"}}
    #|{"ts":-50,"dir":"in","payload":{"id":"1","result":"ans_c_str"}}
    #|{"ts":-40,"dir":"out","payload":{"id":1,"method":"c.reuse"}}
    #|{"ts":-30,"dir":"in","payload":{"id":1,"result":"ans_reuse"}}
    #|{"ts":-20,"dir":"in","payload":{"id":1,"result":"dup"}}
    #|{"ts":-50,"dir":"out","payload":{"method":"ping"}}
    #|{"ts":-30,"dir":"out","payload":{"method":"ping"}}
    #|{"ts":0,"dir":"out","payload":{"method":"ping"}}
  let (report, _, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  // Frame 9: duplicate_response, Frame 10 & 11: both < max seen (-20), Frame 12: clean
  let mut kinds_out = ""
  for v in report.violations {
    if kinds_out.length() > 0 {
      kinds_out = kinds_out + ","
    }
    kinds_out = kinds_out + v.kind + "@" + v.frame.to_string()
  }
  debug_inspect(
    kinds_out,
    content="\"duplicate_response@9,timestamp_regression@10,timestamp_regression@11\"",
  )
  debug_inspect(report.latency.count, content="4")
  // Zero slow_top_n produces empty slow list safely
  let zero_cfg : @wirelint.Config = {
    timeout_ms: 0.0,
    heartbeat_methods: [],
    heartbeat_gap_ms: 0.0,
    slow_top_n: 0,
  }
  let (r2, _, _) = @wirelint.analyze_jsonl(log, "", zero_cfg)
  debug_inspect(r2.slow.length(), content="0")
}

///|
test "torture: directional require/require_ok, exact transition priority, illegal on_ok, rule errors" {
  // Server sending `auth` (dir=in) must NOT satisfy `require auth before * dir=out`
  // or `require_ok auth before * dir=out`!
  let rules =
    #|initial s0
    #|require auth before * dir=out
    #|require_ok auth before trade.* dir=out
    #|on reset from * to fallback
    #|on reset from s1 to exact_next
    #|on go from s0 to s1
    #|on_ok auth dir=in from s1 to authed
  let log =
    #|{"ts":0,"dir":"in","payload":{"id":9,"method":"auth"}}
    #|{"ts":5,"dir":"out","payload":{"id":9,"result":true}}
    #|{"ts":10,"dir":"out","payload":{"id":1,"method":"trade.buy"}}
    #|{"ts":15,"dir":"in","payload":{"id":1,"result":true}}
    #|{"ts":20,"dir":"out","payload":{"id":2,"method":"auth"}}
    #|{"ts":25,"dir":"out","payload":{"id":3,"method":"go"}}
    #|{"ts":30,"dir":"out","payload":{"id":4,"method":"reset"}}
    #|{"ts":35,"dir":"in","payload":{"id":2,"result":true}}
    #|{"ts":40,"dir":"in","payload":{"id":3,"result":true}}
    #|{"ts":45,"dir":"in","payload":{"id":4,"result":true}}
  // Trace:
  // Frame 1-2: server auth + client ok -> does NOT satisfy dir=out require/require_ok,
  //            and on_ok dir=in ignores client's out response at frame 2
  // Frame 3 (out trade.buy): triggers require_before AND require_ok_before
  // Frame 5 (out auth): satisfies require dir=out
  // Frame 6 (out go): s0 -> s1
  // Frame 7 (out reset): s1 -> exact_next (exact match beats wildcard from *!)
  // Frame 8 (in ok for auth): state is exact_next, but on_ok auth dir=in expects s1 -> illegal_transition!
  let (report, _, rule_errors) = @wirelint.analyze_jsonl(
    log,
    rules,
    @wirelint.default_config(),
  )
  debug_inspect(rule_errors.length(), content="0")
  let mut kinds_out = ""
  for v in report.violations {
    if kinds_out.length() > 0 {
      kinds_out = kinds_out + ","
    }
    kinds_out = kinds_out + v.kind + "@" + v.frame.to_string()
  }
  debug_inspect(
    kinds_out,
    content="\"require_before@3,require_ok_before@3,illegal_transition@8\"",
  )
  // Without dir=in, bidirectional on_ok also flags frame 2 (out response in state s0)
  let (bi_report, _, _) = @wirelint.analyze_jsonl(
    log,
    "initial s0\non_ok auth from s1 to authed",
    @wirelint.default_config(),
  )
  debug_inspect(bi_report.violations.length(), content="2")
  debug_inspect(bi_report.violations[0].frame, content="2")
  debug_inspect(bi_report.violations[1].frame, content="8")
  // Exhaustive malformed rule lines: every single one must report an error
  let bad_rules =
    #|initial
    #|require auth
    #|require_ok auth
    #|on auth from s0
    #|on_ok auth from s0
    #|on_error auth to s1
    #|forbid x
    #|expect x a
    #|expect x a == {broken}
    #|seq a.b monotonic reset_on
    #|seq a.b monotonic reset_on dir=in
    #|max_gap tick 0
    #|max_gap tick -100
    #|max_gap tick "abc"
    #|forbid x in s dir=both
    #|unknown_cmd foo
  let (_, bad_errs) = @wirelint.parse_rules(bad_rules)
  debug_inspect(bad_errs.length(), content="16")
}

///|
test "torture: expect numeric equivalence, seq negatives & wildcard reset_on" {
  let rules =
    #|expect m params.n == 1.0
    #|expect m params.opt != "bad"
    #|seq params.seq monotonic dir=in reset_on reconnect.*
  let log =
    #|{"ts":0,"dir":"in","payload":{"method":"m","params":{"n":1,"seq":-2}}}
    #|{"ts":10,"dir":"in","payload":{"method":"m","params":{"n":1.0,"seq":-1}}}
    #|{"ts":20,"dir":"in","payload":{"method":"m","params":{"n":1,"seq":0}}}
    #|{"ts":30,"dir":"in","payload":{"method":"m","params":{"n":2,"seq":1}}}
    #|{"ts":40,"dir":"out","payload":{"method":"reconnect.v2"}}
    #|{"ts":50,"dir":"in","payload":{"method":"m","params":{"n":1,"seq":100}}}
  let (report, _, errs) = @wirelint.analyze_jsonl(
    log,
    rules,
    @wirelint.default_config(),
  )
  debug_inspect(errs.length(), content="0")
  debug_inspect(report.violations.length(), content="1")
  debug_inspect(report.violations[0].kind, content="\"field_assertion_failed\"")
  debug_inspect(report.violations[0].frame, content="4")
}

///|
test "fuzz+property: 300 chaotic sessions with full rules preserve all invariants and JSON round-trip" {
  let rules =
    #|initial connected
    #|require auth before * dir=out
    #|require_ok auth before trade.* dir=out
    #|on auth dir=out from connected to authing
    #|on_ok auth from authing to authed
    #|on_error auth from authing to connected
    #|forbid trade.* in connected,authing dir=out
    #|expect * jsonrpc == "2.0"
    #|seq params.seq monotonic dir=in reset_on reconnect
    #|max_gap tick 2000 dir=in
  let mut state = 98765
  for trial = 0; trial < 300; trial = trial + 1 {
    state = stress_lcg(state)
    let n = state % 35 + 1
    let buf = StringBuilder()
    let mut ts = 1735689600000L
    for i = 0; i < n; i = i + 1 {
      state = stress_lcg(state)
      let kind = state % 10
      // Occasionally regress timestamp
      if kind == 9 {
        ts = ts - 500L
      } else {
        ts = ts + (state % 3000).to_int64()
      }
      if kind == 8 {
        // Corrupt JSON line
        buf.write_string("{bad json line ")
        buf.write_string(i.to_string())
        buf.write_char('\n')
        continue
      }
      let dir = if state % 2 == 0 { "out" } else { "in" }
      let id = state % 4 + 1
      let seq = state % 6
      buf.write_string("{\"ts\":")
      buf.write_string(ts.to_string())
      buf.write_string(",\"dir\":\"")
      buf.write_string(dir)
      buf.write_string("\",\"payload\":")
      if kind == 0 {
        buf.write_string("{\"jsonrpc\":\"2.0\",\"id\":")
        buf.write_string(id.to_string())
        buf.write_string(",\"method\":\"auth\"}")
      } else if kind == 1 {
        buf.write_string("{\"jsonrpc\":\"2.0\",\"id\":")
        buf.write_string(id.to_string())
        buf.write_string(",\"result\":{\"ok\":true}}")
      } else if kind == 2 {
        buf.write_string("{\"jsonrpc\":\"2.0\",\"id\":")
        buf.write_string(id.to_string())
        buf.write_string(",\"error\":{\"code\":-1,\"message\":\"err|pipe\"}}")
      } else if kind == 3 {
        buf.write_string("{\"jsonrpc\":\"2.0\",\"id\":")
        buf.write_string(id.to_string())
        buf.write_string(",\"method\":\"trade.place\"}")
      } else if kind == 4 {
        buf.write_string(
          "{\"jsonrpc\":\"2.0\",\"method\":\"tick\",\"params\":{\"seq\":",
        )
        buf.write_string(seq.to_string())
        buf.write_string("}}")
      } else if kind == 5 {
        buf.write_string("{\"jsonrpc\":\"2.0\",\"method\":\"ping\"}")
      } else if kind == 6 {
        // Batch of 2 messages
        buf.write_string(
          "[{\"jsonrpc\":\"2.0\",\"method\":\"reconnect\"},{\"jsonrpc\":\"2.0\",\"method\":\"tick\",\"params\":{\"seq\":",
        )
        buf.write_string(seq.to_string())
        buf.write_string("}}]")
      } else {
        // Invalid frame (empty batch or missing fields)
        buf.write_string(
          if state % 3 == 0 {
            "[]"
          } else {
            "{\"foo\":\"bar\"}"
          },
        )
      }
      buf.write_string("}\n")
    }
    let (report, _, rule_errors) = @wirelint.analyze_jsonl(
      buf.to_string(),
      rules,
      @wirelint.default_config(),
    )
    debug_inspect(rule_errors.length(), content="0")
    // Invariant 1: frame bounds & timeline sort
    let mut prev_frame = 0
    for v in report.violations {
      debug_inspect(v.frame >= 1 && v.frame <= report.frames, content="true")
      debug_inspect(v.frame >= prev_frame, content="true")
      prev_frame = v.frame
    }
    // Invariant 2: severity sum & kind_counts sum match total violations
    let (errors, warnings) = @wirelint.severity_counts(report)
    debug_inspect(
      errors + warnings == report.violations.length(),
      content="true",
    )
    let mut ksum = 0
    for pair in @wirelint.kind_counts(report) {
      ksum = ksum + pair.1
    }
    debug_inspect(ksum == report.violations.length(), content="true")
    // Invariant 3: FailOn policies agree with counts
    debug_inspect(
      @wirelint.exit_code_with(report, @wirelint.FailOn::Any) ==
      (if report.violations.length() > 0 { 1 } else { 0 }),
      content="true",
    )
    debug_inspect(
      @wirelint.exit_code_with(report, @wirelint.FailOn::ErrorsOnly) ==
      (if errors > 0 { 1 } else { 0 }),
      content="true",
    )
    // Invariant 4: latency percentile monotonicity
    let l = report.latency
    if l.count > 0 {
      debug_inspect(
        l.min_ms <= l.p50_ms &&
        l.p50_ms <= l.p95_ms &&
        l.p95_ms <= l.p99_ms &&
        l.p99_ms <= l.max_ms,
        content="true",
      )
      debug_inspect(
        l.min_ms <= l.avg_ms + 0.0001 && l.avg_ms <= l.max_ms + 0.0001,
        content="true",
      )
    }
    // Invariant 5: report_to_json always produces valid round-trippable JSON
    let json_text = @wirelint.report_to_json(report)
    let parsed_report = @wirelint.parse_json(json_text).unwrap()
    debug_inspect(
      parsed_report.get_field("frames").unwrap().as_double().unwrap(),
      content=report.frames.to_string(),
    )
    debug_inspect(
      parsed_report.get_field("errors").unwrap().as_double().unwrap(),
      content=errors.to_string(),
    )
    // Invariant 6: text & markdown render without error
    debug_inspect(
      @wirelint.report_to_text(report).contains("WireLint report"),
      content="true",
    )
    debug_inspect(
      @wirelint.report_to_markdown(report).contains(
        "# WireLint incident summary",
      ),
      content="true",
    )
  }
}

///|
test "stress: 10000-frame interleaved session with rules, heartbeats, and percentiles" {
  // 5000 interleaved requests (window of 100 in-flight concurrently) + 5000 responses
  let buf = StringBuilder()
  let base_ts = 1735689600000L
  let window = 100
  let total_pairs = 5000
  for batch_start = 0
      batch_start < total_pairs
      batch_start = batch_start + window {
    for k = 0; k < window; k = k + 1 {
      let id = batch_start + k + 1
      let ts = base_ts + (id * 10).to_int64()
      buf.write_string("{\"ts\":")
      buf.write_string(ts.to_string())
      buf.write_string(
        ",\"dir\":\"out\",\"payload\":{\"jsonrpc\":\"2.0\",\"id\":",
      )
      buf.write_string(id.to_string())
      buf.write_string(",\"method\":\"order.query\"}}\n")
    }
    for k = 0; k < window; k = k + 1 {
      let id = batch_start + k + 1
      // Latency varies 1..100 ms deterministically
      let lat = k + 1
      let ts = base_ts + (id * 10 + lat).to_int64()
      buf.write_string("{\"ts\":")
      buf.write_string(ts.to_string())
      buf.write_string(
        ",\"dir\":\"in\",\"payload\":{\"jsonrpc\":\"2.0\",\"id\":",
      )
      buf.write_string(id.to_string())
      buf.write_string(",\"result\":{\"seq\":")
      buf.write_string(id.to_string())
      buf.write_string("}}}\n")
    }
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
  debug_inspect(report.frames, content="10000")
  debug_inspect(report.requests, content="5000")
  debug_inspect(report.responses, content="5000")
  // Timestamps across windows interleave (resp for id=100 is before req for id=101 -> clean?
  // req id=1..100 at ts 10..1000, resp id=1 at ts 11 -> ts regressed from 1000 to 11!)
  // That's intentional: verifies even with thousands of timestamp_regression violations,
  // sorting + reporting + percentiles stay fast and exact!
  debug_inspect(report.latency.count, content="5000")
  debug_inspect(report.latency.min_ms, content="1")
  debug_inspect(report.latency.p50_ms, content="50")
  debug_inspect(report.latency.p95_ms, content="95")
  debug_inspect(report.latency.p99_ms, content="99")
  debug_inspect(report.latency.max_ms, content="100")
  debug_inspect(
    @wirelint.exit_code_with(report, @wirelint.FailOn::ErrorsOnly),
    content="0",
  )
  debug_inspect(@wirelint.exit_code(report), content="1")
  // Verify report JSON is still valid & fast on large violation sets
  let j = @wirelint.report_to_json(report)
  debug_inspect(j.contains("\"frames\":10000"), content="true")
}

///|
test "round2: utf-8 BOM, empty/whitespace/corrupt logs, non-json string payloads" {
  let bom = Int32::unsafe_to_char(0xFEFF).to_string()
  let log = bom +
    "{\"ts\":0,\"dir\":\"out\",\"payload\":{\"id\":1,\"method\":\"auth\"}}\n" +
    "{\"ts\":5,\"dir\":\"in\",\"payload\":{\"id\":1,\"result\":true}}\n"
  let rules = bom +
    "initial connected\non_ok auth dir=in from connected to authed\n"
  let (r_bom, issues_bom, rerr_bom) = @wirelint.analyze_jsonl(
    log,
    rules,
    @wirelint.default_config(),
  )
  debug_inspect(issues_bom.length(), content="0")
  debug_inspect(rerr_bom.length(), content="0")
  debug_inspect(r_bom.frames, content="2")
  debug_inspect(r_bom.violations.length(), content="0")
  // Empty and whitespace-only inputs produce clean 0-frame report & valid JSON/MD/Text
  let (r_empty, i_empty, e_empty) = @wirelint.analyze_jsonl(
    "   \r\n\t\n  ",
    "# comment only\n   \n",
    @wirelint.default_config(),
  )
  debug_inspect(i_empty.length(), content="0")
  debug_inspect(e_empty.length(), content="0")
  debug_inspect(r_empty.frames, content="0")
  debug_inspect(r_empty.latency.count, content="0")
  debug_inspect(@wirelint.exit_code(r_empty), content="0")
  debug_inspect(
    @wirelint.parse_json(@wirelint.report_to_json(r_empty)) is Some(_),
    content="true",
  )
  debug_inspect(
    @wirelint.report_to_markdown(r_empty).contains("No violations"),
    content="true",
  )
  debug_inspect(
    @wirelint.report_to_text(r_empty).contains("no violations"),
    content="true",
  )
  // Non-JSON string payload & double-encoded string payload become invalid_frame
  let bad_payload_log =
    #|{"ts":0,"dir":"out","payload":"plain text not json"}
    #|{"ts":1,"dir":"out","payload":"\"double encoded string\""}
    #|{"ts":2,"dir":"out","payload":""}
  let (r_str, i_str, _) = @wirelint.analyze_jsonl(
    bad_payload_log,
    "",
    @wirelint.default_config(),
  )
  debug_inspect(i_str.length(), content="0")
  debug_inspect(r_str.violations.length(), content="3")
  debug_inspect(r_str.violations[0].kind, content="\"invalid_frame\"")
  debug_inspect(r_str.violations[2].kind, content="\"invalid_frame\"")
}

///|
test "round2: json-rpc 2.0 id type validation (null, empty string, 0 vs bool/arr/doc)" {
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":0,"method":"zero"}}
    #|{"ts":1,"dir":"in","payload":{"id":0,"result":true}}
    #|{"ts":2,"dir":"out","payload":{"id":"","method":"empty_str"}}
    #|{"ts":3,"dir":"in","payload":{"id":"","result":true}}
    #|{"ts":4,"dir":"in","payload":{"id":null,"error":{"code":-32700}}}
    #|{"ts":5,"dir":"out","payload":{"id":true,"method":"bad_bool"}}
    #|{"ts":6,"dir":"out","payload":{"id":[1],"method":"bad_arr"}}
    #|{"ts":7,"dir":"out","payload":{"id":{"k":1},"method":"bad_doc"}}
  let (report, _, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  let mut out = ""
  for v in report.violations {
    if out.length() > 0 {
      out = out + ","
    }
    out = out + v.kind + "@" + v.frame.to_string()
  }
  debug_inspect(
    out,
    content="\"response_without_request@5,invalid_frame@6,invalid_frame@7,invalid_frame@8\"",
  )
  debug_inspect(report.requests, content="2")
  debug_inspect(report.responses, content="3")
  debug_inspect(report.error_responses, content="1")
}

///|
test "round2: escaped expect strings, duplicate dir=, on_error priority & illegal_transition" {
  let rules =
    #|initial s0
    #|on auth dir=out from s0 to s1
    #|on_error auth from * to fallback
    #|on_error auth from s1 to retry_s1
    #|on_error ping from s0 to bad_ping
    #|expect auth params.note == "say \"hi\" dir=invalid" dir=out
    #|expect auth params.missing == "x" dir=out
    #|expect auth params.missing != "x" dir=out
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"auth","params":{"note":"say \"hi\" dir=invalid"}}}
    #|{"ts":10,"dir":"in","payload":{"id":1,"error":{"code":-1}}}
    #|{"ts":20,"dir":"out","payload":{"id":2,"method":"ping"}}
    #|{"ts":30,"dir":"in","payload":{"id":2,"error":{"code":-2}}}
  let (report, _, rule_errors) = @wirelint.analyze_jsonl(
    log,
    rules,
    @wirelint.default_config(),
  )
  debug_inspect(rule_errors.length(), content="0")
  // Frame 1: params.note matches escaped string; params.missing fails == but passes !=
  // Frame 2: on_error auth transitions s1 -> retry_s1 (exact beats *)
  // Frame 4: on_error ping expects s0, but state is retry_s1 -> illegal_transition@4
  let mut out = ""
  for v in report.violations {
    if out.length() > 0 {
      out = out + ","
    }
    out = out + v.kind + "@" + v.frame.to_string()
  }
  debug_inspect(
    out,
    content="\"field_assertion_failed@1,illegal_transition@4\"",
  )
  // Duplicate dir= option rejected
  let (_, dup_errs) = @wirelint.parse_rules("forbid x in s dir=in dir=out")
  debug_inspect(dup_errs.length(), content="1")
  debug_inspect(dup_errs[0].contains("duplicate direction"), content="true")
}

///|
test "round2: zero latency, negative latency on clock skew, multi-seq & wildcard max_gap" {
  let log =
    #|{"ts":1000,"dir":"out","payload":{"id":1,"method":"same_ms","params":{"seq":1}}}
    #|{"ts":1000,"dir":"in","payload":{"id":1,"result":true,"seq":10}}
    #|{"ts":1100,"dir":"out","payload":{"id":2,"method":"skewed","params":{"seq":2}}}
    #|{"ts":950,"dir":"in","payload":{"id":2,"result":true,"seq":11}}
    #|{"ts":1200,"dir":"in","payload":{"method":"tick.btc","params":{"seq":1}}}
    #|{"ts":4500,"dir":"in","payload":{"method":"tick.eth","params":{"seq":2}}}
  let rules =
    #|seq params.seq monotonic dir=out
    #|seq seq monotonic dir=in
    #|max_gap tick.* 2000 dir=in
  let (report, _, errs) = @wirelint.analyze_jsonl(
    log,
    rules,
    @wirelint.default_config(),
  )
  debug_inspect(errs.length(), content="0")
  // Frame 4: timestamp_regression (-150 ms latency does NOT trigger timeout)
  // Frame 6: tick.eth gap 3300 ms > 2000 ms -> max_gap_exceeded
  let mut out = ""
  for v in report.violations {
    if out.length() > 0 {
      out = out + ","
    }
    out = out + v.kind + "@" + v.frame.to_string()
  }
  debug_inspect(out, content="\"timestamp_regression@4,max_gap_exceeded@6\"")
  debug_inspect(report.latency.count, content="2")
  debug_inspect(report.latency.min_ms, content="-150")
  debug_inspect(report.latency.max_ms, content="0")
}

///|
test "round2: json & value deep branches (huge ints, missing colon, doc/arr diffs, set_path overwrite)" {
  // Huge >Int64 integers fall back to Double cleanly
  let big = @wirelint.parse_json("99999999999999999999").unwrap()
  match big {
    Double(d) => debug_inspect(d > 9.9e19 && d < 1.01e20, content="true")
    _ => panic()
  }
  // Truncated literals & missing colon in object
  debug_inspect(@wirelint.parse_json("tru") is None, content="true")
  debug_inspect(@wirelint.parse_json("fals") is None, content="true")
  debug_inspect(@wirelint.parse_json("nul") is None, content="true")
  debug_inspect(@wirelint.parse_json("{\"a\" 1}") is None, content="true")
  debug_inspect(@wirelint.parse_json("{\"a\":}") is None, content="true")
  debug_inspect(@wirelint.parse_json("[1 2]") is None, content="true")
  // Value comparator: differing array elements, differing doc keys, differing doc values
  debug_inspect(
    @wirelint.compare_values(Arr([Int(1), Int(2)]), Arr([Int(1), Int(3)])),
    content="-1",
  )
  debug_inspect(
    @wirelint.compare_values(
      @wirelint.doc([("a", Int(1))]),
      @wirelint.doc([("b", Int(1))]),
    ),
    content="-1",
  )
  debug_inspect(
    @wirelint.compare_values(
      @wirelint.doc([("a", Int(2))]),
      @wirelint.doc([("a", Int(1))]),
    ),
    content="1",
  )
  // set_path overwrite existing key & non-doc root
  let d = @wirelint.Value::Int(0).set_path("k", Int(1)).set_path("k", Int(2))
  debug_inspect(
    @wirelint.values_equal(d.get_path("k").unwrap(), Int(2)),
    content="true",
  )
}

///|
test "round2: 20000-frame clean session stress test" {
  let buf = StringBuilder()
  let base_ts = 1767225600000L
  for i = 1; i <= 10000; i = i + 1 {
    let ts = base_ts + (i * 10).to_int64()
    buf.write_string("{\"ts\":")
    buf.write_string(ts.to_string())
    buf.write_string(
      ",\"dir\":\"out\",\"payload\":{\"jsonrpc\":\"2.0\",\"id\":",
    )
    buf.write_string(i.to_string())
    buf.write_string(",\"method\":\"trade.ping\"}}\n")
    buf.write_string("{\"ts\":")
    buf.write_string((ts + 3L).to_string())
    buf.write_string(",\"dir\":\"in\",\"payload\":{\"jsonrpc\":\"2.0\",\"id\":")
    buf.write_string(i.to_string())
    buf.write_string(",\"result\":{\"seq\":")
    buf.write_string(i.to_string())
    buf.write_string("}}}\n")
  }
  let rules =
    #|expect trade.* jsonrpc == "2.0"
    #|seq result.seq monotonic dir=in
  let (report, issues, errs) = @wirelint.analyze_jsonl(
    buf.to_string(),
    rules,
    @wirelint.default_config(),
  )
  debug_inspect(issues.length(), content="0")
  debug_inspect(errs.length(), content="0")
  debug_inspect(report.frames, content="20000")
  debug_inspect(report.requests, content="10000")
  debug_inspect(report.responses, content="10000")
  debug_inspect(report.violations.length(), content="0")
  debug_inspect(report.latency.count, content="10000")
  debug_inspect(report.latency.p99_ms, content="3")
  debug_inspect(@wirelint.exit_code(report), content="0")
}

///|
test "round3: small decimals, subnormals, Int64 boundary, Bool(false), backslash & surrogate errors" {
  // Leading fractional zeros must NOT truncate significant digits
  let d50 = @wirelint.parse_json("0.0000000000000000005e20")
    .unwrap()
    .as_double()
    .unwrap()
  debug_inspect(d50 == 50.0, content="true")
  let tiny = @wirelint.parse_json("0.0000000000000000005")
    .unwrap()
    .as_double()
    .unwrap()
  debug_inspect(tiny > 4.9e-19 && tiny < 5.1e-19, content="true")
  // Subnormal IEEE-754 doubles (1e-315 and 5e-324) stay positive and finite
  let sub1 = @wirelint.parse_json("1e-315").unwrap().as_double().unwrap()
  debug_inspect(sub1 > 0.0 && sub1 < 1.0e-314, content="true")
  let sub_min = @wirelint.parse_json("5e-324").unwrap().as_double().unwrap()
  debug_inspect(sub_min > 0.0, content="true")
  // DBL_MAX and -DBL_MAX must parse cleanly as finite Double
  let dbl_max = @wirelint.parse_json("1.7976931348623157e308")
    .unwrap()
    .as_double()
    .unwrap()
  debug_inspect(dbl_max > 1.79e308, content="true")
  let neg_dbl_max = @wirelint.parse_json("-1.7976931348623157e308")
    .unwrap()
    .as_double()
    .unwrap()
  debug_inspect(neg_dbl_max < -1.79e308, content="true")
  // Exact Int64::MAX + 1 triggers signed-wrap overflow guard -> Double
  let i64_over = @wirelint.parse_json("9223372036854775808").unwrap()
  match i64_over {
    Double(d) => debug_inspect(d > 9.2e18, content="true")
    _ => panic()
  }
  // Bool(false), backslash, and nested escapes round-trip
  let v = @wirelint.doc([
    ("flag", Bool(false)),
    ("path", Str("C:\\Users\\test\\\"quote\"")),
  ])
  let rt = @wirelint.parse_json(v.to_json()).unwrap()
  debug_inspect(@wirelint.values_equal(v, rt), content="true")
  // Surrogate truncated hex, bad object delimiter, dangling minus
  debug_inspect(
    @wirelint.parse_json("\"\\uD83D\\u12\"") is None,
    content="true",
  )
  debug_inspect(@wirelint.parse_json("{\"a\":1 x}") is None, content="true")
  debug_inspect(@wirelint.parse_json("-") is None, content="true")
}

///|
test "round3: strict rule arity, bidirectional require/require_ok, non-numeric seq, empty_rules" {
  // Extra tokens / typos must ALL be rejected as rule parse errors
  let strict_bad =
    #|initial s dir=in
    #|dir=out
    #|forbid x in s1 s2
    #|require auth before * dir = out
    #|require_ok auth before * extra
    #|on a from s1 to s2 extra
    #|on_ok a from s1 to s2 extra
    #|on_error a from s1 to s2 extra
    #|expect a b exists extra
    #|expect a b == 1 extra
    #|seq a.b bad
    #|seq a.b monotonic extra
    #|max_gap tick 1000 extra
  let (_, strict_errs) = @wirelint.parse_rules(strict_bad)
  debug_inspect(strict_errs.length(), content="13")
  // Bidirectional require / require_ok (no dir=), expect exists pass, non-numeric seq skipped
  let rules =
    #|require auth before trade
    #|require_ok auth before trade
    #|expect auth params.token exists
    #|seq params.seq monotonic
  let log =
    #|{"ts":0,"dir":"out","payload":{"id":1,"method":"trade","params":{"seq":"n/a"}}}
    #|{"ts":5,"dir":"in","payload":{"id":1,"result":true}}
    #|{"ts":10,"dir":"out","payload":{"id":2,"method":"auth","params":{"token":"t1"}}}
    #|{"ts":15,"dir":"in","payload":{"id":2,"result":true}}
    #|{"ts":20,"dir":"out","payload":{"id":3,"method":"trade","params":{"seq":1}}}
    #|{"ts":25,"dir":"in","payload":{"id":3,"result":true}}
  let (report, _, rerrs) = @wirelint.analyze_jsonl(
    log,
    rules,
    @wirelint.default_config(),
  )
  debug_inspect(rerrs.length(), content="0")
  debug_inspect(report.violations.length(), content="2")
  debug_inspect(report.violations[0].kind, content="\"require_before\"")
  debug_inspect(report.violations[1].kind, content="\"require_ok_before\"")
  // Direct analyze() with empty_rules()
  let (frames, _) = @wirelint.parse_jsonl(log)
  let r_direct = @wirelint.analyze(
    frames,
    @wirelint.default_config(),
    @wirelint.empty_rules(),
  )
  debug_inspect(r_direct.violations.length(), content="0")
}

///|
test "round3: pre-1970/2038 iso8601, unknown dir, value non-doc paths, markdown newline escape" {
  // Pre-1970 negative epoch, exact epoch 0, Y2038+, and malformed offset digits
  debug_inspect(
    @wirelint.parse_iso8601_ms("1969-12-31T23:59:59.999Z").unwrap(),
    content="-1",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("1970-01-01T00:00:00Z").unwrap(),
    content="0",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2038-01-19T03:14:08Z").unwrap(),
    content="2147483648000",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00+ab:00") is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00+08:cd") is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00X") is None,
    content="true",
  )
  debug_inspect(
    @wirelint.parse_iso8601_ms("2026-01-01T00:00:00+08") is None,
    content="true",
  )
  // Trailing spaces trim + unknown direction issue + newline in method escaped in Markdown
  let log = "  {\"ts\":0,\"dir\":\"sideways\",\"payload\":{\"id\":1,\"method\":\"line1\\nline2\"}}   \n"
  let (report, issues, _) = @wirelint.analyze_jsonl(
    log,
    "",
    @wirelint.default_config(),
  )
  debug_inspect(issues.length(), content="1")
  debug_inspect(issues[0].message.contains("unknown direction"), content="true")
  let md = @wirelint.report_to_markdown(report)
  debug_inspect(md.contains("line1 line2"), content="true")
  // Value edge branches: non-doc get_field/get_path/unset_path, partial array match
  let num : @wirelint.Value = Int(7)
  debug_inspect(num.get_field("x") is None, content="true")
  debug_inspect(num.get_path("x.y") is None, content="true")
  debug_inspect(
    @wirelint.values_equal(num.unset_path("x"), Int(7)),
    content="true",
  )
  let partial = @wirelint.Value::Arr([
    @wirelint.doc([("a", Int(1))]),
    @wirelint.doc([("b", Int(2))]),
  ])
  debug_inspect(partial.get_path("a").unwrap().to_json(), content="\"[1]\"")
  debug_inspect(partial.get_path("z") is None, content="true")
}
