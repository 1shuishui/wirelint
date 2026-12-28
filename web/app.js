import { analyze_session } from "./wirelint.js";

async function loadAnalyzer() {
  try {
    const embedded = document.getElementById("wasm-data");
    const bytes = embedded
      ? Uint8Array.from(atob(embedded.textContent), c => c.charCodeAt(0))
      : await (await fetch("./wirelint.wasm")).arrayBuffer();
    const { instance } = await WebAssembly.instantiate(bytes, {}, {
      builtins: ["js-string"], importedStringConstants: "_",
    });
    return instance.exports.analyze_session;
  } catch (error) {
    console.warn("WASM-GC unavailable, using the MoonBit JS backend.", error);
    return analyze_session;
  }
}

const analyze = await loadAnalyzer();
document.querySelector(".local").textContent =
  "本地分析 · MoonBit " + (analyze === analyze_session ? "JS" : "WASM-GC");

const PRESETS = {
  incident: {
    name: "交易会话事故",
    timeout: 5000,
    hbGap: 30000,
    hbMethods: "ping,heartbeat,keepalive",
    slowN: 10,
    rules: `# 交易长连接协议状态机规则
initial connected
require auth before * dir=out
on auth dir=out from connected to authed
on subscribe dir=out from authed to streaming
seq params.seq monotonic dir=in reset_on reconnect`,
    log: [
      `{"ts":0,"dir":"out","payload":{"jsonrpc":"2.0","id":1,"method":"trade.place","params":{"symbol":"BTC","qty":1}}}`,
      `{"ts":40,"dir":"in","payload":{"jsonrpc":"2.0","id":1,"error":{"code":-32000,"message":"not authed"}}}`,
      `{"ts":100,"dir":"out","payload":{"jsonrpc":"2.0","id":2,"method":"auth","params":{"token":"***"}}}`,
      `{"ts":180,"dir":"in","payload":{"jsonrpc":"2.0","id":2,"result":{"ok":true}}}`,
      `{"ts":200,"dir":"out","payload":{"jsonrpc":"2.0","id":3,"method":"subscribe","params":{"channel":"ticks"}}}`,
      `{"ts":260,"dir":"in","payload":{"jsonrpc":"2.0","id":3,"result":{"ok":true}}}`,
      `{"ts":300,"dir":"in","payload":{"jsonrpc":"2.0","method":"tick","params":{"seq":101,"price":97000}}}`,
      `{"ts":400,"dir":"in","payload":{"jsonrpc":"2.0","method":"tick","params":{"seq":102,"price":97010}}}`,
      `{"ts":500,"dir":"in","payload":{"jsonrpc":"2.0","method":"tick","params":{"seq":105,"price":97040}}}`,
      `{"ts":600,"dir":"out","payload":{"jsonrpc":"2.0","method":"ping"}}`,
      `{"ts":700,"dir":"out","payload":{"jsonrpc":"2.0","id":4,"method":"order.query","params":{"id":"A1"}}}`,
      `{"ts":9000,"dir":"in","payload":{"jsonrpc":"2.0","id":4,"result":{"status":"filled"}}}`,
      `{"ts":9100,"dir":"in","payload":{"jsonrpc":"2.0","id":4,"result":{"status":"filled"}}}`,
      `{"ts":9200,"dir":"out","payload":{"jsonrpc":"2.0","id":5,"method":"order.cancel","params":{"id":"A2"}}}`,
      `{"ts":60000,"dir":"out","payload":{"jsonrpc":"2.0","method":"ping"}}`,
    ].join("\n"),
  },
  heartbeat: {
    timeout: 5000, hbGap: 30000, hbMethods: "ping", slowN: 10, rules: "",
    log: [
      '{"ts":0,"dir":"out","type":"ping"}',
      '{"ts":30,"dir":"in","type":"pong"}',
      '{"ts":100,"dir":"out","type":"ping"}',
      '{"ts":30200,"dir":"in","type":"disconnect"}',
      '{"ts":30210,"dir":"out","payload":{"jsonrpc":"2.0","method":"tick"}}',
    ].join("\n"),
  },
  authRecovery: {
    name: "鉴权失败与恢复",
    timeout: 3000,
    hbGap: 15000,
    hbMethods: "ping",
    slowN: 10,
    rules: `# 响应驱动状态机（on_ok / on_error / require_ok / expect）
initial connected
on auth dir=out from connected to authing
on_error auth dir=in from authing to connected
on_ok auth dir=in from authing to authed
require_ok auth before trade.* dir=out
forbid trade.* in connected,authing dir=out
expect * jsonrpc == "2.0"
expect auth params.token exists dir=out
max_gap tick 3000 dir=in`,
    log: [
      `{"ts":"2026-06-01T08:00:00.000+08:00","dir":"out","payload":{"jsonrpc":"2.0","id":1,"method":"auth","params":{}}}`,
      `{"ts":"2026-06-01T08:00:00.080+08:00","dir":"in","payload":{"jsonrpc":"2.0","id":1,"error":{"code":-32001,"message":"missing token"}}}`,
      `{"ts":"2026-06-01T08:00:00.120+08:00","dir":"out","payload":{"jsonrpc":"2.0","id":2,"method":"trade.place","params":{"symbol":"ETH","qty":2}}}`,
      `{"ts":"2026-06-01T08:00:00.160+08:00","dir":"in","payload":{"jsonrpc":"2.0","id":2,"error":{"code":-32000,"message":"not authed"}}}`,
      `{"ts":"2026-06-01T08:00:00.250+08:00","dir":"out","payload":{"jsonrpc":"2.0","id":3,"method":"auth","params":{"token":"valid-jwt"}}}`,
      `{"ts":"2026-06-01T08:00:00.310+08:00","dir":"in","payload":{"jsonrpc":"2.0","id":3,"result":{"ok":true,"uid":"u42"}}}`,
      `{"ts":"2026-06-01T08:00:00.400+08:00","dir":"out","payload":{"jsonrpc":"2.0","id":4,"method":"trade.place","params":{"symbol":"ETH","qty":2}}}`,
      `{"ts":"2026-06-01T08:00:00.445+08:00","dir":"in","payload":{"jsonrpc":"2.0","id":4,"result":{"order_id":"O-998"}}}`,
      `{"ts":"2026-06-01T08:00:01.000+08:00","dir":"in","payload":{"jsonrpc":"2.0","method":"tick","params":{"seq":1,"price":3210}}}`,
      `{"ts":"2026-06-01T08:00:05.200+08:00","dir":"in","payload":{"jsonrpc":"2.0","method":"tick","params":{"seq":2,"price":3225}}}`,
    ].join("\n"),
  },
  clean: {
    name: "洁净通过会话",
    timeout: 5000,
    hbGap: 30000,
    hbMethods: "ping,heartbeat",
    slowN: 10,
    rules: `# 完整健康长连接会话（ISO-8601 + Batch + 重连重置 seq）
initial connected
on auth dir=out from connected to authing
on_ok auth dir=in from authing to authed
require_ok auth before trade.* dir=out
expect * jsonrpc == "2.0"
seq params.seq monotonic dir=in reset_on reconnect`,
    log: [
      `{"timestamp":"2026-06-01T00:00:00.000Z","direction":"send","payload":{"jsonrpc":"2.0","id":1,"method":"auth","params":{"token":"tok_ok"}}}`,
      `{"timestamp":"2026-06-01T00:00:00.028Z","direction":"recv","payload":{"jsonrpc":"2.0","id":1,"result":{"ok":true}}}`,
      `{"timestamp":"2026-06-01T00:00:00.050Z","direction":"send","payload":{"jsonrpc":"2.0","id":2,"method":"trade.place","params":{"symbol":"BTC","qty":0.5}}}`,
      `{"timestamp":"2026-06-01T00:00:00.092Z","direction":"recv","payload":{"jsonrpc":"2.0","id":2,"result":{"order_id":"ORD-1"}}}`,
      `{"timestamp":"2026-06-01T00:00:00.200Z","direction":"recv","payload":[{"jsonrpc":"2.0","method":"tick","params":{"seq":1,"p":98000}},{"jsonrpc":"2.0","method":"tick","params":{"seq":2,"p":98010}}]}`,
      `{"timestamp":"2026-06-01T00:00:05.000Z","direction":"send","payload":{"jsonrpc":"2.0","method":"ping"}}`,
      `{"timestamp":"2026-06-01T00:00:06.000Z","direction":"send","payload":{"jsonrpc":"2.0","method":"reconnect"}}`,
      `{"timestamp":"2026-06-01T00:00:06.100Z","direction":"recv","payload":{"jsonrpc":"2.0","method":"tick","params":{"seq":1,"p":98050}}}`,
      `{"timestamp":"2026-06-01T00:00:10.000Z","direction":"send","payload":{"jsonrpc":"2.0","id":"q-3","method":"trade.query","params":{"order_id":"ORD-1"}}}`,
      `{"timestamp":"2026-06-01T00:00:10.019Z","direction":"recv","payload":{"jsonrpc":"2.0","id":"q-3","result":{"status":"filled"}}}`,
    ].join("\n"),
  },
  stress2k: {
    name: "2000 帧压测",
    timeout: 80,
    hbGap: 30000,
    hbMethods: "ping",
    slowN: 10,
    rules: `# 2000 帧大规模流校验（检验 O(n) 吞吐与精确 p50/p95/p99）
expect * jsonrpc == "2.0"
seq result.seq monotonic dir=in`,
    log: (() => {
      const lines = [];
      const base = 1767225600000;
      for (let i = 1; i <= 1000; i++) {
        const ts = base + i * 200;
        const lat = i === 999 ? 145 : i === 995 ? 92 : (i % 45) + 3;
        lines.push(
          `{"ts":${ts},"dir":"out","payload":{"jsonrpc":"2.0","id":${i},"method":"order.query","params":{"idx":${i}}}}`
        );
        const seq = i === 777 ? i + 2 : i > 777 ? i + 2 : i;
        lines.push(
          `{"ts":${ts + lat},"dir":"in","payload":{"jsonrpc":"2.0","id":${i},"result":{"seq":${seq}}}}`
        );
      }
      return lines.join("\n");
    })(),
  },
};

