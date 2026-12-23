# Web (WASM) host contract

The analyzer is pure MoonBit with no I/O, so a web host only
needs three steps:

1. Read the dropped `.jsonl` file as text in the page.
2. Call `analyze_jsonl(log_text, rules_text, default_config())`
   in the WASM build (rules text from a textarea, empty = core
   checks only).
3. Render `report_to_json(report)` — violations carry `frame`,
   `ts_ms`, `kind`, `detail`; clicking a violation can highlight
   that line of the original log.

No log leaves the browser: diagnosis is fully offline, which
matters for production captures containing tokens or order data.
