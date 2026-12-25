///|
/// WireLint demo CLI: analyzes an embedded sample session
/// (same content as samples/session.jsonl + samples/rules.txt)
/// and prints the frame-precise violation report. Hosts feed
/// real logs through @lib.analyze_jsonl; the library is pure
/// MoonBit, so the same code runs offline in a web page (WASM)
/// where a JSONL log is dragged in.

///|
fn main {
  let log =
    #|{"ts":0,"dir":"out","payload":{"jsonrpc":"2.0","id":1,"method":"trade.place","params":{"symbol":"BTC","qty":1}}}
    #|{"ts":40,"dir":"in","payload":{"jsonrpc":"2.0","id":1,"error":{"code":-32000,"message":"not authed"}}}
    #|{"ts":100,"dir":"out","payload":{"jsonrpc":"2.0","id":2,"method":"auth","params":{"token":"***"}}}
    #|{"ts":180,"dir":"in","payload":{"jsonrpc":"2.0","id":2,"result":{"ok":true}}}
    #|{"ts":200,"dir":"out","payload":{"jsonrpc":"2.0","id":3,"method":"subscribe","params":{"channel":"ticks"}}}
    #|{"ts":260,"dir":"in","payload":{"jsonrpc":"2.0","id":3,"result":{"ok":true}}}
    #|{"ts":300,"dir":"in","payload":{"jsonrpc":"2.0","method":"tick","params":{"seq":101,"price":97000}}}
    #|{"ts":400,"dir":"in","payload":{"jsonrpc":"2.0","method":"tick","params":{"seq":102,"price":97010}}}
    #|{"ts":500,"dir":"in","payload":{"jsonrpc":"2.0","method":"tick","params":{"seq":105,"price":97040}}}
    #|{"ts":600,"dir":"out","payload":{"jsonrpc":"2.0","method":"ping"}}
    #|{"ts":700,"dir":"out","payload":{"jsonrpc":"2.0","id":4,"method":"order.query","params":{"id":"A1"}}}
    #|{"ts":9000,"dir":"in","payload":{"jsonrpc":"2.0","id":4,"result":{"status":"filled"}}}
    #|{"ts":9100,"dir":"in","payload":{"jsonrpc":"2.0","id":4,"result":{"status":"filled"}}}
    #|{"ts":9200,"dir":"out","payload":{"jsonrpc":"2.0","id":5,"method":"order.cancel","params":{"id":"A2"}}}
    #|{"ts":60000,"dir":"out","payload":{"jsonrpc":"2.0","method":"ping"}}
  let rules =
    #|initial connected
    #|require auth before * dir=out
    #|on auth dir=out from connected to authed
    #|on subscribe dir=out from authed to streaming
    #|seq params.seq monotonic dir=in reset_on reconnect
  let (report, issues, rule_errors) = @lib.analyze_jsonl(
    log,
    rules,
    @lib.default_config(),
  )
  println(@lib.report_to_text(report))
  println(@lib.report_to_markdown(report))
  println("parse issues: " + issues.length().to_string())
  println("rule errors: " + rule_errors.length().to_string())
  // CI gate: non-zero exit when the session has violations
  @env.exit(@lib.exit_code(report))
}