// Same session after authentication, ordered ticks, timely replies and heartbeat.
const corrected = PRESETS.incident.log.split("\n").map(line => JSON.parse(line));
const [trade, response] = corrected.splice(0, 2);
trade.ts = 185;
response.ts = 195;
response.payload = { jsonrpc: "2.0", id: 1, result: { ok: true } };
corrected.splice(2, 0, trade, response);
corrected[8].payload.params.seq = 103;
corrected[11].ts = 850;
corrected.splice(12, 1);
corrected.splice(13, 0, { ts: 9300, dir: "in", payload: { jsonrpc: "2.0", id: 5, result: true } });
corrected[14].ts = 15000;
const repairedLog = corrected.map(frame => JSON.stringify(frame)).join("\n");

const state = {
  preset: "incident",
  policy: "any", // 'any' | 'errors'
  leftTab: "inspector", // 'inspector' | 'editor'
  rightTab: "timeline", // 'timeline' | 'slow' | 'markdown' | 'json'
  rawFmt: "json", // 'json' | 'text'
  violationFilter: "all", // 'all' | 'error' | 'warning' | 'kind:<k>'
  frameFilter: "all", // 'all' | 'bad'
  frameSearch: "",
  selectedFrame: null,
  lastResult: null,
  lastElapsedMs: 0,
};

const $ = (id) => document.getElementById(id);

