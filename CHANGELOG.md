# Changelog

## Unreleased

- Error/warning severity grading with per-report aggregation
  (text, JSON, and Markdown reports) and graded CI gate
  (`FailOn::Any` / `FailOn::ErrorsOnly` via `exit_code_with`).
- Latency distribution statistics (`LatencyStats`: min, avg,
  p50, p95, p99, max) and `error_responses` tracking across all
  report formats.
- Response-triggered state-machine rules (`on_ok`, `on_error`,
  `require_ok`), payload field assertions (`expect ... exists|==|!=`),
  prefix method wildcards (`trade.*`), comma-separated state lists,
  batch-aware `seq` checks, and strict `dir=` validation.
- RFC 8259 JSON parser/encoder hardening (large epoch timestamps
  without `Int32` overflow, `\uXXXX` surrogate pairs, control-char
  escaping, strict key/number validation), ISO-8601 compact offset
  & invalid timestamp diagnostics, JSON-RPC 2.0 invalid batch/response
  checks, and Markdown table cell escaping.
- O(n) Map-based request/heartbeat/rule tracking, O(n log n) sorting,
  and `StringBuilder` rendering for large message logs.
- Markdown incident summary report (`report_to_markdown`).
- QuickCheck-style property tests and 2000-frame scale tests.

## 0.1.0

- JSONL message-log parsing with field aliases, string payloads,
  batch expansion, and per-line parse issues.
- Stream checks: orphan requests, duplicate responses, responses
  without requests, in-flight id reuse, timeouts with slowest
  Top N, heartbeat gaps, invalid frames, timestamp regressions.
- State-machine rule DSL: require-before, transitions,
  forbid-in-state, monotonic sequence fields with reset.
- Text and JSON reports pinned to frame numbers; demo CLI,
  scenario examples, and sample session + rules.
