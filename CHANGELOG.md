# Changelog

## Unreleased

- Error/warning severity grading with per-report aggregation
  (text, JSON, and Markdown reports).
- Markdown incident summary report (`report_to_markdown`).
- CI gate exit code: `exit_code(report)` and demo CLI exits
  non-zero when violations exist.
- QuickCheck-style property tests over random message streams.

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
