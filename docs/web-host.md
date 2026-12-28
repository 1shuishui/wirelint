# Web (JS / WASM) Offline Workbench

The browser loads the WASM-GC build with JavaScript string builtins.
The fallback ES module exports the same MoonBit analyzer. The single-file
bundle embeds both engines for offline use.

## Quick start

Build and verify all sample reports against the native CLI using Node.js 24.

```bash
bash scripts/build-web.sh
node scripts/test-parity.mjs
```

- **Double-click offline demo**: open `web/standalone.html` directly in
  any browser (no local web server or internet connection required).
- **Static hosting / GitHub Pages**: publish the `web/` directory
  (`index.html`, `styles.css`, `app.js`, `wirelint.wasm`, `wirelint.js`).

## Host contract

1. Read the dropped `.jsonl` file as text in the page.
2. Call `analyze_session(log_text, rules_text, timeout_ms, heartbeat_gap_ms, heartbeat_methods_csv, slow_top_n, relaxed_rpc)`.
   Use 0 for strict validation or 1 for legacy RPC. Rules can be JSON or DSL text.
3. Render the returned JSON — violations carry `frame`, `ts_ms`, `id`,
   `severity`, `kind`, `detail`; `frames_meta` maps each frame number
   back to the exact original log line for click-to-highlight navigation.

No log leaves the browser: diagnosis is 100% offline, which matters for
production captures containing tokens or order data.