const els = {
  logEditor: $("log-editor"),
  rulesEditor: $("rules-editor"),
  cfgTimeout: $("cfg-timeout"),
  cfgHbGap: $("cfg-hb-gap"),
  cfgHbMethods: $("cfg-hb-methods"),
  cfgSlowN: $("cfg-slow-n"),
  statFrames: $("stat-frames"),
  statBreakdown: $("stat-breakdown"),
  statErrors: $("stat-errors"),
  statWarnings: $("stat-warnings"),
  statParseSummary: $("stat-parse-summary"),
  engineMs: $("engine-ms"),
  statLatCount: $("stat-lat-count"),
  latMin: $("lat-min"),
  latAvg: $("lat-avg"),
  latP50: $("lat-p50"),
  latP95: $("lat-p95"),
  latP99: $("lat-p99"),
  latMax: $("lat-max"),
  ciVerdict: $("ci-verdict"),
  frameCountPill: $("frame-count-pill"),
  rulesStatusPill: $("rules-status-pill"),
  violationsPill: $("violations-pill"),
  parseIssuesBar: $("parse-issues-bar"),
  ruleErrorsBar: $("rule-errors-bar"),
  frameList: $("frame-list"),
  frameRenderNote: $("frame-render-note"),
  frameSearch: $("frame-search"),
  frameDrawer: $("frame-drawer"),
  drawerTitle: $("drawer-title"),
  drawerJson: $("drawer-json"),
  violationFilters: $("violation-filters"),
  timelineList: $("timeline-list"),
  slowList: $("slow-list"),
  markdownOutput: $("markdown-output"),
  rawOutput: $("raw-output"),
  dropOverlay: $("drop-overlay"),
  toast: $("toast"),
};

function fmtNum(n) {
  if (typeof n !== "number" || !Number.isFinite(n)) return "-";
  if (Math.abs(n - Math.round(n)) < 1e-6) return String(Math.round(n));
  return n.toFixed(1);
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2000);
}

function runAnalysis() {
  clearTimeout(debounceTimer);
  const invalid = [els.cfgTimeout, els.cfgHbGap, els.cfgSlowN].find(input => !input.validity.valid);
  for (const id of ["btn-copy-md", "btn-dl-md", "btn-copy-raw", "btn-dl-json", "compare", "policy-any", "policy-errors"]) {
    $(id).disabled = Boolean(invalid);
  }
  if (invalid) {
    pause();
    els.ciVerdict.textContent = "参数无效";
    els.ciVerdict.className = "verdict-badge num-error";
    invalid.reportValidity();
    return;
  }
  const logText = els.logEditor.value;
  const rulesText = els.rulesEditor.value;
  const timeout = Number(els.cfgTimeout.value);
  const hbGap = Number(els.cfgHbGap.value);
  const hbMethods = els.cfgHbMethods.value;
  const slowN = Number(els.cfgSlowN.value);

  const options = [
    rulesText,
    timeout,
    hbGap,
    hbMethods,
    slowN,
    $("relaxed-rpc").checked ? 1 : 0,
  ];
  const t0 = performance.now();
  const rawJson = analyze(logText, ...options);
  const elapsed = performance.now() - t0;

  state.lastResult = JSON.parse(rawJson);
  if (state.preset === "incident" && logText === repairedLog) {
    const before = JSON.parse(analyze(PRESETS.incident.log, ...options)).report;
    const after = state.lastResult.report;
    $("source").textContent = `修复样例 · 违约 ${before.violations.length} → ${after.violations.length}`;
  }
  state.lastElapsedMs = elapsed;
  state.selectedFrame = null;
  els.frameDrawer.classList.add("hidden");
  resetTrace();
  renderAll();
}

function renderAll() {
  const res = state.lastResult;
  if (!res) return;
  const r = res.report;

  // KPI Strip
  els.statFrames.textContent = r.frames.toLocaleString();
  const errRespHtml =
    r.error_responses > 0
      ? ` <span class="num-error">(${r.error_responses} err)</span>`
      : "";
  els.statBreakdown.innerHTML =
    `<span>req ${r.requests}</span>` +
    `<span>resp ${r.responses}${errRespHtml}</span>` +
    `<span>notif ${r.notifications}</span>`;

  els.statErrors.textContent = String(r.errors);
  els.statWarnings.textContent = String(r.warnings);
  els.engineMs.textContent = `MoonBit · ${state.lastElapsedMs < 1 ? state.lastElapsedMs.toFixed(2) : state.lastElapsedMs.toFixed(1)} ms`;

  const issueCount = res.parse_issues.length;
  const ruleErrCount = res.rule_errors.length;
  els.statParseSummary.textContent =
    (issueCount === 0 ? "日志解析正常" : `解析告警 ${issueCount} 处`) +
    " · " +
    (ruleErrCount === 0 ? "规则语法正常" : `规则语法错误 ${ruleErrCount} 处`);

  const lat = r.latency;
  els.statLatCount.textContent = `n=${lat.count}`;
  if (lat.count > 0) {
    els.latMin.textContent = fmtNum(lat.min_ms);
    els.latAvg.textContent = fmtNum(lat.avg_ms);
    els.latP50.textContent = fmtNum(lat.p50_ms);
    els.latP95.textContent = fmtNum(lat.p95_ms);
    els.latP99.textContent = fmtNum(lat.p99_ms);
    els.latMax.textContent = fmtNum(lat.max_ms);
  } else {
    els.latMin.textContent = "-";
    els.latAvg.textContent = "-";
    els.latP50.textContent = "-";
    els.latP95.textContent = "-";
    els.latP99.textContent = "-";
    els.latMax.textContent = "-";
  }

  const exitCode =
    state.policy === "errors" ? res.exit_code_errors : res.exit_code_any;
  if (!r.frames || ruleErrCount || issueCount) {
    els.ciVerdict.textContent = !r.frames ? "无有效帧" : "请检查输入";
    els.ciVerdict.className = "verdict-badge num-warn";
  } else if (exitCode === 0) {
    els.ciVerdict.textContent = "PASS · exit 0";
    els.ciVerdict.className = "verdict-badge verdict-pass";
  } else {
    els.ciVerdict.textContent = "FAIL · exit 1";
    els.ciVerdict.className = "verdict-badge verdict-fail";
  }

  // Pills & alerts
  els.frameCountPill.textContent = `${r.frames} 帧`;
  els.violationsPill.textContent = `${r.violations.length} 条违约`;
  els.rulesStatusPill.textContent =
    res.rule_count > 0 ? `${res.rule_count} 条规则` : "仅内置检查";

  if (issueCount > 0) {
    els.parseIssuesBar.classList.remove("hidden");
    els.parseIssuesBar.innerHTML =
      `<strong>日志解析提示（坏行已跳过，不影响其余帧分析）：</strong>` +
      res.parse_issues
        .slice(0, 5)
        .map((it) => `<div><code>line ${it.line}</code>: ${escapeHtml(it.message)}</div>`)
        .join("") +
      (issueCount > 5 ? `<div>… 共 ${issueCount} 条</div>` : "");
  } else {
    els.parseIssuesBar.classList.add("hidden");
  }

  if (ruleErrCount > 0) {
    els.ruleErrorsBar.classList.remove("hidden");
    els.ruleErrorsBar.innerHTML =
      `<strong>规则 DSL 语法错误：</strong>` +
      res.rule_errors.map((e) => `<div><code>${escapeHtml(e)}</code></div>`).join("");
  } else {
    els.ruleErrorsBar.classList.add("hidden");
  }

  renderFrames();
  renderViolationFilters();
  renderTimeline();
  renderSlowest();
  els.markdownOutput.textContent = res.markdown;
  renderRawOutput();
}

