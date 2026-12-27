# WireLint

Offline WebSocket / JSON-RPC message-stream violation checker. Feed it an exported message log (JSONL) and it reports protocol violations pinned to exact frame numbers along the timeline. Pure MoonBit, zero third-party dependencies, runs on wasm/js/native: drag a log into a web page for offline diagnosis, or gate CI with the same code.

## Problem

The hard bugs in long-connection integration are stream-level, not frame-level: requests that never get a response, duplicate response ids, business frames sent before auth, sequence jumps after reconnect, heartbeat gaps that get the client kicked. Eyeballing logs frame by frame is slow and misses things. WireLint validates the whole session as a protocol state machine and lists every violation with its frame number.

## Input

One JSON object per line (JSONL):

```json
{"ts": 1735689600123, "dir": "out", "payload": {"jsonrpc": "2.0", "id": 1, "method": "auth", "params": {}}}
```

Aliases: `ts`/`timestamp`/`time` (epoch ms, epoch-seconds float auto-scaled, or ISO-8601 string), `dir`/`direction` (`in`/`out`, `send`/`recv`, `client`/`server`), `payload`/`data`/`message` (object, or a JSON string holding the frame body). Without a payload field the whole line is the frame. Malformed lines become parse issues instead of aborting analysis. See `samples/session.jsonl`.

## Checks

- `orphan_request` — id sent, no response ever arrived (pinned to the request frame)
- `duplicate_response`, `response_without_request`, `duplicate_request_id` (in-flight reuse)
- `timeout` (configurable) plus slowest-calls Top N (id/method/frame/latency)
- `heartbeat_gap` (methods and budget configurable)
- `invalid_frame` (including null id), `timestamp_regression`
- JSON-RPC batch arrays expand automatically; numeric and string ids are distinct (`1` ≠ `"1"`); bidirectional requests pair by direction

## State-machine rule DSL

```
initial connected
require auth before * dir=out
on auth dir=out from connected to authed
on subscribe dir=out from authed to streaming
forbid trade.place in connected
seq params.seq monotonic dir=in reset_on reconnect
max_gap tick 5000 dir=in
```

- `require A before B` — B (or any method `*`) must not appear before A
- `on M from S to T` — transitions; a covered method in a non-matching state is `illegal_transition`
- `forbid M in S` — M banned while in state S
- `seq PATH monotonic` — numeric payload field must increase by exactly 1; gaps/duplicates/regressions reported separately; `reset_on M` clears the baseline on reconnect-style methods
- `max_gap METHOD MS` — consecutive METHOD frames may not be more than MS apart; catches stalled push streams and custom heartbeats (warning)
- `dir=in|out` scopes a rule to one direction

## Usage

```moonbit
let (report, issues, rule_errors) = @wirelint.analyze_jsonl(
  log_text,
  rules_text,
  @wirelint.default_config(),
)
println(@wirelint.report_to_text(report)) // error/warning graded
println(@wirelint.report_to_markdown(report)) // Markdown incident summary
let json = @wirelint.report_to_json(report) // includes severity
@env.exit(@wirelint.exit_code(report)) // CI gate: 1 on violations, else 0
```

Demo: `moon run cmd/main` (non-zero exit when violations exist). Scenarios: `moon run examples/scenarios` (CI gate, custom thresholds, JSON report).

## Relation to neighboring packages

JSON-RPC runtimes (e.g. moonjrpc) handle sending/receiving; WireLint does no transport and instead audits recorded streams. Agent tracing packages (e.g. moon-trace) record agent execution; this project validates WebSocket/JSON-RPC protocol sessions offline with state-machine rules.

## Development

```bash
moon check
moon test
moon run cmd/main
```

MIT License. Zero third-party dependencies.
