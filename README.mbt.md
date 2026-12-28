# WireLint

A zero-dependency [MoonBit](https://www.moonbitlang.com) library, native CLI, and offline browser workbench for auditing recorded **WebSocket / JSON-RPC 2.0** message streams (`.jsonl`). WireLint validates an entire session as a protocol state machine, computes latency percentiles (`min`/`avg`/`p50`/`p95`/`p99`/`max`), and reports violations pinned to exact frame numbers along the timeline.

- **Offline Web Workbench**: [https://1shuishui.github.io/wirelint/](https://1shuishui.github.io/wirelint/)
- **Repository**: [https://github.com/1shuishui/wirelint](https://github.com/1shuishui/wirelint)

## Installation

Use moonc 1.0.0-rc3 or later. Check your compiler with `moon version --all`.

Add the library to an existing MoonBit project:

```bash
moon add 1shuishui/wirelint
```

Or build the standalone native CLI from source:

```bash
git clone https://github.com/1shuishui/wirelint.git
cd wirelint
moon build --target native --release cmd/main
```

## Quick Example (Executable Doc Test)

```mbt check
///|
test "detect auth-before-trade, seq gap, timeout, and graded CI gate" {
  let log =
    #|{"ts":0,"dir":"out","payload":{"jsonrpc":"2.0","id":1,"method":"trade.place"}}
    #|{"ts":40,"dir":"in","payload":{"jsonrpc":"2.0","id":1,"error":{"code":-32000,"message":"not authed"}}}
    #|{"ts":100,"dir":"out","payload":{"jsonrpc":"2.0","id":2,"method":"auth","params":{"token":"ok"}}}
    #|{"ts":160,"dir":"in","payload":{"jsonrpc":"2.0","id":2,"result":{"ok":true}}}
    #|{"ts":200,"dir":"out","payload":{"jsonrpc":"2.0","id":3,"method":"trade.place"}}
    #|{"ts":6200,"dir":"in","payload":{"jsonrpc":"2.0","id":3,"result":{"order_id":"A1"}}}
    #|{"ts":6300,"dir":"in","payload":{"jsonrpc":"2.0","method":"tick","params":{"seq":1}}}
    #|{"ts":6400,"dir":"in","payload":{"jsonrpc":"2.0","method":"tick","params":{"seq":4}}}
  let rules =
    #|initial connected
    #|on auth dir=out from connected to authing
    #|on_ok auth dir=in from authing to authed
    #|require_ok auth before trade.* dir=out
    #|expect auth params.token exists dir=out
    #|seq params.seq monotonic dir=in
  let (report, issues, rule_errors) = @wirelint.analyze_jsonl(
    log,
    rules,
    @wirelint.default_config(),
    strict_rpc=true,
  )
  assert_eq(issues.length(), 0)
  assert_eq(rule_errors.length(), 0)
  assert_eq(report.frames, 8)
  assert_eq(report.error_responses, 1)
  assert_eq(report.latency.count, 3)
  assert_eq(report.latency.p50_ms, 60.0)
  assert_eq(report.latency.max_ms, 6000.0)
  let (errors, warnings) = @wirelint.severity_counts(report)
  assert_eq(errors, 1) // require_ok_before on frame 1
  assert_eq(warnings, 2) // timeout on frame 6 + seq_gap on frame 8
  assert_eq(@wirelint.exit_code(report), 1)
  assert_eq(@wirelint.exit_code_with(report, @wirelint.FailOn::ErrorsOnly), 1)
  assert_true(
    @wirelint.report_to_markdown(report).contains("# WireLint incident summary"),
  )
}
```

## Protocol validation

The CLI and browser require JSON-RPC 2.0 by default. Use `--relaxed-rpc` for legacy envelopes. Library callers can opt in with `strict_rpc=true`. Invalid messages cannot complete a request or trigger a state transition. The browser runs WASM-GC with a JS fallback.

Run `moon run cmd/main -- samples/mcp.jsonl -r samples/mcp.json --fail-on never` to reproduce a premature tool request, a 6170 ms call and an orphan request. The JSON state machine accepts `initial`, `transitions` (method, from, to, optional dir and event) and `rules` (DSL strings). Use `--max-violations N` to tolerate up to N events counted by the selected policy. With `--strict-input`, empty input, parsing issues and rule errors exit with code 2.

## CLI Usage

```bash
# Audit a JSONL capture with state-machine rules
moon run cmd/main -- samples/session.jsonl --rules samples/rules.txt

# Generate a Markdown incident summary and fail CI only on protocol errors (ignore warnings)
moon run cmd/main -- samples/session.jsonl -r samples/rules.txt -f markdown --fail-on errors

# Pipe from stdin and emit structured JSON
cat samples/session.jsonl | moon run cmd/main -- - --format json --fail-on never

# Zero-argument built-in demo
moon run cmd/main
```

## Features

- **WebSocket control events**: use one connection per JSONL file. Top-level `type` values `ping`, `pong`, `close` and `disconnect` enable detection of missed pong deadlines, abnormal disconnects and data after close. Frame numbers refer to original source lines. Run `moon run cmd/main -- samples/control.jsonl --fail-on never` from the repository to reproduce all three.

- **Stream-level RPC checks**: `orphan_request`, `duplicate_response`, `response_without_request`, `duplicate_request_id`, `timeout`, `heartbeat_gap`, `invalid_frame` (empty batch `[]`, request `id: null`, conflicting `result`/`error`/`method`), `timestamp_regression`.
- **Latency percentiles & metrics**: `min`, `avg`, `p50`, `p95`, `p99`, `max`, Top N slowest calls, and `error_responses` count.
- **State-machine Rule DSL**: `initial`, `require`, `require_ok`, `on`, `on_ok`, `on_error`, `forbid`, `expect` (`exists`/`==`/`!=`), `seq ... monotonic [reset_on ...]`, `max_gap`, with `dir=in|out`, prefix wildcards (`trade.*`), and comma-separated state lists.
- **Flexible JSONL ingestion**: epoch ms, auto-scaled epoch seconds, RFC 3339 / ISO-8601 timestamps, case-insensitive direction aliases, nested JSON string payloads, UTF-8 BOM stripping, and fault-tolerant per-line `ParseIssue` reporting.
- **Multiple outputs & CI gate**: text, Markdown incident summary, structured JSON, plus `FailOn::Any` / `FailOn::ErrorsOnly` exit codes.