function renderFrames() {
  const res = state.lastResult;
  if (!res) return;
  const byFrame = state.issuesByFrame;

  const q = state.frameSearch.trim().toLowerCase();
  let items = res.frames_meta;
  if (state.frameFilter === "bad") {
    items = items.filter((f) => byFrame.has(f.index));
  }
  if (q) {
    items = items.filter(
      (f) =>
        f.raw.toLowerCase().includes(q) ||
        String(f.index) === q ||
        f.dir.includes(q)
    );
  }

  const MAX_RENDER = 300;
  let sliced = items;
  if (items.length > MAX_RENDER) {
    // Always keep selectedFrame visible if it is beyond MAX_RENDER
    sliced = items.slice(0, MAX_RENDER);
    if (
      state.selectedFrame != null &&
      !sliced.some((f) => f.index === state.selectedFrame)
    ) {
      const sel = items.find((f) => f.index === state.selectedFrame);
      if (sel) sliced = [...sliced, sel];
    }
    els.frameRenderNote.textContent = `显示前 ${MAX_RENDER} / ${items.length} 帧（可切换“仅违约帧”或搜索定位）`;
  } else {
    els.frameRenderNote.textContent =
      items.length !== res.frames_meta.length
        ? `匹配 ${items.length} / ${res.frames_meta.length} 帧`
        : "";
  }

  if (sliced.length === 0) {
    els.frameList.innerHTML =
      '<div class="empty-state"><p>没有匹配的消息帧</p></div>';
    return;
  }

  const html = sliced
    .map((f) => {
      const vs = byFrame.get(f.index) || [];
      const hasErr = vs.some((v) => v.severity === "error");
      const hasWarn = !hasErr && vs.length > 0;
      const cls = [
        "frame-row",
        hasErr ? "has-error" : hasWarn ? "has-warning" : "",
        state.selectedFrame === f.index ? "selected" : "",
      ]
        .filter(Boolean)
        .join(" ");
      const badges = vs.length
        ? `<div class="f-badges">${vs
            .map(
              (v) =>
                `<span class="mini-badge ${v.severity}">${escapeHtml(v.kind)}</span>`
            )
            .join("")}</div>`
        : "";
      const tsDisplay =
        f.ts_ms > 1e11 ? `${Math.round(f.ts_ms - res.frames_meta[0].ts_ms)}ms` : `${fmtNum(f.ts_ms)}ms`;
      return `<div class="${cls}" data-frame="${f.index}">
        <span class="f-idx">#${f.index}</span>
        <span class="f-ts" title="ts_ms = ${f.ts_ms}">${tsDisplay}</span>
        <span class="dir-tag dir-${f.dir}">${f.dir}</span>
        <div class="f-body">
          <div class="f-raw">${escapeHtml(f.raw)}</div>
          ${badges}
        </div>
      </div>`;
    })
    .join("");

  els.frameList.innerHTML = html;
}

function selectFrame(frameIndex, scroll = true) {
  pause();
  const index = events.findIndex(event => event.frame.index === frameIndex);
  if (index >= 0) showEvent(index);
  state.selectedFrame = frameIndex;
  // Switch to inspector tab if currently in editor
  if (state.leftTab !== "inspector") {
    setLeftTab("inspector");
  }
  // If frameFilter/search hides this frame, reset filter so user always sees target frame
  const res = state.lastResult;
  if (res) {
    const f = res.frames_meta.find((x) => x.index === frameIndex);
    if (f) {
      let row = els.frameList.querySelector(`[data-frame="${frameIndex}"]`);
      if (!row) {
        state.frameFilter = "all";
        state.frameSearch = "";
        els.frameSearch.value = "";
        syncFrameFilterChips();
        renderFrames();
        row = els.frameList.querySelector(`[data-frame="${frameIndex}"]`);
      } else {
        renderFrames();
        row = els.frameList.querySelector(`[data-frame="${frameIndex}"]`);
      }
      if (row && scroll) {
        row.scrollIntoView({ behavior: "smooth", block: "center" });
        row.classList.add("flash");
      }
      // Show pretty-printed JSON in drawer
      els.frameDrawer.classList.remove("hidden");
      els.drawerTitle.textContent = `Frame #${f.index} · ${f.dir.toUpperCase()} · ts=${f.ts_ms} ms`;
      try {
        els.drawerJson.textContent = JSON.stringify(JSON.parse(f.raw), null, 2);
      } catch {
        els.drawerJson.textContent = f.raw;
      }
    }
  }
  // Highlight matching timeline items
  els.timelineList.querySelectorAll(".violation-item").forEach((el) => {
    el.classList.toggle("active", Number(el.dataset.frame) === frameIndex);
  });
}

function renderViolationFilters() {
  const res = state.lastResult;
  if (!res) return;
  const r = res.report;

  // Validate active filter still exists
  if (
    state.violationFilter.startsWith("kind:") &&
    !res.kind_counts.some((k) => `kind:${k.kind}` === state.violationFilter)
  ) {
    state.violationFilter = "all";
  }

  const chips = [
    `<button type="button" class="chip ${state.violationFilter === "all" ? "active" : ""}" data-vfilter="all">全部 (${r.violations.length})</button>`,
    `<button type="button" class="chip chip-error ${state.violationFilter === "error" ? "active" : ""}" data-vfilter="error">Error (${r.errors})</button>`,
    `<button type="button" class="chip chip-warn ${state.violationFilter === "warning" ? "active" : ""}" data-vfilter="warning">Warning (${r.warnings})</button>`,
  ];
  for (const kc of res.kind_counts) {
    const key = `kind:${kc.kind}`;
    const sevCls = kc.severity === "error" ? "chip-error" : "chip-warn";
    chips.push(
      `<button type="button" class="chip ${sevCls} ${state.violationFilter === key ? "active" : ""}" data-vfilter="${escapeHtml(key)}">${escapeHtml(kc.kind)} ×${kc.count}</button>`
    );
  }
  els.violationFilters.innerHTML = chips.join("");
}

