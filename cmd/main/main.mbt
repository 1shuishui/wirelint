///|
/// WireLint CLI: offline WebSocket / JSON-RPC message-stream violation
/// checker for terminals and CI pipelines.
///
/// Examples:
///   moon run cmd/main -- samples/session.jsonl --rules samples/rules.txt
///   moon run cmd/main -- samples/session.jsonl -r samples/rules.txt -f markdown --fail-on errors
///   cat samples/session.jsonl | moon run cmd/main -- - --format json
///   moon run cmd/main -- --demo

///|
let demo_log : String =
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

///|
let demo_rules : String =
  #|initial connected
  #|require auth before * dir=out
  #|on auth dir=out from connected to authed
  #|on subscribe dir=out from authed to streaming
  #|seq params.seq monotonic dir=in reset_on reconnect

///|
fn get_str_opt(matches : @argparse.Matches, key : String) -> String? {
  match matches.values.get(key) {
    Some(arr) => arr.get(0)
    None => None
  }
}

///|
fn parse_nonneg_double_opt(
  matches : @argparse.Matches,
  key : String,
  fallback : Double,
) -> Result[Double, String] {
  match get_str_opt(matches, key) {
    Some(raw) => {
      let parsed = @string.parse_double(raw.trim()) catch {
        _ =>
          return Err(
            "invalid --\{key} '\{raw}' (expected a non-negative number)",
          )
      }
      if parsed < 0.0 || !parsed.is_finite() {
        return Err("invalid --\{key} '\{raw}' (must be >= 0)")
      }
      Ok(parsed)
    }
    None => Ok(fallback)
  }
}

///|
fn parse_nonneg_int_opt(
  matches : @argparse.Matches,
  key : String,
  fallback : Int32,
) -> Result[Int32, String] {
  match get_str_opt(matches, key) {
    Some(raw) => {
      let parsed = @string.parse_int(raw.trim()) catch {
        _ =>
          return Err(
            "invalid --\{key} '\{raw}' (expected a non-negative integer)",
          )
      }
      if parsed < 0 {
        return Err("invalid --\{key} '\{raw}' (must be >= 0)")
      }
      Ok(parsed)
    }
    None => Ok(fallback)
  }
}

///|
async fn eprintln(msg : String) -> Unit {
  @stdio.stderr.write(@utf8.encode("\{msg}\n")) catch {
    _ => ()
  }
}

