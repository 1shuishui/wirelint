// CI contract for the native CLI, browser WASM-GC and JS fallback.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { analyze_session as js } from "../web/wirelint.js";

const bytes = readFileSync("web/wirelint.wasm");
const { instance } = await WebAssembly.instantiate(bytes, {}, {
  builtins: ["js-string"], importedStringConstants: "_",
});
const wasm = instance.exports.analyze_session;
const read = name => readFileSync("samples/" + name, "utf8");

function cli(args, expected, input = "") {
  const result = spawnSync("moon", ["run", "--release", "cmd/main", "--", ...args],
    { input, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
  assert.equal(result.status, expected, args.join(" ") + "\n" + (result.error || result.stderr));
  return result.stdout;
}

const cases = [
  ["clean", "rules.txt", []],
  ["session", "rules.txt", ["require_before", "seq_gap", "timeout", "duplicate_response", "orphan_request", "heartbeat_gap"]],
  ["control", "", ["pong_timeout", "abnormal_disconnect", "data_after_close"]],
  ["mcp", "mcp.json", ["illegal_transition", "timeout", "orphan_request"]],
  ["lsp", "", ["invalid_frame", "response_without_request"]],
  ["sequence", "rules.txt", ["seq_gap", "seq_duplicate", "timestamp_regression", "seq_regression"]],
];

function compare(name, log, rules, expected) {
  const args = [log, rules ? read(rules) : "", 5000, 30000, "ping,heartbeat,keepalive", 10, 0];
  const result = JSON.parse(wasm(...args));
  assert.deepEqual(result, JSON.parse(js(...args)), name);
  if (expected) assert.deepEqual(result.report.violations.map(v => v.kind), expected, name);
  assert.deepEqual(result.parse_issues, []);
  assert.deepEqual(result.rule_errors, []);
  const flags = ["-", "--format", "json", "--strict-input"];
  if (rules) flags.push("-r", "samples/" + rules);
  const exit = result.report.violations.length ? 1 : 0;
  assert.deepEqual(JSON.parse(cli(flags, exit, log)), result.report, name);
  console.log(name, "native / wasm-gc / js OK");
  return result.report;
}

for (const [name, rules, expected] of cases) {
  compare(name, read(name + ".jsonl"), rules, expected);
}

// Replayable bidirectional batches with collisions, malformed items and late replies.
let seed = 419871;
function random(limit) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return Math.floor(seed / 2 ** 32 * limit);
}

function message() {
  const id = random(2) ? random(64) : String(random(64));
  const rpc = { jsonrpc: "2.0", id };
  switch (random(5)) {
    case 0: return { ...rpc, method: "auth" };
    case 1: return { ...rpc, method: "subscribe", params: { seq: random(50) } };
    case 2: return { ...rpc, result: true };
    case 3: return { ...rpc, error: { code: -32000, message: "失败" } };
    default: return { id, method: "auth" };
  }
}

const mixed = Array.from({ length: 2000 }, (_, i) => JSON.stringify({
  ts: i * 50, dir: random(2) ? "in" : "out",
  payload: Array.from({ length: 1 + random(4) }, message),
})).join("\r\n\n");
const report = compare("seed 419871", mixed, "rules.txt");
assert.equal(report.frames, 2000);
assert.ok(report.violations.some(v => v.kind === "invalid_frame"));
assert.ok(report.violations.every(v => v.frame % 2 === 1));

const mcp = ["samples/mcp.jsonl", "-r", "samples/mcp.json", "--max-violations", "2"];
cli(mcp, 1);
cli([...mcp, "--fail-on", "errors"], 0);
cli(["-", "--strict-input"], 2, "\n");
cli(["-", "--strict-input"], 2, "{broken");
cli(["-", "--timeout", "Infinity"], 2);
cli(["-", "--max-violations", "-1"], 2);
cli(["-", "--relaxed-rpc"], 0, '{"method":"ping"}');
cli(["-"], 1, '{"method":"ping"}');