function renderTimeline() {
  const res = state.lastResult;
  if (!res) return;
  let vs = res.report.violations;
  if (state.violationFilter === "error") {
    vs = vs.filter((v) => v.severity === "error");
  } else if (state.violationFilter === "warning") {
    vs = vs.filter((v) => v.severity === "warning");
  } else if (state.violationFilter.startsWith("kind:")) {
    const k = state.violationFilter.slice(5);
    vs = vs.filter((v) => v.kind === k);
  }

  if (res.report.violations.length === 0) {
    const incomplete = res.parse_issues.length || res.rule_errors.length || !res.report.frames;
    els.timelineList.innerHTML = `<div class="empty-state">
      <h3>${incomplete ? "请检查日志和规则" : "未发现协议违约"}</h3>
      <p>已校验 ${res.report.frames} 帧（${res.report.requests} 次请求、${res.report.responses} 次响应）。</p>
    </div>`;
    return;
  }

  if (vs.length === 0) {
    els.timelineList.innerHTML = `<div class="empty-state"><p>当前过滤条件下没有违约记录</p></div>`;
    return;
  }

  const firstTs = res.frames_meta.length > 0 ? res.frames_meta[0].ts_ms : 0;
  els.timelineList.innerHTML = vs
    .slice(0, 300)
    .map((v) => {
      const tsStr =
        v.ts_ms > 1e11 ? `+${fmtNum(v.ts_ms - firstTs)} ms` : `${fmtNum(v.ts_ms)} ms`;
      const active = state.selectedFrame === v.frame ? " active" : "";
      return `<div class="violation-item${active}" data-frame="${v.frame}">
        <div class="v-top">
          <div class="v-meta">
            <span class="sev-tag ${v.severity}">${v.severity}</span>
            <span class="v-kind">${escapeHtml(v.kind)}${v.id != null ? " · id " + escapeHtml(JSON.stringify(v.id)) : ""}</span>
          </div>
          <span class="v-frame-link">Frame #${v.frame} @ ${tsStr} →</span>
        </div>
        <div class="v-detail">${escapeHtml(v.detail)}</div>
      </div>`;
    })
    .join("");
}

function renderSlowest() {
  const res = state.lastResult;
  if (!res) return;
  const slow = res.report.slow;
  if (slow.length === 0) {
    els.slowList.innerHTML =
      '<div class="empty-state"><p>尚无已配对完成的请求-响应调用</p></div>';
    return;
  }
  const maxLat = Math.max(...slow.map((c) => Math.max(c.latency_ms, 0)), 1);
  const budget = Number(els.cfgTimeout.value);
  els.slowList.innerHTML = slow
    .map((c) => {
      const pct = Math.max(3, Math.min(100, (Math.max(c.latency_ms, 0) / maxLat) * 100));
      const over = c.latency_ms > budget ? " over-budget" : "";
      return `<div class="slow-row" data-frame="${c.frame}">
        <span class="slow-frame">Frame #${c.frame}</span>
        <div class="slow-mid">
          <span class="slow-method">${escapeHtml(c.method)} <span style="color:var(--ink-muted);font-weight:400">(id ${escapeHtml(c.id)})</span></span>
          <div class="slow-bar-track"><div class="slow-bar-fill${over}" style="width:${pct.toFixed(1)}%"></div></div>
        </div>
        <span class="slow-ms">${fmtNum(c.latency_ms)} ms</span>
      </div>`;
    })
    .join("");
}

function renderRawOutput() {
  const res = state.lastResult;
  if (!res) return;
  if (state.rawFmt === "json") {
    try {
      els.rawOutput.textContent = JSON.stringify(JSON.parse(res.report_json), null, 2);
    } catch {
      els.rawOutput.textContent = res.report_json;
    }
  } else {
    els.rawOutput.textContent = res.text;
  }
}

function setLeftTab(tab) {
  state.leftTab = tab;
  $("left-tab-inspector").classList.toggle("active", tab === "inspector");
  $("left-tab-editor").classList.toggle("active", tab === "editor");
  $("panel-inspector").classList.toggle("hidden", tab !== "inspector");
  $("panel-editor").classList.toggle("hidden", tab !== "editor");
}

function setRightTab(tab) {
  state.rightTab = tab;
  for (const t of ["timeline", "slow", "markdown", "json"]) {
    $(`right-tab-${t}`).classList.toggle("active", t === tab);
    $(`tab-${t}`).classList.toggle("hidden", t !== tab);
  }
}

function syncFrameFilterChips() {
  $("frame-filter-all").classList.toggle("active", state.frameFilter === "all");
  $("frame-filter-bad").classList.toggle("active", state.frameFilter === "bad");
}

function loadPreset(key) {
  const p = PRESETS[key];
  if (!p) return;
  pendingLog?.abort();
  pendingRules?.abort();
  state.preset = key;
  $("compare").hidden = key !== "incident";
  $("compare").textContent = "查看修复后";
  $("source").textContent = "";
  resetFilters();
  state.selectedFrame = null;
  state.violationFilter = "all";
  els.frameDrawer.classList.add("hidden");
  els.logEditor.value = p.log;
  els.rulesEditor.value = p.rules;
  els.cfgTimeout.value = String(p.timeout);
  els.cfgHbGap.value = String(p.hbGap);
  els.cfgHbMethods.value = p.hbMethods;
  els.cfgSlowN.value = String(p.slowN);
  $("relaxed-rpc").checked = false;
  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.preset === key);
  });
  runAnalysis();
}

function copyText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(`已复制${label}`),
      () => fallbackCopy(text, label)
    );
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  ta.remove();
  showToast(`已复制${label}`);
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`已下载 ${filename}`);
}

