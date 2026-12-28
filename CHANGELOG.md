# Changelog

## 0.3.0

- Validate JSON-RPC by default in the CLI and browser. Use `--relaxed-rpc`
  for older logs or `strict_rpc=true` in library code.
- Accept JSON state machines, retain typed violation IDs in JSON and
  support CI budgets with `--max-violations`. Strict input rejects empty logs.
- Run the workbench on WASM-GC with a JS fallback and compare both engines
  against the native CLI on six fixtures and randomized batches.
- Parse JSONL frames incrementally and evaluate rules in the same pass
  to reduce peak memory use on large CLI inputs.

## 0.2.0

- Full-featured native CLI (`cmd/main`) supporting file / stdin (`-`)
  input, `--rules`, `--format text|markdown|json`, `--output`,
  `--timeout`, `--hb-gap`, `--hb-methods`, `--slow-top`,
  `--fail-on any|errors|never`, `--strict-input`, and zero-arg demo.
- Offline interactive Web Workbench (`web/`, `web/standalone.html`)
  compiled directly from MoonBit via `web/bridge/` + `scripts/build-web.sh`,
  with GitHub Pages auto-deploy workflow.
- Error/warning severity grading with per-report aggregation
  (text, JSON, and Markdown reports) and graded CI gate
  (`FailOn::Any` / `FailOn::ErrorsOnly` via `exit_code_with`).
- Latency distribution statistics (`LatencyStats`: min, avg,
  p50, p95, p99, max) and `error_responses` tracking across all
  report formats.
- Response-triggered state-machine rules (`on_ok`, `on_error`,
  `require_ok`), payload field assertions (`expect ... exists|==|!=`),
  prefix method wildcards (`trade.*`), comma-separated state lists,
  batch-aware `seq` checks, and strict rule arity & `dir=` validation.
- RFC 8259 JSON parser/encoder hardening (large epoch timestamps,
  subnormals, `DBL_MAX`, `\uXXXX` surrogate pairs, nesting depth guard),
  auto-scaled epoch-seconds timestamps, Gregorian leap-year ISO-8601
  validation, UTF-8 BOM stripping, JSON-RPC 2.0 `id: null` / invalid
  batch/response checks, and Markdown table cell escaping.
- O(n) Map-based request/heartbeat/rule tracking, O(n log n) sorting,
  and `StringBuilder` rendering for large message logs.
- Executable `README.mbt.md` doc tests, QuickCheck-style property tests,
  adversarial fuzz tests, and 10k/20k-frame scale tests.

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
