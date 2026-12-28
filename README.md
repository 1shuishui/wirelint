# WireLint

WebSocket / JSON-RPC 消息流抓包与协议违约检查器。读导出的消息日志（JSONL），离线诊断协议违约，报告按时间轴定位到具体帧号。纯 MoonBit、零第三方依赖，可跑在 wasm/js/native：浏览器版可把日志拖进网页离线诊断，同一套代码也能通过原生 CLI 进 CI 做门禁。

- **在线离线诊断工作台（GitHub Pages）**：[https://1shuishui.github.io/wirelint/](https://1shuishui.github.io/wirelint/)
- **包仓库（mooncakes.io）**：[1shuishui/wirelint](https://mooncakes.io/docs/1shuishui/wirelint)

## 安装

安装 [MoonBit 工具链](https://www.moonbitlang.com/download/)，运行 `moon version --all` 确认 moonc 版本至少为 `1.0.0-rc3`。

作为 MoonBit 库安装：

```bash
moon add 1shuishui/wirelint
```

或从源码构建独立原生 CLI：

```bash
git clone https://github.com/1shuishui/wirelint.git
cd wirelint
moon build --target native --release cmd/main
moon run cmd/main -- samples/session.jsonl -r samples/rules.txt --fail-on never
moon test --target all
```

样例应报告 6 项违约（3 个错误、3 个警告）。`--fail-on never` 方便演示。省略它时该样例返回 1。

## 解决什么问题

长连接联调时最难查的不是单帧格式，而是**流级违约**：请求发了没响应、响应 ID 重复、未鉴权先发业务帧、断线重连后序列号跳跃、心跳断档导致被服务端踢下线。人工翻日志逐帧对 ID 既慢又漏。WireLint 把整段会话当作协议状态机来校验，一次给出全部违约及帧号。

## 输入格式

每行一个 JSON 对象（JSONL）：

```json
{"ts": 1735689600123, "dir": "out", "payload": {"jsonrpc": "2.0", "id": 1, "method": "auth", "params": {}}}
```

字段别名：`ts`/`timestamp`/`time`（epoch 毫秒、秒级浮点自动缩放或 ISO-8601 字符串，如 `2026-01-01T08:00:00.500+08:00`），`dir`/`direction`（`in`/`out`、`send`/`recv`、`client`/`server`，大小写不敏感），`payload`/`data`/`message`（可以是对象，也可以是装着帧体的 JSON 字符串）。没有 payload 字段时整行即帧体。坏行不会中断分析，会作为 parse issue 单独报告。样例见 `samples/session.jsonl`。

## 检查项

每份日志表示一个连接。报告的帧号对应原始 JSONL 行号（从 1 开始，计入空行和坏行），`frames` 只统计解析成功的帧。CLI 和网页默认逐项检查 JSON-RPC 2.0，包括批量消息。版本必须为字符串 `"2.0"`，方法名须非空，参数须为对象或数组。错误响应须含整数 `code` 和字符串 `message`。不合规的消息会报告 `invalid_frame`，不会消耗在途请求或触发状态跳转。旧日志可使用 `--relaxed-rpc` 或勾选「兼容旧版 RPC」。库接口沿用兼容模式，传入 `strict_rpc=true` 开启相同检查。

JSON 报告的 `violations[].id` 保留数字与字符串的区别，无关联 ID 时为 `null`。无法识别请求的标准错误响应允许 `id: null`，只计入响应统计。超过安全整数范围的数字 ID 应改用字符串。

WebSocket 控制事件使用顶层 `type` 字段，独立于 JSON-RPC 方法。运行 `moon run cmd/main -- samples/control.jsonl --fail-on never` 可复现以下诊断：

- 第 3 行的 `ping` 在 `--hb-gap`（默认 30000 毫秒）内没有收到反向 `pong`，报告 `pong_timeout`。仅在后续时间戳已超过期限时判定。
- 第 4 行的 `disconnect` 之前没有 `close`，报告 `abnormal_disconnect`。关闭码 1006 也会触发该错误。
- 第 5 行在连接关闭后传输数据，报告 `data_after_close`。

- **孤儿请求** `orphan_request`：发了 id 没等到响应（定位到请求帧）
- **重复响应** `duplicate_response`、**无请求响应** `response_without_request`
- **在途 ID 复用** `duplicate_request_id`
- **超时** `timeout`（可配阈值）+ **延迟分位统计**（min / avg / p50 / p95 / p99 / max）+ **最慢调用 Top N**（id/方法/帧号/耗时）
- **错误响应统计** `error_responses`：汇总返回 JSON-RPC `error` 的响应数
- **心跳断档** `heartbeat_gap`（心跳方法与间隔可配）
- **非法帧** `invalid_frame`（含空 batch `[]`、请求的空值或非标 id 类型、`result`/`error`/`method` 冲突帧）、**时间戳倒退** `timestamp_regression`
- 批量帧（JSON-RPC batch 数组）自动展开；数字 id 与字符串 id 严格区分（`1` ≠ `"1"`）；双向请求按方向配对

## 复现样例

以下为合成的协议测试数据。每条命令都可以在仓库根目录单独执行。

```bash
moon run cmd/main -- samples/clean.jsonl -r samples/rules.txt --strict-input
moon run cmd/main -- samples/sequence.jsonl -r samples/rules.txt --fail-on never
moon run cmd/main -- samples/mcp.jsonl -r samples/mcp.json --fail-on never -f markdown
moon run cmd/main -- samples/lsp.jsonl --fail-on never -f json
```

| 样例 | 预期结果 |
| --- | --- |
| clean | 10 帧，零违约，正常关闭 |
| sequence | 第 2 行跳号，第 3 行重复，第 4 行时间戳和序号回退，重连后基线重置 |
| mcp | 第 2 行握手完成前列出工具，第 7 行耗时 6170 ms，第 8 行请求无响应 |
| lsp | 第 2 行响应同时出现 result 和 error，第 3 行正确配对，第 4 行字符串 ID 与数字 ID 不匹配 |

## JSON 状态机

`-r` 和网页「导入规则」自动识别 JSON 与文本规则。以下配置要求在初始化成功后才能调用工具。完整握手与失败重试见 [mcp.json](samples/mcp.json)。

```json
{
  "initial": "connected",
  "transitions": [
    {"method":"initialize","from":"connected","to":"starting","dir":"out"},
    {"event":"on_ok","method":"initialize","from":"starting","to":"ready","dir":"in"},
    {"method":"tools/*","from":"ready","to":"ready","dir":"out"}
  ],
  "rules": ["expect tools/call params.name exists dir=out"]
}
```

`event` 默认为 `on`。响应事件可用 `on_ok` 或 `on_error`，此时 `dir` 表示响应方向。`rules` 中每项是一条文本规则。库调用者也可直接构造 `RuleSet` 传给 `analyze`。

## 状态机规则 DSL

```
initial connected
require auth before * dir=out
require_ok auth before trade.* dir=out
on auth dir=out from connected to authing
on_ok auth from authing to authed
on_error auth from authing to connected
on subscribe dir=out from authed to streaming
forbid trade.* in connected,authing
expect * jsonrpc == "2.0"
expect auth params.token exists dir=out
seq params.seq monotonic dir=in reset_on reconnect
max_gap tick 5000 dir=in
```

- `require A before B`：B（精确名、前缀通配如 `trade.*` 或 `*`）不得在 A 出现之前发送
- `require_ok A before B`：B 不得在 A 收到**成功响应**之前发送（鉴权失败后发业务帧直接命中 `require_ok_before`）
- `on M from S to T`：方法触发的状态转移；`on_ok M` / `on_error M`：分别在请求 M 收到成功/错误响应时触发状态转移；`from` 支持 `*` 或逗号列表（如 `connected,authing`）
- `forbid M in S`：状态 S（支持逗号列表）下禁止 M
- `expect M 路径 (exists | == JSON值 | != JSON值)`：对匹配方法帧做载荷字段断言（违约类型 `field_assertion_failed`）
- `seq 路径 monotonic`：载荷中数值字段须逐帧 +1（支持 batch 批量帧），跳号/重复/倒退分别报告；`reset_on M` 在重连类方法出现时重置基线
- `max_gap 方法 毫秒`：该方法相邻帧间隔不得超过上限，抓推送流停滞与自定义心跳（warning 级）
- `dir=in|out` 限定方向，省略为双向（无效或重复 `dir=` 选项会报规则解析错误）

## 命令行 CLI 用法

`--max-violations N` 默认值为 0。只有计数超过 N 才返回 1，`--fail-on errors` 只统计错误，`--fail-on never` 跳过违约门禁。`--strict-input` 遇到空日志、解析问题或规则语法错误时返回 2，优先于违约门禁。

```bash
# 校验本地 JSONL 日志与规则文件（有违约退出码 1）
moon run cmd/main -- samples/session.jsonl --rules samples/rules.txt

# 输出 Markdown 事故报告，CI 门禁仅在 error 级违约时失败（放行 warning）
moon run cmd/main -- samples/session.jsonl -r samples/rules.txt -f markdown --fail-on errors

# 从标准输入管道读取并输出 JSON 报告
cat samples/session.jsonl | moon run cmd/main -- - --format json --fail-on never

# 无参数运行内置样例演示
moon run cmd/main
```

## 库 API 用法

```moonbit
let (report, issues, rule_errors) = @wirelint.analyze_jsonl(
  log_text,
  rules_text,
  @wirelint.default_config(),
  strict_rpc=true,
)
println(@wirelint.report_to_text(report)) // 人读报告（含 error/warning 分级与 p50/p95/p99 延迟）
println(@wirelint.report_to_markdown(report)) // Markdown 事故摘要
let json = @wirelint.report_to_json(report) // 工具/Web UI（含 severity 与 latency 统计）
// CI 门禁：任意违约退出 1，或仅 error 级违约退出 1
@env.exit(@wirelint.exit_code(report))
// @env.exit(@wirelint.exit_code_with(report, @wirelint.FailOn::ErrorsOnly))
```

场景示例：`moon run examples/scenarios`（CI 门禁、自定义阈值、响应触发规则、JSON 报告）。

样例会话的报告节选：

```
[frame 1 @ 0 ms] error require_before [id 1]: method "trade.place" sent before required "auth"
[frame 9 @ 500 ms] warning seq_gap: params.seq jumped 102 -> 105 (missing 2)
[frame 12 @ 9000 ms] warning timeout [id 4]: request id 4 (order.query, frame 11) took 8300 ms > 5000 ms
[frame 13 @ 9100 ms] error duplicate_response [id 4]: duplicate response for id 4
[frame 14 @ 9200 ms] error orphan_request [id 5]: request id 5 (order.cancel, out) never got a response
[frame 15 @ 60000 ms] warning heartbeat_gap: heartbeat "ping" (out) gap 59400 ms since frame 10 > 30000 ms
```

## 与生态相邻包的区别

- JSON-RPC 运行时类包（如 moonjrpc）解决「怎么收发」，WireLint 解决「录下来的流有没有违约」，不做传输。
- Agent 追踪类包（如 moon-trace）记录 Agent 执行轨迹；本项目面向 WebSocket/JSON-RPC 协议会话的离线校验与状态机规则。

## 离线 Web 诊断工作台

浏览器优先运行 MoonBit WASM-GC 引擎，缺少 WASM-GC 或 JS 字符串内建支持时使用 MoonBit JS 版本。两种引擎均在本地处理日志（`web/`，详见 [docs/web-host.md](docs/web-host.md)）：

- **在线体验**：[https://1shuishui.github.io/wirelint/](https://1shuishui.github.io/wirelint/)（日志 100% 本地浏览器计算，不上传服务器）
- **单文件离线演示**：直接用浏览器双击打开 `web/standalone.html`（无需联网、无需本地服务器），内置 5 个场景（交易会话事故、鉴权失败与恢复、心跳失联、正常会话、2000 帧压测）。点击播放可按帧序回放，选择异常后可查看原始帧。在交易场景点击「查看修复后」，同一套规则会对修复样例重新计算，默认违约数从 6 降到 0。工作台支持拖拽 `.jsonl` 日志、在线改规则 DSL、点击违约定位高亮原帧、切换 CI 门禁策略（`Any` / `ErrorsOnly`）以及一键导出 Markdown / JSON 报告。
- **从 MoonBit 源码重新构建**：

```bash
./scripts/build-web.sh
```

## 开发

```bash
moon check --deny-warn
moon test --target all
moon build --target native --release cmd/main
bash scripts/build-web.sh
node scripts/test-parity.mjs  # Node.js 24，核对三端报告及 CLI 退出码
```

MIT License。零第三方依赖。