let pendingLog;
let pendingRules;

function readLocal(file, onText) {
  const reader = new FileReader();
  reader.onerror = () => showToast("文件读取失败，请检查文件是否可用");
  reader.onload = () => {
    let text;
    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(reader.result);
    } catch {
      showToast("文件编码无效，请使用 UTF-8");
      return;
    }
    onText(text);
  };
  reader.readAsArrayBuffer(file);
  return reader;
}

function handleFile(file) {
  if (!file) return;
  pendingLog?.abort();
  pendingLog = readLocal(file, text => {
    const preset = PRESETS[state.preset];
    if (preset && els.rulesEditor.value === preset.rules) els.rulesEditor.value = "";
    if (preset && els.cfgTimeout.value === String(preset.timeout)) els.cfgTimeout.value = "5000";
    if (preset && els.cfgHbGap.value === String(preset.hbGap)) els.cfgHbGap.value = "30000";
    if (preset && els.cfgHbMethods.value === preset.hbMethods) els.cfgHbMethods.value = "ping,heartbeat,keepalive";
    resetFilters();
    customSource(file.name);
    els.logEditor.value = text;
    runAnalysis();
    showToast(`已离线加载 ${file.name}`);
  });
}

// Event bindings
$("load-rules").onclick = () => $("rules-file").click();
$("rules-file").onchange = e => {
  const file = e.target.files[0];
  if (!file) return;
  pendingRules?.abort();
  pendingRules = readLocal(file, text => {
    els.rulesEditor.value = text;
    runAnalysis();
    showToast(`已载入规则 ${file.name}`);
  });
  e.target.value = "";
};
els.rulesEditor.addEventListener("input", () => pendingRules?.abort());
document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => loadPreset(btn.dataset.preset));
});

$("file-input").addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  handleFile(file);
  e.target.value = "";
});

document.querySelectorAll("[data-policy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.policy = btn.dataset.policy;
    $("policy-any").classList.toggle("active", state.policy === "any");
    $("policy-errors").classList.toggle("active", state.policy === "errors");
    renderAll();
  });
});

document.querySelectorAll("[data-left-tab]").forEach((btn) => {
  btn.addEventListener("click", () => setLeftTab(btn.dataset.leftTab));
});

document.querySelectorAll("[data-right-tab]").forEach((btn) => {
  btn.addEventListener("click", () => setRightTab(btn.dataset.rightTab));
});

document.querySelectorAll("[data-frame-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.frameFilter = btn.dataset.frameFilter;
    syncFrameFilterChips();
    renderFrames();
  });
});

els.frameSearch.addEventListener("input", () => {
  state.frameSearch = els.frameSearch.value;
  renderFrames();
});

els.frameList.addEventListener("click", (e) => {
  const row = e.target.closest(".frame-row");
  if (row) selectFrame(Number(row.dataset.frame), false);
});

$("drawer-close").addEventListener("click", () => {
  els.frameDrawer.classList.add("hidden");
  state.selectedFrame = null;
  renderFrames();
});

els.violationFilters.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-vfilter]");
  if (!btn) return;
  state.violationFilter = btn.dataset.vfilter;
  renderViolationFilters();
  renderTimeline();
});

els.timelineList.addEventListener("click", (e) => {
  const item = e.target.closest(".violation-item");
  if (item) selectFrame(Number(item.dataset.frame), true);
});

els.slowList.addEventListener("click", (e) => {
  const row = e.target.closest(".slow-row");
  if (row) selectFrame(Number(row.dataset.frame), true);
});

$("btn-clear-rules").addEventListener("click", () => {
  pendingRules?.abort();
  els.rulesEditor.value = "";
  runAnalysis();
  showToast("已清空规则（当前仅运行内置检查）");
});

document.querySelectorAll("[data-raw-fmt]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.rawFmt = btn.dataset.rawFmt;
    $("btn-dl-json").textContent = state.rawFmt === "json" ? "下载 .json" : "下载 .txt";
    $("raw-fmt-json").classList.toggle("active", state.rawFmt === "json");
    $("raw-fmt-text").classList.toggle("active", state.rawFmt === "text");
    renderRawOutput();
  });
});

$("btn-copy-md").addEventListener("click", () => {
  if (state.lastResult) copyText(state.lastResult.markdown, " Markdown 报告");
});

$("btn-dl-md").addEventListener("click", () => {
  if (state.lastResult) {
    downloadFile("wirelint-report.md", state.lastResult.markdown, "text/markdown;charset=utf-8");
  }
});

$("btn-copy-raw").addEventListener("click", () => {
  if (state.lastResult) {
    copyText(els.rawOutput.textContent, state.rawFmt === "json" ? " JSON" : "纯文本报告");
  }
});

$("btn-dl-json").addEventListener("click", () => {
  if (state.lastResult) {
    const json = state.rawFmt === "json";
    downloadFile(json ? "wirelint-report.json" : "wirelint-report.txt", els.rawOutput.textContent,
      json ? "application/json;charset=utf-8" : "text/plain;charset=utf-8");
  }
});

// Live debounced re-analysis on editor/config edits
let debounceTimer = null;
function scheduleRun() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(runAnalysis, 120);
}

for (const input of [
  $("relaxed-rpc"),
  els.logEditor,
  els.rulesEditor,
  els.cfgTimeout,
  els.cfgHbGap,
  els.cfgHbMethods,
  els.cfgSlowN,
]) {
  input.addEventListener("input", scheduleRun);
}

// Drag & Drop anywhere on the page
let dragDepth = 0;
window.addEventListener("dragenter", (e) => {
  e.preventDefault();
  dragDepth++;
  els.dropOverlay.classList.add("visible");
});
window.addEventListener("dragleave", () => {
  dragDepth = Math.max(0, dragDepth - 1);
  if (dragDepth === 0) els.dropOverlay.classList.remove("visible");
});
window.addEventListener("dragover", (e) => e.preventDefault());
window.addEventListener("drop", (e) => {
  e.preventDefault();
  dragDepth = 0;
  els.dropOverlay.classList.remove("visible");
  const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  handleFile(file);
});

