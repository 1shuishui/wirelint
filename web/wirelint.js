var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TP291shuishui8wirelint12LatencyStats(param0, param1, param2, param3, param4, param5, param6) {
  this.count = param0;
  this.min_ms = param1;
  this.avg_ms = param2;
  this.p50_ms = param3;
  this.p95_ms = param4;
  this.p99_ms = param5;
  this.max_ms = param6;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTP291shuishui8wirelint5Value4Null() {}
_M0DTP291shuishui8wirelint5Value4Null.prototype.$tag = 0;
var _M0DTP291shuishui8wirelint5Value4Null__ = new _M0DTP291shuishui8wirelint5Value4Null();
function _M0DTP291shuishui8wirelint5Value4Bool(param0) {
  this._0 = param0;
}
_M0DTP291shuishui8wirelint5Value4Bool.prototype.$tag = 1;
function _M0DTP291shuishui8wirelint5Value3Int(param0) {
  this._0 = param0;
}
_M0DTP291shuishui8wirelint5Value3Int.prototype.$tag = 2;
function _M0DTP291shuishui8wirelint5Value6Double(param0) {
  this._0 = param0;
}
_M0DTP291shuishui8wirelint5Value6Double.prototype.$tag = 3;
function _M0DTP291shuishui8wirelint5Value3Str(param0) {
  this._0 = param0;
}
_M0DTP291shuishui8wirelint5Value3Str.prototype.$tag = 4;
function _M0DTP291shuishui8wirelint5Value3Arr(param0) {
  this._0 = param0;
}
_M0DTP291shuishui8wirelint5Value3Arr.prototype.$tag = 5;
function _M0DTP291shuishui8wirelint5Value3Doc(param0) {
  this._0 = param0;
}
_M0DTP291shuishui8wirelint5Value3Doc.prototype.$tag = 6;
function _M0DTPB6ResultGRP291shuishui8wirelint4RulesE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP291shuishui8wirelint4RulesE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP291shuishui8wirelint4RulesE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP291shuishui8wirelint4RulesE2Ok.prototype.$tag = 1;
function _M0TP291shuishui8wirelint10RpcMessage(param0, param1, param2, param3) {
  this.kind = param0;
  this.id = param1;
  this.method_name = param2;
  this.is_error = param3;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB9ArrayViewGRP291shuishui8wirelint5FrameE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPB3MapGssE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGssE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP291shuishui8wirelint5FrameE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsUdiEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP291shuishui8wirelint7PendingE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB12MutArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB12MutArrayViewGdE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP291shuishui8wirelint5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP291shuishui8wirelint7RuleSet(param0, param1) {
  this.initial_state = param0;
  this.rules = param1;
}
function _M0TPB5ArrayGRP291shuishui8wirelint4RuleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPB6ResultGUsRPB5ArrayGsEEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGUsRPB5ArrayGsEEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGUsRPB5ArrayGsEEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGUsRPB5ArrayGsEEsE2Ok.prototype.$tag = 1;
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPB5ArrayGUsRP291shuishui8wirelint5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP291shuishui8wirelint10JsonParser(param0, param1, param2) {
  this.chars = param0;
  this.pos = param1;
  this.depth = param2;
}
function _M0DTP291shuishui8wirelint4Rule13RequireBefore(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP291shuishui8wirelint4Rule13RequireBefore.prototype.$tag = 0;
function _M0DTP291shuishui8wirelint4Rule15RequireOkBefore(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP291shuishui8wirelint4Rule15RequireOkBefore.prototype.$tag = 1;
function _M0DTP291shuishui8wirelint4Rule10Transition(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP291shuishui8wirelint4Rule10Transition.prototype.$tag = 2;
function _M0DTP291shuishui8wirelint4Rule20ResponseOkTransition(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP291shuishui8wirelint4Rule20ResponseOkTransition.prototype.$tag = 3;
function _M0DTP291shuishui8wirelint4Rule23ResponseErrorTransition(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP291shuishui8wirelint4Rule23ResponseErrorTransition.prototype.$tag = 4;
function _M0DTP291shuishui8wirelint4Rule13ForbidInState(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP291shuishui8wirelint4Rule13ForbidInState.prototype.$tag = 5;
function _M0DTP291shuishui8wirelint4Rule12SeqMonotonic(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP291shuishui8wirelint4Rule12SeqMonotonic.prototype.$tag = 6;
function _M0DTP291shuishui8wirelint4Rule6MaxGap(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP291shuishui8wirelint4Rule6MaxGap.prototype.$tag = 7;
function _M0DTP291shuishui8wirelint4Rule11ExpectField(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP291shuishui8wirelint4Rule11ExpectField.prototype.$tag = 8;
function _M0TPB9ArrayViewGUssEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP291shuishui8wirelint9Violation(param0, param1, param2, param3, param4) {
  this.kind = param0;
  this.id = param1;
  this.frame = param2;
  this.ts_ms = param3;
  this.detail = param4;
}
function _M0TPB5ArrayGURP291shuishui8wirelint10RpcMessageRP291shuishui8wirelint5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGsE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUsiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP291shuishui8wirelint10ParseIssue(param0, param1) {
  this.line = param0;
  this.message = param1;
}
function _M0TP291shuishui8wirelint5Frame(param0, param1, param2, param3, param4, param5) {
  this.index = param0;
  this.control = param1;
  this.ts_ms = param2;
  this.dir = param3;
  this.payload = param4;
  this.raw = param5;
}
function _M0TPB5ArrayGRP291shuishui8wirelint10ParseIssueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP291shuishui8wirelint6Config(param0, param1, param2, param3) {
  this.timeout_ms = param0;
  this.heartbeat_methods = param1;
  this.heartbeat_gap_ms = param2;
  this.slow_top_n = param3;
}
function _M0TPB5ArrayGRP291shuishui8wirelint9ViolationE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRP291shuishui8wirelint7PendingEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP291shuishui8wirelint8SlowCallE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsUdiEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsRP291shuishui8wirelint5FrameEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP291shuishui8wirelint7Pending(param0, param1, param2, param3, param4) {
  this.id = param0;
  this.method_name = param1;
  this.frame = param2;
  this.ts_ms = param3;
  this.dir = param4;
}
function _M0TP291shuishui8wirelint8SlowCall(param0, param1, param2, param3) {
  this.id = param0;
  this.method_name = param1;
  this.frame = param2;
  this.latency_ms = param3;
}
function _M0TP291shuishui8wirelint6Report(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.frames = param0;
  this.requests = param1;
  this.responses = param2;
  this.error_responses = param3;
  this.notifications = param4;
  this.violations = param5;
  this.slow = param6;
  this.latency = param7;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS431GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS432GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS439GcE = 0;
var _M0MPB4Iter4nextN6constrS440GcE = 0;
var _M0MPB4Iter4IterN6constrS465GRPC16string10StringViewE = 0;
var _M0MPB4Iter4IterN6constrS471GcE = 0;
var _M0FP291shuishui8wirelint21empty__latency__statsN6recordS3189 = new _M0TP291shuishui8wirelint12LatencyStats(0, 0, 0, 0, 0, 0, 0);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP291shuishui8wirelint12split__linesN6recordS2581 = new _M0TPC16string10StringView("﻿", 0, 1);
var _M0FP291shuishui8wirelint4trimN6recordS2469 = new _M0TPC16string10StringView(" \t", 0, 2);
var _M0FP291shuishui8wirelint18strip__dir__optionN6recordS2291 = new _M0TPC16string10StringView("dir=", 0, 4);
var _M0FP291shuishui8wirelint13parse__stringN6constrS2408 = 34;
var _M0FP291shuishui8wirelint12parse__valueN6constrS2429 = new _M0DTP291shuishui8wirelint5Value4Bool(true);
var _M0FP291shuishui8wirelint12parse__valueN6constrS2430 = new _M0DTP291shuishui8wirelint5Value4Bool(false);
var _M0FP291shuishui8wirelint12parse__arrayN6constrS2438 = 93;
var _M0FP291shuishui8wirelint13parse__objectN6constrS2449 = 125;
var _M0FP291shuishui8wirelint13parse__objectN6constrS2450 = 58;
var _M0FP291shuishui8wirelint17parse__transitionN6constrS2499 = new _M0DTPB6ResultGRP291shuishui8wirelint4RulesE3Err("method, from and to are required");
var _M0FP291shuishui8wirelint17parse__transitionN6constrS2500 = new _M0DTPB6ResultGRP291shuishui8wirelint4RulesE3Err("dir must be in or out");
var _M0FP291shuishui8wirelint17parse__transitionN6constrS2501 = new _M0DTPB6ResultGRP291shuishui8wirelint4RulesE3Err("event must be on, on_ok or on_error");
var _M0FP291shuishui8wirelint17parse__transitionN6constrS2502 = new _M0DTPB6ResultGRP291shuishui8wirelint4RulesE3Err("expected an object");
var _M0FP291shuishui8wirelint12parse__rulesN6recordS2592 = new _M0TPC16string10StringView("{", 0, 1);
var _M0FP291shuishui8wirelint12parse__rulesN6recordS2593 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0MPC16string10StringView4trimN6recordS937 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4findN6constrS636 = 0;
var _M0FP291shuishui8wirelint25parse__heartbeat__methodsN6recordS3175 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP291shuishui8wirelint13classify__oneN6recordS2687 = new _M0TP291shuishui8wirelint10RpcMessage(3, "", "", false);
var _M0FP291shuishui8wirelint13classify__oneN6recordS2688 = new _M0TP291shuishui8wirelint10RpcMessage(3, "", "", false);
var _M0FP291shuishui8wirelint15method__matchesN6recordS2606 = new _M0TPC16string10StringView("*", 0, 1);
var _M0FP291shuishui8wirelint19check__expect__ruleN7_2abindS2657 = "field_assertion_failed";
var _M0FP291shuishui8wirelint19check__expect__ruleN7_2abindS2658 = "field_assertion_failed";
var _M0FP291shuishui8wirelint19check__expect__ruleN7_2abindS2659 = "field_assertion_failed";
var _M0FP291shuishui8wirelint19check__expect__ruleN7_2abindS2660 = "field_assertion_failed";
var _M0FP291shuishui8wirelint13rule__checkerN7_2abindS2783 = "illegal_transition";
var _M0FP291shuishui8wirelint13rule__checkerN7_2abindS2784 = "require_before";
var _M0FP291shuishui8wirelint13rule__checkerN7_2abindS2785 = "require_ok_before";
var _M0FP291shuishui8wirelint13rule__checkerN7_2abindS2786 = "forbidden_in_state";
var _M0FP291shuishui8wirelint13rule__checkerN7_2abindS2787 = "max_gap_exceeded";
var _M0FP291shuishui8wirelint13rule__checkerN7_2abindS2788 = "illegal_transition";
var _M0FP291shuishui8wirelint13rule__checkerN7_2abindS2789 = "seq_duplicate";
var _M0FP291shuishui8wirelint13rule__checkerN7_2abindS2790 = "seq_regression";
var _M0FP291shuishui8wirelint13rule__checkerN7_2abindS2791 = "seq_gap";
var _M0FP291shuishui8wirelint12rpc__problemN6constrS2728 = "jsonrpc must be the string 2.0";
var _M0FP291shuishui8wirelint12rpc__problemN6constrS2729 = "numeric id exceeds safe precision; use a string id";
var _M0FP291shuishui8wirelint12rpc__problemN6constrS2730 = "id must be a string or number for correlation";
var _M0FP291shuishui8wirelint12rpc__problemN6constrS2731 = "method must be a non-empty string and cannot coexist with result or error";
var _M0FP291shuishui8wirelint12rpc__problemN6constrS2732 = "response requires id and exactly one of result or error";
var _M0FP291shuishui8wirelint12rpc__problemN6constrS2733 = "params must be an object or array";
var _M0FP291shuishui8wirelint12rpc__problemN6constrS2734 = "error requires an integer code and a string message";
var _M0FP291shuishui8wirelint12rpc__problemN6constrS2735 = "expected a JSON-RPC object or non-empty batch";
var _M0FP291shuishui8wirelint10parse__dirN6constrS3072 = 0;
var _M0FP291shuishui8wirelint10parse__dirN6constrS3073 = 1;
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGUsiEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGUsiEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGUsiEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGUsiEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGUsiEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0IP016_24default__implPB2Eq10not__equalGOcE(x, y) {
  return !_M0IPC16option6OptionPB2Eq5equalGcE(x, y);
}
function _M0IP016_24default__implPB7Compare2ltGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) < 0;
}
function _M0IP016_24default__implPB7Compare2gtGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) > 0;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGRPC16string10StringViewE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS432GRPC16string10StringViewE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS431GRPC16string10StringViewE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS440GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS439GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRPC16string10StringViewE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS465GRPC16string10StringViewE;
  }
  return new _M0TPB4IterGRPC16string10StringViewE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS471GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS636;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGsE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGsE([], 0) : new _M0TPB5ArrayGsE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGUsiEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGUsiEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGUsiEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGUsiEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGUsiEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGUsiEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array4pushGUsiEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGUsiEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView4trimN6recordS937;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView12trim_2einner(self, chars);
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string6String5split(self, sep) {
  return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
}
function _M0MPB4Iter9to__arrayGsE(self) {
  const _bind = self.size_hint;
  let result;
  if (_bind === undefined) {
    result = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = _bind;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGsE(_n);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGRPC16string10StringViewE(self);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGUsiEE(result, _x);
      continue;
    }
  }
  return result;
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind = $compare_int(len, other.length);
  if (_bind === 0) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind;
  }
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGRP291shuishui8wirelint5FrameE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return undefined;
    }
  }, len);
}
function _M0MPC15array5Array4iterGRP291shuishui8wirelint5FrameE(self) {
  return _M0MPC15array9ArrayView4iterGRP291shuishui8wirelint5FrameE(new _M0TPB9ArrayViewGRP291shuishui8wirelint5FrameE(self.buf, 0, self.len));
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0IPC16option6OptionPB2Eq5equalGcE(self, other) {
  if (self === -1) {
    return other === -1;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === -1) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0MPC16option6Option6unwrapGdE(self) {
  if (self.$tag === 0) {
    return $panic();
  } else {
    const _Some = self;
    return _Some._0;
  }
}
function _M0MPC16option6Option10unwrap__orGsE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGdE(self, default$$) {
  if (self.$tag === 1) {
    const _Some = self;
    const _t = _Some._0;
    return _t;
  } else {
    return default$$;
  }
}
function _M0MPC16option6Option3mapGRP291shuishui8wirelint5ValuedE(self, f) {
  if (self === undefined) {
    return _M0DTPC16option6OptionGdE4None__;
  } else {
    const _Some = self;
    const _t = _Some;
    return new _M0DTPC16option6OptionGdE4Some(f(_t));
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGssE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGssE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGssE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGssE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGssE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGssE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGssE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGssE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGssE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP291shuishui8wirelint5FrameE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP291shuishui8wirelint5FrameE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP291shuishui8wirelint5FrameE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsUdiEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsUdiEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsUdiEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP291shuishui8wirelint7PendingE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP291shuishui8wirelint7PendingE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP291shuishui8wirelint7PendingE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGssE(self, key, value) {
  _M0MPB3Map15set__with__hashGssE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP291shuishui8wirelint5FrameE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP291shuishui8wirelint5FrameE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsUdiEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsUdiEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP291shuishui8wirelint7PendingE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP291shuishui8wirelint7PendingE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGssE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGssE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP291shuishui8wirelint5FrameE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP291shuishui8wirelint5FrameE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsUdiEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsUdiEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP291shuishui8wirelint7PendingE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP291shuishui8wirelint7PendingE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP291shuishui8wirelint5FrameE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsUdiEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP291shuishui8wirelint7PendingE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRP291shuishui8wirelint5FrameE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRP291shuishui8wirelint7PendingE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map13remove__entryGssE(self, entry) {
  const _bind = entry.prev;
  if (_bind === -1) {
    self.head = entry.next;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry.next;
  }
  const _bind$2 = entry.next;
  if (_bind$2 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$2;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPB3Map11shift__backGssE(self, idx) {
  let _tmp = idx;
  while (true) {
    const cur = _tmp;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind = self.entries[next];
      if (_bind === undefined) {
        break _L;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPB3Map10set__entryGssE(self, _x, cur);
          _tmp = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPB3Map18remove__with__hashGssE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        _M0MPB3Map13remove__entryGssE(self, _entry);
        _M0MPB3Map11shift__backGssE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map18remove__with__hashGsRP291shuishui8wirelint5FrameE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        _M0MPB3Map13remove__entryGssE(self, _entry);
        _M0MPB3Map11shift__backGssE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map18remove__with__hashGsRP291shuishui8wirelint7PendingE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        _M0MPB3Map13remove__entryGssE(self, _entry);
        _M0MPB3Map11shift__backGssE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map6removeGssE(self, key) {
  _M0MPB3Map18remove__with__hashGssE(self, key, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map6removeGsRP291shuishui8wirelint5FrameE(self, key) {
  _M0MPB3Map18remove__with__hashGsRP291shuishui8wirelint5FrameE(self, key, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map6removeGsRP291shuishui8wirelint7PendingE(self, key) {
  _M0MPB3Map18remove__with__hashGsRP291shuishui8wirelint7PendingE(self, key, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPC15array10FixedArray12fill_2einnerGORPB5EntryGsRP291shuishui8wirelint5FrameEE(self, value, start, end) {
  const array_length = self.length;
  if (array_length > 0) {
    if (start >= 0 && start < array_length) {
      let length;
      if (end === undefined) {
        length = array_length - start | 0;
      } else {
        const _Some = end;
        const _e = _Some;
        length = _e >= start && _e <= array_length ? _e - start | 0 : $panic();
      }
      self.fill(value, start, start + length);
      return;
    } else {
      $panic();
      return;
    }
  } else {
    return;
  }
}
function _M0MPB3Map5clearGsRP291shuishui8wirelint5FrameE(self) {
  _M0MPC15array10FixedArray12fill_2einnerGORPB5EntryGsRP291shuishui8wirelint5FrameEE(self.entries, undefined, 0, undefined);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
}
function _M0MPB4Iter11filter__mapGsRP291shuishui8wirelint5FrameE(self, f) {
  return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
    while (true) {
      const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(self);
      if (_bind === undefined) {
        return undefined;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _bind$2 = f(_x);
        if (_bind$2 === undefined) {
        } else {
          const _Some$2 = _bind$2;
          return _Some$2;
        }
        continue;
      }
    }
  }, undefined);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0MPC16double6Double5floor(_tmp) {
  return Math.floor(_tmp);
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15array12MutArrayView4swapGUsiEE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView4swapGdE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGUsiEE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGUsiEE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView5sliceGdE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGdE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGUsiEE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MPC15array12MutArrayView14rev__in__placeGdE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGUsiEE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGUsiEE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGdE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S1823GUsiEE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGUsiEE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S1824GUsiEE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S1823GUsiEE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1823GUsiEE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1823GUsiEE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S1843GdE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGdE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S1844GdE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S1843GdE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1843GdE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1843GdE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byGUsiEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S1824GUsiEE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1824GUsiEE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1824GUsiEE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S1824GUsiEE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGUsiEE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB24fixed__choose__pivot__byGdE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S1844GdE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1844GdE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1844GdE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S1844GdE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGdE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGUsiEE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGUsiEE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__sift__down__byGdE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGdE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGUsiEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGUsiEE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGUsiEE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGUsiEE(_M0MPC15array12MutArrayView5sliceGUsiEE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGdE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGdE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGdE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGdE(_M0MPC15array12MutArrayView5sliceGdE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGUsiEE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGUsiEE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGUsiEE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGUsiEE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB20fixed__partition__byGdE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGdE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGdE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGdE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGUsiEE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGUsiEE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGdE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGUsiEE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGUsiEE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGUsiEE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGUsiEE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGUsiEE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGUsiEE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGUsiEE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGUsiEE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGUsiEE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGUsiEE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGUsiEE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGdE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGdE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGdE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGdE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGdE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGdE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2.$tag === 1) {
      const _Some = pred$2;
      const _p$2 = _Some._0;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGdE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGdE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGdE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGdE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]);
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGdE(right, cmp, new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]), limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGUsiEE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGUsiEE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array12MutArrayView8sort__byGdE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGdE(self, cmp, _M0DTPC16option6OptionGdE4None__, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array8sort__byGUsiEE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGUsiEE(new _M0TPB12MutArrayViewGUsiEE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array8sort__byGdE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGdE(new _M0TPB12MutArrayViewGdE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function _M0IP291shuishui8wirelint7RpcKindPB2Eq5equal(_x_555, _x_556) {
  switch (_x_555) {
    case 0: {
      if (_x_556 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_556 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_556 === 2) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_556 === 3) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0FP291shuishui8wirelint10type__rank(v) {
  switch (v.$tag) {
    case 0: {
      return 0;
    }
    case 2: {
      return 1;
    }
    case 3: {
      return 1;
    }
    case 4: {
      return 2;
    }
    case 6: {
      return 3;
    }
    case 5: {
      return 4;
    }
    default: {
      return 5;
    }
  }
}
function _M0MP291shuishui8wirelint5Value10as__double(self) {
  switch (self.$tag) {
    case 2: {
      const _Int = self;
      const _i = _Int._0;
      return new _M0DTPC16option6OptionGdE4Some(_i + 0);
    }
    case 3: {
      const _Double = self;
      const _d = _Double._0;
      return new _M0DTPC16option6OptionGdE4Some(_d);
    }
    default: {
      return _M0DTPC16option6OptionGdE4None__;
    }
  }
}
function _M0FP291shuishui8wirelint15compare__values(a, b) {
  const ra = _M0FP291shuishui8wirelint10type__rank(a);
  const rb = _M0FP291shuishui8wirelint10type__rank(b);
  if (ra !== rb) {
    return ra < rb ? -1 : 1;
  } else {
    _L: {
      switch (a.$tag) {
        case 0: {
          if (b.$tag === 0) {
            return 0;
          } else {
            break _L;
          }
        }
        case 1: {
          const _Bool = a;
          const _x = _Bool._0;
          if (b.$tag === 1) {
            const _Bool$2 = b;
            const _y = _Bool$2._0;
            return _x === _y ? 0 : !_x ? -1 : 1;
          } else {
            break _L;
          }
        }
        case 4: {
          const _Str = a;
          const _x$2 = _Str._0;
          if (b.$tag === 4) {
            const _Str$2 = b;
            const _y = _Str$2._0;
            return _x$2 === _y ? 0 : _M0IP016_24default__implPB7Compare2ltGsE(_x$2, _y) ? -1 : 1;
          } else {
            break _L;
          }
        }
        case 5: {
          const _Arr = a;
          const _xs = _Arr._0;
          if (b.$tag === 5) {
            const _Arr$2 = b;
            const _ys = _Arr$2._0;
            let result = 0;
            let i = 0;
            while (true) {
              if (result === 0 && (i < _xs.len && i < _ys.len)) {
                const _bind = i;
                if (_bind < 0 || _bind >= _xs.len) {
                  $panic();
                }
                const _tmp = _xs.buf[_bind];
                const _bind$2 = i;
                if (_bind$2 < 0 || _bind$2 >= _ys.len) {
                  $panic();
                }
                result = _M0FP291shuishui8wirelint15compare__values(_tmp, _ys.buf[_bind$2]);
                i = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return result !== 0 ? result : _xs.len < _ys.len ? -1 : _xs.len > _ys.len ? 1 : 0;
          } else {
            break _L;
          }
        }
        case 6: {
          const _Doc = a;
          const _xs$2 = _Doc._0;
          if (b.$tag === 6) {
            const _Doc$2 = b;
            const _ys = _Doc$2._0;
            let result = 0;
            let i = 0;
            while (true) {
              if (result === 0 && (i < _xs$2.len && i < _ys.len)) {
                const _bind = i;
                if (_bind < 0 || _bind >= _xs$2.len) {
                  $panic();
                }
                const _p = _xs$2.buf[_bind]._0;
                const _bind$2 = i;
                if (_bind$2 < 0 || _bind$2 >= _ys.len) {
                  $panic();
                }
                const _p$2 = _ys.buf[_bind$2]._0;
                if (!(_p === _p$2)) {
                  let _tmp;
                  const _bind$3 = i;
                  if (_bind$3 < 0 || _bind$3 >= _xs$2.len) {
                    $panic();
                  }
                  const _tmp$2 = _xs$2.buf[_bind$3]._0;
                  const _bind$4 = i;
                  if (_bind$4 < 0 || _bind$4 >= _ys.len) {
                    $panic();
                  }
                  if (_M0IP016_24default__implPB7Compare2ltGsE(_tmp$2, _ys.buf[_bind$4]._0)) {
                    _tmp = -1;
                  } else {
                    _tmp = 1;
                  }
                  result = _tmp;
                } else {
                  const _bind$3 = i;
                  if (_bind$3 < 0 || _bind$3 >= _xs$2.len) {
                    $panic();
                  }
                  const _tmp = _xs$2.buf[_bind$3]._1;
                  const _bind$4 = i;
                  if (_bind$4 < 0 || _bind$4 >= _ys.len) {
                    $panic();
                  }
                  result = _M0FP291shuishui8wirelint15compare__values(_tmp, _ys.buf[_bind$4]._1);
                }
                i = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return result !== 0 ? result : _xs$2.len < _ys.len ? -1 : _xs$2.len > _ys.len ? 1 : 0;
          } else {
            break _L;
          }
        }
        default: {
          break _L;
        }
      }
    }
    const x = _M0MPC16option6Option6unwrapGdE(_M0MP291shuishui8wirelint5Value10as__double(a));
    const y = _M0MPC16option6Option6unwrapGdE(_M0MP291shuishui8wirelint5Value10as__double(b));
    return x < y ? -1 : x > y ? 1 : 0;
  }
}
function _M0FP291shuishui8wirelint13values__equal(a, b) {
  return _M0FP291shuishui8wirelint15compare__values(a, b) === 0;
}
function _M0MP291shuishui8wirelint5Value10get__field(self, name) {
  if (self.$tag === 6) {
    const _Doc = self;
    const _fields = _Doc._0;
    let found = undefined;
    const _bind = _fields.len;
    const _bind$2 = _fields.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const pair = _bind$2[_];
        if (pair._0 === name) {
          found = pair._1;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return found;
  } else {
    return undefined;
  }
}
function _M0FP291shuishui8wirelint11split__path(path) {
  const parts = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = path.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = path.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = path.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 46) {
        _M0MPC15array5Array4pushGUsiEE(parts, buf.val);
        buf.val = "";
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGUsiEE(parts, buf.val);
  return parts;
}
function _M0FP291shuishui8wirelint10get__parts(v, parts, i) {
  let _tmp = v;
  let _tmp$2 = i;
  _L: while (true) {
    const v$2 = _tmp;
    const i$2 = _tmp$2;
    if (i$2 >= parts.len) {
      return v$2;
    } else {
      switch (v$2.$tag) {
        case 6: {
          if (i$2 < 0 || i$2 >= parts.len) {
            $panic();
          }
          const _bind = _M0MP291shuishui8wirelint5Value10get__field(v$2, parts.buf[i$2]);
          if (_bind === undefined) {
            return undefined;
          } else {
            const _Some = _bind;
            const _next = _Some;
            _tmp = _next;
            _tmp$2 = i$2 + 1 | 0;
            continue _L;
          }
        }
        case 5: {
          const _Arr = v$2;
          const _items = _Arr._0;
          const collected = new _M0TPB5ArrayGRP291shuishui8wirelint5ValueE([], 0);
          const _bind$2 = _items.len;
          const _bind$3 = _items.buf;
          let _tmp$3 = 0;
          while (true) {
            const _ = _tmp$3;
            if (_ < _bind$2) {
              const item = _bind$3[_];
              const _bind$4 = _M0FP291shuishui8wirelint10get__parts(item, parts, i$2);
              if (_bind$4 === undefined) {
              } else {
                const _Some = _bind$4;
                const _found = _Some;
                _M0MPC15array5Array4pushGUsiEE(collected, _found);
              }
              _tmp$3 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return collected.len === 0 ? undefined : new _M0DTP291shuishui8wirelint5Value3Arr(collected);
        }
        default: {
          return undefined;
        }
      }
    }
  }
}
function _M0MP291shuishui8wirelint5Value9get__path(self, path) {
  const parts = _M0FP291shuishui8wirelint11split__path(path);
  return _M0FP291shuishui8wirelint10get__parts(self, parts, 0);
}
function _M0FP291shuishui8wirelint12empty__rules() {
  return new _M0TP291shuishui8wirelint7RuleSet("initial", new _M0TPB5ArrayGRP291shuishui8wirelint4RuleE([], 0));
}
function _M0FP291shuishui8wirelint12split__words(line) {
  const chars = _M0MPC16string6String9to__array(line);
  const out = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let has_token = false;
  let in_quote = false;
  let escaped = false;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const c = chars.buf[i];
      if (in_quote) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
        has_token = true;
        if (escaped) {
          escaped = false;
        } else {
          if (c === 92) {
            escaped = true;
          } else {
            if (c === 34) {
              in_quote = false;
            }
          }
        }
      } else {
        if (c === 32 || c === 9) {
          if (has_token) {
            _M0MPC15array5Array4pushGUsiEE(out, buf.val);
            buf.val = "";
            has_token = false;
          }
        } else {
          if (c === 34 && !has_token) {
            in_quote = true;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
          has_token = true;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (has_token) {
    _M0MPC15array5Array4pushGUsiEE(out, buf.val);
  }
  return out;
}
function _M0FP291shuishui8wirelint18strip__dir__option(words) {
  let dir = "";
  const rest = new _M0TPB5ArrayGsE([], 0);
  const _bind = words.len;
  const _bind$2 = words.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const w = _bind$2[_];
      if (_M0MPC16string6String11has__prefix(w, _M0FP291shuishui8wirelint18strip__dir__optionN6recordS2291)) {
        if (dir.length > 0) {
          return new _M0DTPB6ResultGUsRPB5ArrayGsEEsE3Err(`duplicate direction option \"${w}\"`);
        }
        if (w === "dir=in") {
          dir = "in";
        } else {
          if (w === "dir=out") {
            dir = "out";
          } else {
            return new _M0DTPB6ResultGUsRPB5ArrayGsEEsE3Err(`invalid direction option \"${w}\" (expected dir=in or dir=out)`);
          }
        }
      } else {
        _M0MPC15array5Array4pushGUsiEE(rest, w);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGUsRPB5ArrayGsEEsE2Ok({ _0: dir, _1: rest });
}
function _M0FP291shuishui8wirelint4peek(p) {
  if (p.pos < p.chars.len) {
    const _bind = p.chars;
    const _bind$2 = p.pos;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _bind.buf[_bind$2];
  } else {
    return -1;
  }
}
function _M0FP291shuishui8wirelint8skip__ws(p) {
  while (true) {
    let _tmp;
    if (p.pos < p.chars.len) {
      let _tmp$2;
      const _bind = p.chars;
      const _bind$2 = p.pos;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      if (_bind.buf[_bind$2] === 32) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        const _bind$3 = p.chars;
        const _bind$4 = p.pos;
        if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
          $panic();
        }
        if (_bind$3.buf[_bind$4] === 10) {
          _tmp$3 = true;
        } else {
          let _tmp$4;
          const _bind$5 = p.chars;
          const _bind$6 = p.pos;
          if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
            $panic();
          }
          if (_bind$5.buf[_bind$6] === 9) {
            _tmp$4 = true;
          } else {
            const _bind$7 = p.chars;
            const _bind$8 = p.pos;
            if (_bind$8 < 0 || _bind$8 >= _bind$7.len) {
              $panic();
            }
            _tmp$4 = _bind$7.buf[_bind$8] === 13;
          }
          _tmp$3 = _tmp$4;
        }
        _tmp$2 = _tmp$3;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      p.pos = p.pos + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP291shuishui8wirelint14parse__literal(p, word, value) {
  const letters = _M0MPC16string6String9to__array(word);
  if ((p.pos + letters.len | 0) > p.chars.len) {
    return undefined;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < letters.len) {
      const _bind = p.chars;
      const _bind$2 = p.pos + i | 0;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const _tmp$2 = _bind.buf[_bind$2];
      if (i < 0 || i >= letters.len) {
        $panic();
      }
      if (_tmp$2 !== letters.buf[i]) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  p.pos = p.pos + letters.len | 0;
  return value;
}
function _M0FP291shuishui8wirelint13parse__number(p) {
  const len = p.chars.len;
  let neg = false;
  let _tmp;
  if (p.pos < len) {
    const _bind = p.chars;
    const _bind$2 = p.pos;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    _tmp = _bind.buf[_bind$2] === 45;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    neg = true;
    p.pos = p.pos + 1 | 0;
  }
  if (p.pos >= len) {
    return undefined;
  }
  let int_val = 0n;
  let int_overflow = false;
  let dbl_val = 0;
  const _bind = p.chars;
  const _bind$2 = p.pos;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  const first = _bind.buf[_bind$2];
  if (first === 48) {
    p.pos = p.pos + 1 | 0;
    let _tmp$2;
    if (p.pos < len) {
      let _tmp$3;
      const _bind$3 = p.chars;
      const _bind$4 = p.pos;
      if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
        $panic();
      }
      if (_bind$3.buf[_bind$4] >= 48) {
        const _bind$5 = p.chars;
        const _bind$6 = p.pos;
        if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
          $panic();
        }
        _tmp$3 = _bind$5.buf[_bind$6] <= 57;
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      return undefined;
    }
  } else {
    if (first >= 49 && first <= 57) {
      while (true) {
        let _tmp$2;
        if (p.pos < len) {
          let _tmp$3;
          const _bind$3 = p.chars;
          const _bind$4 = p.pos;
          if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
            $panic();
          }
          if (_bind$3.buf[_bind$4] >= 48) {
            const _bind$5 = p.chars;
            const _bind$6 = p.pos;
            if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
              $panic();
            }
            _tmp$3 = _bind$5.buf[_bind$6] <= 57;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          const _bind$3 = p.chars;
          const _bind$4 = p.pos;
          if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
            $panic();
          }
          const d = _bind$3.buf[_bind$4] - 48 | 0;
          dbl_val = dbl_val * 10 + (d + 0);
          if (!int_overflow) {
            if (BigInt.asIntN(64, int_val) > BigInt.asIntN(64, 922337203685477580n)) {
              int_overflow = true;
            } else {
              const next = BigInt.asUintN(64, BigInt.asUintN(64, int_val * 10n) + BigInt.asUintN(64, BigInt(d)));
              if (BigInt.asIntN(64, next) < BigInt.asIntN(64, 0n)) {
                int_overflow = true;
              } else {
                int_val = next;
              }
            }
          }
          p.pos = p.pos + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      return undefined;
    }
  }
  let is_float = false;
  let leading_frac_zeros = 0;
  let _tmp$2;
  if (p.pos < len) {
    const _bind$3 = p.chars;
    const _bind$4 = p.pos;
    if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
      $panic();
    }
    _tmp$2 = _bind$3.buf[_bind$4] === 46;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    is_float = true;
    p.pos = p.pos + 1 | 0;
    let _tmp$3;
    if (p.pos >= len) {
      _tmp$3 = true;
    } else {
      let _tmp$4;
      const _bind$3 = p.chars;
      const _bind$4 = p.pos;
      if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
        $panic();
      }
      if (_bind$3.buf[_bind$4] < 48) {
        _tmp$4 = true;
      } else {
        const _bind$5 = p.chars;
        const _bind$6 = p.pos;
        if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
          $panic();
        }
        _tmp$4 = _bind$5.buf[_bind$6] > 57;
      }
      _tmp$3 = _tmp$4;
    }
    if (_tmp$3) {
      return undefined;
    }
    let frac_num = 0;
    let frac_div = 1;
    let frac_digits = 0;
    while (true) {
      let _tmp$4;
      if (p.pos < len) {
        let _tmp$5;
        const _bind$3 = p.chars;
        const _bind$4 = p.pos;
        if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
          $panic();
        }
        if (_bind$3.buf[_bind$4] >= 48) {
          const _bind$5 = p.chars;
          const _bind$6 = p.pos;
          if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
            $panic();
          }
          _tmp$5 = _bind$5.buf[_bind$6] <= 57;
        } else {
          _tmp$5 = false;
        }
        _tmp$4 = _tmp$5;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        const _bind$3 = p.chars;
        const _bind$4 = p.pos;
        if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
          $panic();
        }
        const d = _bind$3.buf[_bind$4] - 48 | 0;
        if (dbl_val === 0 && (frac_digits === 0 && d === 0)) {
          if (leading_frac_zeros < 10000) {
            leading_frac_zeros = leading_frac_zeros + 1 | 0;
          }
        } else {
          if (frac_digits < 18) {
            frac_num = frac_num * 10 + (d + 0);
            frac_div = frac_div * 10;
            frac_digits = frac_digits + 1 | 0;
          }
        }
        p.pos = p.pos + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    dbl_val = dbl_val + frac_num / frac_div;
  }
  let exp_val = 0;
  let exp_neg = false;
  let _tmp$3;
  if (p.pos < len) {
    let _tmp$4;
    const _bind$3 = p.chars;
    const _bind$4 = p.pos;
    if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
      $panic();
    }
    if (_bind$3.buf[_bind$4] === 101) {
      _tmp$4 = true;
    } else {
      const _bind$5 = p.chars;
      const _bind$6 = p.pos;
      if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
        $panic();
      }
      _tmp$4 = _bind$5.buf[_bind$6] === 69;
    }
    _tmp$3 = _tmp$4;
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    is_float = true;
    p.pos = p.pos + 1 | 0;
    let _tmp$4;
    if (p.pos < len) {
      let _tmp$5;
      const _bind$3 = p.chars;
      const _bind$4 = p.pos;
      if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
        $panic();
      }
      if (_bind$3.buf[_bind$4] === 43) {
        _tmp$5 = true;
      } else {
        const _bind$5 = p.chars;
        const _bind$6 = p.pos;
        if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
          $panic();
        }
        _tmp$5 = _bind$5.buf[_bind$6] === 45;
      }
      _tmp$4 = _tmp$5;
    } else {
      _tmp$4 = false;
    }
    if (_tmp$4) {
      const _bind$3 = p.chars;
      const _bind$4 = p.pos;
      if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
        $panic();
      }
      exp_neg = _bind$3.buf[_bind$4] === 45;
      p.pos = p.pos + 1 | 0;
    }
    let _tmp$5;
    if (p.pos >= len) {
      _tmp$5 = true;
    } else {
      let _tmp$6;
      const _bind$3 = p.chars;
      const _bind$4 = p.pos;
      if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
        $panic();
      }
      if (_bind$3.buf[_bind$4] < 48) {
        _tmp$6 = true;
      } else {
        const _bind$5 = p.chars;
        const _bind$6 = p.pos;
        if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
          $panic();
        }
        _tmp$6 = _bind$5.buf[_bind$6] > 57;
      }
      _tmp$5 = _tmp$6;
    }
    if (_tmp$5) {
      return undefined;
    }
    while (true) {
      let _tmp$6;
      if (p.pos < len) {
        let _tmp$7;
        const _bind$3 = p.chars;
        const _bind$4 = p.pos;
        if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
          $panic();
        }
        if (_bind$3.buf[_bind$4] >= 48) {
          const _bind$5 = p.chars;
          const _bind$6 = p.pos;
          if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
            $panic();
          }
          _tmp$7 = _bind$5.buf[_bind$6] <= 57;
        } else {
          _tmp$7 = false;
        }
        _tmp$6 = _tmp$7;
      } else {
        _tmp$6 = false;
      }
      if (_tmp$6) {
        const _bind$3 = p.chars;
        const _bind$4 = p.pos;
        if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
          $panic();
        }
        const d = _bind$3.buf[_bind$4] - 48 | 0;
        if (exp_val < 10000) {
          exp_val = (Math.imul(exp_val, 10) | 0) + d | 0;
        }
        p.pos = p.pos + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (!is_float && !int_overflow) {
    if (!neg && BigInt.asIntN(64, int_val) <= BigInt.asIntN(64, 2147483647n)) {
      return new _M0DTP291shuishui8wirelint5Value3Int(Number(BigInt.asIntN(32, int_val)) | 0);
    }
    if (neg && BigInt.asIntN(64, int_val) <= BigInt.asIntN(64, 2147483648n)) {
      const signed = BigInt.asUintN(64, -int_val);
      return new _M0DTP291shuishui8wirelint5Value3Int(Number(BigInt.asIntN(32, signed)) | 0);
    }
  }
  let res = !is_float && !int_overflow ? $f64_convert_i64(BigInt.asIntN(64, int_val)) : dbl_val;
  const net_exp = (exp_neg ? -exp_val | 0 : exp_val) - leading_frac_zeros | 0;
  if (net_exp !== 0 && res !== 0) {
    let pows_buf = [10, 100, 10000, 100000000, 1e+016, 1e+032, 1e+064, 1e+128, 1e+256];
    let pows_len = 9;
    let e = net_exp < 0 ? -net_exp | 0 : net_exp;
    if (net_exp < 0 && e > 300) {
      res = res / 1e+300;
      e = e - 300 | 0;
    } else {
      if (net_exp > 0 && e > 308) {
        res = res * 1e+300;
        e = e - 300 | 0;
      }
    }
    if (e >= 512) {
      res = net_exp < 0 ? 0 : res * 1e+308 * 1e+308;
    } else {
      let factor = 1;
      let idx = 0;
      while (true) {
        if (e > 0 && idx < pows_len) {
          if ((e & 1) === 1) {
            const _tmp$4 = factor;
            const _bind$3 = idx;
            if (_bind$3 < 0 || _bind$3 >= pows_len) {
              $panic();
            }
            factor = _tmp$4 * pows_buf[_bind$3];
          }
          e = e >> 1;
          idx = idx + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      res = net_exp < 0 ? res / factor : res * factor;
    }
  }
  if (res !== res || res > 1.7976931348623157e+308) {
    return undefined;
  }
  return new _M0DTP291shuishui8wirelint5Value6Double(neg ? -res : res);
}
function _M0FP291shuishui8wirelint8hex__val(c) {
  return c >= 48 && c <= 57 ? c - 48 | 0 : c >= 97 && c <= 102 ? (c - 97 | 0) + 10 | 0 : c >= 65 && c <= 70 ? (c - 65 | 0) + 10 | 0 : undefined;
}
function _M0FP291shuishui8wirelint11parse__hex4(p) {
  if ((p.pos + 4 | 0) > p.chars.len) {
    return undefined;
  }
  let val = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 4) {
      const _bind = p.chars;
      const _bind$2 = p.pos + i | 0;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const _bind$3 = _M0FP291shuishui8wirelint8hex__val(_bind.buf[_bind$2]);
      if (_bind$3 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$3;
        const _d = _Some;
        val = val << 4 | _d;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  p.pos = p.pos + 4 | 0;
  return val;
}
function _M0FP291shuishui8wirelint13parse__string(p) {
  if (_M0IP016_24default__implPB2Eq10not__equalGOcE(_M0FP291shuishui8wirelint4peek(p), _M0FP291shuishui8wirelint13parse__stringN6constrS2408)) {
    return undefined;
  }
  p.pos = p.pos + 1 | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    if (p.pos < p.chars.len) {
      const _bind = p.chars;
      const _bind$2 = p.pos;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const c = _bind.buf[_bind$2];
      if (c === 34) {
        p.pos = p.pos + 1 | 0;
        return buf.val;
      } else {
        if (c === 92) {
          if ((p.pos + 1 | 0) >= p.chars.len) {
            return undefined;
          }
          const _bind$3 = p.chars;
          const _bind$4 = p.pos + 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
            $panic();
          }
          const e = _bind$3.buf[_bind$4];
          p.pos = p.pos + 2 | 0;
          switch (e) {
            case 34: {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
              break;
            }
            case 92: {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 92);
              break;
            }
            case 47: {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 47);
              break;
            }
            case 98: {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 8);
              break;
            }
            case 102: {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 12);
              break;
            }
            case 110: {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
              break;
            }
            case 114: {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 13);
              break;
            }
            case 116: {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
              break;
            }
            case 117: {
              const _bind$5 = _M0FP291shuishui8wirelint11parse__hex4(p);
              if (_bind$5 === undefined) {
                return undefined;
              } else {
                const _Some = _bind$5;
                const _code = _Some;
                if (_code >= 55296 && _code <= 56319) {
                  let _tmp;
                  if ((p.pos + 2 | 0) <= p.chars.len) {
                    let _tmp$2;
                    const _bind$6 = p.chars;
                    const _bind$7 = p.pos;
                    if (_bind$7 < 0 || _bind$7 >= _bind$6.len) {
                      $panic();
                    }
                    if (_bind$6.buf[_bind$7] === 92) {
                      const _bind$8 = p.chars;
                      const _bind$9 = p.pos + 1 | 0;
                      if (_bind$9 < 0 || _bind$9 >= _bind$8.len) {
                        $panic();
                      }
                      _tmp$2 = _bind$8.buf[_bind$9] === 117;
                    } else {
                      _tmp$2 = false;
                    }
                    _tmp = _tmp$2;
                  } else {
                    _tmp = false;
                  }
                  if (_tmp) {
                    p.pos = p.pos + 2 | 0;
                    const _bind$6 = _M0FP291shuishui8wirelint11parse__hex4(p);
                    if (_bind$6 === undefined) {
                      return undefined;
                    } else {
                      const _Some$2 = _bind$6;
                      const _low = _Some$2;
                      if (_low >= 56320 && _low <= 57343) {
                        const cp = (65536 + (_code - 55296 << 10) | 0) + (_low - 56320 | 0) | 0;
                        _M0IPB13StringBuilderPB6Logger11write__char(buf, cp);
                      } else {
                        return undefined;
                      }
                    }
                  } else {
                    return undefined;
                  }
                } else {
                  if (_code >= 56320 && _code <= 57343) {
                    return undefined;
                  } else {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, _code);
                  }
                }
              }
              break;
            }
            default: {
              return undefined;
            }
          }
        } else {
          if (c < 32) {
            return undefined;
          } else {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
            p.pos = p.pos + 1 | 0;
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP291shuishui8wirelint12parse__value(p) {
  _M0FP291shuishui8wirelint8skip__ws(p);
  const _bind = _M0FP291shuishui8wirelint4peek(p);
  if (_bind === -1) {
    return undefined;
  } else {
    const _Some = _bind;
    const _x = _Some;
    switch (_x) {
      case 123: {
        return _M0FP291shuishui8wirelint13parse__object(p);
      }
      case 91: {
        return _M0FP291shuishui8wirelint12parse__array(p);
      }
      case 34: {
        const _bind$2 = _M0FP291shuishui8wirelint13parse__string(p);
        if (_bind$2 === undefined) {
          return undefined;
        } else {
          const _Some$2 = _bind$2;
          const _s = _Some$2;
          return new _M0DTP291shuishui8wirelint5Value3Str(_s);
        }
      }
      case 116: {
        return _M0FP291shuishui8wirelint14parse__literal(p, "true", _M0FP291shuishui8wirelint12parse__valueN6constrS2429);
      }
      case 102: {
        return _M0FP291shuishui8wirelint14parse__literal(p, "false", _M0FP291shuishui8wirelint12parse__valueN6constrS2430);
      }
      case 110: {
        return _M0FP291shuishui8wirelint14parse__literal(p, "null", _M0DTP291shuishui8wirelint5Value4Null__);
      }
      default: {
        return _x === 45 || _x >= 48 && _x <= 57 ? _M0FP291shuishui8wirelint13parse__number(p) : undefined;
      }
    }
  }
}
function _M0FP291shuishui8wirelint12parse__array(p) {
  if (p.depth >= 256) {
    return undefined;
  }
  p.depth = p.depth + 1 | 0;
  p.pos = p.pos + 1 | 0;
  const items = new _M0TPB5ArrayGRP291shuishui8wirelint5ValueE([], 0);
  _M0FP291shuishui8wirelint8skip__ws(p);
  if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0FP291shuishui8wirelint4peek(p), _M0FP291shuishui8wirelint12parse__arrayN6constrS2438)) {
    p.pos = p.pos + 1 | 0;
    p.depth = p.depth - 1 | 0;
    return new _M0DTP291shuishui8wirelint5Value3Arr(items);
  }
  while (true) {
    const _bind = _M0FP291shuishui8wirelint12parse__value(p);
    if (_bind === undefined) {
      p.depth = p.depth - 1 | 0;
      return undefined;
    } else {
      const _Some = _bind;
      const _v = _Some;
      _M0MPC15array5Array4pushGUsiEE(items, _v);
    }
    _M0FP291shuishui8wirelint8skip__ws(p);
    _L: {
      _L$2: {
        const _bind$2 = _M0FP291shuishui8wirelint4peek(p);
        if (_bind$2 === -1) {
          break _L$2;
        } else {
          const _Some = _bind$2;
          const _x = _Some;
          switch (_x) {
            case 44: {
              p.pos = p.pos + 1 | 0;
              break;
            }
            case 93: {
              p.pos = p.pos + 1 | 0;
              p.depth = p.depth - 1 | 0;
              return new _M0DTP291shuishui8wirelint5Value3Arr(items);
            }
            default: {
              break _L$2;
            }
          }
        }
        break _L;
      }
      p.depth = p.depth - 1 | 0;
      return undefined;
    }
    continue;
  }
}
function _M0FP291shuishui8wirelint13parse__object(p) {
  if (p.depth >= 256) {
    return undefined;
  }
  p.depth = p.depth + 1 | 0;
  p.pos = p.pos + 1 | 0;
  const fields = new _M0TPB5ArrayGUsRP291shuishui8wirelint5ValueEE([], 0);
  _M0FP291shuishui8wirelint8skip__ws(p);
  if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0FP291shuishui8wirelint4peek(p), _M0FP291shuishui8wirelint13parse__objectN6constrS2449)) {
    p.pos = p.pos + 1 | 0;
    p.depth = p.depth - 1 | 0;
    return new _M0DTP291shuishui8wirelint5Value3Doc(fields);
  }
  while (true) {
    _M0FP291shuishui8wirelint8skip__ws(p);
    const _bind = _M0FP291shuishui8wirelint13parse__string(p);
    if (_bind === undefined) {
      p.depth = p.depth - 1 | 0;
      return undefined;
    } else {
      const _Some = _bind;
      const _key = _Some;
      _M0FP291shuishui8wirelint8skip__ws(p);
      if (_M0IP016_24default__implPB2Eq10not__equalGOcE(_M0FP291shuishui8wirelint4peek(p), _M0FP291shuishui8wirelint13parse__objectN6constrS2450)) {
        p.depth = p.depth - 1 | 0;
        return undefined;
      }
      p.pos = p.pos + 1 | 0;
      const _bind$2 = _M0FP291shuishui8wirelint12parse__value(p);
      if (_bind$2 === undefined) {
        p.depth = p.depth - 1 | 0;
        return undefined;
      } else {
        const _Some$2 = _bind$2;
        const _v = _Some$2;
        _M0MPC15array5Array4pushGUsiEE(fields, { _0: _key, _1: _v });
      }
    }
    _M0FP291shuishui8wirelint8skip__ws(p);
    _L: {
      _L$2: {
        const _bind$2 = _M0FP291shuishui8wirelint4peek(p);
        if (_bind$2 === -1) {
          break _L$2;
        } else {
          const _Some = _bind$2;
          const _x = _Some;
          switch (_x) {
            case 44: {
              p.pos = p.pos + 1 | 0;
              break;
            }
            case 125: {
              p.pos = p.pos + 1 | 0;
              p.depth = p.depth - 1 | 0;
              return new _M0DTP291shuishui8wirelint5Value3Doc(fields);
            }
            default: {
              break _L$2;
            }
          }
        }
        break _L;
      }
      p.depth = p.depth - 1 | 0;
      return undefined;
    }
    continue;
  }
}
function _M0FP291shuishui8wirelint11parse__json(text) {
  const parser = new _M0TP291shuishui8wirelint10JsonParser(_M0MPC16string6String9to__array(text), 0, 0);
  const value = _M0FP291shuishui8wirelint12parse__value(parser);
  _M0FP291shuishui8wirelint8skip__ws(parser);
  if (value === undefined) {
    return undefined;
  } else {
    const _Some = value;
    const _v = _Some;
    return parser.pos === parser.chars.len ? _v : undefined;
  }
}
function _M0FP291shuishui8wirelint4trim(text) {
  return _M0MPC16string10StringView9to__owned(_M0MPC16string6String12trim_2einner(text, _M0FP291shuishui8wirelint4trimN6recordS2469));
}
function _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, msg) {
  _M0MPC15array5Array4pushGUsiEE(errors, `line ${_M0MPC13int3Int18to__string_2einner(li + 1 | 0, 10)}: ${msg}`);
}
function _M0FP291shuishui8wirelint18parse__rule__lines(lines) {
  let initial = "initial";
  const rules = new _M0TPB5ArrayGRP291shuishui8wirelint4RuleE([], 0);
  const errors = new _M0TPB5ArrayGsE([], 0);
  let _tmp = 0;
  while (true) {
    const li = _tmp;
    if (li < lines.len) {
      _L: {
        if (li < 0 || li >= lines.len) {
          $panic();
        }
        const line = _M0FP291shuishui8wirelint4trim(lines.buf[li]);
        let _tmp$2;
        if (line.length === 0) {
          _tmp$2 = true;
        } else {
          const _bind = _M0MPC16string6String9to__array(line);
          if (0 >= _bind.len) {
            $panic();
          }
          _tmp$2 = _bind.buf[0] === 35;
        }
        if (_tmp$2) {
          break _L;
        }
        const raw_words = _M0FP291shuishui8wirelint12split__words(line);
        const _bind = _M0FP291shuishui8wirelint18strip__dir__option(raw_words);
        let _bind$2;
        if (_bind.$tag === 1) {
          const _Ok = _bind;
          _bind$2 = _Ok._0;
        } else {
          const _Err = _bind;
          const _msg = _Err._0;
          _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, _msg);
          break _L;
        }
        const _dir = _bind$2._0;
        const _w = _bind$2._1;
        if (_w.len === 0) {
          _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, "missing rule keyword");
          break _L;
        }
        if (0 >= _w.len) {
          $panic();
        }
        const _bind$3 = _w.buf[0];
        switch (_bind$3) {
          case "initial": {
            if (_w.len === 2 && _dir.length === 0) {
              if (1 >= _w.len) {
                $panic();
              }
              initial = _w.buf[1];
            } else {
              _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, "expected: initial <state>");
            }
            break;
          }
          case "require": {
            let _tmp$3;
            if (_w.len === 4) {
              if (2 >= _w.len) {
                $panic();
              }
              _tmp$3 = _w.buf[2] === "before";
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              if (1 >= _w.len) {
                $panic();
              }
              const _tmp$4 = _w.buf[1];
              if (3 >= _w.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUsiEE(rules, new _M0DTP291shuishui8wirelint4Rule13RequireBefore(_tmp$4, _w.buf[3], _dir));
            } else {
              _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, "expected: require <method> before <method|*> [dir=in|out]");
            }
            break;
          }
          case "require_ok": {
            let _tmp$4;
            if (_w.len === 4) {
              if (2 >= _w.len) {
                $panic();
              }
              _tmp$4 = _w.buf[2] === "before";
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              if (1 >= _w.len) {
                $panic();
              }
              const _tmp$5 = _w.buf[1];
              if (3 >= _w.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUsiEE(rules, new _M0DTP291shuishui8wirelint4Rule15RequireOkBefore(_tmp$5, _w.buf[3], _dir));
            } else {
              _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, "expected: require_ok <method> before <method|*> [dir=in|out]");
            }
            break;
          }
          case "on": {
            let _tmp$5;
            if (_w.len === 6) {
              let _tmp$6;
              if (2 >= _w.len) {
                $panic();
              }
              if (_w.buf[2] === "from") {
                if (4 >= _w.len) {
                  $panic();
                }
                _tmp$6 = _w.buf[4] === "to";
              } else {
                _tmp$6 = false;
              }
              _tmp$5 = _tmp$6;
            } else {
              _tmp$5 = false;
            }
            if (_tmp$5) {
              if (1 >= _w.len) {
                $panic();
              }
              const _tmp$6 = _w.buf[1];
              if (3 >= _w.len) {
                $panic();
              }
              const _tmp$7 = _w.buf[3];
              if (5 >= _w.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUsiEE(rules, new _M0DTP291shuishui8wirelint4Rule10Transition(_tmp$6, _tmp$7, _w.buf[5], _dir));
            } else {
              _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, "expected: on <method> [dir=in|out] from <state|*> to <state>");
            }
            break;
          }
          case "on_ok": {
            let _tmp$6;
            if (_w.len === 6) {
              let _tmp$7;
              if (2 >= _w.len) {
                $panic();
              }
              if (_w.buf[2] === "from") {
                if (4 >= _w.len) {
                  $panic();
                }
                _tmp$7 = _w.buf[4] === "to";
              } else {
                _tmp$7 = false;
              }
              _tmp$6 = _tmp$7;
            } else {
              _tmp$6 = false;
            }
            if (_tmp$6) {
              if (1 >= _w.len) {
                $panic();
              }
              const _tmp$7 = _w.buf[1];
              if (3 >= _w.len) {
                $panic();
              }
              const _tmp$8 = _w.buf[3];
              if (5 >= _w.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUsiEE(rules, new _M0DTP291shuishui8wirelint4Rule20ResponseOkTransition(_tmp$7, _tmp$8, _w.buf[5], _dir));
            } else {
              _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, "expected: on_ok <method> [dir=in|out] from <state|*> to <state>");
            }
            break;
          }
          case "on_error": {
            let _tmp$7;
            if (_w.len === 6) {
              let _tmp$8;
              if (2 >= _w.len) {
                $panic();
              }
              if (_w.buf[2] === "from") {
                if (4 >= _w.len) {
                  $panic();
                }
                _tmp$8 = _w.buf[4] === "to";
              } else {
                _tmp$8 = false;
              }
              _tmp$7 = _tmp$8;
            } else {
              _tmp$7 = false;
            }
            if (_tmp$7) {
              if (1 >= _w.len) {
                $panic();
              }
              const _tmp$8 = _w.buf[1];
              if (3 >= _w.len) {
                $panic();
              }
              const _tmp$9 = _w.buf[3];
              if (5 >= _w.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUsiEE(rules, new _M0DTP291shuishui8wirelint4Rule23ResponseErrorTransition(_tmp$8, _tmp$9, _w.buf[5], _dir));
            } else {
              _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, "expected: on_error <method> [dir=in|out] from <state|*> to <state>");
            }
            break;
          }
          case "forbid": {
            let _tmp$8;
            if (_w.len === 4) {
              if (2 >= _w.len) {
                $panic();
              }
              _tmp$8 = _w.buf[2] === "in";
            } else {
              _tmp$8 = false;
            }
            if (_tmp$8) {
              if (1 >= _w.len) {
                $panic();
              }
              const _tmp$9 = _w.buf[1];
              if (3 >= _w.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUsiEE(rules, new _M0DTP291shuishui8wirelint4Rule13ForbidInState(_tmp$9, _w.buf[3], _dir));
            } else {
              _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, "expected: forbid <method|*> in <state> [dir=in|out]");
            }
            break;
          }
          case "expect": {
            let _tmp$9;
            if (_w.len === 4) {
              if (3 >= _w.len) {
                $panic();
              }
              _tmp$9 = _w.buf[3] === "exists";
            } else {
              _tmp$9 = false;
            }
            if (_tmp$9) {
              if (1 >= _w.len) {
                $panic();
              }
              const _tmp$10 = _w.buf[1];
              if (2 >= _w.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUsiEE(rules, new _M0DTP291shuishui8wirelint4Rule11ExpectField(_tmp$10, _w.buf[2], 0, _M0DTP291shuishui8wirelint5Value4Null__, _dir));
            } else {
              let _tmp$10;
              if (_w.len === 5) {
                let _tmp$11;
                if (3 >= _w.len) {
                  $panic();
                }
                if (_w.buf[3] === "==") {
                  _tmp$11 = true;
                } else {
                  if (3 >= _w.len) {
                    $panic();
                  }
                  _tmp$11 = _w.buf[3] === "!=";
                }
                _tmp$10 = _tmp$11;
              } else {
                _tmp$10 = false;
              }
              if (_tmp$10) {
                let op;
                if (3 >= _w.len) {
                  $panic();
                }
                if (_w.buf[3] === "==") {
                  op = 1;
                } else {
                  op = 2;
                }
                if (4 >= _w.len) {
                  $panic();
                }
                const _bind$4 = _M0FP291shuishui8wirelint11parse__json(_w.buf[4]);
                if (_bind$4 === undefined) {
                  if (4 >= _w.len) {
                    $panic();
                  }
                  _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, `invalid JSON value \"${_w.buf[4]}\" in expect rule`);
                } else {
                  const _Some = _bind$4;
                  const _expected = _Some;
                  if (1 >= _w.len) {
                    $panic();
                  }
                  const _tmp$11 = _w.buf[1];
                  if (2 >= _w.len) {
                    $panic();
                  }
                  _M0MPC15array5Array4pushGUsiEE(rules, new _M0DTP291shuishui8wirelint4Rule11ExpectField(_tmp$11, _w.buf[2], op, _expected, _dir));
                }
              } else {
                _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, "expected: expect <method|*> <path> (exists | == <json> | != <json>) [dir=in|out]");
              }
            }
            break;
          }
          case "seq": {
            let _tmp$10;
            if (_w.len === 3) {
              if (2 >= _w.len) {
                $panic();
              }
              _tmp$10 = _w.buf[2] === "monotonic";
            } else {
              _tmp$10 = false;
            }
            if (_tmp$10) {
              if (1 >= _w.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUsiEE(rules, new _M0DTP291shuishui8wirelint4Rule12SeqMonotonic(_w.buf[1], _dir, ""));
            } else {
              let _tmp$11;
              if (_w.len === 5) {
                let _tmp$12;
                if (2 >= _w.len) {
                  $panic();
                }
                if (_w.buf[2] === "monotonic") {
                  if (3 >= _w.len) {
                    $panic();
                  }
                  _tmp$12 = _w.buf[3] === "reset_on";
                } else {
                  _tmp$12 = false;
                }
                _tmp$11 = _tmp$12;
              } else {
                _tmp$11 = false;
              }
              if (_tmp$11) {
                if (1 >= _w.len) {
                  $panic();
                }
                const _tmp$12 = _w.buf[1];
                if (4 >= _w.len) {
                  $panic();
                }
                _M0MPC15array5Array4pushGUsiEE(rules, new _M0DTP291shuishui8wirelint4Rule12SeqMonotonic(_tmp$12, _dir, _w.buf[4]));
              } else {
                _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, "expected: seq <path> monotonic [dir=in|out] [reset_on <method>]");
              }
            }
            break;
          }
          case "max_gap": {
            let ms;
            if (_w.len === 3) {
              if (2 >= _w.len) {
                $panic();
              }
              ms = _M0MPC16option6Option10unwrap__orGdE(_M0MPC16option6Option3mapGRP291shuishui8wirelint5ValuedE(_M0FP291shuishui8wirelint11parse__json(_w.buf[2]), (v) => _M0MPC16option6Option10unwrap__orGdE(_M0MP291shuishui8wirelint5Value10as__double(v), -1)), -1);
            } else {
              ms = -1;
            }
            if (_w.len === 3 && ms > 0) {
              if (1 >= _w.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUsiEE(rules, new _M0DTP291shuishui8wirelint4Rule6MaxGap(_w.buf[1], ms, _dir));
            } else {
              _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, "expected: max_gap <method> <ms> [dir=in|out]");
            }
            break;
          }
          default: {
            _M0FP291shuishui8wirelint18parse__rule__linesN3badS2471(errors, li, `unknown rule \"${_bind$3}\"`);
          }
        }
        break _L;
      }
      _tmp = li + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: new _M0TP291shuishui8wirelint7RuleSet(initial, rules), _1: errors };
}
function _M0FP291shuishui8wirelint17parse__transition(item) {
  if (item.$tag === 6) {
    const _Doc = item;
    const _fields = _Doc._0;
    const _bind = [];
    const parts = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind, 0, 0), undefined);
    const _bind$2 = _fields.len;
    const _bind$3 = _fields.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const _foreach_element = _bind$3[_];
        const _key = _foreach_element._0;
        const _value = _foreach_element._1;
        switch (_key) {
          case "method": {
            break;
          }
          case "from": {
            break;
          }
          case "to": {
            break;
          }
          case "dir": {
            break;
          }
          case "event": {
            break;
          }
          default: {
            return new _M0DTPB6ResultGRP291shuishui8wirelint4RulesE3Err(`unknown field: ${_key}`);
          }
        }
        _L: {
          _L$2: {
            if (_value.$tag === 4) {
              const _Str = _value;
              const _s = _Str._0;
              const _p = _M0FP291shuishui8wirelint4trim(_s);
              const _p$2 = "";
              if (!(_p === _p$2)) {
                if (!_M0MPB3Map8containsGssE(parts, _key)) {
                  _M0MPB3Map3setGssE(parts, _key, _s);
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
            } else {
              break _L$2;
            }
            break _L;
          }
          return new _M0DTPB6ResultGRP291shuishui8wirelint4RulesE3Err(`invalid or duplicate field: ${_key}`);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _L: {
      const _bind$4 = _M0MPB3Map3getGssE(parts, "method");
      if (_bind$4 === undefined) {
        break _L;
      } else {
        const _Some = _bind$4;
        const _pattern = _Some;
        const _bind$5 = _M0MPB3Map3getGssE(parts, "from");
        if (_bind$5 === undefined) {
          break _L;
        } else {
          const _Some$2 = _bind$5;
          const _source = _Some$2;
          const _bind$6 = _M0MPB3Map3getGssE(parts, "to");
          if (_bind$6 === undefined) {
            break _L;
          } else {
            const _Some$3 = _bind$6;
            const _target = _Some$3;
            const dir = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(parts, "dir"), "");
            let _tmp$2;
            const _p = "";
            if (!(dir === _p)) {
              let _tmp$3;
              const _p$2 = "in";
              if (!(dir === _p$2)) {
                const _p$3 = "out";
                _tmp$3 = !(dir === _p$3);
              } else {
                _tmp$3 = false;
              }
              _tmp$2 = _tmp$3;
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              return _M0FP291shuishui8wirelint17parse__transitionN6constrS2500;
            }
            const _bind$7 = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(parts, "event"), "on");
            switch (_bind$7) {
              case "on": {
                return new _M0DTPB6ResultGRP291shuishui8wirelint4RulesE2Ok(new _M0DTP291shuishui8wirelint4Rule10Transition(_pattern, _source, _target, dir));
              }
              case "on_ok": {
                return new _M0DTPB6ResultGRP291shuishui8wirelint4RulesE2Ok(new _M0DTP291shuishui8wirelint4Rule20ResponseOkTransition(_pattern, _source, _target, dir));
              }
              case "on_error": {
                return new _M0DTPB6ResultGRP291shuishui8wirelint4RulesE2Ok(new _M0DTP291shuishui8wirelint4Rule23ResponseErrorTransition(_pattern, _source, _target, dir));
              }
              default: {
                return _M0FP291shuishui8wirelint17parse__transitionN6constrS2501;
              }
            }
          }
        }
      }
    }
    return _M0FP291shuishui8wirelint17parse__transitionN6constrS2499;
  } else {
    return _M0FP291shuishui8wirelint17parse__transitionN6constrS2502;
  }
}
function _M0FP291shuishui8wirelint14parse__machine(text) {
  _L: {
    const _bind = _M0FP291shuishui8wirelint11parse__json(text);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _config = _Some;
      if (_config.$tag === 6) {
        const _Doc = _config;
        const _fields = _Doc._0;
        const errors = new _M0TPB5ArrayGsE([], 0);
        const rules = new _M0TPB5ArrayGRP291shuishui8wirelint4RuleE([], 0);
        let initial = "initial";
        const _bind$2 = [];
        const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$2, 0, 0), undefined);
        const _bind$3 = _fields.len;
        const _bind$4 = _fields.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$3) {
            const _foreach_element = _bind$4[_];
            const _key = _foreach_element._0;
            const _value = _foreach_element._1;
            _L$2: {
              if (_M0MPB3Map8containsGsbE(seen, _key)) {
                _M0MPC15array5Array4pushGUsiEE(errors, `duplicate state machine key: ${_key}`);
                break _L$2;
              }
              _M0MPB3Map3setGsbE(seen, _key, true);
              _L$3: {
                _L$4: {
                  switch (_key) {
                    case "initial": {
                      if (_value.$tag === 4) {
                        const _Str = _value;
                        const _name = _Str._0;
                        const _p = _M0FP291shuishui8wirelint4trim(_name);
                        const _p$2 = "";
                        if (!(_p === _p$2)) {
                          initial = _name;
                        } else {
                          break _L$4;
                        }
                      } else {
                        break _L$4;
                      }
                      break;
                    }
                    case "transitions": {
                      if (_value.$tag === 5) {
                        const _Arr = _value;
                        const _items = _Arr._0;
                        const _bind$5 = _items.len;
                        const _bind$6 = _items.buf;
                        let _tmp$2 = 0;
                        while (true) {
                          const i = _tmp$2;
                          if (i < _bind$5) {
                            const item = _bind$6[i];
                            const _bind$7 = _M0FP291shuishui8wirelint17parse__transition(item);
                            if (_bind$7.$tag === 1) {
                              const _Ok = _bind$7;
                              const _rule = _Ok._0;
                              _M0MPC15array5Array4pushGUsiEE(rules, _rule);
                            } else {
                              const _Err = _bind$7;
                              const _msg = _Err._0;
                              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                              const _p = "transitions[";
                              _string_builder.val = `${_string_builder.val}${_p}`;
                              _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
                              const _p$2 = "]: ";
                              _string_builder.val = `${_string_builder.val}${_p$2}`;
                              _M0MPC15array5Array4pushGUsiEE(errors, `${_string_builder.val}${_msg}`);
                            }
                            _tmp$2 = i + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                      } else {
                        break _L$4;
                      }
                      break;
                    }
                    case "rules": {
                      if (_value.$tag === 5) {
                        const _Arr = _value;
                        const _items = _Arr._0;
                        const _bind$5 = _items.len;
                        const _bind$6 = _items.buf;
                        let _tmp$2 = 0;
                        while (true) {
                          const i = _tmp$2;
                          if (i < _bind$5) {
                            const item = _bind$6[i];
                            _L$5: {
                              if (item.$tag === 4) {
                                const _Str = item;
                                const _line = _Str._0;
                                const _bind$7 = _M0FP291shuishui8wirelint18parse__rule__lines(new _M0TPB5ArrayGsE([_line], 1));
                                const _parsed = _bind$7._0;
                                const _issues = _bind$7._1;
                                if (_parsed.rules.len === 1 && _issues.len === 0) {
                                  const _bind$8 = _parsed.rules;
                                  if (0 >= _bind$8.len) {
                                    $panic();
                                  }
                                  _M0MPC15array5Array4pushGUsiEE(rules, _bind$8.buf[0]);
                                  break _L$5;
                                }
                              }
                              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                              const _p = "rules[";
                              _string_builder.val = `${_string_builder.val}${_p}`;
                              _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
                              const _p$2 = "]: expected a single DSL rule";
                              _string_builder.val = `${_string_builder.val}${_p$2}`;
                              _M0MPC15array5Array4pushGUsiEE(errors, _string_builder.val);
                              break _L$5;
                            }
                            _tmp$2 = i + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                      } else {
                        break _L$4;
                      }
                      break;
                    }
                    default: {
                      break _L$4;
                    }
                  }
                  break _L$3;
                }
                _M0MPC15array5Array4pushGUsiEE(errors, `unknown or invalid state machine field: ${_key}`);
              }
              break _L$2;
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (!_M0MPB3Map8containsGsbE(seen, "rules") && !_M0MPB3Map8containsGsbE(seen, "transitions")) {
          _M0MPC15array5Array4pushGUsiEE(errors, "expected transitions or rules array");
        }
        return { _0: new _M0TP291shuishui8wirelint7RuleSet(initial, rules), _1: errors };
      } else {
        break _L;
      }
    }
  }
  return { _0: _M0FP291shuishui8wirelint12empty__rules(), _1: new _M0TPB5ArrayGsE(["invalid JSON state machine"], 1) };
}
function _M0FP291shuishui8wirelint12split__lines(text) {
  const pos = new _M0TPB8MutLocalGiE(_M0MPC16string6String11has__prefix(text, _M0FP291shuishui8wirelint12split__linesN6recordS2581) ? 1 : 0);
  return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
    if (pos.val >= text.length) {
      return undefined;
    }
    const start = pos.val;
    while (true) {
      let _tmp;
      if (pos.val < text.length) {
        let _tmp$2;
        const _tmp$3 = pos.val;
        if ((_tmp$3 >>> 0 < text.length ? text.charCodeAt(_tmp$3) : $oob()) !== 10) {
          const _tmp$4 = pos.val;
          _tmp$2 = (_tmp$4 >>> 0 < text.length ? text.charCodeAt(_tmp$4) : $oob()) !== 13;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        pos.val = pos.val + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind = pos.val;
    const _bind$2 = text.length;
    const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(text, 0, _bind$2, start);
    const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(text, 0, _bind$3, _bind$2, _bind);
    const line = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(text, _bind$3, _bind$4));
    if (pos.val < text.length) {
      const _tmp = pos.val;
      const cr = (_tmp >>> 0 < text.length ? text.charCodeAt(_tmp) : $oob()) === 13;
      pos.val = pos.val + 1 | 0;
      let _tmp$2;
      if (cr) {
        let _tmp$3;
        if (pos.val < text.length) {
          const _tmp$4 = pos.val;
          _tmp$3 = (_tmp$4 >>> 0 < text.length ? text.charCodeAt(_tmp$4) : $oob()) === 10;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        pos.val = pos.val + 1 | 0;
      }
    }
    return line;
  }, undefined);
}
function _M0FP291shuishui8wirelint12parse__rules(text) {
  const lines = _M0MPB4Iter9to__arrayGsE(_M0FP291shuishui8wirelint12split__lines(text));
  const _bind = lines.len;
  const _bind$2 = lines.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const line = _bind$2[_];
      _L: {
        const first = _M0FP291shuishui8wirelint4trim(line);
        if (first === "") {
          break _L;
        }
        if (_M0MPC16string6String11has__prefix(first, _M0FP291shuishui8wirelint12parse__rulesN6recordS2592)) {
          return _M0FP291shuishui8wirelint14parse__machine(_M0MPC15array5Array4joinGsE(lines, _M0FP291shuishui8wirelint12parse__rulesN6recordS2593));
        }
        break;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP291shuishui8wirelint18parse__rule__lines(lines);
}
function _M0MP291shuishui8wirelint3Dir4name(self) {
  if (self === 0) {
    return "in";
  } else {
    return "out";
  }
}
function _M0FP291shuishui8wirelint12dir__matches(rule_dir, frame_dir) {
  return rule_dir.length === 0 || rule_dir === _M0MP291shuishui8wirelint3Dir4name(frame_dir);
}
function _M0FP291shuishui8wirelint15method__matches(pattern, name) {
  if (pattern === "*" || pattern === name) {
    return true;
  }
  if (_M0MPC16string6String11has__suffix(pattern, _M0FP291shuishui8wirelint15method__matchesN6recordS2606) && pattern.length > 1) {
    const pchars = _M0MPC16string6String9to__array(pattern);
    const nchars = _M0MPC16string6String9to__array(name);
    const prefix_len = pchars.len - 1 | 0;
    if (nchars.len < prefix_len) {
      return false;
    }
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < prefix_len) {
        if (i < 0 || i >= pchars.len) {
          $panic();
        }
        const _tmp$2 = pchars.buf[i];
        if (i < 0 || i >= nchars.len) {
          $panic();
        }
        if (_tmp$2 !== nchars.buf[i]) {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return true;
  }
  return false;
}
function _M0FP291shuishui8wirelint14state__matches(pattern, state) {
  if (pattern === "*" || pattern === state) {
    return true;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = pattern.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = pattern.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = pattern.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 44) {
        if (buf.val === state) {
          return true;
        }
        buf.val = "";
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val === state;
}
function _M0FP291shuishui8wirelint16hex__digit__char(n) {
  return n < 10 ? 48 + n | 0 : 97 + (n - 10 | 0) | 0;
}
function _M0FP291shuishui8wirelint28write__escaped__json__string(s, buf) {
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (_decoded_char === 34) {
        const _p = "\\\"";
        buf.val = `${buf.val}${_p}`;
      } else {
        if (_decoded_char === 92) {
          const _p = "\\\\";
          buf.val = `${buf.val}${_p}`;
        } else {
          if (_decoded_char === 10) {
            const _p = "\\n";
            buf.val = `${buf.val}${_p}`;
          } else {
            if (_decoded_char === 13) {
              const _p = "\\r";
              buf.val = `${buf.val}${_p}`;
            } else {
              if (_decoded_char === 9) {
                const _p = "\\t";
                buf.val = `${buf.val}${_p}`;
              } else {
                if (code === 8) {
                  const _p = "\\b";
                  buf.val = `${buf.val}${_p}`;
                } else {
                  if (code === 12) {
                    const _p = "\\f";
                    buf.val = `${buf.val}${_p}`;
                  } else {
                    if (code >= 0 && code < 32) {
                      const _p = "\\u00";
                      buf.val = `${buf.val}${_p}`;
                      _M0IPB13StringBuilderPB6Logger11write__char(buf, _M0FP291shuishui8wirelint16hex__digit__char(code >> 4 & 15));
                      _M0IPB13StringBuilderPB6Logger11write__char(buf, _M0FP291shuishui8wirelint16hex__digit__char(code & 15));
                    } else {
                      _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
                    }
                  }
                }
              }
            }
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP291shuishui8wirelint15write__json__to(v, buf) {
  switch (v.$tag) {
    case 0: {
      const _p = "null";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 1: {
      const _Bool = v;
      const _b = _Bool._0;
      const _p$2 = _b ? "true" : "false";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 2: {
      const _Int = v;
      const _i = _Int._0;
      const _p$3 = _M0MPC13int3Int18to__string_2einner(_i, 10);
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 3: {
      const _Double = v;
      const _d = _Double._0;
      const _p$4 = String(_d);
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 4: {
      const _Str = v;
      const _s = _Str._0;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
      _M0FP291shuishui8wirelint28write__escaped__json__string(_s, buf);
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
      return;
    }
    case 5: {
      const _Arr = v;
      const _items = _Arr._0;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < _items.len) {
          if (i > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
          }
          if (i < 0 || i >= _items.len) {
            $panic();
          }
          _M0FP291shuishui8wirelint15write__json__to(_items.buf[i], buf);
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
      return;
    }
    default: {
      const _Doc = v;
      const _fields = _Doc._0;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _fields.len) {
          if (i > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          if (i < 0 || i >= _fields.len) {
            $panic();
          }
          _M0FP291shuishui8wirelint28write__escaped__json__string(_fields.buf[i]._0, buf);
          const _p$5 = "\":";
          buf.val = `${buf.val}${_p$5}`;
          if (i < 0 || i >= _fields.len) {
            $panic();
          }
          _M0FP291shuishui8wirelint15write__json__to(_fields.buf[i]._1, buf);
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      return;
    }
  }
}
function _M0MP291shuishui8wirelint5Value8to__json(self) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0FP291shuishui8wirelint15write__json__to(self, buf);
  return buf.val;
}
function _M0FP291shuishui8wirelint19check__expect__rule(path, op, expected, method_name, item_payload, id, frame, violations) {
  const actual = _M0MP291shuishui8wirelint5Value9get__path(item_payload, path);
  switch (op) {
    case 0: {
      if (actual === undefined) {
        const _bind = frame.index;
        const _bind$2 = frame.ts_ms;
        const _bind$3 = `method \"${method_name}\" missing required field \"${path}\"`;
        _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint19check__expect__ruleN7_2abindS2657, id, _bind, _bind$2, _bind$3));
        return;
      } else {
        return;
      }
    }
    case 1: {
      if (actual === undefined) {
        const _bind = frame.index;
        const _bind$2 = frame.ts_ms;
        const _bind$3 = `method \"${method_name}\" missing field \"${path}\" (expected == ${_M0MP291shuishui8wirelint5Value8to__json(expected)})`;
        _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint19check__expect__ruleN7_2abindS2659, id, _bind, _bind$2, _bind$3));
        return;
      } else {
        const _Some = actual;
        const _v = _Some;
        if (!_M0FP291shuishui8wirelint13values__equal(_v, expected)) {
          const _bind = frame.index;
          const _bind$2 = frame.ts_ms;
          const _bind$3 = `method \"${method_name}\" field \"${path}\" was ${_M0MP291shuishui8wirelint5Value8to__json(_v)}, expected == ${_M0MP291shuishui8wirelint5Value8to__json(expected)}`;
          _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint19check__expect__ruleN7_2abindS2658, id, _bind, _bind$2, _bind$3));
          return;
        } else {
          return;
        }
      }
    }
    default: {
      if (actual === undefined) {
        return;
      } else {
        const _Some = actual;
        const _v = _Some;
        if (_M0FP291shuishui8wirelint13values__equal(_v, expected)) {
          const _bind = frame.index;
          const _bind$2 = frame.ts_ms;
          const _bind$3 = `method \"${method_name}\" field \"${path}\" was ${_M0MP291shuishui8wirelint5Value8to__json(_v)}, expected != ${_M0MP291shuishui8wirelint5Value8to__json(expected)}`;
          _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint19check__expect__ruleN7_2abindS2660, id, _bind, _bind$2, _bind$3));
          return;
        } else {
          return;
        }
      }
    }
  }
}
function _M0FP291shuishui8wirelint18is__valid__rpc__id(v) {
  switch (v.$tag) {
    case 4: {
      return true;
    }
    case 2: {
      return true;
    }
    case 3: {
      return true;
    }
    case 0: {
      return false;
    }
    case 1: {
      return false;
    }
    case 5: {
      return false;
    }
    default: {
      return false;
    }
  }
}
function _M0FP291shuishui8wirelint13classify__one(payload) {
  if (payload.$tag === 6) {
    let bad_id = false;
    const _bind = _M0MP291shuishui8wirelint5Value10get__field(payload, "id");
    let id;
    if (_bind === undefined) {
      id = "";
    } else {
      const _Some = _bind;
      const _v = _Some;
      _L: {
        _L$2: {
          if (_M0FP291shuishui8wirelint18is__valid__rpc__id(_v)) {
            break _L$2;
          } else {
            _L$3: {
              if (_v.$tag === 0) {
                _L$4: {
                  const _bind$2 = _M0MP291shuishui8wirelint5Value10get__field(payload, "jsonrpc");
                  if (_bind$2 === undefined) {
                    break _L$4;
                  } else {
                    const _Some$2 = _bind$2;
                    const _x = _Some$2;
                    if (_x.$tag === 4) {
                      const _Str = _x;
                      const _x$2 = _Str._0;
                      if (_x$2 === "2.0") {
                        const _bind$3 = _M0MP291shuishui8wirelint5Value10get__field(payload, "method");
                        if (_bind$3 === undefined) {
                          _L$5: {
                            const _bind$4 = _M0MP291shuishui8wirelint5Value10get__field(payload, "error");
                            if (_bind$4 === undefined) {
                              break _L$5;
                            } else {
                              const _Some$3 = _bind$4;
                              const _x$3 = _Some$3;
                              if (_x$3.$tag === 6) {
                                break _L$2;
                              } else {
                                break _L$5;
                              }
                            }
                          }
                          break _L$3;
                        } else {
                          break _L$3;
                        }
                      } else {
                        break _L$4;
                      }
                    } else {
                      break _L$4;
                    }
                  }
                }
                break _L$3;
              } else {
                break _L$3;
              }
            }
            bad_id = true;
            id = "";
          }
          break _L;
        }
        id = _M0MP291shuishui8wirelint5Value8to__json(_v);
      }
    }
    if (bad_id) {
      return _M0FP291shuishui8wirelint13classify__oneN6recordS2687;
    }
    let mname;
    _L: {
      _L$2: {
        const _bind$2 = _M0MP291shuishui8wirelint5Value10get__field(payload, "method");
        if (_bind$2 === undefined) {
          mname = "";
        } else {
          const _Some = _bind$2;
          const _x = _Some;
          if (_x.$tag === 4) {
            const _Str = _x;
            const _s = _Str._0;
            if (_s.length > 0) {
              mname = _s;
            } else {
              break _L$2;
            }
          } else {
            break _L$2;
          }
        }
        break _L;
      }
      return new _M0TP291shuishui8wirelint10RpcMessage(3, id, "", false);
    }
    const _bind$2 = _M0MP291shuishui8wirelint5Value10get__field(payload, "result");
    const has_result = !(_bind$2 === undefined);
    const _bind$3 = _M0MP291shuishui8wirelint5Value10get__field(payload, "error");
    const has_error = !(_bind$3 === undefined);
    return mname.length > 0 && (has_result || has_error) ? new _M0TP291shuishui8wirelint10RpcMessage(3, id, "", false) : mname.length > 0 && id.length > 0 ? new _M0TP291shuishui8wirelint10RpcMessage(0, id, mname, false) : mname.length > 0 ? new _M0TP291shuishui8wirelint10RpcMessage(2, "", mname, false) : id.length > 0 && !(has_result === has_error) ? new _M0TP291shuishui8wirelint10RpcMessage(1, id, "", has_error) : new _M0TP291shuishui8wirelint10RpcMessage(3, id, mname, false);
  } else {
    return _M0FP291shuishui8wirelint13classify__oneN6recordS2688;
  }
}
function _M0FP291shuishui8wirelint12frame__items(payload) {
  if (payload.$tag === 5) {
    const _Arr = payload;
    const _items = _Arr._0;
    if (_items.len === 0) {
      return new _M0TPB5ArrayGURP291shuishui8wirelint10RpcMessageRP291shuishui8wirelint5ValueEE([{ _0: _M0FP291shuishui8wirelint13classify__one(payload), _1: payload }], 1);
    } else {
      const out = new _M0TPB5ArrayGURP291shuishui8wirelint10RpcMessageRP291shuishui8wirelint5ValueEE([], 0);
      const _bind = _items.len;
      const _bind$2 = _items.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const item = _bind$2[_];
          _M0MPC15array5Array4pushGUsiEE(out, { _0: _M0FP291shuishui8wirelint13classify__one(item), _1: item });
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return out;
    }
  } else {
    return new _M0TPB5ArrayGURP291shuishui8wirelint10RpcMessageRP291shuishui8wirelint5ValueEE([{ _0: _M0FP291shuishui8wirelint13classify__one(payload), _1: payload }], 1);
  }
}
function _M0FP291shuishui8wirelint12rpc__problem(item, msg) {
  if (item.$tag === 6) {
    const _Doc = item;
    const _fields = _Doc._0;
    const _bind = [];
    const names = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
    const _bind$2 = _fields.len;
    const _bind$3 = _fields.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const _foreach_element = _bind$3[_];
        const _key = _foreach_element._0;
        if (_M0MPB3Map8containsGsbE(names, _key)) {
          return `duplicate JSON-RPC field: ${_key}`;
        }
        _M0MPB3Map3setGsbE(names, _key, true);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _L: {
      const _bind$4 = _M0MP291shuishui8wirelint5Value10get__field(item, "jsonrpc");
      if (_bind$4 === undefined) {
        break _L;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        if (_x.$tag === 4) {
          const _Str = _x;
          const _x$2 = _Str._0;
          if (_x$2 === "2.0") {
            _L$2: {
              _L$3: {
                const _bind$5 = _M0MP291shuishui8wirelint5Value10get__field(item, "id");
                if (_bind$5 === undefined) {
                  break _L$3;
                } else {
                  const _Some$2 = _bind$5;
                  const _x$3 = _Some$2;
                  if (_x$3.$tag === 3) {
                    const _Double = _x$3;
                    const _id = _Double._0;
                    _L$4: {
                      _L$5: {
                        if (_id > 9007199254740991) {
                          break _L$5;
                        } else {
                          if (_id < -9007199254740991) {
                            break _L$5;
                          }
                        }
                        break _L$4;
                      }
                      return _M0FP291shuishui8wirelint12rpc__problemN6constrS2729;
                    }
                  } else {
                    break _L$3;
                  }
                }
                break _L$2;
              }
            }
            if (_M0IP291shuishui8wirelint7RpcKindPB2Eq5equal(msg.kind, 3)) {
              const _bind$5 = _M0MP291shuishui8wirelint5Value10get__field(item, "id");
              if (_bind$5 === undefined) {
              } else {
                const _Some$2 = _bind$5;
                const _id = _Some$2;
                if (!_M0FP291shuishui8wirelint18is__valid__rpc__id(_id)) {
                  return _M0FP291shuishui8wirelint12rpc__problemN6constrS2730;
                }
              }
              const _bind$6 = _M0MP291shuishui8wirelint5Value10get__field(item, "method");
              if (_bind$6 === undefined) {
              } else {
                return _M0FP291shuishui8wirelint12rpc__problemN6constrS2731;
              }
              return _M0FP291shuishui8wirelint12rpc__problemN6constrS2732;
            }
            const _bind$5 = _M0MP291shuishui8wirelint5Value10get__field(item, "params");
            if (_bind$5 === undefined) {
            } else {
              const _Some$2 = _bind$5;
              const _params = _Some$2;
              switch (_params.$tag) {
                case 6: {
                  break;
                }
                case 5: {
                  break;
                }
                default: {
                  return _M0FP291shuishui8wirelint12rpc__problemN6constrS2733;
                }
              }
            }
            if (msg.is_error) {
              _L$3: {
                _L$4: {
                  const _bind$6 = _M0MP291shuishui8wirelint5Value10get__field(item, "error");
                  if (_bind$6 === undefined) {
                    break _L$4;
                  } else {
                    const _Some$2 = _bind$6;
                    const _err = _Some$2;
                    _L$5: {
                      _L$6: {
                        const _bind$7 = _M0MP291shuishui8wirelint5Value10get__field(_err, "message");
                        if (_bind$7 === undefined) {
                          break _L$6;
                        } else {
                          const _Some$3 = _bind$7;
                          const _x$3 = _Some$3;
                          if (_x$3.$tag === 4) {
                            const _bind$8 = _M0MP291shuishui8wirelint5Value10get__field(_err, "code");
                            if (_bind$8 === undefined) {
                              break _L$4;
                            } else {
                              const _Some$4 = _bind$8;
                              const _code = _Some$4;
                              const _bind$9 = _M0MP291shuishui8wirelint5Value10as__double(_code);
                              if (_bind$9.$tag === 1) {
                                const _Some$5 = _bind$9;
                                const _n = _Some$5._0;
                                if (_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value) {
                                  if (_M0MPC16double6Double5floor(_n) === _n) {
                                  } else {
                                    break _L$4;
                                  }
                                } else {
                                  break _L$4;
                                }
                              } else {
                                break _L$4;
                              }
                            }
                          } else {
                            break _L$6;
                          }
                        }
                        break _L$5;
                      }
                      break _L$4;
                    }
                  }
                  break _L$3;
                }
                return _M0FP291shuishui8wirelint12rpc__problemN6constrS2734;
              }
            }
            return undefined;
          } else {
            break _L;
          }
        } else {
          break _L;
        }
      }
    }
    return _M0FP291shuishui8wirelint12rpc__problemN6constrS2728;
  } else {
    return _M0FP291shuishui8wirelint12rpc__problemN6constrS2735;
  }
}
function _M0MP291shuishui8wirelint3Dir8opposite(self) {
  if (self === 0) {
    return 1;
  } else {
    return 0;
  }
}
function _M0FP291shuishui8wirelint13rule__checker(ruleset, violations) {
  const state = new _M0TPB8MutLocalGsE(ruleset.initial_state);
  const _bind = [];
  const seen_methods = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const seen_ok_methods = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$2, 0, 0), undefined);
  const _bind$3 = [];
  const pending_req = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$3, 0, 0), undefined);
  const seq_last = new _M0TPB5ArrayGdE([], 0);
  const gap_last_ts = new _M0TPB5ArrayGdE([], 0);
  const _bind$4 = ruleset.rules;
  const _bind$5 = _bind$4.len;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$5) {
      _M0MPC15array5Array4pushGdE(seq_last, -1e+018);
      _M0MPC15array5Array4pushGdE(gap_last_ts, -1e+018);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return (frame, msg, item_payload) => {
    const _bind$6 = msg.kind;
    switch (_bind$6) {
      case 0: {
        const key = `${_M0MP291shuishui8wirelint3Dir4name(frame.dir)}|${msg.id}`;
        if (!_M0MPB3Map8containsGssE(pending_req, key)) {
          _M0MPB3Map3setGssE(pending_req, key, msg.method_name);
        }
        break;
      }
      case 1: {
        const req_dir = _M0MP291shuishui8wirelint3Dir4name(_M0MP291shuishui8wirelint3Dir8opposite(frame.dir));
        const key$2 = `${req_dir}|${msg.id}`;
        const _bind$7 = _M0MPB3Map3getGssE(pending_req, key$2);
        if (_bind$7 === undefined) {
        } else {
          const _Some = _bind$7;
          const _req_method = _Some;
          _M0MPB3Map6removeGssE(pending_req, key$2);
          if (!msg.is_error) {
            _M0MPB3Map3setGsbE(seen_ok_methods, `|${_req_method}`, true);
            _M0MPB3Map3setGsbE(seen_ok_methods, `${req_dir}|${_req_method}`, true);
          }
          let covered = false;
          let matched_to = "";
          let matched_exact = false;
          const _bind$8 = ruleset.rules;
          const _bind$9 = _bind$8.len;
          const _bind$10 = _bind$8.buf;
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < _bind$9) {
              const rule = _bind$10[_];
              switch (rule.$tag) {
                case 3: {
                  const _ResponseOkTransition = rule;
                  const _pattern = _ResponseOkTransition._0;
                  const _from_state = _ResponseOkTransition._1;
                  const _to_state = _ResponseOkTransition._2;
                  const _rule_dir = _ResponseOkTransition._3;
                  if (!msg.is_error && (_M0FP291shuishui8wirelint12dir__matches(_rule_dir, frame.dir) && _M0FP291shuishui8wirelint15method__matches(_pattern, _req_method))) {
                    covered = true;
                    if (_M0FP291shuishui8wirelint14state__matches(_from_state, state.val)) {
                      const _p = "*";
                      const exact = !(_from_state === _p);
                      if (matched_to.length === 0 || exact && !matched_exact) {
                        matched_to = _to_state;
                        matched_exact = exact;
                      }
                    }
                  }
                  break;
                }
                case 4: {
                  const _ResponseErrorTransition = rule;
                  const _pattern$2 = _ResponseErrorTransition._0;
                  const _from_state$2 = _ResponseErrorTransition._1;
                  const _to_state$2 = _ResponseErrorTransition._2;
                  const _rule_dir$2 = _ResponseErrorTransition._3;
                  if (msg.is_error && (_M0FP291shuishui8wirelint12dir__matches(_rule_dir$2, frame.dir) && _M0FP291shuishui8wirelint15method__matches(_pattern$2, _req_method))) {
                    covered = true;
                    if (_M0FP291shuishui8wirelint14state__matches(_from_state$2, state.val)) {
                      const _p = "*";
                      const exact = !(_from_state$2 === _p);
                      if (matched_to.length === 0 || exact && !matched_exact) {
                        matched_to = _to_state$2;
                        matched_exact = exact;
                      }
                    }
                  }
                  break;
                }
              }
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (covered) {
            if (matched_to.length > 0) {
              state.val = matched_to;
            } else {
              const resp_tag = msg.is_error ? "error" : "ok";
              const _bind$11 = frame.index;
              const _bind$12 = frame.ts_ms;
              const _bind$13 = msg.id;
              const _bind$14 = `${resp_tag} response for \"${_req_method}\" not allowed in state \"${state.val}\"`;
              _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint13rule__checkerN7_2abindS2783, _bind$13, _bind$11, _bind$12, _bind$14));
            }
          }
        }
        break;
      }
    }
    if (_M0IP291shuishui8wirelint7RpcKindPB2Eq5equal(msg.kind, 1)) {
      const _bind$8 = ruleset.rules;
      const _bind$9 = _bind$8.len;
      const _bind$10 = _bind$8.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$9) {
          const rule = _bind$10[_];
          _L: {
            _L$2: {
              if (rule.$tag === 8) {
                const _ExpectField = rule;
                const _x = _ExpectField._0;
                if (_x === "*") {
                  const _x$2 = _ExpectField._1;
                  if (_x$2 === "jsonrpc") {
                    const _op = _ExpectField._2;
                    const _expected = _ExpectField._3;
                    const _dir = _ExpectField._4;
                    if (_M0FP291shuishui8wirelint12dir__matches(_dir, frame.dir)) {
                      _M0FP291shuishui8wirelint19check__expect__rule("jsonrpc", _op, _expected, "response", item_payload, msg.id, frame, violations);
                    }
                  } else {
                    break _L$2;
                  }
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
              break _L;
            }
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    if (msg.method_name.length > 0) {
      let _tmp$2 = 0;
      while (true) {
        const ri = _tmp$2;
        if (ri < ruleset.rules.len) {
          const _bind$8 = ruleset.rules;
          if (ri < 0 || ri >= _bind$8.len) {
            $panic();
          }
          const _bind$9 = _bind$8.buf[ri];
          switch (_bind$9.$tag) {
            case 0: {
              const _RequireBefore = _bind$9;
              const _before = _RequireBefore._0;
              const _target = _RequireBefore._1;
              const _rule_dir = _RequireBefore._2;
              const seen_key = `${_rule_dir}|${_before}`;
              let _tmp$3;
              if (_M0FP291shuishui8wirelint12dir__matches(_rule_dir, frame.dir)) {
                let _tmp$4;
                if (_M0FP291shuishui8wirelint15method__matches(_target, msg.method_name)) {
                  let _tmp$5;
                  const _p = msg.method_name;
                  if (!(_p === _before)) {
                    _tmp$5 = !_M0MPB3Map8containsGsbE(seen_methods, seen_key);
                  } else {
                    _tmp$5 = false;
                  }
                  _tmp$4 = _tmp$5;
                } else {
                  _tmp$4 = false;
                }
                _tmp$3 = _tmp$4;
              } else {
                _tmp$3 = false;
              }
              if (_tmp$3) {
                const _bind$10 = frame.index;
                const _bind$11 = frame.ts_ms;
                const _bind$12 = msg.id;
                const _bind$13 = `method \"${msg.method_name}\" sent before required \"${_before}\"`;
                _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint13rule__checkerN7_2abindS2784, _bind$12, _bind$10, _bind$11, _bind$13));
              }
              break;
            }
            case 1: {
              const _RequireOkBefore = _bind$9;
              const _before$2 = _RequireOkBefore._0;
              const _target$2 = _RequireOkBefore._1;
              const _rule_dir$2 = _RequireOkBefore._2;
              const seen_key$2 = `${_rule_dir$2}|${_before$2}`;
              let _tmp$4;
              if (_M0FP291shuishui8wirelint12dir__matches(_rule_dir$2, frame.dir)) {
                let _tmp$5;
                if (_M0FP291shuishui8wirelint15method__matches(_target$2, msg.method_name)) {
                  let _tmp$6;
                  const _p = msg.method_name;
                  if (!(_p === _before$2)) {
                    _tmp$6 = !_M0MPB3Map8containsGsbE(seen_ok_methods, seen_key$2);
                  } else {
                    _tmp$6 = false;
                  }
                  _tmp$5 = _tmp$6;
                } else {
                  _tmp$5 = false;
                }
                _tmp$4 = _tmp$5;
              } else {
                _tmp$4 = false;
              }
              if (_tmp$4) {
                const _bind$10 = frame.index;
                const _bind$11 = frame.ts_ms;
                const _bind$12 = msg.id;
                const _bind$13 = `method \"${msg.method_name}\" sent before \"${_before$2}\" succeeded`;
                _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint13rule__checkerN7_2abindS2785, _bind$12, _bind$10, _bind$11, _bind$13));
              }
              break;
            }
            case 5: {
              const _ForbidInState = _bind$9;
              const _pattern = _ForbidInState._0;
              const _forbid_state = _ForbidInState._1;
              const _rule_dir$3 = _ForbidInState._2;
              if (_M0FP291shuishui8wirelint12dir__matches(_rule_dir$3, frame.dir) && (_M0FP291shuishui8wirelint15method__matches(_pattern, msg.method_name) && _M0FP291shuishui8wirelint14state__matches(_forbid_state, state.val))) {
                const _bind$10 = frame.index;
                const _bind$11 = frame.ts_ms;
                const _bind$12 = msg.id;
                const _bind$13 = `method \"${msg.method_name}\" is forbidden in state \"${state.val}\"`;
                _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint13rule__checkerN7_2abindS2786, _bind$12, _bind$10, _bind$11, _bind$13));
              }
              break;
            }
            case 8: {
              const _ExpectField = _bind$9;
              const _pattern$2 = _ExpectField._0;
              const _path = _ExpectField._1;
              const _op = _ExpectField._2;
              const _expected = _ExpectField._3;
              const _rule_dir$4 = _ExpectField._4;
              if (_M0FP291shuishui8wirelint12dir__matches(_rule_dir$4, frame.dir) && _M0FP291shuishui8wirelint15method__matches(_pattern$2, msg.method_name)) {
                _M0FP291shuishui8wirelint19check__expect__rule(_path, _op, _expected, msg.method_name, item_payload, msg.id, frame, violations);
              }
              break;
            }
            case 7: {
              const _MaxGap = _bind$9;
              const _gap_method = _MaxGap._0;
              const _max_ms = _MaxGap._1;
              const _rule_dir$5 = _MaxGap._2;
              if (_M0FP291shuishui8wirelint12dir__matches(_rule_dir$5, frame.dir) && _M0FP291shuishui8wirelint15method__matches(_gap_method, msg.method_name)) {
                if (ri < 0 || ri >= gap_last_ts.len) {
                  $panic();
                }
                const last = gap_last_ts.buf[ri];
                if (last > -1e+017 && frame.ts_ms - last > _max_ms) {
                  const _bind$10 = frame.index;
                  const _bind$11 = frame.ts_ms;
                  const _bind$12 = msg.id;
                  const _bind$13 = `method \"${msg.method_name}\" gap ${String(frame.ts_ms - last)} ms exceeds max_gap ${String(_max_ms)} ms`;
                  _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint13rule__checkerN7_2abindS2787, _bind$12, _bind$10, _bind$11, _bind$13));
                }
                const _bind$10 = frame.ts_ms;
                if (ri < 0 || ri >= gap_last_ts.len) {
                  $panic();
                }
                gap_last_ts.buf[ri] = _bind$10;
              }
              break;
            }
            case 6: {
              const _SeqMonotonic = _bind$9;
              const _reset_on = _SeqMonotonic._2;
              if (_reset_on.length > 0 && _M0FP291shuishui8wirelint15method__matches(_reset_on, msg.method_name)) {
                if (ri < 0 || ri >= seq_last.len) {
                  $panic();
                }
                seq_last.buf[ri] = -1e+018;
              }
              break;
            }
            case 2: {
              break;
            }
            case 3: {
              break;
            }
          }
          _tmp$2 = ri + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let covered = false;
      let matched_to = "";
      let matched_exact = false;
      const _bind$8 = ruleset.rules;
      const _bind$9 = _bind$8.len;
      const _bind$10 = _bind$8.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$9) {
          const rule = _bind$10[_];
          if (rule.$tag === 2) {
            const _Transition = rule;
            const _pattern = _Transition._0;
            const _from_state = _Transition._1;
            const _to_state = _Transition._2;
            const _rule_dir = _Transition._3;
            if (_M0FP291shuishui8wirelint12dir__matches(_rule_dir, frame.dir) && _M0FP291shuishui8wirelint15method__matches(_pattern, msg.method_name)) {
              covered = true;
              if (_M0FP291shuishui8wirelint14state__matches(_from_state, state.val)) {
                const _p = "*";
                const exact = !(_from_state === _p);
                if (matched_to.length === 0 || exact && !matched_exact) {
                  matched_to = _to_state;
                  matched_exact = exact;
                }
              }
            }
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (covered) {
        if (matched_to.length > 0) {
          state.val = matched_to;
        } else {
          const _bind$11 = frame.index;
          const _bind$12 = frame.ts_ms;
          const _bind$13 = msg.id;
          const _bind$14 = `method \"${msg.method_name}\" not allowed in state \"${state.val}\"`;
          _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint13rule__checkerN7_2abindS2788, _bind$13, _bind$11, _bind$12, _bind$14));
        }
      }
      _M0MPB3Map3setGsbE(seen_methods, `|${msg.method_name}`, true);
      _M0MPB3Map3setGsbE(seen_methods, `${_M0MP291shuishui8wirelint3Dir4name(frame.dir)}|${msg.method_name}`, true);
    }
    let _tmp$2 = 0;
    while (true) {
      const ri = _tmp$2;
      if (ri < ruleset.rules.len) {
        const _bind$8 = ruleset.rules;
        if (ri < 0 || ri >= _bind$8.len) {
          $panic();
        }
        const _bind$9 = _bind$8.buf[ri];
        if (_bind$9.$tag === 6) {
          const _SeqMonotonic = _bind$9;
          const _path = _SeqMonotonic._0;
          const _rule_dir = _SeqMonotonic._1;
          if (_M0FP291shuishui8wirelint12dir__matches(_rule_dir, frame.dir)) {
            const _bind$10 = _M0MP291shuishui8wirelint5Value9get__path(item_payload, _path);
            if (_bind$10 === undefined) {
            } else {
              const _Some = _bind$10;
              const _v = _Some;
              const _bind$11 = _M0MP291shuishui8wirelint5Value10as__double(_v);
              if (_bind$11.$tag === 1) {
                const _Some$2 = _bind$11;
                const _seq = _Some$2._0;
                if (ri < 0 || ri >= seq_last.len) {
                  $panic();
                }
                const last = seq_last.buf[ri];
                if (last > -1e+017) {
                  if (_seq === last) {
                    const _bind$12 = frame.index;
                    const _bind$13 = frame.ts_ms;
                    const _bind$14 = msg.id;
                    const _bind$15 = `${_path} repeated value ${String(_seq)}`;
                    _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint13rule__checkerN7_2abindS2789, _bind$14, _bind$12, _bind$13, _bind$15));
                  } else {
                    if (_seq < last) {
                      const _bind$12 = frame.index;
                      const _bind$13 = frame.ts_ms;
                      const _bind$14 = msg.id;
                      const _bind$15 = `${_path} went backwards ${String(last)} -> ${String(_seq)}`;
                      _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint13rule__checkerN7_2abindS2790, _bind$14, _bind$12, _bind$13, _bind$15));
                    } else {
                      if (_seq > last + 1) {
                        const _bind$12 = frame.index;
                        const _bind$13 = frame.ts_ms;
                        const _bind$14 = msg.id;
                        const _bind$15 = `${_path} jumped ${String(last)} -> ${String(_seq)} (missing ${String(_seq - last - 1)})`;
                        _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation(_M0FP291shuishui8wirelint13rule__checkerN7_2abindS2791, _bind$14, _bind$12, _bind$13, _bind$15));
                      }
                    }
                  }
                }
                if (ri < 0 || ri >= seq_last.len) {
                  $panic();
                }
                seq_last.buf[ri] = _seq;
              }
            }
          }
        }
        _tmp$2 = ri + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  };
}
function _M0FP291shuishui8wirelint15write__md__cell(text, buf) {
  const _bind = text.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = text.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = text.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 124) {
        const _p = "\\|";
        buf.val = `${buf.val}${_p}`;
      } else {
        if (_decoded_char === 10 || _decoded_char === 13) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP291shuishui8wirelint12kind__counts(report) {
  const _bind = [];
  const counts = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  const _bind$2 = report.violations;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const v = _bind$4[_];
      const cur = _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(counts, v.kind), 0);
      _M0MPB3Map3setGsiE(counts, v.kind, cur + 1 | 0);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGUsiEE([], 0);
  let _tmp$2 = counts.head;
  while (true) {
    const _p = _tmp$2;
    if (_p === undefined) {
      break;
    } else {
      const _p$2 = _p;
      const _p$3 = _p$2;
      const _p$4 = _p$3.key;
      const _p$5 = _p$3.value;
      const _p$6 = _p$3.next;
      _M0MPC15array5Array4pushGUsiEE(out, { _0: _p$4, _1: _p$5 });
      _tmp$2 = _p$6;
      continue;
    }
  }
  _M0MPC15array5Array8sort__byGUsiEE(out, (a, b) => a._1 > b._1 ? -1 : a._1 < b._1 ? 1 : _M0IP016_24default__implPB7Compare2ltGsE(a._0, b._0) ? -1 : _M0IP016_24default__implPB7Compare2gtGsE(a._0, b._0) ? 1 : 0);
  return out;
}
function _M0FP291shuishui8wirelint12severity__of(kind) {
  switch (kind) {
    case "timeout": {
      return "warning";
    }
    case "heartbeat_gap": {
      return "warning";
    }
    case "pong_timeout": {
      return "warning";
    }
    case "timestamp_regression": {
      return "warning";
    }
    case "seq_gap": {
      return "warning";
    }
    case "seq_duplicate": {
      return "warning";
    }
    case "seq_regression": {
      return "warning";
    }
    case "max_gap_exceeded": {
      return "warning";
    }
    default: {
      return "error";
    }
  }
}
function _M0FP291shuishui8wirelint16severity__counts(report) {
  let errors = 0;
  let warnings = 0;
  const _bind = report.violations;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const v = _bind$3[_];
      if (_M0FP291shuishui8wirelint12severity__of(v.kind) === "error") {
        errors = errors + 1 | 0;
      } else {
        warnings = warnings + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: errors, _1: warnings };
}
function _M0FP291shuishui8wirelint16report__to__text(report) {
  const _bind = _M0FP291shuishui8wirelint16severity__counts(report);
  const _errors = _bind._0;
  const _warnings = _bind._1;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "WireLint report\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = "frames=";
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = _M0MPC13int3Int18to__string_2einner(report.frames, 10);
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = " requests=";
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = _M0MPC13int3Int18to__string_2einner(report.requests, 10);
  buf.val = `${buf.val}${_p$5}`;
  const _p$6 = " responses=";
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = _M0MPC13int3Int18to__string_2einner(report.responses, 10);
  buf.val = `${buf.val}${_p$7}`;
  const _p$8 = " error_responses=";
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = _M0MPC13int3Int18to__string_2einner(report.error_responses, 10);
  buf.val = `${buf.val}${_p$9}`;
  const _p$10 = " notifications=";
  buf.val = `${buf.val}${_p$10}`;
  const _p$11 = _M0MPC13int3Int18to__string_2einner(report.notifications, 10);
  buf.val = `${buf.val}${_p$11}`;
  const _p$12 = " violations=";
  buf.val = `${buf.val}${_p$12}`;
  const _p$13 = _M0MPC13int3Int18to__string_2einner(report.violations.len, 10);
  buf.val = `${buf.val}${_p$13}`;
  const _p$14 = " errors=";
  buf.val = `${buf.val}${_p$14}`;
  const _p$15 = _M0MPC13int3Int18to__string_2einner(_errors, 10);
  buf.val = `${buf.val}${_p$15}`;
  const _p$16 = " warnings=";
  buf.val = `${buf.val}${_p$16}`;
  const _p$17 = _M0MPC13int3Int18to__string_2einner(_warnings, 10);
  buf.val = `${buf.val}${_p$17}`;
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  if (report.latency.count > 0) {
    const l = report.latency;
    const _p$18 = "latency (ms): count=";
    buf.val = `${buf.val}${_p$18}`;
    const _p$19 = _M0MPC13int3Int18to__string_2einner(l.count, 10);
    buf.val = `${buf.val}${_p$19}`;
    const _p$20 = " min=";
    buf.val = `${buf.val}${_p$20}`;
    const _p$21 = String(l.min_ms);
    buf.val = `${buf.val}${_p$21}`;
    const _p$22 = " avg=";
    buf.val = `${buf.val}${_p$22}`;
    const _p$23 = String(l.avg_ms);
    buf.val = `${buf.val}${_p$23}`;
    const _p$24 = " p50=";
    buf.val = `${buf.val}${_p$24}`;
    const _p$25 = String(l.p50_ms);
    buf.val = `${buf.val}${_p$25}`;
    const _p$26 = " p95=";
    buf.val = `${buf.val}${_p$26}`;
    const _p$27 = String(l.p95_ms);
    buf.val = `${buf.val}${_p$27}`;
    const _p$28 = " p99=";
    buf.val = `${buf.val}${_p$28}`;
    const _p$29 = String(l.p99_ms);
    buf.val = `${buf.val}${_p$29}`;
    const _p$30 = " max=";
    buf.val = `${buf.val}${_p$30}`;
    const _p$31 = String(l.max_ms);
    buf.val = `${buf.val}${_p$31}`;
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  }
  if (report.violations.len === 0) {
    const _p$18 = "no violations\n";
    buf.val = `${buf.val}${_p$18}`;
  } else {
    const _p$18 = "by kind:";
    buf.val = `${buf.val}${_p$18}`;
    const _bind$2 = _M0FP291shuishui8wirelint12kind__counts(report);
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const pair = _bind$4[_];
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
        const _p$19 = pair._0;
        buf.val = `${buf.val}${_p$19}`;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 61);
        const _p$20 = _M0MPC13int3Int18to__string_2einner(pair._1, 10);
        buf.val = `${buf.val}${_p$20}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  }
  const _bind$2 = report.violations;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const v = _bind$4[_];
      const _p$18 = "[frame ";
      buf.val = `${buf.val}${_p$18}`;
      const _p$19 = _M0MPC13int3Int18to__string_2einner(v.frame, 10);
      buf.val = `${buf.val}${_p$19}`;
      const _p$20 = " @ ";
      buf.val = `${buf.val}${_p$20}`;
      const _p$21 = String(v.ts_ms);
      buf.val = `${buf.val}${_p$21}`;
      const _p$22 = " ms] ";
      buf.val = `${buf.val}${_p$22}`;
      const _p$23 = _M0FP291shuishui8wirelint12severity__of(v.kind);
      buf.val = `${buf.val}${_p$23}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
      const _p$24 = v.kind;
      buf.val = `${buf.val}${_p$24}`;
      const _p$25 = v.id;
      const _p$26 = "";
      if (!(_p$25 === _p$26)) {
        const _p$27 = ` [id ${v.id}]`;
        buf.val = `${buf.val}${_p$27}`;
      }
      const _p$27 = ": ";
      buf.val = `${buf.val}${_p$27}`;
      const _p$28 = v.detail;
      buf.val = `${buf.val}${_p$28}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (report.slow.len > 0) {
    const _p$18 = "slowest calls:\n";
    buf.val = `${buf.val}${_p$18}`;
    const _bind$5 = report.slow;
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$6) {
        const c = _bind$7[_];
        const _p$19 = "  id ";
        buf.val = `${buf.val}${_p$19}`;
        const _p$20 = c.id;
        buf.val = `${buf.val}${_p$20}`;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
        const _p$21 = c.method_name;
        buf.val = `${buf.val}${_p$21}`;
        const _p$22 = " (frame ";
        buf.val = `${buf.val}${_p$22}`;
        const _p$23 = _M0MPC13int3Int18to__string_2einner(c.frame, 10);
        buf.val = `${buf.val}${_p$23}`;
        const _p$24 = ") ";
        buf.val = `${buf.val}${_p$24}`;
        const _p$25 = String(c.latency_ms);
        buf.val = `${buf.val}${_p$25}`;
        const _p$26 = " ms\n";
        buf.val = `${buf.val}${_p$26}`;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return buf.val;
}
function _M0FP291shuishui8wirelint13report__value(report) {
  const violations = new _M0TPB5ArrayGRP291shuishui8wirelint5ValueE([], 0);
  const _bind = report.violations;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const v = _bind$3[_];
      const _p = new _M0TPB5ArrayGUsRP291shuishui8wirelint5ValueEE([{ _0: "kind", _1: new _M0DTP291shuishui8wirelint5Value3Str(v.kind) }, { _0: "severity", _1: new _M0DTP291shuishui8wirelint5Value3Str(_M0FP291shuishui8wirelint12severity__of(v.kind)) }, { _0: "frame", _1: new _M0DTP291shuishui8wirelint5Value3Int(v.frame) }, { _0: "id", _1: v.id === "" ? _M0DTP291shuishui8wirelint5Value4Null__ : _M0MPC16option6Option10unwrap__orGsE(_M0FP291shuishui8wirelint11parse__json(v.id), _M0DTP291shuishui8wirelint5Value4Null__) }, { _0: "ts_ms", _1: new _M0DTP291shuishui8wirelint5Value6Double(v.ts_ms) }, { _0: "detail", _1: new _M0DTP291shuishui8wirelint5Value3Str(v.detail) }], 6);
      _M0MPC15array5Array4pushGUsiEE(violations, new _M0DTP291shuishui8wirelint5Value3Doc(_p));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const slow = new _M0TPB5ArrayGRP291shuishui8wirelint5ValueE([], 0);
  const _bind$4 = report.slow;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const c = _bind$6[_];
      const _p = new _M0TPB5ArrayGUsRP291shuishui8wirelint5ValueEE([{ _0: "id", _1: new _M0DTP291shuishui8wirelint5Value3Str(c.id) }, { _0: "method", _1: new _M0DTP291shuishui8wirelint5Value3Str(c.method_name) }, { _0: "frame", _1: new _M0DTP291shuishui8wirelint5Value3Int(c.frame) }, { _0: "latency_ms", _1: new _M0DTP291shuishui8wirelint5Value6Double(c.latency_ms) }], 4);
      _M0MPC15array5Array4pushGUsiEE(slow, new _M0DTP291shuishui8wirelint5Value3Doc(_p));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const l = report.latency;
  const _p = new _M0TPB5ArrayGUsRP291shuishui8wirelint5ValueEE([{ _0: "count", _1: new _M0DTP291shuishui8wirelint5Value3Int(l.count) }, { _0: "min_ms", _1: new _M0DTP291shuishui8wirelint5Value6Double(l.min_ms) }, { _0: "avg_ms", _1: new _M0DTP291shuishui8wirelint5Value6Double(l.avg_ms) }, { _0: "p50_ms", _1: new _M0DTP291shuishui8wirelint5Value6Double(l.p50_ms) }, { _0: "p95_ms", _1: new _M0DTP291shuishui8wirelint5Value6Double(l.p95_ms) }, { _0: "p99_ms", _1: new _M0DTP291shuishui8wirelint5Value6Double(l.p99_ms) }, { _0: "max_ms", _1: new _M0DTP291shuishui8wirelint5Value6Double(l.max_ms) }], 7);
  const latency = new _M0DTP291shuishui8wirelint5Value3Doc(_p);
  const _bind$7 = _M0FP291shuishui8wirelint16severity__counts(report);
  const _errors = _bind$7._0;
  const _warnings = _bind$7._1;
  const _p$2 = new _M0TPB5ArrayGUsRP291shuishui8wirelint5ValueEE([{ _0: "frames", _1: new _M0DTP291shuishui8wirelint5Value3Int(report.frames) }, { _0: "errors", _1: new _M0DTP291shuishui8wirelint5Value3Int(_errors) }, { _0: "warnings", _1: new _M0DTP291shuishui8wirelint5Value3Int(_warnings) }, { _0: "requests", _1: new _M0DTP291shuishui8wirelint5Value3Int(report.requests) }, { _0: "responses", _1: new _M0DTP291shuishui8wirelint5Value3Int(report.responses) }, { _0: "error_responses", _1: new _M0DTP291shuishui8wirelint5Value3Int(report.error_responses) }, { _0: "notifications", _1: new _M0DTP291shuishui8wirelint5Value3Int(report.notifications) }, { _0: "latency", _1: latency }, { _0: "violations", _1: new _M0DTP291shuishui8wirelint5Value3Arr(violations) }, { _0: "slow", _1: new _M0DTP291shuishui8wirelint5Value3Arr(slow) }], 10);
  return new _M0DTP291shuishui8wirelint5Value3Doc(_p$2);
}
function _M0FP291shuishui8wirelint20report__to__markdown(report) {
  const _bind = _M0FP291shuishui8wirelint16severity__counts(report);
  const _errors = _bind._0;
  const _warnings = _bind._1;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "# WireLint incident summary\n\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = "- Frames: ";
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = _M0MPC13int3Int18to__string_2einner(report.frames, 10);
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = " (requests ";
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = _M0MPC13int3Int18to__string_2einner(report.requests, 10);
  buf.val = `${buf.val}${_p$5}`;
  const _p$6 = ", responses ";
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = _M0MPC13int3Int18to__string_2einner(report.responses, 10);
  buf.val = `${buf.val}${_p$7}`;
  if (report.error_responses > 0) {
    const _p$8 = " [";
    buf.val = `${buf.val}${_p$8}`;
    const _p$9 = _M0MPC13int3Int18to__string_2einner(report.error_responses, 10);
    buf.val = `${buf.val}${_p$9}`;
    const _p$10 = " errors]";
    buf.val = `${buf.val}${_p$10}`;
  }
  const _p$8 = ", notifications ";
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = _M0MPC13int3Int18to__string_2einner(report.notifications, 10);
  buf.val = `${buf.val}${_p$9}`;
  const _p$10 = ")\n";
  buf.val = `${buf.val}${_p$10}`;
  const _p$11 = "- Violations: ";
  buf.val = `${buf.val}${_p$11}`;
  const _p$12 = _M0MPC13int3Int18to__string_2einner(report.violations.len, 10);
  buf.val = `${buf.val}${_p$12}`;
  const _p$13 = " (";
  buf.val = `${buf.val}${_p$13}`;
  const _p$14 = _M0MPC13int3Int18to__string_2einner(_errors, 10);
  buf.val = `${buf.val}${_p$14}`;
  const _p$15 = " errors, ";
  buf.val = `${buf.val}${_p$15}`;
  const _p$16 = _M0MPC13int3Int18to__string_2einner(_warnings, 10);
  buf.val = `${buf.val}${_p$16}`;
  const _p$17 = " warnings)\n";
  buf.val = `${buf.val}${_p$17}`;
  if (report.latency.count > 0) {
    const l = report.latency;
    const _p$18 = "- Latency (ms, n=";
    buf.val = `${buf.val}${_p$18}`;
    const _p$19 = _M0MPC13int3Int18to__string_2einner(l.count, 10);
    buf.val = `${buf.val}${_p$19}`;
    const _p$20 = "): min ";
    buf.val = `${buf.val}${_p$20}`;
    const _p$21 = String(l.min_ms);
    buf.val = `${buf.val}${_p$21}`;
    const _p$22 = ", avg ";
    buf.val = `${buf.val}${_p$22}`;
    const _p$23 = String(l.avg_ms);
    buf.val = `${buf.val}${_p$23}`;
    const _p$24 = ", p50 ";
    buf.val = `${buf.val}${_p$24}`;
    const _p$25 = String(l.p50_ms);
    buf.val = `${buf.val}${_p$25}`;
    const _p$26 = ", p95 ";
    buf.val = `${buf.val}${_p$26}`;
    const _p$27 = String(l.p95_ms);
    buf.val = `${buf.val}${_p$27}`;
    const _p$28 = ", p99 ";
    buf.val = `${buf.val}${_p$28}`;
    const _p$29 = String(l.p99_ms);
    buf.val = `${buf.val}${_p$29}`;
    const _p$30 = ", max ";
    buf.val = `${buf.val}${_p$30}`;
    const _p$31 = String(l.max_ms);
    buf.val = `${buf.val}${_p$31}`;
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  if (report.violations.len === 0) {
    const _p$18 = "No violations. Session is clean.\n";
    buf.val = `${buf.val}${_p$18}`;
  } else {
    const _p$18 = "By kind:";
    buf.val = `${buf.val}${_p$18}`;
    const _bind$2 = _M0FP291shuishui8wirelint12kind__counts(report);
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const pair = _bind$4[_];
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
        const _p$19 = pair._0;
        buf.val = `${buf.val}${_p$19}`;
        const _p$20 = " x";
        buf.val = `${buf.val}${_p$20}`;
        const _p$21 = _M0MPC13int3Int18to__string_2einner(pair._1, 10);
        buf.val = `${buf.val}${_p$21}`;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 59);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$19 = "\n\n";
    buf.val = `${buf.val}${_p$19}`;
    const _p$20 = "| Severity | Frame | Time (ms) | ID | Kind | Detail |\n";
    buf.val = `${buf.val}${_p$20}`;
    const _p$21 = "| --- | ---: | ---: | --- | --- | --- |\n";
    buf.val = `${buf.val}${_p$21}`;
    const _bind$5 = report.violations;
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$6) {
        const v = _bind$7[_];
        const _p$22 = "| ";
        buf.val = `${buf.val}${_p$22}`;
        const _p$23 = _M0FP291shuishui8wirelint12severity__of(v.kind);
        buf.val = `${buf.val}${_p$23}`;
        const _p$24 = " | ";
        buf.val = `${buf.val}${_p$24}`;
        const _p$25 = _M0MPC13int3Int18to__string_2einner(v.frame, 10);
        buf.val = `${buf.val}${_p$25}`;
        const _p$26 = " | ";
        buf.val = `${buf.val}${_p$26}`;
        const _p$27 = String(v.ts_ms);
        buf.val = `${buf.val}${_p$27}`;
        const _p$28 = " | ";
        buf.val = `${buf.val}${_p$28}`;
        _M0FP291shuishui8wirelint15write__md__cell(v.id, buf);
        const _p$29 = " | ";
        buf.val = `${buf.val}${_p$29}`;
        _M0FP291shuishui8wirelint15write__md__cell(v.kind, buf);
        const _p$30 = " | ";
        buf.val = `${buf.val}${_p$30}`;
        _M0FP291shuishui8wirelint15write__md__cell(v.detail, buf);
        const _p$31 = " |\n";
        buf.val = `${buf.val}${_p$31}`;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (report.slow.len > 0) {
    const _p$18 = "\n## Slowest calls\n\n";
    buf.val = `${buf.val}${_p$18}`;
    const _p$19 = "| ID | Method | Frame | Latency (ms) |\n";
    buf.val = `${buf.val}${_p$19}`;
    const _p$20 = "| --- | --- | ---: | ---: |\n";
    buf.val = `${buf.val}${_p$20}`;
    const _bind$2 = report.slow;
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const c = _bind$4[_];
        const _p$21 = "| ";
        buf.val = `${buf.val}${_p$21}`;
        _M0FP291shuishui8wirelint15write__md__cell(c.id, buf);
        const _p$22 = " | ";
        buf.val = `${buf.val}${_p$22}`;
        _M0FP291shuishui8wirelint15write__md__cell(c.method_name, buf);
        const _p$23 = " | ";
        buf.val = `${buf.val}${_p$23}`;
        const _p$24 = _M0MPC13int3Int18to__string_2einner(c.frame, 10);
        buf.val = `${buf.val}${_p$24}`;
        const _p$25 = " | ";
        buf.val = `${buf.val}${_p$25}`;
        const _p$26 = String(c.latency_ms);
        buf.val = `${buf.val}${_p$26}`;
        const _p$27 = " |\n";
        buf.val = `${buf.val}${_p$27}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return buf.val;
}
function _M0FP291shuishui8wirelint12first__field(v, names) {
  const _bind = names.len;
  const _bind$2 = names.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const name = _bind$2[_];
      const _bind$3 = _M0MP291shuishui8wirelint5Value10get__field(v, name);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        return _x;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP291shuishui8wirelint16to__lower__ascii(text) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = text.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = text.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = text.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char >= 65 && _decoded_char <= 90) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP291shuishui8wirelint10parse__dir(text) {
  _L: {
    _L$2: {
      const _bind = _M0FP291shuishui8wirelint16to__lower__ascii(text);
      switch (_bind) {
        case "out": {
          break _L$2;
        }
        case "send": {
          break _L$2;
        }
        case "sent": {
          break _L$2;
        }
        case "client": {
          break _L$2;
        }
        case "c2s": {
          break _L$2;
        }
        case "request": {
          break _L$2;
        }
        case "in": {
          break _L;
        }
        case "recv": {
          break _L;
        }
        case "received": {
          break _L;
        }
        case "server": {
          break _L;
        }
        case "s2c": {
          break _L;
        }
        case "response": {
          break _L;
        }
        default: {
          return undefined;
        }
      }
    }
    return _M0FP291shuishui8wirelint10parse__dirN6constrS3073;
  }
  return _M0FP291shuishui8wirelint10parse__dirN6constrS3072;
}
function _M0FP291shuishui8wirelint15days__in__month(year, month) {
  switch (month) {
    case 1: {
      return 31;
    }
    case 3: {
      return 31;
    }
    case 5: {
      return 31;
    }
    case 7: {
      return 31;
    }
    case 8: {
      return 31;
    }
    case 10: {
      return 31;
    }
    case 12: {
      return 31;
    }
    case 4: {
      return 30;
    }
    case 6: {
      return 30;
    }
    case 9: {
      return 30;
    }
    case 11: {
      return 30;
    }
    case 2: {
      return (year % 4 | 0) === 0 && (year % 100 | 0) !== 0 || (year % 400 | 0) === 0 ? 29 : 28;
    }
    default: {
      return 0;
    }
  }
}
function _M0FP291shuishui8wirelint15digits__to__int(chars, start, len) {
  if ((start + len | 0) > chars.len) {
    return undefined;
  }
  let value = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      const _bind = start + i | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      if (c < 48 || c > 57) {
        return undefined;
      }
      value = (Math.imul(value, 10) | 0) + (c - 48 | 0) | 0;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return value;
}
function _M0FP291shuishui8wirelint18parse__iso8601__ms(text) {
  const chars = _M0MPC16string6String9to__array(text);
  const len = chars.len;
  let _tmp;
  if (len < 19) {
    _tmp = true;
  } else {
    let _tmp$2;
    if (4 >= chars.len) {
      $panic();
    }
    if (chars.buf[4] !== 45) {
      _tmp$2 = true;
    } else {
      let _tmp$3;
      if (7 >= chars.len) {
        $panic();
      }
      if (chars.buf[7] !== 45) {
        _tmp$3 = true;
      } else {
        let _tmp$4;
        let _tmp$5;
        if (10 >= chars.len) {
          $panic();
        }
        if (chars.buf[10] !== 84) {
          let _tmp$6;
          if (10 >= chars.len) {
            $panic();
          }
          if (chars.buf[10] !== 116) {
            if (10 >= chars.len) {
              $panic();
            }
            _tmp$6 = chars.buf[10] !== 32;
          } else {
            _tmp$6 = false;
          }
          _tmp$5 = _tmp$6;
        } else {
          _tmp$5 = false;
        }
        if (_tmp$5) {
          _tmp$4 = true;
        } else {
          let _tmp$6;
          if (13 >= chars.len) {
            $panic();
          }
          if (chars.buf[13] !== 58) {
            _tmp$6 = true;
          } else {
            if (16 >= chars.len) {
              $panic();
            }
            _tmp$6 = chars.buf[16] !== 58;
          }
          _tmp$4 = _tmp$6;
        }
        _tmp$3 = _tmp$4;
      }
      _tmp$2 = _tmp$3;
    }
    _tmp = _tmp$2;
  }
  if (_tmp) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  const year = _M0MPC16option6Option10unwrap__orGiE(_M0FP291shuishui8wirelint15digits__to__int(chars, 0, 4), -1);
  const month = _M0MPC16option6Option10unwrap__orGiE(_M0FP291shuishui8wirelint15digits__to__int(chars, 5, 2), -1);
  const day = _M0MPC16option6Option10unwrap__orGiE(_M0FP291shuishui8wirelint15digits__to__int(chars, 8, 2), -1);
  const hour = _M0MPC16option6Option10unwrap__orGiE(_M0FP291shuishui8wirelint15digits__to__int(chars, 11, 2), -1);
  const minute = _M0MPC16option6Option10unwrap__orGiE(_M0FP291shuishui8wirelint15digits__to__int(chars, 14, 2), -1);
  const second = _M0MPC16option6Option10unwrap__orGiE(_M0FP291shuishui8wirelint15digits__to__int(chars, 17, 2), -1);
  if (year < 0 || (month < 1 || (month > 12 || (day < 1 || (day > _M0FP291shuishui8wirelint15days__in__month(year, month) || (hour < 0 || (hour > 23 || (minute < 0 || (minute > 59 || (second < 0 || second > 60)))))))))) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  let idx = 19;
  let frac_ms = 0;
  let _tmp$2;
  if (idx < len) {
    const _bind = idx;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    _tmp$2 = chars.buf[_bind] === 46;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    idx = idx + 1 | 0;
    let digits = 0;
    let scale = 100;
    while (true) {
      let _tmp$3;
      if (idx < len) {
        let _tmp$4;
        const _bind = idx;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind] >= 48) {
          const _bind$2 = idx;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$4 = chars.buf[_bind$2] <= 57;
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        if (scale > 0) {
          const _tmp$4 = frac_ms;
          const _bind = idx;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          frac_ms = _tmp$4 + (Math.imul(chars.buf[_bind] - 48 | 0, scale) | 0) | 0;
          scale = scale / 10 | 0;
        }
        digits = digits + 1 | 0;
        idx = idx + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (digits === 0) {
      return _M0DTPC16option6OptionGdE4None__;
    }
  }
  let offset_min = 0;
  if (idx < len) {
    let _tmp$3;
    const _bind = idx;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    if (chars.buf[_bind] === 90) {
      _tmp$3 = true;
    } else {
      const _bind$2 = idx;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      _tmp$3 = chars.buf[_bind$2] === 122;
    }
    if (_tmp$3) {
      idx = idx + 1 | 0;
    } else {
      let _tmp$4;
      const _bind$2 = idx;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind$2] === 43) {
        _tmp$4 = true;
      } else {
        const _bind$3 = idx;
        if (_bind$3 < 0 || _bind$3 >= chars.len) {
          $panic();
        }
        _tmp$4 = chars.buf[_bind$3] === 45;
      }
      if (_tmp$4) {
        let sign;
        const _bind$3 = idx;
        if (_bind$3 < 0 || _bind$3 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$3] === 45) {
          sign = -1;
        } else {
          sign = 1;
        }
        idx = idx + 1 | 0;
        const _bind$4 = _M0FP291shuishui8wirelint15digits__to__int(chars, idx, 2);
        let oh;
        if (_bind$4 === undefined) {
          return _M0DTPC16option6OptionGdE4None__;
        } else {
          const _Some = _bind$4;
          oh = _Some;
        }
        idx = idx + 2 | 0;
        let _tmp$5;
        if (idx < len) {
          const _bind$5 = idx;
          if (_bind$5 < 0 || _bind$5 >= chars.len) {
            $panic();
          }
          _tmp$5 = chars.buf[_bind$5] === 58;
        } else {
          _tmp$5 = false;
        }
        if (_tmp$5) {
          idx = idx + 1 | 0;
        }
        const _bind$5 = _M0FP291shuishui8wirelint15digits__to__int(chars, idx, 2);
        let om;
        if (_bind$5 === undefined) {
          return _M0DTPC16option6OptionGdE4None__;
        } else {
          const _Some = _bind$5;
          om = _Some;
        }
        idx = idx + 2 | 0;
        if (oh > 23 || om > 59) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        offset_min = Math.imul(sign, (Math.imul(oh, 60) | 0) + om | 0) | 0;
      } else {
        return _M0DTPC16option6OptionGdE4None__;
      }
    }
  }
  if (idx !== len) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  const y = month <= 2 ? year - 1 | 0 : year;
  const era = (y >= 0 ? y : y - 399 | 0) / 400 | 0;
  const yoe = y - (Math.imul(era, 400) | 0) | 0;
  const mp = month > 2 ? month - 3 | 0 : month + 9 | 0;
  const doy = ((((Math.imul(153, mp) | 0) + 2 | 0) / 5 | 0) + day | 0) - 1 | 0;
  const doe = (((Math.imul(yoe, 365) | 0) + (yoe / 4 | 0) | 0) - (yoe / 100 | 0) | 0) + doy | 0;
  const days = ((Math.imul(era, 146097) | 0) + doe | 0) - 719468 | 0;
  const local_ms = (((days + 0) * 24 + (hour + 0)) * 60 + (minute + 0)) * 60000 + (second + 0) * 1000 + (frac_ms + 0);
  return new _M0DTPC16option6OptionGdE4Some(local_ms - (offset_min + 0) * 60000);
}
function _M0FP291shuishui8wirelint13jsonl__frames(text, issues) {
  const number = new _M0TPB8MutLocalGiE(0);
  return _M0MPB4Iter11filter__mapGsRP291shuishui8wirelint5FrameE(_M0FP291shuishui8wirelint12split__lines(text), (raw) => {
    number.val = number.val + 1 | 0;
    const line = _M0FP291shuishui8wirelint4trim(raw);
    if (line.length === 0) {
      return undefined;
    }
    const _bind = _M0FP291shuishui8wirelint11parse__json(line);
    if (_bind === undefined) {
      _M0MPC15array5Array4pushGUsiEE(issues, new _M0TP291shuishui8wirelint10ParseIssue(number.val, "line is not valid JSON"));
      return undefined;
    } else {
      const _Some = _bind;
      const _doc = _Some;
      const _bind$2 = _M0FP291shuishui8wirelint12first__field(_doc, new _M0TPB5ArrayGsE(["ts", "timestamp", "time"], 3));
      let ts;
      if (_bind$2 === undefined) {
        ts = 0;
      } else {
        const _Some$2 = _bind$2;
        const _v = _Some$2;
        const _bind$3 = _M0MP291shuishui8wirelint5Value10as__double(_v);
        if (_bind$3.$tag === 1) {
          const _Some$3 = _bind$3;
          const _d = _Some$3._0;
          if (_d > 9007199254740991 || _d < -9007199254740991) {
            _M0MPC15array5Array4pushGUsiEE(issues, new _M0TP291shuishui8wirelint10ParseIssue(number.val, "timestamp outside safe millisecond range, assumed 0"));
            ts = 0;
          } else {
            ts = _d > 1000000000 && _d < 100000000000 ? _d * 1000 : _d;
          }
        } else {
          if (_v.$tag === 4) {
            const _Str = _v;
            const _s = _Str._0;
            const _bind$4 = _M0FP291shuishui8wirelint18parse__iso8601__ms(_s);
            if (_bind$4.$tag === 1) {
              const _Some$3 = _bind$4;
              ts = _Some$3._0;
            } else {
              _M0MPC15array5Array4pushGUsiEE(issues, new _M0TP291shuishui8wirelint10ParseIssue(number.val, `invalid timestamp \"${_s}\", assumed 0`));
              ts = 0;
            }
          } else {
            _M0MPC15array5Array4pushGUsiEE(issues, new _M0TP291shuishui8wirelint10ParseIssue(number.val, "non-numeric/non-string timestamp, assumed 0"));
            ts = 0;
          }
        }
      }
      const _bind$3 = _M0FP291shuishui8wirelint12first__field(_doc, new _M0TPB5ArrayGsE(["dir", "direction"], 2));
      let dir;
      if (_bind$3 === undefined) {
        dir = 1;
      } else {
        const _Some$2 = _bind$3;
        const _x = _Some$2;
        if (_x.$tag === 4) {
          const _Str = _x;
          const _s = _Str._0;
          const _bind$4 = _M0FP291shuishui8wirelint10parse__dir(_s);
          if (_bind$4 === undefined) {
            _M0MPC15array5Array4pushGUsiEE(issues, new _M0TP291shuishui8wirelint10ParseIssue(number.val, `unknown direction \"${_s}\", assumed out`));
            dir = 1;
          } else {
            const _Some$3 = _bind$4;
            dir = _Some$3;
          }
        } else {
          _M0MPC15array5Array4pushGUsiEE(issues, new _M0TP291shuishui8wirelint10ParseIssue(number.val, "non-string direction, assumed out"));
          dir = 1;
        }
      }
      const _bind$4 = _M0MP291shuishui8wirelint5Value10get__field(_doc, "type");
      let control;
      if (_bind$4 === undefined) {
        control = "";
      } else {
        const _Some$2 = _bind$4;
        const _x = _Some$2;
        if (_x.$tag === 4) {
          const _Str = _x;
          const _kind = _Str._0;
          const name = _M0FP291shuishui8wirelint16to__lower__ascii(_kind);
          _L: {
            _L$2: {
              switch (name) {
                case "ping": {
                  break _L$2;
                }
                case "pong": {
                  break _L$2;
                }
                case "close": {
                  break _L$2;
                }
                case "disconnect": {
                  break _L$2;
                }
                default: {
                  control = "";
                }
              }
              break _L;
            }
            control = name;
          }
        } else {
          control = "";
        }
      }
      let payload;
      _L: {
        _L$2: {
          if (control === "close") {
            const _bind$5 = _M0MP291shuishui8wirelint5Value10get__field(_doc, "code");
            if (_bind$5 === undefined) {
              break _L$2;
            } else {
              payload = _doc;
            }
          } else {
            break _L$2;
          }
          break _L;
        }
        const _bind$5 = _M0FP291shuishui8wirelint12first__field(_doc, new _M0TPB5ArrayGsE(["payload", "data", "message"], 3));
        if (_bind$5 === undefined) {
          payload = _doc;
        } else {
          const _Some$2 = _bind$5;
          const _x = _Some$2;
          if (_x.$tag === 4) {
            const _Str = _x;
            const _s = _Str._0;
            const _bind$6 = _M0FP291shuishui8wirelint11parse__json(_s);
            if (_bind$6 === undefined) {
              payload = new _M0DTP291shuishui8wirelint5Value3Str(_s);
            } else {
              const _Some$3 = _bind$6;
              payload = _Some$3;
            }
          } else {
            payload = _x;
          }
        }
      }
      return new _M0TP291shuishui8wirelint5Frame(number.val, control, ts, dir, payload, line);
    }
  });
}
function _M0FP291shuishui8wirelint12parse__jsonl(text) {
  const issues = new _M0TPB5ArrayGRP291shuishui8wirelint10ParseIssueE([], 0);
  return { _0: _M0MPB4Iter9to__arrayGsE(_M0FP291shuishui8wirelint13jsonl__frames(text, issues)), _1: issues };
}
function _M0FP291shuishui8wirelint25parse__heartbeat__methods(text) {
  const methods = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0FP291shuishui8wirelint12split__lines(text);
  while (true) {
    const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _line = _Some;
      const _it$2 = _M0MPC16string6String5split(_line, _M0FP291shuishui8wirelint25parse__heartbeat__methodsN6recordS3175);
      while (true) {
        const _bind$2 = _M0MPB4Iter4nextGRPC16string10StringViewE(_it$2);
        if (_bind$2 === undefined) {
          break;
        } else {
          const _Some$2 = _bind$2;
          const _item = _Some$2;
          const name = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(_item, undefined));
          const _p = "";
          if (!(name === _p)) {
            _M0MPC15array5Array4pushGUsiEE(methods, name);
          }
          continue;
        }
      }
      continue;
    }
  }
  return methods;
}
function _M0FP291shuishui8wirelint15default__config() {
  return new _M0TP291shuishui8wirelint6Config(5000, new _M0TPB5ArrayGsE(["ping", "heartbeat", "keepalive"], 3), 30000, 10);
}
function _M0FP291shuishui8wirelint18percentile__sorted(sorted, pct) {
  const n = sorted.len;
  if (n === 0) {
    return 0;
  }
  const _tmp = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(pct)) * BigInt.asUintN(64, BigInt(n))) + 99n);
  if (100n === 0n) {
    $panic();
  }
  const rank = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 100n)) - 1n);
  const idx = BigInt.asIntN(64, rank) < BigInt.asIntN(64, 0n) ? 0 : BigInt.asIntN(64, rank) >= BigInt.asIntN(64, BigInt.asUintN(64, BigInt(n))) ? n - 1 | 0 : Number(BigInt.asIntN(32, rank)) | 0;
  if (idx < 0 || idx >= sorted.len) {
    $panic();
  }
  return sorted.buf[idx];
}
function _M0FP291shuishui8wirelint23compute__latency__stats(calls) {
  const n = calls.len;
  if (n === 0) {
    return _M0FP291shuishui8wirelint21empty__latency__statsN6recordS3189;
  }
  const lats = new _M0TPB5ArrayGdE([], 0);
  let sum = 0;
  const _bind = calls.len;
  const _bind$2 = calls.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = _bind$2[_];
      _M0MPC15array5Array4pushGdE(lats, c.latency_ms);
      sum = sum + c.latency_ms;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGdE(lats, (a, b) => a < b ? -1 : a > b ? 1 : 0);
  if (0 >= lats.len) {
    $panic();
  }
  const _tmp$2 = lats.buf[0];
  const _tmp$3 = sum / (n + 0);
  const _tmp$4 = _M0FP291shuishui8wirelint18percentile__sorted(lats, 50);
  const _tmp$5 = _M0FP291shuishui8wirelint18percentile__sorted(lats, 95);
  const _tmp$6 = _M0FP291shuishui8wirelint18percentile__sorted(lats, 99);
  const _bind$3 = n - 1 | 0;
  if (_bind$3 < 0 || _bind$3 >= lats.len) {
    $panic();
  }
  return new _M0TP291shuishui8wirelint12LatencyStats(n, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, lats.buf[_bind$3]);
}
function _M0FP291shuishui8wirelint9frame__id(frame) {
  const _bind = _M0MP291shuishui8wirelint5Value10get__field(frame.payload, "id");
  if (_bind === undefined) {
    return "";
  } else {
    const _Some = _bind;
    const _id = _Some;
    return _M0FP291shuishui8wirelint18is__valid__rpc__id(_id) ? _M0MP291shuishui8wirelint5Value8to__json(_id) : "";
  }
}
function _M0FP291shuishui8wirelint15analyze__streamN9heartbeatS3211(config, violations, hb_state, frame, name, id, channel) {
  const dir = _M0MP291shuishui8wirelint3Dir4name(frame.dir);
  const key = `${channel}|${dir}|${name}`;
  const _bind = _M0MPB3Map3getGsUdiEE(hb_state, key);
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _last_ts = _x._0;
    const _last_frame = _x._1;
    const gap = frame.ts_ms - _last_ts;
    if (gap > config.heartbeat_gap_ms) {
      const _tmp = frame.index;
      const _tmp$2 = frame.ts_ms;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "heartbeat \"";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, name);
      const _p$2 = "\" (";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, dir);
      const _p$3 = ") gap ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder, gap);
      const _p$4 = " ms since frame ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _last_frame);
      const _p$5 = " > ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder, config.heartbeat_gap_ms);
      const _p$6 = " ms";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("heartbeat_gap", id, _tmp, _tmp$2, _string_builder.val));
    }
  }
  _M0MPB3Map3setGsUdiEE(hb_state, key, { _0: frame.ts_ms, _1: frame.index });
}
function _M0FP291shuishui8wirelint15analyze__stream(frames, config, ruleset, strict_rpc) {
  const violations = new _M0TPB5ArrayGRP291shuishui8wirelint9ViolationE([], 0);
  const rule_violations = new _M0TPB5ArrayGRP291shuishui8wirelint9ViolationE([], 0);
  const visit = _M0FP291shuishui8wirelint13rule__checker(ruleset, rule_violations);
  let count = 0;
  const _bind = [];
  const pending = _M0MPB3Map3MapGsRP291shuishui8wirelint7PendingE(new _M0TPB9ArrayViewGUsRP291shuishui8wirelint7PendingEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const completed_ids = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$2, 0, 0), undefined);
  const calls = new _M0TPB5ArrayGRP291shuishui8wirelint8SlowCallE([], 0);
  let requests = 0;
  let responses = 0;
  let error_responses = 0;
  let notifications = 0;
  let prev_ts = -1e+018;
  const _bind$3 = [];
  const hb_set = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$3, 0, 0), undefined);
  const _bind$4 = config.heartbeat_methods;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$5) {
      const m = _bind$6[_];
      _M0MPB3Map3setGsbE(hb_set, m, true);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = [];
  const hb_state = _M0MPB3Map3MapGsUdiEE(new _M0TPB9ArrayViewGUsUdiEEE(_bind$7, 0, 0), undefined);
  const _bind$8 = [];
  const pings = _M0MPB3Map3MapGsRP291shuishui8wirelint5FrameE(new _M0TPB9ArrayViewGUsRP291shuishui8wirelint5FrameEE(_bind$8, 0, 0), undefined);
  let directions_buf = ["in", "out"];
  let directions_len = 2;
  let closed = false;
  _L: while (true) {
    const _bind$9 = _M0MPB4Iter4nextGRPC16string10StringViewE(frames);
    if (_bind$9 === undefined) {
      break;
    } else {
      const _Some = _bind$9;
      const _frame = _Some;
      count = count + 1 | 0;
      if (_frame.ts_ms < prev_ts) {
        _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("timestamp_regression", _M0FP291shuishui8wirelint9frame__id(_frame), _frame.index, _frame.ts_ms, `timestamp moved backwards by ${String(prev_ts - _frame.ts_ms)} ms`));
      }
      if (_frame.ts_ms > prev_ts) {
        prev_ts = _frame.ts_ms;
      }
      const _bind$10 = directions_len;
      const _bind$11 = directions_buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$10) {
          const dir = _bind$11[_];
          const _bind$12 = _M0MPB3Map3getGsRP291shuishui8wirelint5FrameE(pings, dir);
          if (_bind$12 === undefined) {
          } else {
            const _Some$2 = _bind$12;
            const _ping = _Some$2;
            if (_frame.ts_ms - _ping.ts_ms > config.heartbeat_gap_ms) {
              _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("pong_timeout", "", _ping.index, _ping.ts_ms, `${dir} ping received no opposite-direction pong within ${String(config.heartbeat_gap_ms)} ms`));
              _M0MPB3Map6removeGsRP291shuishui8wirelint5FrameE(pings, dir);
            }
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$3;
      if (closed) {
        let _tmp$4;
        const _p = _frame.control;
        const _p$2 = "close";
        if (!(_p === _p$2)) {
          const _p$3 = _frame.control;
          const _p$4 = "disconnect";
          _tmp$4 = !(_p$3 === _p$4);
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("data_after_close", _M0FP291shuishui8wirelint9frame__id(_frame), _frame.index, _frame.ts_ms, "message after connection close"));
      }
      _L$2: {
        _L$3: {
          const _bind$12 = _frame.control;
          switch (_bind$12) {
            case "close": {
              break _L$3;
            }
            case "disconnect": {
              break _L$3;
            }
            case "ping": {
              _M0FP291shuishui8wirelint15analyze__streamN9heartbeatS3211(config, violations, hb_state, _frame, "ping", "", "ws");
              if (!_M0MPB3Map8containsGsRP291shuishui8wirelint5FrameE(pings, _M0MP291shuishui8wirelint3Dir4name(_frame.dir))) {
                _M0MPB3Map3setGsRP291shuishui8wirelint5FrameE(pings, _M0MP291shuishui8wirelint3Dir4name(_frame.dir), _frame);
              }
              continue _L;
            }
            case "pong": {
              _M0FP291shuishui8wirelint15analyze__streamN9heartbeatS3211(config, violations, hb_state, _frame, "pong", "", "ws");
              _M0MPB3Map6removeGsRP291shuishui8wirelint5FrameE(pings, _M0MP291shuishui8wirelint3Dir4name(_M0MP291shuishui8wirelint3Dir8opposite(_frame.dir)));
              continue _L;
            }
          }
          break _L$2;
        }
        const _bind$12 = _M0MP291shuishui8wirelint5Value10get__field(_frame.payload, "code");
        let abnormal_code;
        if (_bind$12 === undefined) {
          abnormal_code = false;
        } else {
          const _Some$2 = _bind$12;
          const _x = _Some$2;
          if (_x.$tag === 2) {
            const _Int = _x;
            const _x$2 = _Int._0;
            if (_x$2 === 1006) {
              abnormal_code = true;
            } else {
              abnormal_code = false;
            }
          } else {
            abnormal_code = false;
          }
        }
        if (abnormal_code || _frame.control === "disconnect" && !closed) {
          _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("abnormal_disconnect", "", _frame.index, _frame.ts_ms, "connection lost without a normal close handshake"));
        }
        closed = true;
        _M0MPB3Map5clearGsRP291shuishui8wirelint5FrameE(pings);
        continue;
      }
      const _bind$12 = _M0FP291shuishui8wirelint12frame__items(_frame.payload);
      const _bind$13 = _bind$12.len;
      const _bind$14 = _bind$12.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$13) {
          const _foreach_element = _bind$14[_];
          const _msg = _foreach_element._0;
          const _item = _foreach_element._1;
          _L$3: {
            if (strict_rpc) {
              const _bind$15 = _M0FP291shuishui8wirelint12rpc__problem(_item, _msg);
              if (_bind$15 === undefined) {
              } else {
                const _Some$2 = _bind$15;
                const _problem = _Some$2;
                _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("invalid_frame", _msg.id, _frame.index, _frame.ts_ms, _problem));
                break _L$3;
              }
            }
            const _p = ruleset.rules;
            if (!(_p.len === 0)) {
              visit(_frame, _msg, _item);
            }
            const _bind$15 = _msg.kind;
            switch (_bind$15) {
              case 3: {
                _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("invalid_frame", _msg.id, _frame.index, _frame.ts_ms, "payload is not a JSON-RPC request/response/notification"));
                break;
              }
              case 2: {
                notifications = notifications + 1 | 0;
                break;
              }
              case 0: {
                requests = requests + 1 | 0;
                const key = `${_M0MP291shuishui8wirelint3Dir4name(_frame.dir)}|${_msg.id}`;
                if (_M0MPB3Map8containsGsRP291shuishui8wirelint7PendingE(pending, key)) {
                  _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("duplicate_request_id", _msg.id, _frame.index, _frame.ts_ms, `request id ${_msg.id} reused while still in flight (${_msg.method_name})`));
                } else {
                  _M0MPB3Map3setGsRP291shuishui8wirelint7PendingE(pending, key, new _M0TP291shuishui8wirelint7Pending(_msg.id, _msg.method_name, _frame.index, _frame.ts_ms, _frame.dir));
                }
                break;
              }
              default: {
                responses = responses + 1 | 0;
                if (_msg.is_error) {
                  error_responses = error_responses + 1 | 0;
                }
                if (_msg.id === "null") {
                  break _L$3;
                }
                const key$2 = `${_M0MP291shuishui8wirelint3Dir4name(_M0MP291shuishui8wirelint3Dir8opposite(_frame.dir))}|${_msg.id}`;
                const _bind$16 = _M0MPB3Map3getGsRP291shuishui8wirelint7PendingE(pending, key$2);
                if (_bind$16 === undefined) {
                  if (_M0MPB3Map8containsGsbE(completed_ids, key$2)) {
                    _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("duplicate_response", _msg.id, _frame.index, _frame.ts_ms, `duplicate response for id ${_msg.id}`));
                  } else {
                    _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("response_without_request", _msg.id, _frame.index, _frame.ts_ms, `response id ${_msg.id} has no matching request`));
                  }
                } else {
                  const _Some$2 = _bind$16;
                  const _p$2 = _Some$2;
                  _M0MPB3Map6removeGsRP291shuishui8wirelint7PendingE(pending, key$2);
                  _M0MPB3Map3setGsbE(completed_ids, key$2, true);
                  const latency = _frame.ts_ms - _p$2.ts_ms;
                  _M0MPC15array5Array4pushGUsiEE(calls, new _M0TP291shuishui8wirelint8SlowCall(_msg.id, _p$2.method_name, _p$2.frame, latency));
                  if (latency > config.timeout_ms) {
                    _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("timeout", _msg.id, _frame.index, _frame.ts_ms, `request id ${_msg.id} (${_p$2.method_name}, frame ${_M0MPC13int3Int18to__string_2einner(_p$2.frame, 10)}) took ${String(latency)} ms > ${String(config.timeout_ms)} ms`));
                  }
                }
              }
            }
            if (_msg.method_name.length > 0 && _M0MPB3Map8containsGsbE(hb_set, _msg.method_name)) {
              _M0FP291shuishui8wirelint15analyze__streamN9heartbeatS3211(config, violations, hb_state, _frame, _msg.method_name, _msg.id, "rpc");
            }
            break _L$3;
          }
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
  }
  let _tmp$2 = pending.head;
  while (true) {
    const _p = _tmp$2;
    if (_p === undefined) {
      break;
    } else {
      const _p$2 = _p;
      const _p$3 = _p$2;
      const _p$4 = _p$3.value;
      const _p$5 = _p$3.next;
      _M0MPC15array5Array4pushGUsiEE(violations, new _M0TP291shuishui8wirelint9Violation("orphan_request", _p$4.id, _p$4.frame, _p$4.ts_ms, `request id ${_p$4.id} (${_p$4.method_name}, ${_M0MP291shuishui8wirelint3Dir4name(_p$4.dir)}) never got a response`));
      _tmp$2 = _p$5;
      continue;
    }
  }
  const _bind$9 = rule_violations.len;
  const _bind$10 = rule_violations.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$9) {
      const v = _bind$10[_];
      _M0MPC15array5Array4pushGUsiEE(violations, v);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGUsiEE(violations, (a, b) => a.frame < b.frame ? -1 : a.frame > b.frame ? 1 : 0);
  const latency = _M0FP291shuishui8wirelint23compute__latency__stats(calls);
  _M0MPC15array5Array8sort__byGUsiEE(calls, (a, b) => a.latency_ms > b.latency_ms ? -1 : a.latency_ms < b.latency_ms ? 1 : 0);
  const slow = new _M0TPB5ArrayGRP291shuishui8wirelint8SlowCallE([], 0);
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < calls.len && i < config.slow_top_n) {
      if (i < 0 || i >= calls.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUsiEE(slow, calls.buf[i]);
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP291shuishui8wirelint6Report(count, requests, responses, error_responses, notifications, violations, slow, latency);
}
function _M0FP291shuishui8wirelint15analyze_2einner(frames, config, ruleset, strict_rpc) {
  return _M0FP291shuishui8wirelint15analyze__stream(_M0MPC15array5Array4iterGRP291shuishui8wirelint5FrameE(frames), config, ruleset, strict_rpc);
}
function _M0FP291shuishui8wirelint24exit__code__with_2einner(report, policy, max_violations) {
  let count;
  if (policy === 0) {
    count = report.violations.len;
  } else {
    count = _M0FP291shuishui8wirelint16severity__counts(report)._0;
  }
  return count > max_violations ? 1 : 0;
}
function _M0FP291shuishui8wirelint10exit__code(report) {
  return _M0FP291shuishui8wirelint24exit__code__with_2einner(report, 0, 0);
}
function _M0FP491shuishui8wirelint3web6bridge16analyze__session(log_text, rules_text, timeout_ms, heartbeat_gap_ms, heartbeat_methods_csv, slow_top_n, relaxed_rpc) {
  const defaults = _M0FP291shuishui8wirelint15default__config();
  const hb_methods = _M0FP291shuishui8wirelint25parse__heartbeat__methods(heartbeat_methods_csv);
  const cfg = new _M0TP291shuishui8wirelint6Config(timeout_ms >= 0 ? timeout_ms : defaults.timeout_ms, hb_methods, heartbeat_gap_ms >= 0 ? heartbeat_gap_ms : defaults.heartbeat_gap_ms, slow_top_n >= 0 ? slow_top_n : defaults.slow_top_n);
  const _bind = _M0FP291shuishui8wirelint12parse__jsonl(log_text);
  const _frames = _bind._0;
  const _parse_issues = _bind._1;
  const _bind$2 = _M0FP291shuishui8wirelint12parse__rules(rules_text);
  const _ruleset = _bind$2._0;
  const _rule_errors = _bind$2._1;
  const report = _M0FP291shuishui8wirelint15analyze_2einner(_frames, cfg, _ruleset, relaxed_rpc !== 1);
  const kinds_json = new _M0TPB5ArrayGRP291shuishui8wirelint5ValueE([], 0);
  const _bind$3 = _M0FP291shuishui8wirelint12kind__counts(report);
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const pair = _bind$5[_];
      const _p = new _M0TPB5ArrayGUsRP291shuishui8wirelint5ValueEE([{ _0: "kind", _1: new _M0DTP291shuishui8wirelint5Value3Str(pair._0) }, { _0: "count", _1: new _M0DTP291shuishui8wirelint5Value3Int(pair._1) }, { _0: "severity", _1: new _M0DTP291shuishui8wirelint5Value3Str(_M0FP291shuishui8wirelint12severity__of(pair._0)) }], 3);
      _M0MPC15array5Array4pushGUsiEE(kinds_json, new _M0DTP291shuishui8wirelint5Value3Doc(_p));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const issues_json = new _M0TPB5ArrayGRP291shuishui8wirelint5ValueE([], 0);
  const _bind$6 = _parse_issues.len;
  const _bind$7 = _parse_issues.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const issue = _bind$7[_];
      const _p = new _M0TPB5ArrayGUsRP291shuishui8wirelint5ValueEE([{ _0: "line", _1: new _M0DTP291shuishui8wirelint5Value3Int(issue.line) }, { _0: "message", _1: new _M0DTP291shuishui8wirelint5Value3Str(issue.message) }], 2);
      _M0MPC15array5Array4pushGUsiEE(issues_json, new _M0DTP291shuishui8wirelint5Value3Doc(_p));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const rerrs_json = new _M0TPB5ArrayGRP291shuishui8wirelint5ValueE([], 0);
  const _bind$8 = _rule_errors.len;
  const _bind$9 = _rule_errors.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$8) {
      const err = _bind$9[_];
      _M0MPC15array5Array4pushGUsiEE(rerrs_json, new _M0DTP291shuishui8wirelint5Value3Str(err));
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const frames_meta = new _M0TPB5ArrayGRP291shuishui8wirelint5ValueE([], 0);
  const _bind$10 = _frames.len;
  const _bind$11 = _frames.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$10) {
      const f = _bind$11[_];
      const _p = new _M0TPB5ArrayGUsRP291shuishui8wirelint5ValueEE([{ _0: "index", _1: new _M0DTP291shuishui8wirelint5Value3Int(f.index) }, { _0: "ts_ms", _1: new _M0DTP291shuishui8wirelint5Value6Double(f.ts_ms) }, { _0: "dir", _1: new _M0DTP291shuishui8wirelint5Value3Str(_M0MP291shuishui8wirelint3Dir4name(f.dir)) }, { _0: "raw", _1: new _M0DTP291shuishui8wirelint5Value3Str(f.raw) }], 4);
      _M0MPC15array5Array4pushGUsiEE(frames_meta, new _M0DTP291shuishui8wirelint5Value3Doc(_p));
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const report_doc = _M0FP291shuishui8wirelint13report__value(report);
  const _p = new _M0TPB5ArrayGUsRP291shuishui8wirelint5ValueEE([{ _0: "report", _1: report_doc }, { _0: "kind_counts", _1: new _M0DTP291shuishui8wirelint5Value3Arr(kinds_json) }, { _0: "parse_issues", _1: new _M0DTP291shuishui8wirelint5Value3Arr(issues_json) }, { _0: "rule_errors", _1: new _M0DTP291shuishui8wirelint5Value3Arr(rerrs_json) }, { _0: "exit_code_any", _1: new _M0DTP291shuishui8wirelint5Value3Int(_M0FP291shuishui8wirelint10exit__code(report)) }, { _0: "exit_code_errors", _1: new _M0DTP291shuishui8wirelint5Value3Int(_M0FP291shuishui8wirelint24exit__code__with_2einner(report, 1, 0)) }, { _0: "text", _1: new _M0DTP291shuishui8wirelint5Value3Str(_M0FP291shuishui8wirelint16report__to__text(report)) }, { _0: "markdown", _1: new _M0DTP291shuishui8wirelint5Value3Str(_M0FP291shuishui8wirelint20report__to__markdown(report)) }, { _0: "report_json", _1: new _M0DTP291shuishui8wirelint5Value3Str(_M0MP291shuishui8wirelint5Value8to__json(report_doc)) }, { _0: "rule_count", _1: new _M0DTP291shuishui8wirelint5Value3Int(_ruleset.rules.len) }, { _0: "frames_meta", _1: new _M0DTP291shuishui8wirelint5Value3Arr(frames_meta) }], 11);
  return _M0MP291shuishui8wirelint5Value8to__json(new _M0DTP291shuishui8wirelint5Value3Doc(_p));
}
export { _M0FP491shuishui8wirelint3web6bridge16analyze__session as analyze_session }
