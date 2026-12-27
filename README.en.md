# WireLint

Offline WebSocket / JSON-RPC message-stream violation checker. Feed it an exported message log (JSONL) and it reports protocol violations pinned to exact frame numbers along the timeline. Pure MoonBit, zero third-party dependencies, runs on wasm/js/native: drag a log into a web page for offline diagnosis, or gate CI with the same code.

## Problem

The hard bugs in long-connection integration are stream-level, not frame-level: requests that never get a response, duplicate response ids, business frames sent before auth, sequence jumps after reconnect, heartbeat gaps that get the client kicked. Eyeballing logs frame by frame is slow and misses things. WireLint validates the whole session as a protocol state machine and lists every violation with its frame number.

## Input

One JSON object per line (JSONL):

```json
{"ts": 1735689600123, "dir": "out", "payload": {"jsonrpc": "2.0", "id": 1, "method": "auth", "params": {}}}
```

Aliases: `ts`/`timestamp`/`time` (epoch ms, auto-scaled epoch seconds, or ISO-8601 string), `dir`/`direction` (`in`/`out`, `send`/`recv`, `client`/`server`, case-insensitive), `payload`/`data`/`message` (object, or a JSON string holding the frame body). Without a payload field the whole line is the frame. Malformed lines become parse issues instead of aborting analysis. See `samples/session.jsonl`.

## Checks

- `orphan_request` — id sent, no response ever arrived (pinned to the request frame)
- `duplicate_response`, `response_without_request`, `duplicate_request_id` (in-flight reuse)
- `timeout` (configurable), latency distribution (`min`/`avg`/`p50`/`p95`/`p99`/`max`), plus slowest-calls Top N (id/method/frame/latency)
- `error_responses` count for JSON-RPC error responses
- `heartbeat_gap` (methods and budget configurable)
- `invalid_frame` (including empty batch `[]`, `id: null` / non-scalar ids, and conflicting `result`/`error`/`method` objects), `timestamp_regression`
- JSON-RPC batch arrays expand automatically; numeric and string ids are distinct (`1` ≠ `"1"`); bidirectional requests pair by direction

## State-machine rule DSL

```
initial connected
require auth before * dir=out
require_ok auth before trade.* dir=out
on auth dir=out from connected to authing
on_ok auth from authing to authed
on_error auth from authing to connected
on subscribe dir=out from authed to streaming
forbid trade.* in connected,authing
expect * jsonrpc == "2.0"
expect auth params.token exists dir=out
seq params.seq monotonic dir=in reset_on reconnect
max_gap tick 5000 dir=in
```

- `require A before B` — B (exact name, prefix glob `trade.*`, or `*`) must not appear before A
- `require_ok A before B` — B must not appear before request A receives a successful (non-error) response (`require_ok_before`)
- `on M from S to T` — method-triggered transition; `on_ok M` / `on_error M` — transition on successful / error response to request M; `from` accepts `*` or comma-separated states
- `forbid M in S` — M banned while in state S (supports comma-separated states)
- `expect M PATH (exists | == JSON | != JSON)` — payload field assertion on matching method frames (`field_assertion_failed`)
- `seq PATH monotonic` — numeric payload field must increase by exactly 1 (works inside batch frames); gaps/duplicates/regressions reported separately; `reset_on M` clears the baseline on reconnect-style methods
- `max_gap METHOD MS` — consecutive METHOD frames may not be more than MS apart; catches stalled push streams and custom heartbeats (warning)
- `dir=in|out` scopes a rule to one direction (invalid `dir=` options report parse errors)

## Usage

```moonbit
let (report, issues, rule_errors) = @wirelint.analyze_jsonl(
  log_text,
  rules_text,
  @wirelint.default_config(),
)
println(@wirelint.report_to_text(report)) // error/warning graded + latency percentiles
println(@wirelint.report_to_markdown(report)) // Markdown incident summary
let json = @wirelint.report_to_json(report) // includes severity & latency stats
@env.exit(@wirelint.exit_code(report)) // CI gate: 1 on any violation, else 0
// Or fail only on protocol errors (allow warnings):
// @env.exit(@wirelint.exit_code_with(report, @wirelint.FailOn::ErrorsOnly))
```

Demo: `moon run cmd/main` (non-zero exit when violations exist). Scenarios: `moon run examples/scenarios` (CI gate, custom thresholds, response-triggered rules, JSON report).

## Relation to neighboring packages

JSON-RPC runtimes (e.g. moonjrpc) handle sending/receiving; WireLint does no transport and instead audits recorded streams. Agent tracing packages (e.g. moon-trace) record agent execution; this project validates WebSocket/JSON-RPC protocol sessions offline with state-machine rules.

## Offline Web Workbench

An interactive offline diagnostic workbench compiled directly from the MoonBit engine lives in `web/` (see `docs/web-host.md`):

- **Zero-server offline demo**: double-click `web/standalone.html` in any browser — includes 4 built-in presets (trading incident, auth failure & recovery, clean session, 2000-frame stress test), drag-and-drop `.jsonl` loading, live rule DSL editing, click-to-highlight frame navigation, `Any`/`ErrorsOnly` CI gate toggle, and Markdown/JSON export.
- **Static hosting / GitHub Pages**: serve the `web/` directory directly.
- **Rebuild from MoonBit source**:

```bash
./scripts/build-web.sh
```

## Development

```bash
moon check
moon test
moon run cmd/main
./scripts/build-web.sh
```

MIT License. Zero third-party dependencies.