// The replay reads the same frame metadata and findings as the report.
const advice = {
  invalid_frame: ["JSON-RPC 消息格式错误", "检查版本、参数类型、请求 ID，以及响应中的 result 和 error。"],
  duplicate_request_id: ["请求 ID 在途复用", "等待上一条请求完成，或使用独立的请求 ID。"],
  response_without_request: ["响应缺少对应请求", "按 ID 和传输方向核对抓包起点。"],
  timestamp_regression: ["时间戳回退", "检查日志合并顺序与两端时钟。"],
  seq_duplicate: ["序号重复", "核对重发记录及去重策略。"],
  seq_regression: ["消息乱序", "检查到达顺序及重连后的序号重置规则。"],
  require_before: ["缺少前置操作", "检查发送顺序，先执行规则要求的前置操作。"],
  require_ok_before: ["鉴权尚未成功", "等待成功响应后再发送依赖该操作的请求。"],
  seq_gap: ["消息序列缺失", "检查断线重连和漏发记录，从最后一个连续序号补拉。"],
  timeout: ["请求超时", "按请求 ID 关联服务端日志，检查排队时间与下游调用。"],
  duplicate_response: ["响应重复到达", "检查重试与重复推送，按请求 ID 去重。"],
  orphan_request: ["请求没有响应", "核对连接断开时间，检查服务端是否遗漏了返回路径。"],
  heartbeat_gap: ["心跳间隔超限", "检查定时器是否暂停，以及网络是否中断。"],
  pong_timeout: ["心跳应答超时", "检查反向 Pong 是否丢失，必要时重建连接。"],
  abnormal_disconnect: ["连接异常中断", "检查网络和关闭握手记录。"],
  data_after_close: ["关闭后仍在发送数据", "连接关闭时停止业务队列，并在重连后恢复。"],
  illegal_transition: ["状态跳转非法", "核对当前状态和允许的状态转移。"],
  field_assertion_failed: ["载荷字段不符合规则", "对照 expect 规则检查字段路径、值和类型。"],
  forbidden_in_state: ["当前状态禁止此操作", "检查状态机的 forbid 规则。"],
  max_gap_exceeded: ["消息推送中断", "检查订阅是否失效，以及推送周期是否合理。"],
};

function messageName(frame) {
  try {
    const doc = JSON.parse(frame.raw);
    let data = doc.payload ?? doc.data ?? doc.message ?? doc;
    if (typeof data === "string") data = JSON.parse(data);
    if (Array.isArray(data)) return "batch ×" + data.length;
    if (typeof data.method === "string") return data.method;
    if (data.error) return "error";
    if ("result" in data) return "result";
    if (typeof doc.type === "string") return doc.type;
  } catch { /* The engine reports malformed payloads separately. */ }
  return "data";
}

const canvas = $("trace");
const theme = getComputedStyle(document.documentElement);
const traceColor = key => theme.getPropertyValue("--" + key).trim();
let cursor = 0;
let timer;
let speed = 1;
let events = [];
let faults = [];
let stepWidth;
let startX;
let visibleStart;
let visibleCount;
let flight;

function markFaults() {
  const bar = $("markers");
  bar.width = bar.clientWidth;
  bar.height = 5;
  const ctx = bar.getContext("2d");
  for (const i of faults) {
    ctx.fillStyle = events[i].issue.severity === "error" ? traceColor("error") : traceColor("warn");
    ctx.fillRect((bar.width - 3) * i / Math.max(1, events.length - 1), 0, 3, 5);
  }
}

function drawTrace() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = window.devicePixelRatio || 1;
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.font = '12px Consolas, monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (!events.length) {
    ctx.fillStyle = traceColor("ink-muted");
    ctx.fillText("暂无可回放的消息帧", width / 2, height / 2);
    return;
  }
  const left = width < 500 ? 54 : 82;
  const right = width - 18;
  const top = 54;
  const bottom = height - 56;
  const outgoing = traceColor("accent");
  const incoming = traceColor("in-tag");
  visibleCount = Math.min(events.length, Math.max(1, Math.floor((right - left) / 43)));
  visibleStart = Math.max(0, Math.min(cursor - Math.floor(visibleCount / 2), events.length - visibleCount));
  stepWidth = (right - left) / visibleCount;
  startX = left + stepWidth / 2;
  const selectedX = startX + (cursor - visibleStart) * stepWidth;
  ctx.fillStyle = "#f3f7ff";
  ctx.fillRect(selectedX - stepWidth / 2, 0, stepWidth, height);
  for (const [y, color, label] of [[top, outgoing, "客户端"], [bottom, incoming, "服务端"]]) {
    ctx.fillStyle = color;
    ctx.fillText(label, left / 2, y);
    ctx.fillStyle = color + "55";
    ctx.fillRect(left, y, right - left, 1);
  }
  for (let i = 0; i < visibleCount; i++) {
    const { frame, issue, name } = events[visibleStart + i];
    const x = startX + i * stepWidth;
    const out = frame.dir === "out";
    const from = out ? top : bottom;
    const to = out ? bottom : top;
    const sign = out ? 1 : -1;
    const color = issue ? (issue.severity === "error" ? traceColor("error") : traceColor("warn")) : (out ? outgoing : incoming);
    const selected = visibleStart + i === cursor;
    const span = Math.min(stepWidth * .32, 25);
    const mid = height / 2;
    if (selected) {
      const packet = $("packet");
      packet.style.color = color;
      packet.style.offsetPath = `path("M ${x - span} ${from} C ${x - span} ${mid} ${x + span} ${mid} ${x + span} ${to}")`;
    }
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = selected ? 3 : 1.7;
    ctx.beginPath();
    ctx.moveTo(x - span, from);
    ctx.bezierCurveTo(x - span, mid, x + span, mid, x + span, to - sign * 6);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x - span, from, selected ? 5 : 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + span, to);
    ctx.lineTo(x + span - 4, to - sign * 9);
    ctx.lineTo(x + span + 4, to - sign * 9);
    ctx.fill();
    ctx.restore();
    if (issue || selected) {
      ctx.fillStyle = traceColor("surface");
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.arc(x, mid, 9, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.fillText(issue ? "!" : "•", x, mid);
    }
    ctx.fillStyle = selected ? color : traceColor("ink-muted");
    ctx.fillText("#" + frame.index, x, from - sign * 18, stepWidth - 4);
    ctx.fillStyle = color;
    const label = name.length > 12 ? name.slice(0, 11) + "…" : name;
    const neighbor = events[visibleStart + i - 1];
    const next = events[visibleStart + i + 1];
    const crowded = neighbor?.frame.dir === frame.dir || next?.frame.dir === frame.dir;
    ctx.fillText(label, Math.min(right - 14, x), from - sign * 37, stepWidth * (crowded ? .95 : 1.52));
  }
}

