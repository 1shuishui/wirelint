# Web (JS / WASM) Offline Workbench

The analyzer is pure MoonBit with no I/O, compiled directly to a
zero-dependency ES module via `web/bridge/` (`#export_name("analyze_session")`).

## Quick start

Rebuild both the ES module (`web/wirelint.js`) and the double-clickable
single-file bundle (`web/standalone.html`):

```bash
./scripts/build-web.sh
```

- **Double-click offline demo**: open `web/standalone.html` directly in
  any browser (no local web server or internet connection required).
- **Static hosting / GitHub Pages**: publish the `web/` directory
  (`index.html`, `styles.css`, `app.js`, `wirelint.js`).

## Host contract

1. Read the dropped `.jsonl` file as text in the page.
2. Call `analyze_session(log_text, rules_text, timeout_ms, heartbeat_gap_ms, heartbeat_methods_csv, slow_top_n)`
   from `web/wirelint.js`.
3. Render the returned JSON — violations carry `frame`, `ts_ms`,
   `severity`, `kind`, `detail`; `frames_meta` maps each frame number
   back to the exact original log line for click-to-highlight navigation.

No log leaves the browser: diagnosis is 100% offline, which matters for
production captures containing tokens or order data.