///|
async fn main {
  let cmd = @argparse.Command(
    "wirelint",
    version="0.3.0",
    about="Offline WebSocket / JSON-RPC message-stream protocol violation checker",
    flags=[
      FlagArg(
        "relaxed-rpc",
        long="relaxed-rpc",
        about="Allow legacy messages without JSON-RPC 2.0 envelope checks",
      ),
      FlagArg(
        "demo",
        long="demo",
        about="Run the built-in sample trading session and rules",
      ),
      FlagArg(
        "strict-input",
        long="strict-input",
        about="Exit with code 2 on empty input, JSONL issues or rule syntax errors",
      ),
    ],
    options=[
      OptionArg(
        "max-violations",
        long="max-violations",
        about="Allow up to N violations counted by --fail-on (default: 0)",
      ),
      OptionArg(
        "rules",
        short='r',
        long="rules",
        about="Path to state-machine rules file (JSON or DSL)",
      ),
      OptionArg(
        "format",
        short='f',
        long="format",
        default_values=["text"],
        about="Report output format: text (default), markdown, or json",
      ),
      OptionArg(
        "output",
        short='o',
        long="output",
        about="Write report to this file path instead of stdout",
      ),
      OptionArg(
        "timeout",
        long="timeout",
        default_values=["5000"],
        about="RPC timeout threshold in ms (default: 5000)",
      ),
      OptionArg(
        "hb-gap",
        long="hb-gap",
        default_values=["30000"],
        about="Heartbeat gap threshold in ms (default: 30000)",
      ),
      OptionArg(
        "hb-methods",
        long="hb-methods",
        default_values=["ping,heartbeat,keepalive"],
        about="Comma-separated heartbeat method names (default: ping,heartbeat,keepalive)",
      ),
      OptionArg(
        "slow-top",
        long="slow-top",
        default_values=["10"],
        about="Number of slowest completed RPC calls to report (default: 10)",
      ),
      OptionArg(
        "fail-on",
        long="fail-on",
        default_values=["any"],
        about="CI gate exit policy: any (default), errors (ignore warnings), or never",
      ),
    ],
    positionals=[
      PositionArg(
        "input",
        num_args=ValueRange(lower=0, upper=1),
        about="Path to input .jsonl log file, '-' for stdin, or omit to run built-in demo",
      ),
    ],
  )
  let matches = cmd.parse(env=@env.get_env_vars()) catch {
    err => {
      eprintln(err.to_string())
      @env.exit(2)
      return
    }
  }
  let run_demo = matches.flags.get("demo").unwrap_or(false)
  let strict_input = matches.flags.get("strict-input").unwrap_or(false)
  let input_opt = get_str_opt(matches, "input")
  let rules_opt = get_str_opt(matches, "rules")
  let format = get_str_opt(matches, "format").unwrap_or("text")
  let output_opt = get_str_opt(matches, "output")
  let fail_on = get_str_opt(matches, "fail-on").unwrap_or("any")
  let policy : @lib.FailOn? = match fail_on {
    "any" => Some(Any)
    "errors" => Some(ErrorsOnly)
    "never" => None
    _ => {
      eprintln(
        "Error: unknown --fail-on '\{fail_on}' (expected any, errors, or never)",
      )
      @env.exit(2)
      return
    }
  }
  if output_opt is Some(path) {
    let output = @fs.realpath(path) catch { _ => path }
    for source in [input_opt, rules_opt] {
      if source is Some(file) && file != "-" {
        let original = @fs.realpath(file) catch { _ => file }
        if output == original {
          eprintln("Error: output would overwrite input or rules")
          @env.exit(2)
        }
      }
    }
  }
  let budget = match parse_nonneg_int_opt(matches, "max-violations", 0) {
    Ok(n) => n
    Err(msg) => {
      eprintln("Error: " + msg)
      @env.exit(2)
      0
    }
  }
  let use_demo = run_demo || input_opt is None
  let log_text = if use_demo {
    demo_log
  } else {
    let input_path = input_opt.unwrap()
    if input_path == "-" {
      let bytes = @stdio.stdin.read_all() catch {
        err => {
          eprintln("Error: failed to read stdin: \{Repr(err)}")
          @env.exit(2)
          b""
        }
      }
      @utf8.decode(bytes) catch {
        _ => {
          eprintln("Error: stdin is not valid UTF-8")
          @env.exit(2)
          ""
        }
      }
    } else {
      @fs.read_text(input_path) catch {
        err => {
          eprintln("Error: failed to read '\{input_path}': \{Repr(err)}")
          @env.exit(2)
          ""
        }
      }
    }
  }
  let rules_text = match rules_opt {
    Some(rpath) =>
      @fs.read_text(rpath) catch {
        err => {
          eprintln("Error: failed to read rules '\{rpath}': \{Repr(err)}")
          @env.exit(2)
          ""
        }
      }
    None => if use_demo { demo_rules } else { "" }
  }
  let defaults = @lib.default_config()
  let timeout_ms = match
    parse_nonneg_double_opt(matches, "timeout", defaults.timeout_ms) {
    Ok(v) => v
    Err(msg) => {
      eprintln("Error: \{msg}")
      @env.exit(2)
      defaults.timeout_ms
    }
  }
  let heartbeat_gap_ms = match
    parse_nonneg_double_opt(matches, "hb-gap", defaults.heartbeat_gap_ms) {
    Ok(v) => v
    Err(msg) => {
      eprintln("Error: \{msg}")
      @env.exit(2)
      defaults.heartbeat_gap_ms
    }
  }
  let slow_top_n = match
    parse_nonneg_int_opt(matches, "slow-top", defaults.slow_top_n) {
    Ok(v) => v
    Err(msg) => {
      eprintln("Error: \{msg}")
      @env.exit(2)
      defaults.slow_top_n
    }
  }
  let cfg : @lib.Config = {
    timeout_ms,
    heartbeat_methods: @lib.parse_heartbeat_methods(
      get_str_opt(matches, "hb-methods").unwrap_or("ping,heartbeat,keepalive"),
    ),
    heartbeat_gap_ms,
    slow_top_n,
  }
  let (report, issues, rule_errors) = @lib.analyze_jsonl(
    log_text,
    rules_text,
    cfg,
    strict_rpc=!matches.flags.get("relaxed-rpc").unwrap_or(false),
  )
  let rendered = match format {
    "text" => @lib.report_to_text(report)
    "markdown" | "md" => @lib.report_to_markdown(report)
    "json" => @lib.report_to_json(report)
    other => {
      eprintln(
        "Error: unknown --format '\{other}' (expected text, markdown, or json)",
      )
      @env.exit(2)
      ""
    }
  }
  match output_opt {
    Some(out_path) =>
      @fs.write_text(out_path, rendered) catch {
        err => {
          eprintln("Error: failed to write '\{out_path}': \{Repr(err)}")
          @env.exit(2)
        }
      }
    None => println(rendered)
  }
  if issues.length() > 0 {
    eprintln("wirelint: \{issues.length()} parse issue(s):")
    for issue in issues {
      eprintln("  line \{issue.line}: \{issue.message}")
    }
  }
  if rule_errors.length() > 0 {
    eprintln("wirelint: \{rule_errors.length()} rule syntax error(s):")
    for err in rule_errors {
      eprintln("  \{err}")
    }
  }
  if strict_input && report.frames == 0 {
    eprintln("wirelint: no usable frames")
    @env.exit(2)
  }
  if strict_input && (issues.length() > 0 || rule_errors.length() > 0) {
    @env.exit(2)
  }
  if policy is Some(gate) {
    @env.exit(@lib.exit_code_with(report, gate, max_violations=budget))
  }
}