function showEvent(index) {
  cursor = index;
  const event = events[index];
  $("seek").value = index;
  $("position").textContent = (event ? index + 1 : 0) + " / " + events.length;
  $("locate").disabled = !event;
  $("issue-index").textContent = faults.length ? "异常 " + (faults.indexOf(index) + 1 || "–") + " / " + faults.length : "无异常帧";
  $("prev").disabled = $("next").disabled = !faults.length;
  drawTrace();
  if (!event) {
    $("insight").textContent = "导入 JSONL 日志或选择演示场景。";
    return;
  }
  const { frame, issue, name } = event;
  let [title, tip] = advice[issue?.kind] || [issue?.kind || "此帧通过检查", ""];
  if (state.preset === "incident" && issue?.kind === "require_before" && issue.detail.includes('required "auth"')) {
    title = "未鉴权就发起交易";
    tip = "第 1 帧已提交订单，第 3 帧才发起鉴权。应等待 auth 成功后再下单。";
  }
  const line = "#" + frame.index + " · " + (frame.dir === "out" ? "客户端 → 服务端" : "服务端 → 客户端");
  const time = fmtNum(frame.ts_ms - events[0].frame.ts_ms) + " ms";
  const rpcError = name === "error" && /"error"\s*:/.test(frame.raw);
  if (!issue && rpcError) {
    title = "收到 RPC 错误响应";
    tip = "消息格式通过检查，业务调用失败。查看原始帧中的错误码和消息。";
  }
  const content = issue ? event.issues.map(v => v.detail).join(" / ") : frame.raw;
  $("insight").innerHTML = `
    <div class="event-meta"><span>${line}</span><span>${time}</span></div>
    <h3 class="${issue?.severity || (rpcError ? "warning" : "ok")}">${escapeHtml(title)}</h3>
    <code>${escapeHtml(name)}${issue ? " · " + escapeHtml(issue.kind) : ""}</code>
    <p>${escapeHtml(content)}</p><div>${escapeHtml(tip)}</div>`;
}

function pause() {
  clearInterval(timer);
  flight?.cancel();
  timer = null;
  $("play").setAttribute("aria-label", "播放");
  $("play").classList.remove("playing");
}

function replay() {
  if (cursor === events.length - 1) showEvent(0);
  $("play").setAttribute("aria-label", "暂停");
  $("play").classList.add("playing");
  const duration = 1050 / speed;
  function animatePacket() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    flight = $("packet").animate([
      { offsetDistance: "0%", opacity: 0 },
      { offsetDistance: "10%", opacity: 1 },
      { offsetDistance: "90%", opacity: 1 },
      { offsetDistance: "100%", opacity: 0 },
    ], duration);
  }
  animatePacket();
  timer = setInterval(() => {
    if (cursor === events.length - 1) return pause();
    showEvent(cursor + 1);
    animatePacket();
  }, duration);
}

function resetTrace() {
  pause();
  const grouped = new Map();
  state.issuesByFrame = grouped;
  for (const issue of state.lastResult.report.violations) {
    if (!grouped.has(issue.frame)) grouped.set(issue.frame, []);
    grouped.get(issue.frame).push(issue);
  }
  faults = [];
  events = state.lastResult.frames_meta.map((frame, i) => {
    const issues = grouped.get(frame.index) || [];
    const issue = issues.find(v => v.severity === "error") || issues[0];
    if (issue) faults.push(i);
    return { frame, issues, issue, name: messageName(frame) };
  });
  $("seek").max = Math.max(0, events.length - 1);
  $("play").disabled = $("seek").disabled = events.length < 2;
  markFaults();
  showEvent(faults[0] || 0);
}

$("play").onclick = () => timer ? pause() : replay();
$("seek").oninput = e => {
  pause();
  showEvent(Number(e.target.value));
};
$("speed").onclick = () => {
  speed = speed === 4 ? 1 : speed * 2;
  $("speed").textContent = speed + "×";
  if (timer) {
    pause();
    replay();
  }
};
$("prev").onclick = () => {
  pause();
  showEvent(faults.findLast(i => i < cursor) ?? faults.at(-1));
};
$("next").onclick = () => {
  pause();
  showEvent(faults.find(i => i > cursor) ?? faults[0]);
};
$("locate").onclick = () => selectFrame(events[cursor].frame.index);
canvas.onclick = e => {
  if (!events.length) return;
  pause();
  const i = Math.round((e.offsetX - startX) / stepWidth);
  showEvent(visibleStart + Math.max(0, Math.min(i, visibleCount - 1)));
};
new ResizeObserver(drawTrace).observe(canvas);
new ResizeObserver(markFaults).observe($("markers"));
$("upload-btn").onkeydown = e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    $("file-input").click();
  }
};

function resetFilters() {
  state.violationFilter = "all";
  state.frameFilter = "all";
  els.frameSearch.value = state.frameSearch = "";
  syncFrameFilterChips();
  setLeftTab("inspector");
  setRightTab("timeline");
}

function customSource(name) {
  state.preset = null;
  $("source").textContent = name;
  $("compare").hidden = true;
  document.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
}

els.logEditor.addEventListener("input", () => {
  pendingLog?.abort();
  customSource("自定义日志");
});
$("compare").onclick = () => {
  const repair = els.logEditor.value !== repairedLog;
  els.logEditor.value = repair ? repairedLog : PRESETS.incident.log;
  $("compare").textContent = repair ? "返回故障现场" : "查看修复后";
  $("source").textContent = repair ? "修复样例" : "";
  resetFilters();
  runAnalysis();
  if (repair) showToast("已模拟修正鉴权顺序、序号、响应和心跳，并按当前规则复验");
};

// Initial load
loadPreset("incident");
