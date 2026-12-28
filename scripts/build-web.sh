#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

moon build --release --target js web/bridge
cp _build/js/release/build/web/bridge/bridge.js web/wirelint.js
moon build --release --target wasm-gc web/bridge
cp _build/wasm-gc/release/build/web/bridge/bridge.wasm web/wirelint.wasm

python3 - <<'PY'
import base64
import re

with open("web/wirelint.wasm", "rb") as f:
    wasm = base64.b64encode(f.read()).decode("ascii")

with open("web/index.html", "r", encoding="utf-8") as f:
    html = f.read()
with open("web/styles.css", "r", encoding="utf-8") as f:
    css = f.read()
with open("web/wirelint.js", "r", encoding="utf-8") as f:
    engine = f.read()
with open("web/app.js", "r", encoding="utf-8") as f:
    app = f.read()

# Convert ESM export in engine to local binding inside an IIFE
m = re.search(r"export\s*\{\s*([^\s\}]+)\s+as\s+analyze_session\s*\}", engine)
if not m:
    raise RuntimeError("Could not find analyze_session export in web/wirelint.js")
fn_ident = m.group(1)
engine_inline = re.sub(
    r"export\s*\{\s*[^\}]+\s*\}\s*;?\s*$",
    f"const analyze_session = {fn_ident};",
    engine.strip(),
)

app_inline = re.sub(
    r'^\s*import\s*\{\s*analyze_session\s*\}\s*from\s*["\']\./wirelint\.js["\'];?\s*\n?',
    "",
    app,
)

bundle_js = f"(async () => {{\n{engine_inline}\n{app_inline}\n}})();"
bundle_js = bundle_js.replace("</script", "<\\/script")

standalone = html.replace(
    '<link rel="stylesheet" href="./styles.css" />',
    f"<style>\n{css}\n</style>",
).replace(
    '<script type="module" src="./app.js"></script>',
    f'<script type="application/octet-stream" id="wasm-data">{wasm}</script>\n<script>\n{bundle_js}\n</script>',
)

with open("web/standalone.html", "w", encoding="utf-8") as f:
    f.write(standalone)
print(f"Built web/wirelint.js ({len(engine)} bytes) and web/standalone.html ({len(standalone)} bytes)")
PY
