// Browser binding artifact for moonbit-supercluster, built by
// `moon build --target js web-demo/mbapi` (moon 0.1.20261117).
//
// Third-party license attribution:
//   - Bundled MoonBit runtime/standard-library code is from moonbitlang/core,
//     licensed under Apache-2.0 (© International Digital Economy Academy and
//     contributors). The full Apache-2.0 text and the upstream NOTICE content
//     are reproduced in THIRD_PARTY_NOTICES.md at the repository root.
//   - The ported clustering engine and KD-tree derive from mapbox/supercluster
//     and mourner/kdbush (ISC notices in the same file).
const $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
const _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
const _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
const _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP310moonbitgis12supercluster3src7PolygonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
const _M0FPB12random__seed = () => {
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
const _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
const _M0MPC16double6Double8mod__ffi = (a, b) => (a % b);
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError.prototype.$tag = 7;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 6;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 5;
const _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 4;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 3;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 2;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 1;
const _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded__ = new _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded();
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
const _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC14json5Token4Null() {}
_M0DTPC14json5Token4Null.prototype.$tag = 0;
const _M0DTPC14json5Token4Null__ = new _M0DTPC14json5Token4Null();
function _M0DTPC14json5Token4True() {}
_M0DTPC14json5Token4True.prototype.$tag = 1;
const _M0DTPC14json5Token4True__ = new _M0DTPC14json5Token4True();
function _M0DTPC14json5Token5False() {}
_M0DTPC14json5Token5False.prototype.$tag = 2;
const _M0DTPC14json5Token5False__ = new _M0DTPC14json5Token5False();
function _M0DTPC14json5Token6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json5Token6Number.prototype.$tag = 3;
function _M0DTPC14json5Token6String(param0) {
  this._0 = param0;
}
_M0DTPC14json5Token6String.prototype.$tag = 4;
function _M0DTPC14json5Token6LBrace() {}
_M0DTPC14json5Token6LBrace.prototype.$tag = 5;
const _M0DTPC14json5Token6LBrace__ = new _M0DTPC14json5Token6LBrace();
function _M0DTPC14json5Token6RBrace() {}
_M0DTPC14json5Token6RBrace.prototype.$tag = 6;
const _M0DTPC14json5Token6RBrace__ = new _M0DTPC14json5Token6RBrace();
function _M0DTPC14json5Token8LBracket() {}
_M0DTPC14json5Token8LBracket.prototype.$tag = 7;
const _M0DTPC14json5Token8LBracket__ = new _M0DTPC14json5Token8LBracket();
function _M0DTPC14json5Token8RBracket() {}
_M0DTPC14json5Token8RBracket.prototype.$tag = 8;
const _M0DTPC14json5Token8RBracket__ = new _M0DTPC14json5Token8RBracket();
function _M0DTPC14json5Token5Comma() {}
_M0DTPC14json5Token5Comma.prototype.$tag = 9;
const _M0DTPC14json5Token5Comma__ = new _M0DTPC14json5Token5Comma();
function _M0DTPC16result6ResultGURPC14json5TokeniERPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURPC14json5TokeniERPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURPC14json5TokeniERPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURPC14json5TokeniERPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPC13ref3RefGRP310moonbitgis12supercluster3src11CoordSystemE(param0) {
  this.val = param0;
}
function _M0TPC13ref3RefGORP310moonbitgis12supercluster3src12SuperclusterE(param0) {
  this.val = param0;
}
function _M0TPC13ref3RefGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonEE(param0) {
  this.val = param0;
}
function _M0TP310moonbitgis12supercluster3src7Options(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.min_zoom = param0;
  this.max_zoom = param1;
  this.min_points = param2;
  this.radius = param3;
  this.extent = param4;
  this.node_size = param5;
  this.generate_id = param6;
  this.map = param7;
  this.reduce = param8;
  this.coord_system = param9;
  this.regions = param10;
}
function _M0TP310moonbitgis12supercluster3src10InputPoint(param0, param1, param2) {
  this.id = param0;
  this.properties = param1;
  this.coords = param2;
}
function _M0TPB5ArrayGUddEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP310moonbitgis12supercluster3src6KDBush(param0, param1, param2, param3, param4, param5, param6) {
  this.num_items = param0;
  this.node_size = param1;
  this.ids = param2;
  this.coords = param3;
  this.pos = param4;
  this.finished = param5;
  this.data = param6;
}
function _M0TP310moonbitgis12supercluster3src12Supercluster(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.options = param0;
  this.trees = param1;
  this.stride = param2;
  this.cluster_props = param3;
  this.num_points = param4;
  this.props = param5;
  this.coords = param6;
  this.ids = param7;
  this.region_ids = param8;
}
function _M0TPB8MutLocalGdE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGORPC14json4JsonE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGAiE(param0) {
  this.val = param0;
}
function _M0TP310moonbitgis12supercluster3src7Feature(param0, param1, param2, param3, param4, param5, param6) {
  this.id = param0;
  this.properties = param1;
  this.lng = param2;
  this.lat = param3;
  this.is_cluster = param4;
  this.cluster_id = param5;
  this.point_count = param6;
}
function _M0TPB5ArrayGRP310moonbitgis12supercluster3src7FeatureE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERP310moonbitgis12supercluster3src12PolygonErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERP310moonbitgis12supercluster3src12PolygonErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERP310moonbitgis12supercluster3src12PolygonErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERP310moonbitgis12supercluster3src12PolygonErrorE2Ok.prototype.$tag = 1;
function _M0TP310moonbitgis12supercluster3src7Polygon(param0) {
  this.rings = param0;
}
function _M0DTPC16result6ResultGdRP310moonbitgis12supercluster3src12PolygonErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP310moonbitgis12supercluster3src12PolygonErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRP310moonbitgis12supercluster3src12PolygonErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP310moonbitgis12supercluster3src12PolygonErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGUddEERP310moonbitgis12supercluster3src12PolygonErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGUddEERP310moonbitgis12supercluster3src12PolygonErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGUddEERP310moonbitgis12supercluster3src12PolygonErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGUddEERP310moonbitgis12supercluster3src12PolygonErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRPB5ArrayGUddEEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRP310moonbitgis12supercluster3src7PolygonRP310moonbitgis12supercluster3src12PolygonErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP310moonbitgis12supercluster3src7PolygonRP310moonbitgis12supercluster3src12PolygonErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP310moonbitgis12supercluster3src7PolygonRP310moonbitgis12supercluster3src12PolygonErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP310moonbitgis12supercluster3src7PolygonRP310moonbitgis12supercluster3src12PolygonErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonERP310moonbitgis12supercluster3src12PolygonErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonERP310moonbitgis12supercluster3src12PolygonErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonERP310moonbitgis12supercluster3src12PolygonErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonERP310moonbitgis12supercluster3src12PolygonErrorE2Ok.prototype.$tag = 1;
const _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi13js__data__lng = globalThis.__SC_LNG;
const _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi13js__data__lat = globalThis.__SC_LAT;
const _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi14js__data__city = globalThis.__SC_CITY;
function _M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP310moonbitgis12supercluster3src10InputPointE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16option6OptionGOWRPC14json4JsonRPC14json4JsonEuE4None() {}
_M0DTPC16option6OptionGOWRPC14json4JsonRPC14json4JsonEuE4None.prototype.$tag = 0;
const _M0DTPC16option6OptionGOWRPC14json4JsonRPC14json4JsonEuE4None__ = new _M0DTPC16option6OptionGOWRPC14json4JsonRPC14json4JsonEuE4None();
function _M0DTPC16option6OptionGOWRPC14json4JsonRPC14json4JsonEuE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGOWRPC14json4JsonRPC14json4JsonEuE4Some.prototype.$tag = 1;
function _M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERPC15error5ErrorE2Ok.prototype.$tag = 1;
const _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
const _M0MPB4Iter4nextN6constrS269GUsRPC14json4JsonEE = 0;
const _M0MPB4Iter4nextN6constrS270GUsRPC14json4JsonEE = 0;
const _M0MPB4Iter3newN6constrS279GUsRPC14json4JsonEE = 0;
const _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
const _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
const _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
const _M0FPC28internal7strconv15range__err__str = "value out of range";
const _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
const _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
const _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
const _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
const _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
const _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
const _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
const _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
const _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS668 = { _0: 0, _1: "" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS669 = { _0: 1, _1: "5" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS670 = { _0: 1, _1: "25" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS671 = { _0: 1, _1: "125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS672 = { _0: 2, _1: "625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS673 = { _0: 2, _1: "3125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS674 = { _0: 2, _1: "15625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS675 = { _0: 3, _1: "78125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS676 = { _0: 3, _1: "390625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS677 = { _0: 3, _1: "1953125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS678 = { _0: 4, _1: "9765625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS679 = { _0: 4, _1: "48828125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS680 = { _0: 4, _1: "244140625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS681 = { _0: 4, _1: "1220703125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS682 = { _0: 5, _1: "6103515625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS683 = { _0: 5, _1: "30517578125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS684 = { _0: 5, _1: "152587890625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS685 = { _0: 6, _1: "762939453125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS686 = { _0: 6, _1: "3814697265625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS687 = { _0: 6, _1: "19073486328125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS688 = { _0: 7, _1: "95367431640625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS689 = { _0: 7, _1: "476837158203125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS690 = { _0: 7, _1: "2384185791015625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS691 = { _0: 7, _1: "11920928955078125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS692 = { _0: 8, _1: "59604644775390625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS693 = { _0: 8, _1: "298023223876953125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS694 = { _0: 8, _1: "1490116119384765625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS695 = { _0: 9, _1: "7450580596923828125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS696 = { _0: 9, _1: "37252902984619140625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS697 = { _0: 9, _1: "186264514923095703125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS698 = { _0: 10, _1: "931322574615478515625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS699 = { _0: 10, _1: "4656612873077392578125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS700 = { _0: 10, _1: "23283064365386962890625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS701 = { _0: 10, _1: "116415321826934814453125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS702 = { _0: 11, _1: "582076609134674072265625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS703 = { _0: 11, _1: "2910383045673370361328125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS704 = { _0: 11, _1: "14551915228366851806640625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS705 = { _0: 12, _1: "72759576141834259033203125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS706 = { _0: 12, _1: "363797880709171295166015625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS707 = { _0: 12, _1: "1818989403545856475830078125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS708 = { _0: 13, _1: "9094947017729282379150390625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS709 = { _0: 13, _1: "45474735088646411895751953125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS710 = { _0: 13, _1: "227373675443232059478759765625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS711 = { _0: 13, _1: "1136868377216160297393798828125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS712 = { _0: 14, _1: "5684341886080801486968994140625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS713 = { _0: 14, _1: "28421709430404007434844970703125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS714 = { _0: 14, _1: "142108547152020037174224853515625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS715 = { _0: 15, _1: "710542735760100185871124267578125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS716 = { _0: 15, _1: "3552713678800500929355621337890625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS717 = { _0: 15, _1: "17763568394002504646778106689453125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS718 = { _0: 16, _1: "88817841970012523233890533447265625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS719 = { _0: 16, _1: "444089209850062616169452667236328125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS720 = { _0: 16, _1: "2220446049250313080847263336181640625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS721 = { _0: 16, _1: "11102230246251565404236316680908203125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS722 = { _0: 17, _1: "55511151231257827021181583404541015625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS723 = { _0: 17, _1: "277555756156289135105907917022705078125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS724 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS725 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS726 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS727 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS728 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
const _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS668, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS669, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS670, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS671, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS672, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS673, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS674, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS675, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS676, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS677, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS678, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS679, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS680, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS681, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS682, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS683, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS684, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS685, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS686, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS687, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS688, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS689, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS690, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS691, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS692, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS693, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS694, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS695, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS696, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS697, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS698, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS699, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS700, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS701, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS702, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS703, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS704, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS705, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS706, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS707, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS708, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS709, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS710, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS711, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS712, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS713, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS714, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS715, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS716, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS717, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS718, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS719, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS720, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS721, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS722, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS723, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS724, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS725, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS726, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS727, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS728];
const _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
const _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const _M0FPC28internal7strconv12checked__mulN6constrS894 = 0n;
const _M0FPC14json4null = _M0DTPC14json4Json4Null__;
const _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
const _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const _M0FPC14json12checked__mulN6constrS1175 = 0n;
const _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi6cities = new _M0TPB5ArrayGsE(["广州", "深圳", "东莞", "佛山", "中山", "珠海"], 6);
const _M0FPB4seed = _M0FPB12random__seed();
const _M0FPC28internal7strconv17parse__scientificN8exp__numS766 = 0n;
const _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi12regions__ref = _M0MPC13ref3Ref3RefGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonEE(new _M0TPB5ArrayGRP310moonbitgis12supercluster3src7PolygonE([], 0));
const _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi10index__ref = _M0MPC13ref3Ref3RefGORP310moonbitgis12supercluster3src12SuperclusterE(undefined);
const _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi10coord__ref = _M0MPC13ref3Ref3RefGRP310moonbitgis12supercluster3src11CoordSystemE(0);
function _M0MPC15array5Array6bufferGRP310moonbitgis12supercluster3src7PolygonE(self) {
  return self.buf;
}
function _M0MPC15array5Array6bufferGiE(self) {
  return self.buf;
}
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB4rotl(x, r) {
  return x << r | (x >>> (32 - r | 0) | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  return Math.imul(_M0FPB4rotl((acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0, 17), 668265263) | 0;
}
function _M0MPB18UninitializedArray6lengthGRP310moonbitgis12supercluster3src7PolygonE(self) {
  return self.length;
}
function _M0MPB18UninitializedArray6lengthGiE(self) {
  return self.length;
}
function _M0FPB13clamp__offset(offset, len) {
  return offset < 0 ? 0 : offset > len ? len : offset;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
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
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC14json4JsonEE(dst, dst_offset, src, src_offset, len) {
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
function _M0MPB18UninitializedArray12unsafe__blitGRP310moonbitgis12supercluster3src7PolygonE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC14json4JsonEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP310moonbitgis12supercluster3src7PolygonE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP310moonbitgis12supercluster3src7PolygonE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0FPB11range__fits(offset, len, length) {
  return offset >= 0 && offset <= (length - len | 0);
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP310moonbitgis12supercluster3src7PolygonE(src, allocate_len, len, src_offset, dst_offset) {
  if (allocate_len >= 0 && (len >= 0 && (_M0FPB11range__fits(src_offset, len, _M0MPB18UninitializedArray6lengthGRP310moonbitgis12supercluster3src7PolygonE(src)) && _M0FPB11range__fits(dst_offset, len, allocate_len)))) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP310moonbitgis12supercluster3src7PolygonE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "bounds check failed: allocate_len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", dst_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src.length = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPB18UninitializedArray6lengthGRP310moonbitgis12supercluster3src7PolygonE(src));
    return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  if (allocate_len >= 0 && (len >= 0 && (_M0FPB11range__fits(src_offset, len, _M0MPB18UninitializedArray6lengthGiE(src)) && _M0FPB11range__fits(dst_offset, len, allocate_len)))) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "bounds check failed: allocate_len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", dst_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src.length = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPB18UninitializedArray6lengthGiE(src));
    return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0MPB13StringBuilder10to__string(self) {
  return self.val;
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPC16uint166UInt1622is__leading__surrogate(self) {
  return self >= 55296 && self <= 56319;
}
function _M0MPC16uint166UInt1623is__trailing__surrogate(self) {
  return self >= 56320 && self <= 57343;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16uint166UInt1616unsafe__to__char(self) {
  return self;
}
function _M0MPC16string10StringView21clamped__view_2einner(self, start, end) {
  const len = self.end - self.start | 0;
  const str = self.str;
  const base = self.start;
  const lo = start <= 0 ? 0 : start >= len ? len : _M0MPC16uint166UInt1623is__trailing__surrogate(str.charCodeAt(base + start | 0)) && _M0MPC16uint166UInt1622is__leading__surrogate(str.charCodeAt((base + start | 0) - 1 | 0)) ? start + 1 | 0 : start;
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    hi = _e <= 0 ? 0 : _e >= len ? len : _M0MPC16uint166UInt1623is__trailing__surrogate(str.charCodeAt(base + _e | 0)) && _M0MPC16uint166UInt1622is__leading__surrogate(str.charCodeAt((base + _e | 0) - 1 | 0)) ? _e - 1 | 0 : _e;
  }
  return lo >= hi ? new _M0TPC16string10StringView(str, base + lo | 0, base + lo | 0) : new _M0TPC16string10StringView(str, base + lo | 0, base + hi | 0);
}
function _M0MPC16uint646UInt648to__byte(self) {
  return (Number(BigInt.asIntN(32, self)) | 0) & 255;
}
function _M0MPC16uint166UInt166UInt16(self) {
  return self;
}
function _M0IP016_24default__implPB2Eq10not__equalGbE(x, y) {
  return !(x === y);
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
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  const lo = start <= 0 ? 0 : start >= len ? len : _M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(start)) && _M0MPC16uint166UInt1622is__leading__surrogate(self.charCodeAt(start - 1 | 0)) ? start + 1 | 0 : start;
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    hi = _e <= 0 ? 0 : _e >= len ? len : _M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(_e)) && _M0MPC16uint166UInt1622is__leading__surrogate(self.charCodeAt(_e - 1 | 0)) ? _e - 1 | 0 : _e;
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0MPC16string10StringView4data(self) {
  return self.str;
}
function _M0MPC16string10StringView13start__offset(self) {
  return self.start;
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS270GUsRPC14json4JsonEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS269GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter3newGUsRPC14json4JsonEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter3newN6constrS279GUsRPC14json4JsonEE;
  }
  return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
}
function _M0MPC15array10FixedArray21clamped__view_2einnerGkE(self, start, end) {
  const len = self.length;
  const lo = _M0FPB13clamp__offset(start, len);
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _end = _Some;
    hi = _M0FPB13clamp__offset(_end, len);
  }
  const hi$2 = hi > lo ? hi : lo;
  return new _M0TPB9ArrayViewGkE(self, lo, hi$2);
}
function _M0MPC15array10FixedArray5makeiGkE(length, value) {
  if (length <= 0) {
    return [];
  } else {
    const array = $make_array_len_and_init(length, value(0));
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < length) {
        if (i >>> 0 < array.length) {
          array[i] = value(i);
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return array;
  }
}
function _M0MPC16string10StringView11code__units(self) {
  return _M0MPC15array10FixedArray21clamped__view_2einnerGkE(_M0MPC15array10FixedArray5makeiGkE(self.str.length, (i) => self.str.charCodeAt(i)), self.start, self.end);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (_M0MPC16uint166UInt1622is__leading__surrogate(c1) && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (_M0MPC16uint166UInt1623is__trailing__surrogate(c2)) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (_M0MPC16uint166UInt1623is__trailing__surrogate(c)) {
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
        if (_M0MPC16uint166UInt1622is__leading__surrogate(c)) {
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
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC14char4Char10utf16__len(self) {
  const code = self;
  return code <= 65535 ? 1 : 2;
}
function _M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(self) {
  return self.len;
}
function _M0MPC15array5Array6lengthGiE(self) {
  return self.len;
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
function _M0MPC15array5Array8capacityGRP310moonbitgis12supercluster3src7PolygonE(self) {
  return _M0MPC15array5Array6bufferGRP310moonbitgis12supercluster3src7PolygonE(self).length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return _M0MPC15array5Array6bufferGiE(self).length;
}
function _M0MPC15array5Array14resize__bufferGRP310moonbitgis12supercluster3src7PolygonE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP310moonbitgis12supercluster3src7PolygonE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP310moonbitgis12supercluster3src7PolygonE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP310moonbitgis12supercluster3src7PolygonE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP310moonbitgis12supercluster3src7PolygonE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP310moonbitgis12supercluster3src7PolygonE(self, value) {
  if (self.len === _M0MPC15array5Array6bufferGRP310moonbitgis12supercluster3src7PolygonE(self).length) {
    _M0MPC15array5Array7reallocGRP310moonbitgis12supercluster3src7PolygonE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === _M0MPC15array5Array6bufferGiE(self).length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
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
function _M0MPC16string10StringView9is__empty(self) {
  return (self.end - self.start | 0) === 0;
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (_M0MPC16uint166UInt1622is__leading__surrogate(c)) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return _M0MPC16uint166UInt1623is__trailing__surrogate(next) ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return _M0MPC16uint166UInt1623is__trailing__surrogate(c) ? -1 : _M0MPC16uint166UInt1616unsafe__to__char(c);
    }
  } else {
    return -1;
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array13ReadOnlyArray2atGUisEE(self, index) {
  return index >>> 0 < self.length ? self[index] : $oob();
}
function _M0MPC15array13ReadOnlyArray2atGiE(self, index) {
  return index >>> 0 < self.length ? self[index] : $oob();
}
function _M0MPC15array13ReadOnlyArray2atGdE(self, index) {
  return index >>> 0 < self.length ? self[index] : $oob();
}
function _M0MPC15array13ReadOnlyArray6lengthGiE(self) {
  return self.length;
}
function _M0MPC15array9ArrayView21clamped__view_2einnerGkE(self, start, end) {
  const len = self.end - self.start | 0;
  const lo = _M0FPB13clamp__offset(start, len);
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _end = _Some;
    hi = _M0FPB13clamp__offset(_end, len);
  }
  const hi$2 = hi > lo ? hi : lo;
  return new _M0TPB9ArrayViewGkE(self.buf, self.start + lo | 0, self.start + hi$2 | 0);
}
function _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len) {
  return new _M0TPB5ArrayGRPC14json4JsonE(new Array(len), len);
}
function _M0MPC16option6Option6unwrapGRPB5EntryGsRPC14json4JsonEE(self) {
  if (self === undefined) {
    return $panic();
  } else {
    const _Some = self;
    return _Some;
  }
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  if (16 === 0) {
    $panic();
  }
  const _tmp = Math.imul(capacity / 16 | 0, 13) | 0;
  if (16 === 0) {
    $panic();
  }
  if (16 === 0) {
    $panic();
  }
  return _tmp + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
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
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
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
function _M0MPC13int3Int3max(self, other) {
  return self > other ? self : other;
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    _M0MPC16option6Option6unwrapGRPB5EntryGsRPC14json4JsonEE(_bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob()).next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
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
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = (idx$2 + 1 | 0) & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx$2 + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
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
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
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
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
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
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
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
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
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
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter3newGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GsRPC14json4JsonE(self) {
  return _M0MPB3Map4iterGsRPC14json4JsonE(self);
}
function _M0MPB5Iter24nextGsRPC14json4JsonE(self) {
  return _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
}
function _M0MPC14byte4Byte9to__int64(self) {
  return BigInt.asUintN(64, BigInt(self));
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0MPC16double6Double7is__nan(self) {
  return self !== self;
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5floor(_tmp) {
  return Math.floor(_tmp);
}
function _M0IPC16double6DoublePB3Mod3mod(self, other) {
  return _M0MPC16double6Double8mod__ffi(self, other);
}
function _M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? _M0MPC15array5Array6bufferGRP310moonbitgis12supercluster3src7PolygonE(self)[index] : $panic();
}
function _M0MPC15array5Array2atGiE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? _M0MPC15array5Array6bufferGiE(self)[index] : $panic();
}
function _M0MPC15array5Array3setGRPC14json4JsonE(self, index, value) {
  const len = self.len;
  if (index >= 0 && index < len) {
    _M0MPC15array5Array6bufferGRP310moonbitgis12supercluster3src7PolygonE(self)[index] = value;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array4makeGRPC14json4JsonE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let x$2 = x;
  let len = 0;
  let _tmp = s;
  while (true) {
    const s$2 = _tmp;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            len = len + 1 | 0;
            x$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS766, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if (_M0MPC16string10StringView9is__empty(s$2)) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        const _tmp$4 = n_digits;
        if (2 === 0) {
          $panic();
        }
        n_digits = _tmp$4 - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_305 = 0;
  const _input_end_307 = rest$2.end - rest$2.start | 0;
  let _accept_state_308 = -1;
  let _match_end_309 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_305 + 2 | 0) < _input_end_307) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_330 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_330 < 79) {
              if (_next_char_330 < 74) {
                if (_next_char_330 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_330 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_330 > 104) {
                if (_next_char_330 < 110) {
                  if (_next_char_330 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_330 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_328 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_328 < 66) {
              if (_next_char_328 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_328 > 96) {
                if (_next_char_328 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_326 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_326 < 79) {
              if (_next_char_326 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_326 > 109) {
                if (_next_char_326 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_305 < _input_end_307) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_308 = 0;
            _match_end_309 = _cursor_305;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_324 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_324 < 79) {
            if (_next_char_324 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_324 > 109) {
              if (_next_char_324 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_322 < 71) {
            if (_next_char_322 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_322 > 101) {
              if (_next_char_322 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_305 < _input_end_307) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_320 < 74) {
              if (_next_char_320 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_320 > 104) {
                if (_next_char_320 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_305 + 3 | 0) < _input_end_307) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_318 < 79) {
                if (_next_char_318 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_318 > 109) {
                  if (_next_char_318 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_316 < 74) {
                if (_next_char_316 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_316 > 104) {
                  if (_next_char_316 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_314 < 85) {
                if (_next_char_314 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_314 > 115) {
                  if (_next_char_314 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_312 < 90) {
                if (_next_char_312 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_312 > 120) {
                  if (_next_char_312 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_305 < _input_end_307) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_308 = 1;
    _match_end_309 = _cursor_305;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_308;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS894;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, _M0MPC16uint166UInt166UInt16(95))) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_223 = 0;
      const _input_end_225 = rest.end - rest.start | 0;
      let _accept_state_226 = -1;
      let _match_end_227 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_223 + 1 | 0) < _input_end_225) {
          if (rest.str.charCodeAt(rest.start + _cursor_223 | 0) === 48) {
            _cursor_223 = _cursor_223 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_229 = rest.str.charCodeAt(rest.start + _cursor_223 | 0);
                  _cursor_223 = _cursor_223 + 1 | 0;
                  if (_next_char_229 < 89) {
                    if (_next_char_229 < 79) {
                      if (_next_char_229 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_229 > 79) {
                        if (_next_char_229 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_229 > 97) {
                      if (_next_char_229 < 112) {
                        if (_next_char_229 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_229 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_229 > 119) {
                          if (_next_char_229 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_226 = 2;
                _match_end_227 = _cursor_223;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_226 = 1;
              _match_end_227 = _cursor_223;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_226 = 0;
            _match_end_227 = _cursor_223;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_226;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  const a_lo = BigInt.asUintN(64, a & 4294967295n);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, a) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, b & 4294967295n);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, b) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & 4294967295n));
  const hi = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), hi);
}
function _M0FPC28internal7strconv20eisel__mul__log2__10(exponent) {
  return (Math.imul(exponent, 108853) | 0) >> 15;
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC28internal7strconv27eisel__lemire__pow10__table, table_index);
  const pow_lo = _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC28internal7strconv27eisel__lemire__pow10__table, table_index + 1 | 0);
  const pow_exp2 = 1 + _M0FPC28internal7strconv20eisel__mul__log2__10(exponent$2) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt((top_bit + 9 | 0) & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      if (2 === 0) {
        $panic();
      }
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      _tmp = BigInt.asUintN(64, _tmp$3 + _M0MPC14byte4Byte9to__int64(i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob()));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC28internal7strconv19left__shift__cheats, s)._0;
  const cheat_num = _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC28internal7strconv19left__shift__cheats, s)._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _M0MPC14byte4Byte9to__int64(_tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob());
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$3 = self.digits;
        const _tmp$4 = write_index;
        if (_tmp$4 >>> 0 < _tmp$3.length) {
          _tmp$3[_tmp$4] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + _M0MPC14byte4Byte9to__int64(d));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = _M0MPC16uint646UInt648to__byte(out);
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + _M0MPC14byte4Byte9to__int64(d));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = _M0MPC16uint646UInt648to__byte(out);
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      const n = self.decimal_point >= _M0MPC15array13ReadOnlyArray6lengthGiE(_M0FPC28internal7strconv6powtab) ? 60 : _M0MPC15array13ReadOnlyArray2atGiE(_M0FPC28internal7strconv6powtab, self.decimal_point);
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      const n = (-self.decimal_point | 0) >= _M0MPC15array13ReadOnlyArray6lengthGiE(_M0FPC28internal7strconv6powtab) ? 60 : _M0MPC15array13ReadOnlyArray2atGiE(_M0FPC28internal7strconv6powtab, -self.decimal_point | 0);
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  return _M0MPC15array13ReadOnlyArray2atGdE(_M0FPC28internal7strconv5table, exponent & 31);
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _bind = _M0FPC28internal7strconv12checked__mul(self.mantissa, _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC28internal7strconv10int__pow10, Number(BigInt.asIntN(32, shift)) | 0));
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!_M0MPC16string10StringView9is__empty(str)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (_M0MPC16double6Double7is__nan(fast)) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json5array(array) {
  return new _M0DTPC14json4Json5Array(array);
}
function _M0MPC14json4Json6object(object) {
  return new _M0DTPC14json4Json6Object(object);
}
function _M0MPC14json4Json4null() {
  return _M0DTPC14json4Json4Null__;
}
function _M0MPC14json4Json6number(number, repr) {
  return new _M0DTPC14json4Json6Number(number, repr);
}
function _M0MPC14json4Json6string(string) {
  return new _M0DTPC14json4Json6String(string);
}
function _M0MPC14json4Json7boolean(boolean) {
  return boolean ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__;
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC15array9ArrayView21clamped__view_2einnerGkE(_M0MPC16string10StringView11code__units(input), 0, offset);
  const _bind$2 = _bind.end - _bind.start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$2) {
      const code_unit = _bind.buf[_bind.start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext19expect__ascii__char(ctx, c) {
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    const c1 = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
    ctx.offset = ctx.offset + 1 | 0;
    return c !== c1 ? _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1) : new _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(undefined);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS1175;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  return _M0MPC15array13ReadOnlyArray2atGdE(_M0FPC14json12pow10__table, exponent & 31);
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _bind = _M0FPC14json12checked__mul(self.mantissa, _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC14json17int__pow10__table, Number(BigInt.asIntN(32, shift)) | 0));
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, 9007199254740991n - digit)) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$3;
      if (negative) {
        const _bind$3 = s;
        _tmp$3 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$3 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$3;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!_M0MPC16double6Double7is__nan(fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!_M0MPC16double6Double7is__nan(fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext10read__char(ctx) {
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    const c1 = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
    ctx.offset = ctx.offset + 1 | 0;
    if (c1 >= 55296 && c1 <= 56319) {
      if (ctx.offset < ctx.end_offset) {
        const _bind$2 = ctx.input;
        const c2 = _bind$2.str.charCodeAt(_bind$2.start + ctx.offset | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          ctx.offset = ctx.offset + 1 | 0;
          const c3 = ((c1 << 10) + c2 | 0) - 56613888 | 0;
          return c3;
        }
      }
    }
    return c1;
  } else {
    return -1;
  }
}
function _M0MPC14json12ParseContext31lex__decimal__exponent__integer(ctx, start) {
  while (true) {
    const _bind = _M0MPC14json12ParseContext10read__char(ctx);
    if (_bind === -1) {
      return _M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset);
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x >= 48 && _x <= 57) {
        continue;
      } else {
        ctx.offset = ctx.offset - _M0MPC14char4Char10utf16__len(_x) | 0;
        return _M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset);
      }
    }
  }
}
function _M0MPC14json12ParseContext28lex__decimal__exponent__sign(ctx, start) {
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x >= 48 && _x <= 57) {
      return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext31lex__decimal__exponent__integer(ctx, start));
    } else {
      return _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, -_M0MPC14char4Char10utf16__len(_x) | 0);
    }
  }
}
function _M0MPC14json12ParseContext22lex__decimal__exponent(ctx, start) {
  _L: {
    const _bind = _M0MPC14json12ParseContext10read__char(ctx);
    if (_bind === -1) {
      return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x === 43) {
        break _L;
      } else {
        if (_x === 45) {
          break _L;
        } else {
          if (_x >= 48 && _x <= 57) {
            return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext31lex__decimal__exponent__integer(ctx, start));
          } else {
            return _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, -_M0MPC14char4Char10utf16__len(_x) | 0);
          }
        }
      }
    }
  }
  const _bind = _M0MPC14json12ParseContext28lex__decimal__exponent__sign(ctx, start);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext22lex__decimal__fraction(ctx, start) {
  while (true) {
    _L: {
      const _bind = _M0MPC14json12ParseContext10read__char(ctx);
      if (_bind === -1) {
        return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (_x === 101) {
          break _L;
        } else {
          if (_x === 69) {
            break _L;
          } else {
            if (_x >= 48 && _x <= 57) {
              continue;
            } else {
              ctx.offset = ctx.offset - _M0MPC14char4Char10utf16__len(_x) | 0;
              return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
            }
          }
        }
      }
    }
    const _bind = _M0MPC14json12ParseContext22lex__decimal__exponent(ctx, start);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_tmp);
  }
}
function _M0MPC14json12ParseContext19lex__decimal__point(ctx, start) {
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    return _x >= 48 && _x <= 57 ? _M0MPC14json12ParseContext22lex__decimal__fraction(ctx, start) : _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, -_M0MPC14char4Char10utf16__len(_x) | 0);
  }
}
function _M0MPC14json12ParseContext21lex__decimal__integer(ctx, start) {
  while (true) {
    _L: {
      const _bind = _M0MPC14json12ParseContext10read__char(ctx);
      if (_bind === -1) {
        return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (_x === 46) {
          const _bind$2 = _M0MPC14json12ParseContext19lex__decimal__point(ctx, start);
          let _tmp;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_tmp);
        } else {
          if (_x === 101) {
            break _L;
          } else {
            if (_x === 69) {
              break _L;
            } else {
              if (_x >= 48 && _x <= 57) {
                continue;
              } else {
                ctx.offset = ctx.offset - _M0MPC14char4Char10utf16__len(_x) | 0;
                return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
              }
            }
          }
        }
      }
    }
    const _bind = _M0MPC14json12ParseContext22lex__decimal__exponent(ctx, start);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_tmp);
  }
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      const _bind = _M0MPC14json12ParseContext10read__char(ctx);
      let d;
      if (_bind === -1) {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (_x >= 48 && _x <= 57) {
          d = _x - 48 | 0;
        } else {
          if (_x >= 65 && _x <= 70) {
            d = (_x - 65 | 0) + 10 | 0;
          } else {
            if (_x >= 97 && _x <= 102) {
              d = (_x - 97 | 0) + 10 | 0;
            } else {
              const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, -_M0MPC14char4Char10utf16__len(_x) | 0);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
      }
      _tmp$2 = _ + 1 | 0;
      _tmp$3 = r << 4 | d;
      continue;
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGuE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let start = run_start;
  const end = ctx.end_offset;
  let _tmp = ctx.offset;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        if (start > 0 && i > start) {
          _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string10StringView21clamped__view_2einner(ctx.input, start, i));
        }
        break;
      } else {
        if (c === 92) {
          ctx.offset = i + 1 | 0;
          if (start > 0 && i > start) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string10StringView21clamped__view_2einner(ctx.input, start, i));
          }
          const _bind$2 = _M0MPC14json12ParseContext10read__char(ctx);
          if (_bind$2 === -1) {
            return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
          } else {
            const _Some = _bind$2;
            const _x = _Some;
            switch (_x) {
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
              case 117: {
                const escape_start = ctx.offset - 2 | 0;
                const _bind$3 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
                let c$2;
                if (_bind$3.$tag === 1) {
                  const _ok = _bind$3;
                  c$2 = _ok._0;
                } else {
                  return _bind$3;
                }
                if (c$2 >= 55296 && c$2 <= 56319) {
                  const _bind$4 = _M0MPC14json12ParseContext10read__char(ctx);
                  if (_bind$4 === -1) {
                    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
                  } else {
                    const _Some$2 = _bind$4;
                    const _x$2 = _Some$2;
                    if (_x$2 === 92) {
                    } else {
                      const _bind$5 = _M0MPC14json12ParseContext19unpaired__surrogateGuE(ctx, escape_start);
                      if (_bind$5.$tag === 1) {
                        const _ok = _bind$5;
                        _ok._0;
                      } else {
                        return _bind$5;
                      }
                    }
                  }
                  const _bind$5 = _M0MPC14json12ParseContext10read__char(ctx);
                  if (_bind$5 === -1) {
                    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
                  } else {
                    const _Some$2 = _bind$5;
                    const _x$2 = _Some$2;
                    if (_x$2 === 117) {
                    } else {
                      const _bind$6 = _M0MPC14json12ParseContext19unpaired__surrogateGuE(ctx, escape_start);
                      if (_bind$6.$tag === 1) {
                        const _ok = _bind$6;
                        _ok._0;
                      } else {
                        return _bind$6;
                      }
                    }
                  }
                  const _bind$6 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
                  let c2;
                  if (_bind$6.$tag === 1) {
                    const _ok = _bind$6;
                    c2 = _ok._0;
                  } else {
                    return _bind$6;
                  }
                  if (c2 >= 56320 && c2 <= 57343) {
                    const combined = ((c$2 << 10) + c2 | 0) - 56613888 | 0;
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, combined);
                  } else {
                    const _bind$7 = _M0MPC14json12ParseContext19unpaired__surrogateGuE(ctx, escape_start);
                    if (_bind$7.$tag === 1) {
                      const _ok = _bind$7;
                      _ok._0;
                    } else {
                      return _bind$7;
                    }
                  }
                } else {
                  if (c$2 >= 56320 && c$2 <= 57343) {
                    const _bind$4 = _M0MPC14json12ParseContext19unpaired__surrogateGuE(ctx, escape_start);
                    if (_bind$4.$tag === 1) {
                      const _ok = _bind$4;
                      _ok._0;
                    } else {
                      return _bind$4;
                    }
                  } else {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, c$2);
                  }
                }
                break;
              }
              default: {
                const _bind$4 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -_M0MPC14char4Char10utf16__len(_x) | 0);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  return _bind$4;
                }
              }
            }
          }
          start = ctx.offset;
          _tmp = ctx.offset;
          continue;
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          } else {
            _tmp = i + 1 | 0;
            continue;
          }
        }
      }
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
    continue;
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_M0MPB13StringBuilder10to__string(buf));
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const base = _M0MPC16string10StringView13start__offset(ctx.input);
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_M0MPC16string10StringView4data(ctx.input).substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext9lex__zero(ctx, start) {
  _L: {
    const _bind = _M0MPC14json12ParseContext10read__char(ctx);
    if (_bind === -1) {
      return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x === 46) {
        return _M0MPC14json12ParseContext19lex__decimal__point(ctx, start);
      } else {
        if (_x === 101) {
          break _L;
        } else {
          if (_x === 69) {
            break _L;
          } else {
            if (_x >= 48 && _x <= 57) {
              ctx.offset = ctx.offset - 1 | 0;
              return _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, 0);
            } else {
              ctx.offset = ctx.offset - _M0MPC14char4Char10utf16__len(_x) | 0;
              return new _M0DTPC16result6ResultGRPC14json11LexedNumberRPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
            }
          }
        }
      }
    }
  }
  return _M0MPC14json12ParseContext22lex__decimal__exponent(ctx, start);
}
function _M0MPC14json12ParseContext10lex__value(ctx, allow_rbracket) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x === 123) {
      return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token6LBrace__);
    } else {
      if (_x === 91) {
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token8LBracket__);
      } else {
        if (_x === 93) {
          if (allow_rbracket) {
            return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token8RBracket__);
          } else {
            return _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, -1);
          }
        } else {
          if (_x === 110) {
            const _bind$2 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 117);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
            const _bind$3 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 108);
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _ok._0;
            } else {
              return _bind$3;
            }
            const _bind$4 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 108);
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token4Null__);
          } else {
            if (_x === 116) {
              const _bind$2 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 114);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _ok._0;
              } else {
                return _bind$2;
              }
              const _bind$3 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 117);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                return _bind$3;
              }
              const _bind$4 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 101);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
              return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token4True__);
            } else {
              if (_x === 102) {
                const _bind$2 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 97);
                if (_bind$2.$tag === 1) {
                  const _ok = _bind$2;
                  _ok._0;
                } else {
                  return _bind$2;
                }
                const _bind$3 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 108);
                if (_bind$3.$tag === 1) {
                  const _ok = _bind$3;
                  _ok._0;
                } else {
                  return _bind$3;
                }
                const _bind$4 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 115);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  return _bind$4;
                }
                const _bind$5 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 101);
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _ok._0;
                } else {
                  return _bind$5;
                }
                return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token5False__);
              } else {
                if (_x === 45) {
                  const _bind$2 = _M0MPC14json12ParseContext10read__char(ctx);
                  if (_bind$2 === -1) {
                    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
                  } else {
                    const _Some$2 = _bind$2;
                    const _x$2 = _Some$2;
                    if (_x$2 === 48) {
                      const _bind$3 = _M0MPC14json12ParseContext9lex__zero(ctx, ctx.offset - 2 | 0);
                      let _bind$4;
                      if (_bind$3.$tag === 1) {
                        const _ok = _bind$3;
                        _bind$4 = _ok._0;
                      } else {
                        return _bind$3;
                      }
                      const _n = _bind$4.value;
                      const _repr = _bind$4.repr;
                      return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6Number(_n, _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr) => _M0MPC16string10StringView9to__owned(repr))));
                    } else {
                      if (_x$2 >= 49 && _x$2 <= 57) {
                        const _bind$3 = _M0MPC14json12ParseContext21lex__decimal__integer(ctx, ctx.offset - 2 | 0);
                        let _bind$4;
                        if (_bind$3.$tag === 1) {
                          const _ok = _bind$3;
                          _bind$4 = _ok._0;
                        } else {
                          return _bind$3;
                        }
                        const _n = _bind$4.value;
                        const _repr = _bind$4.repr;
                        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6Number(_n, _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr) => _M0MPC16string10StringView9to__owned(repr))));
                      } else {
                        return _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, -_M0MPC14char4Char10utf16__len(_x$2) | 0);
                      }
                    }
                  }
                } else {
                  if (_x === 48) {
                    const _bind$2 = _M0MPC14json12ParseContext9lex__zero(ctx, ctx.offset - 1 | 0);
                    let _bind$3;
                    if (_bind$2.$tag === 1) {
                      const _ok = _bind$2;
                      _bind$3 = _ok._0;
                    } else {
                      return _bind$2;
                    }
                    const _n = _bind$3.value;
                    const _repr = _bind$3.repr;
                    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6Number(_n, _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr) => _M0MPC16string10StringView9to__owned(repr))));
                  } else {
                    if (_x >= 49 && _x <= 57) {
                      const _bind$2 = _M0MPC14json12ParseContext21lex__decimal__integer(ctx, ctx.offset - 1 | 0);
                      let _bind$3;
                      if (_bind$2.$tag === 1) {
                        const _ok = _bind$2;
                        _bind$3 = _ok._0;
                      } else {
                        return _bind$2;
                      }
                      const _n = _bind$3.value;
                      const _repr = _bind$3.repr;
                      return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6Number(_n, _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr) => _M0MPC16string10StringView9to__owned(repr))));
                    } else {
                      if (_x === 34) {
                        const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
                        let s;
                        if (_bind$2.$tag === 1) {
                          const _ok = _bind$2;
                          s = _ok._0;
                        } else {
                          return _bind$2;
                        }
                        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6String(s));
                      } else {
                        return _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, -_M0MPC14char4Char10utf16__len(_x) | 0);
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
function _M0MPC14json12ParseContext24lex__after__array__value(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    switch (_x) {
      case 93: {
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token8RBracket__);
      }
      case 44: {
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token5Comma__);
      }
      default: {
        return _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, -_M0MPC14char4Char10utf16__len(_x) | 0);
      }
    }
  }
}
function _M0MPC14json12ParseContext25lex__after__object__value(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    switch (_x) {
      case 125: {
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token6RBrace__);
      }
      case 44: {
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token5Comma__);
      }
      default: {
        return _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, -_M0MPC14char4Char10utf16__len(_x) | 0);
      }
    }
  }
}
function _M0MPC14json12ParseContext26lex__after__property__name(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x === 58) {
      return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(undefined);
    } else {
      return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -_M0MPC14char4Char10utf16__len(_x) | 0);
    }
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const offset = ctx.offset;
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGURPC14json5TokeniERPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    switch (_x) {
      case 125: {
        return new _M0DTPC16result6ResultGURPC14json5TokeniERPC14json10ParseErrorE2Ok({ _0: _M0DTPC14json5Token6RBrace__, _1: offset });
      }
      case 34: {
        const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
        let s;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          s = _ok._0;
        } else {
          return _bind$2;
        }
        return new _M0DTPC16result6ResultGURPC14json5TokeniERPC14json10ParseErrorE2Ok({ _0: new _M0DTPC14json5Token6String(s), _1: offset });
      }
      default: {
        return _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, -_M0MPC14char4Char10utf16__len(_x) | 0);
      }
    }
  }
}
function _M0MPC14json12ParseContext20lex__property__name2(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const offset = ctx.offset;
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGURPC14json5TokeniERPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x === 34) {
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let s;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        s = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGURPC14json5TokeniERPC14json10ParseErrorE2Ok({ _0: new _M0DTPC14json5Token6String(s), _1: offset });
    } else {
      return _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, -_M0MPC14char4Char10utf16__len(_x) | 0);
    }
  }
}
function _M0MPC14json12ParseContext12parse__value(ctx, remaining_available_depth) {
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx, false);
  let tok;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    tok = _ok._0;
  } else {
    return _bind;
  }
  return _M0MPC14json12ParseContext13parse__value2(ctx, tok, remaining_available_depth);
}
function _M0MPC14json12ParseContext13parse__value2(ctx, tok, remaining_available_depth) {
  _L: {
    switch (tok.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
      }
      case 1: {
        return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_M0MPC14json4Json7boolean(true));
      }
      case 2: {
        return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_M0MPC14json4Json7boolean(false));
      }
      case 3: {
        const _Number = tok;
        const _n = _Number._0;
        const _repr = _Number._1;
        return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_M0MPC14json4Json6number(_n, _repr));
      }
      case 4: {
        const _String = tok;
        const _s = _String._0;
        return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_M0MPC14json4Json6string(_s));
      }
      case 5: {
        return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
      }
      case 7: {
        return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
      }
      case 8: {
        break _L;
      }
      case 6: {
        break _L;
      }
      default: {
        break _L;
      }
    }
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok($panic("unreachable"));
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  if (remaining_available_depth <= 0) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded__);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  let _tmp;
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx, true);
  let _tmp$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp$2 = _ok._0;
  } else {
    return _bind;
  }
  let _tmp$3 = _tmp$2;
  _L: while (true) {
    const x = _tmp$3;
    if (x.$tag === 8) {
      _tmp = _M0MPC14json4Json5array(vec);
      break;
    } else {
      const _bind$2 = _M0MPC14json12ParseContext13parse__value2(ctx, x, child_remaining_available_depth);
      let _tmp$4;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp$4 = _ok._0;
      } else {
        return _bind$2;
      }
      _M0MPC15array5Array4pushGRP310moonbitgis12supercluster3src7PolygonE(vec, _tmp$4);
      const _bind$3 = _M0MPC14json12ParseContext24lex__after__array__value(ctx);
      let tok2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        tok2 = _ok._0;
      } else {
        return _bind$3;
      }
      switch (tok2.$tag) {
        case 9: {
          const _bind$4 = _M0MPC14json12ParseContext10lex__value(ctx, false);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            return _bind$4;
          }
          continue _L;
        }
        case 8: {
          _tmp = _M0MPC14json4Json5array(vec);
          break _L;
        }
        default: {
          $panic("unreachable");
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  if (remaining_available_depth <= 0) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded__);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  let _tmp;
  const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx);
  let _tmp$2;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _tmp$2 = _ok._0;
  } else {
    return _bind$2;
  }
  let _tmp$3 = _tmp$2;
  _L: while (true) {
    const x = _tmp$3;
    const _x = x._0;
    switch (_x.$tag) {
      case 6: {
        _tmp = _M0MPC14json4Json6object(map);
        break _L;
      }
      case 4: {
        const _String = _x;
        const _name = _String._0;
        const _offset = x._1;
        if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, _name)) {
          return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, _offset), _name));
        }
        const _bind$3 = _M0MPC14json12ParseContext26lex__after__property__name(ctx);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0MPC14json12ParseContext12parse__value(ctx, child_remaining_available_depth);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPB3Map3setGsRPC14json4JsonE(map, _name, _tmp$4);
        const _bind$5 = _M0MPC14json12ParseContext25lex__after__object__value(ctx);
        let _bind$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _bind$6 = _ok._0;
        } else {
          return _bind$5;
        }
        switch (_bind$6.$tag) {
          case 9: {
            const _bind$7 = _M0MPC14json12ParseContext20lex__property__name2(ctx);
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$3 = _ok._0;
            } else {
              return _bind$7;
            }
            continue _L;
          }
          case 6: {
            _tmp = _M0MPC14json4Json6object(map);
            break _L;
          }
          default: {
            $panic("unreachable");
          }
        }
        break;
      }
      default: {
        $panic("unreachable");
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext12parse__value(ctx, max_nesting_depth);
  let val;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    val = _ok._0;
  } else {
    return _bind;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGRPC14json4JsonE(ctx, 0);
}
function _M0MPC13ref3Ref3RefGRP310moonbitgis12supercluster3src11CoordSystemE(x) {
  return new _M0TPC13ref3RefGRP310moonbitgis12supercluster3src11CoordSystemE(x);
}
function _M0MPC13ref3Ref3RefGORP310moonbitgis12supercluster3src12SuperclusterE(x) {
  return new _M0TPC13ref3RefGORP310moonbitgis12supercluster3src12SuperclusterE(x);
}
function _M0MPC13ref3Ref3RefGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonEE(x) {
  return new _M0TPC13ref3RefGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonEE(x);
}
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math3cos(_tmp) {
  return Math.cos(_tmp);
}
function _M0FPC14math4atan(_tmp) {
  return Math.atan(_tmp);
}
function _M0FPC14math5atan2(_tmp, _tmp$2) {
  return Math.atan2(_tmp, _tmp$2);
}
function _M0FPC14math2ln(_tmp) {
  return Math.log(_tmp);
}
function _M0FPC14math3exp(_tmp) {
  return Math.exp(_tmp);
}
function _M0FP310moonbitgis12supercluster3src15identity__props(props) {
  return props;
}
function _M0MP310moonbitgis12supercluster3src7Options11new_2einner(min_zoom, max_zoom, min_points, radius, extent, node_size, generate_id, map, reduce, coord_system, regions) {
  return new _M0TP310moonbitgis12supercluster3src7Options(min_zoom, max_zoom, min_points, radius, extent, node_size, generate_id, map, reduce, coord_system, regions);
}
function _M0MP310moonbitgis12supercluster3src7Options3new(min_zoom$46$opt, max_zoom$46$opt, min_points$46$opt, radius$46$opt, extent$46$opt, node_size$46$opt, generate_id$46$opt, map$46$opt, reduce$46$opt, coord_system$46$opt, regions$46$opt) {
  let min_zoom;
  if (min_zoom$46$opt === undefined) {
    min_zoom = 0;
  } else {
    const _Some = min_zoom$46$opt;
    min_zoom = _Some;
  }
  let max_zoom;
  if (max_zoom$46$opt === undefined) {
    max_zoom = 16;
  } else {
    const _Some = max_zoom$46$opt;
    max_zoom = _Some;
  }
  let min_points;
  if (min_points$46$opt === undefined) {
    min_points = 2;
  } else {
    const _Some = min_points$46$opt;
    min_points = _Some;
  }
  let radius;
  if (radius$46$opt.$tag === 1) {
    const _Some = radius$46$opt;
    radius = _Some._0;
  } else {
    radius = 40;
  }
  let extent;
  if (extent$46$opt.$tag === 1) {
    const _Some = extent$46$opt;
    extent = _Some._0;
  } else {
    extent = 512;
  }
  let node_size;
  if (node_size$46$opt === undefined) {
    node_size = 64;
  } else {
    const _Some = node_size$46$opt;
    node_size = _Some;
  }
  const generate_id = generate_id$46$opt === -1 ? false : generate_id$46$opt;
  let map;
  if (map$46$opt === undefined) {
    map = _M0FP310moonbitgis12supercluster3src15identity__props;
  } else {
    const _Some = map$46$opt;
    map = _Some;
  }
  let reduce;
  if (reduce$46$opt.$tag === 1) {
    const _Some = reduce$46$opt;
    reduce = _Some._0;
  } else {
    reduce = undefined;
  }
  let coord_system;
  if (coord_system$46$opt === undefined) {
    coord_system = 0;
  } else {
    const _Some = coord_system$46$opt;
    coord_system = _Some;
  }
  let regions;
  if (regions$46$opt === undefined) {
    regions = new _M0TPB5ArrayGRP310moonbitgis12supercluster3src7PolygonE([], 0);
  } else {
    const _Some = regions$46$opt;
    regions = _Some;
  }
  return _M0MP310moonbitgis12supercluster3src7Options11new_2einner(min_zoom, max_zoom, min_points, radius, extent, node_size, generate_id, map, reduce, coord_system, regions);
}
function _M0MP310moonbitgis12supercluster3src10InputPoint4make(id, properties, coords) {
  return new _M0TP310moonbitgis12supercluster3src10InputPoint(id, properties, coords);
}
function _M0MP310moonbitgis12supercluster3src10InputPoint2of(lng, lat, properties) {
  const coords = new _M0TPB5ArrayGUddEE([{ _0: lng, _1: lat }], 1);
  return _M0MP310moonbitgis12supercluster3src10InputPoint4make(undefined, properties, coords);
}
function _M0FP310moonbitgis12supercluster3src6encode(c) {
  return _M0MPC16double6Double7to__int((c - 0.5) * 1073741824);
}
function _M0FP310moonbitgis12supercluster3src6decode(v) {
  return (v + 0) / 1073741824 + 0.5;
}
function _M0FP310moonbitgis12supercluster3src8int__min(a, b) {
  return a < b ? a : b;
}
function _M0MP310moonbitgis12supercluster3src6KDBush3new(num_items, node_size) {
  const ns = node_size < 2 ? 2 : node_size > 65535 ? 65535 : node_size;
  return new _M0TP310moonbitgis12supercluster3src6KDBush(num_items, ns, $make_array_len_and_init(num_items, 0), $make_array_len_and_init(Math.imul(num_items, 2) | 0, 0), 0, false, $make_array_len_and_init(0, 0));
}
function _M0MP310moonbitgis12supercluster3src12Supercluster3new(options) {
  const max_zoom = _M0FP310moonbitgis12supercluster3src8int__min(options.max_zoom, 30);
  const min_zoom = _M0FP310moonbitgis12supercluster3src8int__min(options.min_zoom, max_zoom);
  const opts = new _M0TP310moonbitgis12supercluster3src7Options(min_zoom, max_zoom, options.min_points, options.radius, options.extent, options.node_size, options.generate_id, options.map, options.reduce, options.coord_system, options.regions);
  const _bind = opts.reduce;
  const stride = _bind === undefined ? 6 : 7;
  const trees = $make_array_len_and_init(opts.max_zoom + 2 | 0, _M0MP310moonbitgis12supercluster3src6KDBush3new(0, 64));
  return new _M0TP310moonbitgis12supercluster3src12Supercluster(opts, trees, stride, new _M0TPB5ArrayGRPC14json4JsonE([], 0), 0, new _M0TPB5ArrayGRPC14json4JsonE([], 0), $make_array_len_and_init(0, 0), $make_array_len_and_init(0, undefined), $make_array_len_and_init(0, -1));
}
function _M0FP310moonbitgis12supercluster3src15bd09__to__gcj02(lng, lat) {
  const x = lng - 0.0065;
  const y = lat - 0.006;
  const z = Math.sqrt(x * x + y * y) - 2e-005 * _M0FPC14math3sin(y * 52.359877559829883);
  const theta = _M0FPC14math5atan2(y, x) - 3e-006 * _M0FPC14math3cos(x * 52.359877559829883);
  return { _0: z * _M0FPC14math3cos(theta), _1: z * _M0FPC14math3sin(theta) };
}
function _M0FP310moonbitgis12supercluster3src19gcj__transform__lat(x, y) {
  const ret = new _M0TPB8MutLocalGdE(-100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x)));
  ret.val = ret.val + (20 * _M0FPC14math3sin(6 * x * 3.1415926535897931) + 20 * _M0FPC14math3sin(2 * x * 3.1415926535897931)) * 2 / 3;
  ret.val = ret.val + (20 * _M0FPC14math3sin(y * 3.1415926535897931) + 40 * _M0FPC14math3sin(y / 3 * 3.1415926535897931)) * 2 / 3;
  ret.val = ret.val + (160 * _M0FPC14math3sin(y / 12 * 3.1415926535897931) + 320 * _M0FPC14math3sin(y * 3.1415926535897931 / 30)) * 2 / 3;
  return ret.val;
}
function _M0FP310moonbitgis12supercluster3src19gcj__transform__lng(x, y) {
  const ret = new _M0TPB8MutLocalGdE(300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x)));
  ret.val = ret.val + (20 * _M0FPC14math3sin(6 * x * 3.1415926535897931) + 20 * _M0FPC14math3sin(2 * x * 3.1415926535897931)) * 2 / 3;
  ret.val = ret.val + (20 * _M0FPC14math3sin(x * 3.1415926535897931) + 40 * _M0FPC14math3sin(x / 3 * 3.1415926535897931)) * 2 / 3;
  ret.val = ret.val + (150 * _M0FPC14math3sin(x / 12 * 3.1415926535897931) + 300 * _M0FPC14math3sin(x / 30 * 3.1415926535897931)) * 2 / 3;
  return ret.val;
}
function _M0FP310moonbitgis12supercluster3src14out__of__china(lng, lat) {
  return lng < 72.004 || (lng > 137.8347 || (lat < 0.8293 || lat > 55.8271));
}
function _M0FP310moonbitgis12supercluster3src16wgs84__to__gcj02(lng, lat) {
  if (_M0FP310moonbitgis12supercluster3src14out__of__china(lng, lat)) {
    return { _0: lng, _1: lat };
  }
  const rad_lat = lat * 3.1415926535897931 / 180;
  const magic = new _M0TPB8MutLocalGdE(_M0FPC14math3sin(rad_lat));
  magic.val = 1 - 0.0066934216229659433 * magic.val * magic.val;
  const sqrt_magic = Math.sqrt(magic.val);
  const d_lat = _M0FP310moonbitgis12supercluster3src19gcj__transform__lat(lng - 105, lat - 35) * 180 / (6335552.7170004258 / (magic.val * sqrt_magic) * 3.1415926535897931);
  const d_lng = _M0FP310moonbitgis12supercluster3src19gcj__transform__lng(lng - 105, lat - 35) * 180 / (6378245 / sqrt_magic * _M0FPC14math3cos(rad_lat) * 3.1415926535897931);
  return { _0: lng + d_lng, _1: lat + d_lat };
}
function _M0FP310moonbitgis12supercluster3src16gcj02__to__wgs84(lng, lat) {
  const w_lng = new _M0TPB8MutLocalGdE(lng);
  const w_lat = new _M0TPB8MutLocalGdE(lat);
  const _bind = 0;
  const _bind$2 = 2;
  let _tmp = _bind;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      let g_lng;
      let g_lat;
      _L: {
        const _bind$3 = _M0FP310moonbitgis12supercluster3src16wgs84__to__gcj02(w_lng.val, w_lat.val);
        const _g_lng = _bind$3._0;
        const _g_lat = _bind$3._1;
        g_lng = _g_lng;
        g_lat = _g_lat;
        break _L;
      }
      w_lng.val = w_lng.val + (lng - g_lng);
      w_lat.val = w_lat.val + (lat - g_lat);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: w_lng.val, _1: w_lat.val };
}
function _M0FP310moonbitgis12supercluster3src15bd09__to__wgs84(lng, lat) {
  let g_lng;
  let g_lat;
  _L: {
    const _bind = _M0FP310moonbitgis12supercluster3src15bd09__to__gcj02(lng, lat);
    const _g_lng = _bind._0;
    const _g_lat = _bind._1;
    g_lng = _g_lng;
    g_lat = _g_lat;
    break _L;
  }
  return _M0FP310moonbitgis12supercluster3src16gcj02__to__wgs84(g_lng, g_lat);
}
function _M0FP310moonbitgis12supercluster3src16input__to__wgs84(system, lng, lat) {
  switch (system) {
    case 0: {
      return { _0: lng, _1: lat };
    }
    case 1: {
      return _M0FP310moonbitgis12supercluster3src16gcj02__to__wgs84(lng, lat);
    }
    default: {
      return _M0FP310moonbitgis12supercluster3src15bd09__to__wgs84(lng, lat);
    }
  }
}
function _M0FP310moonbitgis12supercluster3src6lat__y(lat) {
  const sin = _M0FPC14math3sin(lat * 3.1415926535897931 / 180);
  const y = 0.5 - 0.25 * _M0FPC14math2ln((1 + sin) / (1 - sin)) / 3.1415926535897931;
  return y < 0 ? 0 : y > 1 ? 1 : y;
}
function _M0FP310moonbitgis12supercluster3src6lng__x(lng) {
  return lng / 360 + 0.5;
}
function _M0FP310moonbitgis12supercluster3src14ring__contains(ring, x, y) {
  const inside = new _M0TPB8MutLocalGbE(false);
  const n = _M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(ring);
  const j = new _M0TPB8MutLocalGiE(n - 1 | 0);
  const _bind = 0;
  let _tmp = _bind;
  while (true) {
    const i = _tmp;
    if (i < n) {
      let xi;
      let yi;
      _L: {
        const _bind$2 = _M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(ring, i);
        const _xi = _bind$2._0;
        const _yi = _bind$2._1;
        xi = _xi;
        yi = _yi;
        break _L;
      }
      let xj;
      let yj;
      _L$2: {
        const _bind$2 = _M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(ring, j.val);
        const _xj = _bind$2._0;
        const _yj = _bind$2._1;
        xj = _xj;
        yj = _yj;
        break _L$2;
      }
      if (_M0IP016_24default__implPB2Eq10not__equalGbE(yi > y, yj > y)) {
        const cross_x = (xj - xi) * (y - yi) / (yj - yi) + xi;
        if (x < cross_x) {
          inside.val = !inside.val;
        }
      }
      j.val = i;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return inside.val;
}
function _M0MP310moonbitgis12supercluster3src7Polygon8contains(self, lng, lat) {
  const inside = new _M0TPB8MutLocalGbE(false);
  const _bind = self.rings;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const ring = _bind$3[_];
      if (_M0FP310moonbitgis12supercluster3src14ring__contains(ring, lng, lat)) {
        inside.val = !inside.val;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return inside.val;
}
function _M0MP310moonbitgis12supercluster3src6KDBush6within(self, qx, qy, r) {
  const result = new _M0TPB5ArrayGiE([], 0);
  if (self.num_items === 0) {
    return result;
  }
  const stack = $make_array_len_and_init(192, 0);
  if (0 >>> 0 < stack.length) {
    stack[0] = 0;
  } else {
    $oob();
  }
  if (1 >>> 0 < stack.length) {
    stack[1] = self.ids.length - 1 | 0;
  } else {
    $oob();
  }
  if (2 >>> 0 < stack.length) {
    stack[2] = 0;
  } else {
    $oob();
  }
  const sp = new _M0TPB8MutLocalGiE(3);
  const ids = self.ids;
  const coords = self.coords;
  const node_size = self.node_size;
  const r2 = r * r;
  while (true) {
    if (sp.val > 0) {
      sp.val = sp.val - 1 | 0;
      const _tmp = sp.val;
      const axis = _tmp >>> 0 < stack.length ? stack[_tmp] : $oob();
      sp.val = sp.val - 1 | 0;
      const _tmp$2 = sp.val;
      const right = _tmp$2 >>> 0 < stack.length ? stack[_tmp$2] : $oob();
      sp.val = sp.val - 1 | 0;
      const _tmp$3 = sp.val;
      const left = _tmp$3 >>> 0 < stack.length ? stack[_tmp$3] : $oob();
      if ((right - left | 0) <= node_size) {
        const _bind = right + 1 | 0;
        let _tmp$4 = left;
        while (true) {
          const i = _tmp$4;
          if (i < _bind) {
            const _tmp$5 = Math.imul(2, i) | 0;
            const dx = (_tmp$5 >>> 0 < coords.length ? coords[_tmp$5] : $oob()) + 0 - qx;
            const _tmp$6 = (Math.imul(2, i) | 0) + 1 | 0;
            const dy = (_tmp$6 >>> 0 < coords.length ? coords[_tmp$6] : $oob()) + 0 - qy;
            if (dx * dx + dy * dy <= r2) {
              _M0MPC15array5Array4pushGiE(result, i >>> 0 < ids.length ? ids[i] : $oob());
            }
            _tmp$4 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      }
      const m = (left + right | 0) >> 1;
      const _tmp$4 = Math.imul(2, m) | 0;
      const dx = (_tmp$4 >>> 0 < coords.length ? coords[_tmp$4] : $oob()) + 0 - qx;
      const _tmp$5 = (Math.imul(2, m) | 0) + 1 | 0;
      const dy = (_tmp$5 >>> 0 < coords.length ? coords[_tmp$5] : $oob()) + 0 - qy;
      if (dx * dx + dy * dy <= r2) {
        _M0MPC15array5Array4pushGiE(result, m >>> 0 < ids.length ? ids[m] : $oob());
      }
      const _tmp$6 = Math.imul(2, m) | 0;
      const x = (_tmp$6 >>> 0 < coords.length ? coords[_tmp$6] : $oob()) + 0;
      const _tmp$7 = (Math.imul(2, m) | 0) + 1 | 0;
      const y = (_tmp$7 >>> 0 < coords.length ? coords[_tmp$7] : $oob()) + 0;
      const go_left = axis === 0 ? qx - r <= x : qy - r <= y;
      if (go_left) {
        const _tmp$8 = sp.val;
        if (_tmp$8 >>> 0 < stack.length) {
          stack[_tmp$8] = left;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
        const _tmp$9 = sp.val;
        if (_tmp$9 >>> 0 < stack.length) {
          stack[_tmp$9] = m - 1 | 0;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
        const _tmp$10 = sp.val;
        if (_tmp$10 >>> 0 < stack.length) {
          stack[_tmp$10] = 1 - axis | 0;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
      }
      const go_right = axis === 0 ? qx + r >= x : qy + r >= y;
      if (go_right) {
        const _tmp$8 = sp.val;
        if (_tmp$8 >>> 0 < stack.length) {
          stack[_tmp$8] = m + 1 | 0;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
        const _tmp$9 = sp.val;
        if (_tmp$9 >>> 0 < stack.length) {
          stack[_tmp$9] = right;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
        const _tmp$10 = sp.val;
        if (_tmp$10 >>> 0 < stack.length) {
          stack[_tmp$10] = 1 - axis | 0;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0MP310moonbitgis12supercluster3src6KDBush12within__into(self, qx, qy, r, out) {
  const result = _M0MP310moonbitgis12supercluster3src6KDBush6within(self, qx, qy, r);
  const n = _M0MPC15array5Array6lengthGiE(result);
  const i = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (i.val < n) {
      const _tmp = i.val;
      if (_tmp >>> 0 < out.length) {
        out[_tmp] = _M0MPC15array5Array2atGiE(result, i.val);
      } else {
        $oob();
      }
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return n;
}
function _M0FP310moonbitgis12supercluster3src20shallow__clone__json(v) {
  let m;
  _L: {
    if (v.$tag === 6) {
      const _Object = v;
      const _m = _Object._0;
      m = _m;
      break _L;
    } else {
      return v;
    }
  }
  const _bind = [];
  const copy = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(m);
  while (true) {
    let k;
    let val;
    _L$2: {
      const _bind$2 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
      if (_bind$2 === undefined) {
        break;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        const _k = _x._0;
        const _val = _x._1;
        k = _k;
        val = _val;
        break _L$2;
      }
    }
    _M0MPB3Map3setGsRPC14json4JsonE(copy, k, val);
    continue;
  }
  return _M0MPC14json4Json6object(copy);
}
function _M0MP310moonbitgis12supercluster3src12Supercluster10map__props(self, data, i, clone) {
  const _tmp = i + 5 | 0;
  if ((_tmp >>> 0 < data.length ? data[_tmp] : $oob()) > 1) {
    const _tmp$2 = self.cluster_props;
    const _tmp$3 = i + 6 | 0;
    const props = _M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(_tmp$2, _tmp$3 >>> 0 < data.length ? data[_tmp$3] : $oob());
    return clone ? _M0FP310moonbitgis12supercluster3src20shallow__clone__json(props) : props;
  } else {
    const _tmp$2 = self.props;
    const _tmp$3 = i + 3 | 0;
    const original = _M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(_tmp$2, _tmp$3 >>> 0 < data.length ? data[_tmp$3] : $oob());
    const _func = self.options.map;
    const result = _func(original);
    return clone ? _M0FP310moonbitgis12supercluster3src20shallow__clone__json(result) : result;
  }
}
function _M0MP310moonbitgis12supercluster3src12Supercluster15cluster__points(self, data, num_items, zoom, out) {
  const opts = self.options;
  const r = opts.radius / (opts.extent * ((1 << zoom) + 0)) * 1073741824;
  const not_processed = opts.max_zoom + 1 | 0;
  const _tmp = self.trees;
  const _tmp$2 = zoom + 1 | 0;
  const tree = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
  const stride = self.stride;
  const limit = Math.imul(num_items, stride) | 0;
  const neighbor_ids = $make_array_len_and_init(num_items, 0);
  const cursor = new _M0TPB8MutLocalGiE(0);
  const i = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (i.val < limit) {
      const _tmp$3 = i.val + 2 | 0;
      if ((_tmp$3 >>> 0 < data.length ? data[_tmp$3] : $oob()) <= zoom) {
        i.val = i.val + stride | 0;
        continue;
      }
      const _tmp$4 = i.val + 2 | 0;
      if (_tmp$4 >>> 0 < data.length) {
        data[_tmp$4] = zoom;
      } else {
        $oob();
      }
      const _tmp$5 = i.val;
      const x = _tmp$5 >>> 0 < data.length ? data[_tmp$5] : $oob();
      const _tmp$6 = i.val + 1 | 0;
      const y = _tmp$6 >>> 0 < data.length ? data[_tmp$6] : $oob();
      const neighbor_count = _M0MP310moonbitgis12supercluster3src6KDBush12within__into(tree, x + 0, y + 0, r, neighbor_ids);
      const _tmp$7 = i.val + 5 | 0;
      const num_points_origin = _tmp$7 >>> 0 < data.length ? data[_tmp$7] : $oob();
      const num_points = new _M0TPB8MutLocalGiE(num_points_origin);
      const _bind = 0;
      let _tmp$8 = _bind;
      while (true) {
        const n = _tmp$8;
        if (n < neighbor_count) {
          const k = Math.imul(n >>> 0 < neighbor_ids.length ? neighbor_ids[n] : $oob(), stride) | 0;
          const _tmp$9 = k + 2 | 0;
          if ((_tmp$9 >>> 0 < data.length ? data[_tmp$9] : $oob()) > zoom) {
            const _tmp$10 = num_points.val;
            const _tmp$11 = k + 5 | 0;
            num_points.val = _tmp$10 + (_tmp$11 >>> 0 < data.length ? data[_tmp$11] : $oob()) | 0;
          }
          _tmp$8 = n + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (num_points.val > num_points_origin && num_points.val >= opts.min_points) {
        const wx = new _M0TPB8MutLocalGdE((x + 0) * (num_points_origin + 0));
        const wy = new _M0TPB8MutLocalGdE((y + 0) * (num_points_origin + 0));
        const cluster_properties = new _M0TPB8MutLocalGORPC14json4JsonE(undefined);
        const cluster_prop_index = new _M0TPB8MutLocalGiE(-1);
        if (stride === 0) {
          $panic();
        }
        const id = (((i.val / stride | 0) << 5) + (zoom + 1 | 0) | 0) + self.num_points | 0;
        const _bind$2 = 0;
        let _tmp$9 = _bind$2;
        while (true) {
          const n = _tmp$9;
          if (n < neighbor_count) {
            _L: {
              const k = Math.imul(n >>> 0 < neighbor_ids.length ? neighbor_ids[n] : $oob(), stride) | 0;
              const _tmp$10 = k + 2 | 0;
              if ((_tmp$10 >>> 0 < data.length ? data[_tmp$10] : $oob()) <= zoom) {
                break _L;
              }
              const _tmp$11 = k + 2 | 0;
              if (_tmp$11 >>> 0 < data.length) {
                data[_tmp$11] = zoom;
              } else {
                $oob();
              }
              const _tmp$12 = k + 5 | 0;
              const num_points2 = _tmp$12 >>> 0 < data.length ? data[_tmp$12] : $oob();
              wx.val = wx.val + ((k >>> 0 < data.length ? data[k] : $oob()) + 0) * (num_points2 + 0);
              const _tmp$13 = wy.val;
              const _tmp$14 = k + 1 | 0;
              wy.val = _tmp$13 + ((_tmp$14 >>> 0 < data.length ? data[_tmp$14] : $oob()) + 0) * (num_points2 + 0);
              const _tmp$15 = k + 4 | 0;
              if (_tmp$15 >>> 0 < data.length) {
                data[_tmp$15] = id;
              } else {
                $oob();
              }
              let reduce;
              _L$2: {
                _L$3: {
                  const _bind$3 = opts.reduce;
                  if (_bind$3 === undefined) {
                  } else {
                    const _Some = _bind$3;
                    const _reduce = _Some;
                    reduce = _reduce;
                    break _L$3;
                  }
                  break _L$2;
                }
                let acc;
                _L$4: {
                  _L$5: {
                    const _bind$3 = cluster_properties.val;
                    if (_bind$3 === undefined) {
                      const init = _M0MP310moonbitgis12supercluster3src12Supercluster10map__props(self, data, i.val, true);
                      cluster_prop_index.val = _M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(self.cluster_props);
                      _M0MPC15array5Array4pushGRP310moonbitgis12supercluster3src7PolygonE(self.cluster_props, init);
                      cluster_properties.val = init;
                      reduce(init, _M0MP310moonbitgis12supercluster3src12Supercluster10map__props(self, data, k, false));
                    } else {
                      const _Some = _bind$3;
                      const _acc = _Some;
                      acc = _acc;
                      break _L$5;
                    }
                    break _L$4;
                  }
                  reduce(acc, _M0MP310moonbitgis12supercluster3src12Supercluster10map__props(self, data, k, false));
                }
              }
              break _L;
            }
            _tmp$9 = n + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$10 = i.val + 4 | 0;
        if (_tmp$10 >>> 0 < data.length) {
          data[_tmp$10] = id;
        } else {
          $oob();
        }
        const _tmp$11 = cursor.val;
        if (_tmp$11 >>> 0 < out.length) {
          out[_tmp$11] = _M0MPC16double6Double7to__int(wx.val / (num_points.val + 0));
        } else {
          $oob();
        }
        const _tmp$12 = cursor.val + 1 | 0;
        if (_tmp$12 >>> 0 < out.length) {
          out[_tmp$12] = _M0MPC16double6Double7to__int(wy.val / (num_points.val + 0));
        } else {
          $oob();
        }
        const _tmp$13 = cursor.val + 2 | 0;
        if (_tmp$13 >>> 0 < out.length) {
          out[_tmp$13] = not_processed;
        } else {
          $oob();
        }
        const _tmp$14 = cursor.val + 3 | 0;
        if (_tmp$14 >>> 0 < out.length) {
          out[_tmp$14] = id;
        } else {
          $oob();
        }
        const _tmp$15 = cursor.val + 4 | 0;
        if (_tmp$15 >>> 0 < out.length) {
          out[_tmp$15] = -1;
        } else {
          $oob();
        }
        const _tmp$16 = cursor.val + 5 | 0;
        if (_tmp$16 >>> 0 < out.length) {
          out[_tmp$16] = num_points.val;
        } else {
          $oob();
        }
        if (stride === 7) {
          const _tmp$17 = cursor.val + 6 | 0;
          if (_tmp$17 >>> 0 < out.length) {
            out[_tmp$17] = cluster_prop_index.val;
          } else {
            $oob();
          }
        }
        cursor.val = cursor.val + stride | 0;
      } else {
        const _bind$2 = 0;
        let _tmp$9 = _bind$2;
        while (true) {
          const j = _tmp$9;
          if (j < stride) {
            const _tmp$10 = cursor.val + j | 0;
            const _tmp$11 = i.val + j | 0;
            if (_tmp$10 >>> 0 < out.length) {
              out[_tmp$10] = _tmp$11 >>> 0 < data.length ? data[_tmp$11] : $oob();
            } else {
              $oob();
            }
            _tmp$9 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        cursor.val = cursor.val + stride | 0;
        if (num_points.val > 1) {
          const _bind$3 = 0;
          let _tmp$10 = _bind$3;
          while (true) {
            const n = _tmp$10;
            if (n < neighbor_count) {
              _L: {
                const k = Math.imul(n >>> 0 < neighbor_ids.length ? neighbor_ids[n] : $oob(), stride) | 0;
                const _tmp$11 = k + 2 | 0;
                if ((_tmp$11 >>> 0 < data.length ? data[_tmp$11] : $oob()) <= zoom) {
                  break _L;
                }
                const _tmp$12 = k + 2 | 0;
                if (_tmp$12 >>> 0 < data.length) {
                  data[_tmp$12] = zoom;
                } else {
                  $oob();
                }
                const _bind$4 = 0;
                let _tmp$13 = _bind$4;
                while (true) {
                  const j = _tmp$13;
                  if (j < stride) {
                    const _tmp$14 = cursor.val + j | 0;
                    const _tmp$15 = k + j | 0;
                    if (_tmp$14 >>> 0 < out.length) {
                      out[_tmp$14] = _tmp$15 >>> 0 < data.length ? data[_tmp$15] : $oob();
                    } else {
                      $oob();
                    }
                    _tmp$13 = j + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                cursor.val = cursor.val + stride | 0;
                break _L;
              }
              _tmp$10 = n + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
      }
      i.val = i.val + stride | 0;
      continue;
    } else {
      break;
    }
  }
  if (stride === 0) {
    $panic();
  }
  return cursor.val / stride | 0;
}
function _M0MP310moonbitgis12supercluster3src6KDBush3add(self, x, y) {
  const index = self.pos >> 1;
  const _tmp = self.ids;
  if (index >>> 0 < _tmp.length) {
    _tmp[index] = index;
  } else {
    $oob();
  }
  const _tmp$2 = self.coords;
  const _tmp$3 = self.pos;
  if (_tmp$3 >>> 0 < _tmp$2.length) {
    _tmp$2[_tmp$3] = x;
  } else {
    $oob();
  }
  self.pos = self.pos + 1 | 0;
  const _tmp$4 = self.coords;
  const _tmp$5 = self.pos;
  if (_tmp$5 >>> 0 < _tmp$4.length) {
    _tmp$4[_tmp$5] = y;
  } else {
    $oob();
  }
  self.pos = self.pos + 1 | 0;
  return index;
}
function _M0FP310moonbitgis12supercluster3src8int__max(a, b) {
  return a > b ? a : b;
}
function _M0FP310moonbitgis12supercluster3src14kd__swap__item(ids, coords, i, j) {
  const ti = i >>> 0 < ids.length ? ids[i] : $oob();
  if (i >>> 0 < ids.length) {
    ids[i] = j >>> 0 < ids.length ? ids[j] : $oob();
  } else {
    $oob();
  }
  if (j >>> 0 < ids.length) {
    ids[j] = ti;
  } else {
    $oob();
  }
  const _tmp = Math.imul(2, i) | 0;
  const tx = _tmp >>> 0 < coords.length ? coords[_tmp] : $oob();
  const _tmp$2 = Math.imul(2, i) | 0;
  const _tmp$3 = Math.imul(2, j) | 0;
  if (_tmp$2 >>> 0 < coords.length) {
    coords[_tmp$2] = _tmp$3 >>> 0 < coords.length ? coords[_tmp$3] : $oob();
  } else {
    $oob();
  }
  const _tmp$4 = Math.imul(2, j) | 0;
  if (_tmp$4 >>> 0 < coords.length) {
    coords[_tmp$4] = tx;
  } else {
    $oob();
  }
  const _tmp$5 = (Math.imul(2, i) | 0) + 1 | 0;
  const ty = _tmp$5 >>> 0 < coords.length ? coords[_tmp$5] : $oob();
  const _tmp$6 = (Math.imul(2, i) | 0) + 1 | 0;
  const _tmp$7 = (Math.imul(2, j) | 0) + 1 | 0;
  if (_tmp$6 >>> 0 < coords.length) {
    coords[_tmp$6] = _tmp$7 >>> 0 < coords.length ? coords[_tmp$7] : $oob();
  } else {
    $oob();
  }
  const _tmp$8 = (Math.imul(2, j) | 0) + 1 | 0;
  if (_tmp$8 >>> 0 < coords.length) {
    coords[_tmp$8] = ty;
  } else {
    $oob();
  }
}
function _M0FP310moonbitgis12supercluster3src10kd__select(ids, coords, k, left0, right0, axis) {
  const left = new _M0TPB8MutLocalGiE(left0);
  const right = new _M0TPB8MutLocalGiE(right0);
  while (true) {
    if (right.val > left.val) {
      if ((right.val - left.val | 0) > 600) {
        const n = ((right.val - left.val | 0) + 1 | 0) + 0;
        const m = ((k - left.val | 0) + 1 | 0) + 0;
        const z = _M0FPC14math2ln(n);
        const s = 0.5 * _M0FPC14math3exp(2 * z / 3);
        const sign = m - n / 2 < 0 ? -1 : 1;
        const sd = 0.5 * Math.sqrt(z * s * (n - s) / n) * sign;
        const new_left = _M0FP310moonbitgis12supercluster3src8int__max(left.val, _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor(k + 0 - m * s / n + sd)));
        const new_right = _M0FP310moonbitgis12supercluster3src8int__min(right.val, _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor(k + 0 + (n - m) * s / n + sd)));
        _M0FP310moonbitgis12supercluster3src10kd__select(ids, coords, k, new_left, new_right, axis);
      }
      const _tmp = (Math.imul(2, k) | 0) + axis | 0;
      const t = _tmp >>> 0 < coords.length ? coords[_tmp] : $oob();
      const i = new _M0TPB8MutLocalGiE(left.val);
      const j = new _M0TPB8MutLocalGiE(right.val);
      _M0FP310moonbitgis12supercluster3src14kd__swap__item(ids, coords, left.val, k);
      const _tmp$2 = (Math.imul(2, right.val) | 0) + axis | 0;
      if ((_tmp$2 >>> 0 < coords.length ? coords[_tmp$2] : $oob()) > t) {
        _M0FP310moonbitgis12supercluster3src14kd__swap__item(ids, coords, left.val, right.val);
      }
      while (true) {
        if (i.val < j.val) {
          _M0FP310moonbitgis12supercluster3src14kd__swap__item(ids, coords, i.val, j.val);
          i.val = i.val + 1 | 0;
          j.val = j.val - 1 | 0;
          while (true) {
            const _tmp$3 = (Math.imul(2, i.val) | 0) + axis | 0;
            if ((_tmp$3 >>> 0 < coords.length ? coords[_tmp$3] : $oob()) < t) {
              i.val = i.val + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          while (true) {
            const _tmp$3 = (Math.imul(2, j.val) | 0) + axis | 0;
            if ((_tmp$3 >>> 0 < coords.length ? coords[_tmp$3] : $oob()) > t) {
              j.val = j.val - 1 | 0;
              continue;
            } else {
              break;
            }
          }
          continue;
        } else {
          break;
        }
      }
      const _tmp$3 = (Math.imul(2, left.val) | 0) + axis | 0;
      if ((_tmp$3 >>> 0 < coords.length ? coords[_tmp$3] : $oob()) === t) {
        _M0FP310moonbitgis12supercluster3src14kd__swap__item(ids, coords, left.val, j.val);
      } else {
        j.val = j.val + 1 | 0;
        _M0FP310moonbitgis12supercluster3src14kd__swap__item(ids, coords, j.val, right.val);
      }
      if (j.val <= k) {
        left.val = j.val + 1 | 0;
      }
      if (k <= j.val) {
        right.val = j.val - 1 | 0;
      }
      continue;
    } else {
      return;
    }
  }
}
function _M0FP310moonbitgis12supercluster3src8kd__sort(ids, coords, node_size, left, right, axis) {
  let _tmp = ids;
  let _tmp$2 = coords;
  let _tmp$3 = node_size;
  let _tmp$4 = left;
  let _tmp$5 = right;
  let _tmp$6 = axis;
  while (true) {
    const ids$2 = _tmp;
    const coords$2 = _tmp$2;
    const node_size$2 = _tmp$3;
    const left$2 = _tmp$4;
    const right$2 = _tmp$5;
    const axis$2 = _tmp$6;
    if ((right$2 - left$2 | 0) <= node_size$2) {
      return undefined;
    }
    const m = (left$2 + right$2 | 0) >> 1;
    _M0FP310moonbitgis12supercluster3src10kd__select(ids$2, coords$2, m, left$2, right$2, axis$2);
    _M0FP310moonbitgis12supercluster3src8kd__sort(ids$2, coords$2, node_size$2, left$2, m - 1 | 0, 1 - axis$2 | 0);
    _tmp$4 = m + 1 | 0;
    _tmp$6 = 1 - axis$2 | 0;
    continue;
  }
}
function _M0MP310moonbitgis12supercluster3src6KDBush6finish(self) {
  const num_added = self.pos >> 1;
  _M0FP310moonbitgis12supercluster3src8kd__sort(self.ids, self.coords, self.node_size, 0, num_added - 1 | 0, 0);
  self.finished = true;
  return self;
}
function _M0MP310moonbitgis12supercluster3src12Supercluster12create__tree(self, data, num_items) {
  const tree = _M0MP310moonbitgis12supercluster3src6KDBush3new(num_items, self.options.node_size);
  const stride = self.stride;
  const _bind = 0;
  let _tmp = _bind;
  while (true) {
    const i = _tmp;
    if (i < num_items) {
      const _tmp$2 = Math.imul(i, stride) | 0;
      const _tmp$3 = _tmp$2 >>> 0 < data.length ? data[_tmp$2] : $oob();
      const _tmp$4 = (Math.imul(i, stride) | 0) + 1 | 0;
      _M0MP310moonbitgis12supercluster3src6KDBush3add(tree, _tmp$3, _tmp$4 >>> 0 < data.length ? data[_tmp$4] : $oob());
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP310moonbitgis12supercluster3src6KDBush6finish(tree);
  tree.data = data;
  return tree;
}
function _M0MP310moonbitgis12supercluster3src12Supercluster4load(self, points) {
  const opts = self.options;
  const not_processed = opts.max_zoom + 1 | 0;
  const stride = self.stride;
  const n = new _M0TPB8MutLocalGiE(0);
  const _bind = points.len;
  const _bind$2 = points.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      n.val = n.val + (_M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(p.coords) === 0 ? 1 : _M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(p.coords)) | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const num_points = n.val;
  self.num_points = num_points;
  const props = _M0MPC15array5Array4makeGRPC14json4JsonE(num_points, _M0MPC14json4Json4null());
  const coords = $make_array_len_and_init(Math.imul(num_points, 2) | 0, 0);
  const ids = $make_array_len_and_init(num_points, undefined);
  const region_ids = $make_array_len_and_init(num_points, -1);
  const regions = opts.regions;
  const data = $make_array_len_and_init(Math.imul(num_points, stride) | 0, 0);
  const w = new _M0TPB8MutLocalGiE(0);
  const i = new _M0TPB8MutLocalGiE(0);
  const _bind$3 = points.len;
  const _bind$4 = points.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const p = _bind$4[_];
      _L: {
        const n$2 = _M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(p.coords);
        if (n$2 === 0) {
          i.val = i.val + 1 | 0;
          break _L;
        }
        const _bind$5 = 0;
        let _tmp$3 = _bind$5;
        while (true) {
          const c = _tmp$3;
          if (c < n$2) {
            let lng0;
            let lat0;
            _L$2: {
              const _bind$6 = _M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(p.coords, c);
              const _lng0 = _bind$6._0;
              const _lat0 = _bind$6._1;
              lng0 = _lng0;
              lat0 = _lat0;
              break _L$2;
            }
            if (_M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(regions) > 0) {
              const r = new _M0TPB8MutLocalGiE(-1);
              const _bind$6 = regions.len;
              const _bind$7 = regions.buf;
              let _tmp$4 = 0;
              while (true) {
                const ri = _tmp$4;
                if (ri < _bind$6) {
                  const poly = _bind$7[ri];
                  if (_M0MP310moonbitgis12supercluster3src7Polygon8contains(poly, lng0, lat0)) {
                    r.val = ri;
                    break;
                  }
                  _tmp$4 = ri + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const _tmp$5 = i.val;
              if (_tmp$5 >>> 0 < region_ids.length) {
                region_ids[_tmp$5] = r.val;
              } else {
                $oob();
              }
            }
            let lng;
            let lat;
            _L$3: {
              const _bind$6 = _M0FP310moonbitgis12supercluster3src16input__to__wgs84(opts.coord_system, lng0, lat0);
              const _lng = _bind$6._0;
              const _lat = _bind$6._1;
              lng = _lng;
              lat = _lat;
              break _L$3;
            }
            const px = _M0FP310moonbitgis12supercluster3src6lng__x(lng);
            const py = _M0FP310moonbitgis12supercluster3src6lat__y(lat);
            const _tmp$4 = Math.imul(2, i.val) | 0;
            if (_tmp$4 >>> 0 < coords.length) {
              coords[_tmp$4] = px;
            } else {
              $oob();
            }
            const _tmp$5 = (Math.imul(2, i.val) | 0) + 1 | 0;
            if (_tmp$5 >>> 0 < coords.length) {
              coords[_tmp$5] = py;
            } else {
              $oob();
            }
            const _tmp$6 = w.val;
            if (_tmp$6 >>> 0 < data.length) {
              data[_tmp$6] = _M0FP310moonbitgis12supercluster3src6encode(px);
            } else {
              $oob();
            }
            const _tmp$7 = w.val + 1 | 0;
            if (_tmp$7 >>> 0 < data.length) {
              data[_tmp$7] = _M0FP310moonbitgis12supercluster3src6encode(py);
            } else {
              $oob();
            }
            const _tmp$8 = w.val + 2 | 0;
            if (_tmp$8 >>> 0 < data.length) {
              data[_tmp$8] = not_processed;
            } else {
              $oob();
            }
            const _tmp$9 = w.val + 3 | 0;
            if (_tmp$9 >>> 0 < data.length) {
              data[_tmp$9] = i.val;
            } else {
              $oob();
            }
            const _tmp$10 = w.val + 4 | 0;
            if (_tmp$10 >>> 0 < data.length) {
              data[_tmp$10] = -1;
            } else {
              $oob();
            }
            const _tmp$11 = w.val + 5 | 0;
            if (_tmp$11 >>> 0 < data.length) {
              data[_tmp$11] = 1;
            } else {
              $oob();
            }
            _M0MPC15array5Array3setGRPC14json4JsonE(props, i.val, p.properties);
            let id;
            _L$4: {
              _L$5: {
                const _bind$6 = p.id;
                if (_bind$6 === undefined) {
                } else {
                  const _Some = _bind$6;
                  const _id = _Some;
                  id = _id;
                  break _L$5;
                }
                break _L$4;
              }
              const _tmp$12 = i.val;
              if (_tmp$12 >>> 0 < ids.length) {
                ids[_tmp$12] = id;
              } else {
                $oob();
              }
            }
            w.val = w.val + stride | 0;
            i.val = i.val + 1 | 0;
            _tmp$3 = c + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.props = props;
  self.coords = coords;
  self.ids = ids;
  self.region_ids = region_ids;
  const prev = new _M0TPB8MutLocalGAiE(data);
  const prev_num = new _M0TPB8MutLocalGiE(i.val);
  const _tmp$3 = self.trees;
  const _tmp$4 = opts.max_zoom + 1 | 0;
  if (_tmp$4 >>> 0 < _tmp$3.length) {
    _tmp$3[_tmp$4] = _M0MP310moonbitgis12supercluster3src12Supercluster12create__tree(self, prev.val, prev_num.val);
  } else {
    $oob();
  }
  const z = new _M0TPB8MutLocalGiE(opts.max_zoom);
  while (true) {
    if (z.val >= opts.min_zoom) {
      const out = $make_array_len_and_init(Math.imul(prev_num.val, stride) | 0, 0);
      const written = _M0MP310moonbitgis12supercluster3src12Supercluster15cluster__points(self, prev.val, prev_num.val, z.val, out);
      if (written === prev_num.val) {
        const _tmp$5 = self.trees;
        const _tmp$6 = z.val;
        const _tmp$7 = self.trees;
        const _tmp$8 = z.val + 1 | 0;
        if (_tmp$6 >>> 0 < _tmp$5.length) {
          _tmp$5[_tmp$6] = _tmp$8 >>> 0 < _tmp$7.length ? _tmp$7[_tmp$8] : $oob();
        } else {
          $oob();
        }
      } else {
        const _tmp$5 = self.trees;
        const _tmp$6 = z.val;
        if (_tmp$6 >>> 0 < _tmp$5.length) {
          _tmp$5[_tmp$6] = _M0MP310moonbitgis12supercluster3src12Supercluster12create__tree(self, out, written);
        } else {
          $oob();
        }
        prev.val = out;
        prev_num.val = written;
      }
      z.val = z.val - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return self;
}
function _M0FP310moonbitgis12supercluster3src11double__max(a, b) {
  return a > b ? a : b;
}
function _M0FP310moonbitgis12supercluster3src11double__min(a, b) {
  return a < b ? a : b;
}
function _M0MP310moonbitgis12supercluster3src6KDBush5range(self, min_x, min_y, max_x, max_y) {
  const result = new _M0TPB5ArrayGiE([], 0);
  if (self.num_items === 0) {
    return result;
  }
  const stack = $make_array_len_and_init(192, 0);
  if (0 >>> 0 < stack.length) {
    stack[0] = 0;
  } else {
    $oob();
  }
  if (1 >>> 0 < stack.length) {
    stack[1] = self.ids.length - 1 | 0;
  } else {
    $oob();
  }
  if (2 >>> 0 < stack.length) {
    stack[2] = 0;
  } else {
    $oob();
  }
  const sp = new _M0TPB8MutLocalGiE(3);
  const ids = self.ids;
  const coords = self.coords;
  const node_size = self.node_size;
  while (true) {
    if (sp.val > 0) {
      sp.val = sp.val - 1 | 0;
      const _tmp = sp.val;
      const axis = _tmp >>> 0 < stack.length ? stack[_tmp] : $oob();
      sp.val = sp.val - 1 | 0;
      const _tmp$2 = sp.val;
      const right = _tmp$2 >>> 0 < stack.length ? stack[_tmp$2] : $oob();
      sp.val = sp.val - 1 | 0;
      const _tmp$3 = sp.val;
      const left = _tmp$3 >>> 0 < stack.length ? stack[_tmp$3] : $oob();
      if ((right - left | 0) <= node_size) {
        const _bind = right + 1 | 0;
        let _tmp$4 = left;
        while (true) {
          const i = _tmp$4;
          if (i < _bind) {
            const _tmp$5 = Math.imul(2, i) | 0;
            const x = _tmp$5 >>> 0 < coords.length ? coords[_tmp$5] : $oob();
            const _tmp$6 = (Math.imul(2, i) | 0) + 1 | 0;
            const y = _tmp$6 >>> 0 < coords.length ? coords[_tmp$6] : $oob();
            if (x >= min_x && (x <= max_x && (y >= min_y && y <= max_y))) {
              _M0MPC15array5Array4pushGiE(result, i >>> 0 < ids.length ? ids[i] : $oob());
            }
            _tmp$4 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      }
      const m = (left + right | 0) >> 1;
      const _tmp$4 = Math.imul(2, m) | 0;
      const x = _tmp$4 >>> 0 < coords.length ? coords[_tmp$4] : $oob();
      const _tmp$5 = (Math.imul(2, m) | 0) + 1 | 0;
      const y = _tmp$5 >>> 0 < coords.length ? coords[_tmp$5] : $oob();
      if (x >= min_x && (x <= max_x && (y >= min_y && y <= max_y))) {
        _M0MPC15array5Array4pushGiE(result, m >>> 0 < ids.length ? ids[m] : $oob());
      }
      const go_left = axis === 0 ? min_x <= x : min_y <= y;
      if (go_left) {
        const _tmp$6 = sp.val;
        if (_tmp$6 >>> 0 < stack.length) {
          stack[_tmp$6] = left;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
        const _tmp$7 = sp.val;
        if (_tmp$7 >>> 0 < stack.length) {
          stack[_tmp$7] = m - 1 | 0;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
        const _tmp$8 = sp.val;
        if (_tmp$8 >>> 0 < stack.length) {
          stack[_tmp$8] = 1 - axis | 0;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
      }
      const go_right = axis === 0 ? max_x >= x : max_y >= y;
      if (go_right) {
        const _tmp$6 = sp.val;
        if (_tmp$6 >>> 0 < stack.length) {
          stack[_tmp$6] = m + 1 | 0;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
        const _tmp$7 = sp.val;
        if (_tmp$7 >>> 0 < stack.length) {
          stack[_tmp$7] = right;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
        const _tmp$8 = sp.val;
        if (_tmp$8 >>> 0 < stack.length) {
          stack[_tmp$8] = 1 - axis | 0;
        } else {
          $oob();
        }
        sp.val = sp.val + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP310moonbitgis12supercluster3src22double__to__js__string(d) {
  return d === _M0MPC16double6Double5floor(d) ? _M0MPC13int3Int18to__string_2einner(_M0MPC16double6Double7to__int(d), 10) : String(d);
}
function _M0FP310moonbitgis12supercluster3src9js__round(d) {
  return _M0MPC16double6Double5floor(d + 0.5);
}
function _M0FP310moonbitgis12supercluster3src24get__cluster__properties(data, i, cluster_props) {
  const _tmp = i + 5 | 0;
  const count = _tmp >>> 0 < data.length ? data[_tmp] : $oob();
  let abbrev;
  if (count >= 10000) {
    abbrev = _M0MPC14json4Json6string(`${_M0MPC13int3Int18to__string_2einner(_M0MPC16double6Double7to__int(_M0FP310moonbitgis12supercluster3src9js__round((count + 0) / 1000)), 10)}k`);
  } else {
    if (count >= 1000) {
      const v = _M0FP310moonbitgis12supercluster3src9js__round((count + 0) / 100) / 10;
      abbrev = _M0MPC14json4Json6string(`${_M0FP310moonbitgis12supercluster3src22double__to__js__string(v)}k`);
    } else {
      abbrev = _M0MPC14json4Json6number(count + 0, undefined);
    }
  }
  const _tmp$2 = i + 6 | 0;
  const prop_index = _tmp$2 >>> 0 < data.length ? data[_tmp$2] : $oob();
  const _bind = [];
  const result = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (prop_index >= 0 && prop_index < _M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(cluster_props)) {
    let m;
    _L: {
      _L$2: {
        const _bind$2 = _M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(cluster_props, prop_index);
        if (_bind$2.$tag === 6) {
          const _Object = _bind$2;
          const _m = _Object._0;
          m = _m;
          break _L$2;
        }
        break _L;
      }
      const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(m);
      while (true) {
        let k;
        let v;
        _L$3: {
          const _bind$2 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
          if (_bind$2 === undefined) {
            break;
          } else {
            const _Some = _bind$2;
            const _x = _Some;
            const _k = _x._0;
            const _v = _x._1;
            k = _k;
            v = _v;
            break _L$3;
          }
        }
        _M0MPB3Map3setGsRPC14json4JsonE(result, k, v);
        continue;
      }
    }
  }
  _M0MPB3Map3setGsRPC14json4JsonE(result, "cluster", _M0MPC14json4Json7boolean(true));
  const _tmp$3 = i + 3 | 0;
  _M0MPB3Map3setGsRPC14json4JsonE(result, "cluster_id", _M0MPC14json4Json6number((_tmp$3 >>> 0 < data.length ? data[_tmp$3] : $oob()) + 0, undefined));
  _M0MPB3Map3setGsRPC14json4JsonE(result, "point_count", _M0MPC14json4Json6number(count + 0, undefined));
  _M0MPB3Map3setGsRPC14json4JsonE(result, "point_count_abbreviated", abbrev);
  return _M0MPC14json4Json6object(result);
}
function _M0FP310moonbitgis12supercluster3src15gcj02__to__bd09(lng, lat) {
  const z = Math.sqrt(lng * lng + lat * lat) + 2e-005 * _M0FPC14math3sin(lat * 52.359877559829883);
  const theta = _M0FPC14math5atan2(lat, lng) + 3e-006 * _M0FPC14math3cos(lng * 52.359877559829883);
  return { _0: z * _M0FPC14math3cos(theta) + 0.0065, _1: z * _M0FPC14math3sin(theta) + 0.006 };
}
function _M0FP310moonbitgis12supercluster3src15wgs84__to__bd09(lng, lat) {
  let g_lng;
  let g_lat;
  _L: {
    const _bind = _M0FP310moonbitgis12supercluster3src16wgs84__to__gcj02(lng, lat);
    const _g_lng = _bind._0;
    const _g_lat = _bind._1;
    g_lng = _g_lng;
    g_lat = _g_lat;
    break _L;
  }
  return _M0FP310moonbitgis12supercluster3src15gcj02__to__bd09(g_lng, g_lat);
}
function _M0FP310moonbitgis12supercluster3src16wgs84__to__input(system, lng, lat) {
  switch (system) {
    case 0: {
      return { _0: lng, _1: lat };
    }
    case 1: {
      return _M0FP310moonbitgis12supercluster3src16wgs84__to__gcj02(lng, lat);
    }
    default: {
      return _M0FP310moonbitgis12supercluster3src15wgs84__to__bd09(lng, lat);
    }
  }
}
function _M0FP310moonbitgis12supercluster3src6x__lng(x) {
  return (x - 0.5) * 360;
}
function _M0FP310moonbitgis12supercluster3src6y__lat(y) {
  const y2 = (180 - y * 360) * 3.1415926535897931 / 180;
  return 360 * _M0FPC14math4atan(_M0FPC14math3exp(y2)) / 3.1415926535897931 - 90;
}
function _M0MP310moonbitgis12supercluster3src12Supercluster13feature__json(self, data, k) {
  const _tmp = k + 3 | 0;
  const i = _tmp >>> 0 < data.length ? data[_tmp] : $oob();
  const _tmp$2 = k + 5 | 0;
  const is_cluster = (_tmp$2 >>> 0 < data.length ? data[_tmp$2] : $oob()) > 1;
  let id;
  if (is_cluster) {
    id = _M0MPC14json4Json6number(i + 0, undefined);
  } else {
    const _tmp$3 = self.ids;
    id = i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob();
  }
  let properties;
  let lng;
  let lat;
  let cluster_id;
  let point_count;
  _L: {
    if (is_cluster) {
      const props = _M0FP310moonbitgis12supercluster3src24get__cluster__properties(data, k, self.cluster_props);
      const _tmp$3 = k + 3 | 0;
      const cid = _tmp$3 >>> 0 < data.length ? data[_tmp$3] : $oob();
      const _tmp$4 = k + 5 | 0;
      const pc = _tmp$4 >>> 0 < data.length ? data[_tmp$4] : $oob();
      const _tmp$5 = _M0FP310moonbitgis12supercluster3src6x__lng(_M0FP310moonbitgis12supercluster3src6decode(k >>> 0 < data.length ? data[k] : $oob()));
      const _tmp$6 = k + 1 | 0;
      properties = props;
      lng = _tmp$5;
      lat = _M0FP310moonbitgis12supercluster3src6y__lat(_M0FP310moonbitgis12supercluster3src6decode(_tmp$6 >>> 0 < data.length ? data[_tmp$6] : $oob()));
      cluster_id = cid;
      point_count = pc;
      break _L;
    } else {
      const props = _M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(self.props, i);
      const _tmp$3 = self.coords;
      const _tmp$4 = Math.imul(2, i) | 0;
      const _tmp$5 = _M0FP310moonbitgis12supercluster3src6x__lng(_tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob());
      const _tmp$6 = self.coords;
      const _tmp$7 = (Math.imul(2, i) | 0) + 1 | 0;
      properties = props;
      lng = _tmp$5;
      lat = _M0FP310moonbitgis12supercluster3src6y__lat(_tmp$7 >>> 0 < _tmp$6.length ? _tmp$6[_tmp$7] : $oob());
      cluster_id = 0;
      point_count = 1;
      break _L;
    }
  }
  let out_lng;
  let out_lat;
  _L$2: {
    const _bind = _M0FP310moonbitgis12supercluster3src16wgs84__to__input(self.options.coord_system, lng, lat);
    const _out_lng = _bind._0;
    const _out_lat = _bind._1;
    out_lng = _out_lng;
    out_lat = _out_lat;
    break _L$2;
  }
  return new _M0TP310moonbitgis12supercluster3src7Feature(id, properties, out_lng, out_lat, is_cluster, cluster_id, point_count);
}
function _M0MP310moonbitgis12supercluster3src12Supercluster11limit__zoom(self, z) {
  return _M0FP310moonbitgis12supercluster3src8int__max(self.options.min_zoom, _M0FP310moonbitgis12supercluster3src8int__min(z, self.options.max_zoom + 1 | 0));
}
function _M0MP310moonbitgis12supercluster3src12Supercluster19get__clusters__pred(self, min_lng0, min_lat0, max_lng0, max_lat0, zoom, pred) {
  const min_lng = new _M0TPB8MutLocalGdE(_M0IPC16double6DoublePB3Mod3mod(_M0IPC16double6DoublePB3Mod3mod(min_lng0 + 180, 360) + 360, 360) - 180);
  const min_lat = _M0FP310moonbitgis12supercluster3src11double__max(-90, _M0FP310moonbitgis12supercluster3src11double__min(90, min_lat0));
  const max_lng = new _M0TPB8MutLocalGdE(max_lng0 === 180 ? 180 : _M0IPC16double6DoublePB3Mod3mod(_M0IPC16double6DoublePB3Mod3mod(max_lng0 + 180, 360) + 360, 360) - 180);
  const max_lat = _M0FP310moonbitgis12supercluster3src11double__max(-90, _M0FP310moonbitgis12supercluster3src11double__min(90, max_lat0));
  if (max_lng0 - min_lng0 >= 360) {
    min_lng.val = -180;
    max_lng.val = 180;
  } else {
    if (min_lng.val > max_lng.val) {
      const eastern_hem = _M0MP310moonbitgis12supercluster3src12Supercluster19get__clusters__pred(self, min_lng.val, min_lat, 180, max_lat, zoom, pred);
      const western_hem = _M0MP310moonbitgis12supercluster3src12Supercluster19get__clusters__pred(self, -180, min_lat, max_lng.val, max_lat, zoom, pred);
      const _bind = western_hem.len;
      const _bind$2 = western_hem.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const f = _bind$2[_];
          _M0MPC15array5Array4pushGRP310moonbitgis12supercluster3src7PolygonE(eastern_hem, f);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return eastern_hem;
    }
  }
  const _tmp = self.trees;
  const _tmp$2 = _M0MP310moonbitgis12supercluster3src12Supercluster11limit__zoom(self, zoom);
  const tree = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
  const ids = _M0MP310moonbitgis12supercluster3src6KDBush5range(tree, _M0FP310moonbitgis12supercluster3src6encode(_M0FP310moonbitgis12supercluster3src6lng__x(min_lng.val)), _M0FP310moonbitgis12supercluster3src6encode(_M0FP310moonbitgis12supercluster3src6lat__y(max_lat)), _M0FP310moonbitgis12supercluster3src6encode(_M0FP310moonbitgis12supercluster3src6lng__x(max_lng.val)), _M0FP310moonbitgis12supercluster3src6encode(_M0FP310moonbitgis12supercluster3src6lat__y(min_lat)));
  const clusters = new _M0TPB5ArrayGRP310moonbitgis12supercluster3src7FeatureE([], 0);
  const _bind = ids.len;
  const _bind$2 = ids.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind) {
      const id = _bind$2[_];
      const k = Math.imul(self.stride, id) | 0;
      if (pred(tree.data, k)) {
        _M0MPC15array5Array4pushGRP310moonbitgis12supercluster3src7PolygonE(clusters, _M0MP310moonbitgis12supercluster3src12Supercluster13feature__json(self, tree.data, k));
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return clusters;
}
function _M0MP310moonbitgis12supercluster3src12Supercluster13get__clusters(self, min_lng0, min_lat0, max_lng0, max_lat0, zoom) {
  return _M0MP310moonbitgis12supercluster3src12Supercluster19get__clusters__pred(self, min_lng0, min_lat0, max_lng0, max_lat0, zoom, (_data, _k) => true);
}
function _M0MP310moonbitgis12supercluster3src12Supercluster25get__clusters__in__region(self, region_id, min_lng0, min_lat0, max_lng0, max_lat0, zoom) {
  const regions = self.options.regions;
  if (region_id < 0 || region_id >= _M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(regions)) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERP310moonbitgis12supercluster3src12PolygonErrorE3Err(new _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError("No region with the specified id."));
  }
  const poly = _M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(regions, region_id);
  const system = self.options.coord_system;
  const region_ids = self.region_ids;
  const pred = (data, k) => {
    const _tmp = k + 5 | 0;
    if ((_tmp >>> 0 < data.length ? data[_tmp] : $oob()) > 1) {
      let lng;
      let lat;
      _L: {
        const _tmp$2 = _M0FP310moonbitgis12supercluster3src6x__lng(_M0FP310moonbitgis12supercluster3src6decode(k >>> 0 < data.length ? data[k] : $oob()));
        const _tmp$3 = k + 1 | 0;
        const _bind = _M0FP310moonbitgis12supercluster3src16wgs84__to__input(system, _tmp$2, _M0FP310moonbitgis12supercluster3src6y__lat(_M0FP310moonbitgis12supercluster3src6decode(_tmp$3 >>> 0 < data.length ? data[_tmp$3] : $oob())));
        const _lng = _bind._0;
        const _lat = _bind._1;
        lng = _lng;
        lat = _lat;
        break _L;
      }
      return _M0MP310moonbitgis12supercluster3src7Polygon8contains(poly, lng, lat);
    } else {
      const _tmp$2 = k + 3 | 0;
      const oi = _tmp$2 >>> 0 < data.length ? data[_tmp$2] : $oob();
      return oi < region_ids.length && (oi >>> 0 < region_ids.length ? region_ids[oi] : $oob()) === region_id;
    }
  };
  return new _M0DTPC16result6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERP310moonbitgis12supercluster3src12PolygonErrorE2Ok(_M0MP310moonbitgis12supercluster3src12Supercluster19get__clusters__pred(self, min_lng0, min_lat0, max_lng0, max_lat0, zoom, pred));
}
function _M0MP310moonbitgis12supercluster3src7Polygon3new(rings) {
  return new _M0TP310moonbitgis12supercluster3src7Polygon(rings);
}
function _M0FP310moonbitgis12supercluster3src14jnum__or__fail(j) {
  let d;
  _L: {
    if (j.$tag === 3) {
      const _Number = j;
      const _d = _Number._0;
      d = _d;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGdRP310moonbitgis12supercluster3src12PolygonErrorE3Err(new _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError("expected a number in coordinates"));
    }
  }
  return new _M0DTPC16result6ResultGdRP310moonbitgis12supercluster3src12PolygonErrorE2Ok(d);
}
function _M0FP310moonbitgis12supercluster3src11parse__ring(ring) {
  let positions;
  _L: {
    if (ring.$tag === 5) {
      const _Array = ring;
      const _positions = _Array._0;
      positions = _positions;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRPB5ArrayGUddEERP310moonbitgis12supercluster3src12PolygonErrorE3Err(new _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError("ring must be an array of positions"));
    }
  }
  const pts = new _M0TPB5ArrayGUddEE([], 0);
  const _bind = positions.len;
  const _bind$2 = positions.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const pos = _bind$2[_];
      let nums;
      _L$2: {
        if (pos.$tag === 5) {
          const _Array = pos;
          const _nums = _Array._0;
          nums = _nums;
          break _L$2;
        } else {
          return new _M0DTPC16result6ResultGRPB5ArrayGUddEERP310moonbitgis12supercluster3src12PolygonErrorE3Err(new _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError("position must be an array of numbers"));
        }
      }
      if (_M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(nums) >= 2) {
        const _bind$3 = _M0FP310moonbitgis12supercluster3src14jnum__or__fail(_M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(nums, 0));
        let _tmp$2;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$2 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _tmp$2;
        const _bind$4 = _M0FP310moonbitgis12supercluster3src14jnum__or__fail(_M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(nums, 1));
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP310moonbitgis12supercluster3src7PolygonE(pts, { _0: _tmp$3, _1: _tmp$4 });
      } else {
        return new _M0DTPC16result6ResultGRPB5ArrayGUddEERP310moonbitgis12supercluster3src12PolygonErrorE3Err(new _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError("position needs at least 2 numbers"));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGUddEERP310moonbitgis12supercluster3src12PolygonErrorE2Ok(pts);
}
function _M0FP310moonbitgis12supercluster3src21parse__polygon__rings(obj) {
  _L: {
    let rings;
    _L$2: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "coordinates");
      if (_bind === undefined) {
        break _L;
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (_x.$tag === 5) {
          const _Array = _x;
          const _rings = _Array._0;
          rings = _rings;
          break _L$2;
        } else {
          break _L;
        }
      }
    }
    const parsed = new _M0TPB5ArrayGRPB5ArrayGUddEEE([], 0);
    const _bind = rings.len;
    const _bind$2 = rings.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const ring = _bind$2[_];
        const _bind$3 = _M0FP310moonbitgis12supercluster3src11parse__ring(ring);
        let _tmp$2;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$2 = _ok._0;
        } else {
          return _bind$3;
        }
        _M0MPC15array5Array4pushGRP310moonbitgis12supercluster3src7PolygonE(parsed, _tmp$2);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP310moonbitgis12supercluster3src7PolygonRP310moonbitgis12supercluster3src12PolygonErrorE2Ok(_M0MP310moonbitgis12supercluster3src7Polygon3new(parsed));
  }
  return new _M0DTPC16result6ResultGRP310moonbitgis12supercluster3src7PolygonRP310moonbitgis12supercluster3src12PolygonErrorE3Err(new _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError("Polygon needs coordinates"));
}
function _M0FP310moonbitgis12supercluster3src17collect__polygons(json, out) {
  let _tmp = json;
  let _tmp$2 = out;
  _L: while (true) {
    const json$2 = _tmp;
    const out$2 = _tmp$2;
    const err = "not a Polygon/Feature/FeatureCollection JSON value";
    let m;
    _L$2: {
      let items;
      _L$3: {
        switch (json$2.$tag) {
          case 5: {
            const _Array = json$2;
            const _items = _Array._0;
            items = _items;
            break _L$3;
          }
          case 6: {
            const _Object = json$2;
            const _m = _Object._0;
            m = _m;
            break _L$2;
          }
          default: {
            return new _M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE3Err(new _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError(err));
          }
        }
      }
      const _bind = items.len;
      const _bind$2 = items.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind) {
          const item = _bind$2[_];
          const _bind$3 = _M0FP310moonbitgis12supercluster3src17collect__polygons(item, out$2);
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          return new _M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE2Ok(undefined);
        }
      }
    }
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(m, "type");
      if (_bind === undefined) {
        break _L$3;
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (_x.$tag === 4) {
          const _String = _x;
          const _x$2 = _String._0;
          switch (_x$2) {
            case "FeatureCollection": {
              _L$4: {
                let features;
                _L$5: {
                  const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(m, "features");
                  if (_bind$2 === undefined) {
                    break _L$4;
                  } else {
                    const _Some$2 = _bind$2;
                    const _x$3 = _Some$2;
                    if (_x$3.$tag === 5) {
                      const _Array = _x$3;
                      const _features = _Array._0;
                      features = _features;
                      break _L$5;
                    } else {
                      break _L$4;
                    }
                  }
                }
                const _bind$2 = features.len;
                const _bind$3 = features.buf;
                let _tmp$3 = 0;
                while (true) {
                  const _ = _tmp$3;
                  if (_ < _bind$2) {
                    const f = _bind$3[_];
                    const _bind$4 = _M0FP310moonbitgis12supercluster3src17collect__polygons(f, out$2);
                    if (_bind$4.$tag === 1) {
                      const _ok = _bind$4;
                      _ok._0;
                    } else {
                      return _bind$4;
                    }
                    _tmp$3 = _ + 1 | 0;
                    continue;
                  } else {
                    return new _M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE2Ok(undefined);
                  }
                }
              }
              return new _M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE3Err(new _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError("FeatureCollection needs a features array"));
            }
            case "Feature": {
              let g;
              _L$5: {
                const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(m, "geometry");
                if (_bind$2 === undefined) {
                  return new _M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE3Err(new _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError("Feature needs a geometry"));
                } else {
                  const _Some$2 = _bind$2;
                  const _g = _Some$2;
                  g = _g;
                  break _L$5;
                }
              }
              _tmp = g;
              continue _L;
            }
            case "Polygon": {
              const _bind$2 = _M0FP310moonbitgis12supercluster3src21parse__polygon__rings(m);
              let _tmp$3;
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _tmp$3 = _ok._0;
              } else {
                return _bind$2;
              }
              return new _M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE2Ok(_M0MPC15array5Array4pushGRP310moonbitgis12supercluster3src7PolygonE(out$2, _tmp$3));
            }
            case "MultiPolygon": {
              _L$6: {
                let polys;
                _L$7: {
                  const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(m, "coordinates");
                  if (_bind$3 === undefined) {
                    break _L$6;
                  } else {
                    const _Some$2 = _bind$3;
                    const _x$3 = _Some$2;
                    if (_x$3.$tag === 5) {
                      const _Array = _x$3;
                      const _polys = _Array._0;
                      polys = _polys;
                      break _L$7;
                    } else {
                      break _L$6;
                    }
                  }
                }
                const _bind$3 = polys.len;
                const _bind$4 = polys.buf;
                let _tmp$4 = 0;
                while (true) {
                  const _ = _tmp$4;
                  if (_ < _bind$3) {
                    const poly = _bind$4[_];
                    const _bind$5 = [];
                    const tmp = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$5, 0, 0), undefined);
                    _M0MPB3Map3setGsRPC14json4JsonE(tmp, "type", _M0MPC14json4Json6string("Polygon"));
                    _M0MPB3Map3setGsRPC14json4JsonE(tmp, "coordinates", poly);
                    const _bind$6 = _M0FP310moonbitgis12supercluster3src21parse__polygon__rings(tmp);
                    let _tmp$5;
                    if (_bind$6.$tag === 1) {
                      const _ok = _bind$6;
                      _tmp$5 = _ok._0;
                    } else {
                      return _bind$6;
                    }
                    _M0MPC15array5Array4pushGRP310moonbitgis12supercluster3src7PolygonE(out$2, _tmp$5);
                    _tmp$4 = _ + 1 | 0;
                    continue;
                  } else {
                    return new _M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE2Ok(undefined);
                  }
                }
              }
              return new _M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE3Err(new _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError("MultiPolygon needs coordinates"));
            }
            default: {
              break _L$3;
            }
          }
        } else {
          break _L$3;
        }
      }
    }
    return new _M0DTPC16result6ResultGuRP310moonbitgis12supercluster3src12PolygonErrorE3Err(new _M0DTPC15error5Error61moonbitgis_2fsupercluster_2fsrc_2ePolygonError_2ePolygonError(err));
  }
}
function _M0FP310moonbitgis12supercluster3src15parse__polygons(json) {
  const result = new _M0TPB5ArrayGRP310moonbitgis12supercluster3src7PolygonE([], 0);
  const _bind = _M0FP310moonbitgis12supercluster3src17collect__polygons(json, result);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonERP310moonbitgis12supercluster3src12PolygonErrorE2Ok(result);
}
function _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi11sc__version() {
  return "moonbitgis/supercluster 0.1.0 (MoonBit JS backend)";
}
function _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi16sc__set__regions(geojson) {
  let r;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(geojson, 0, geojson.length), 1024, false, false);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$2 = _M0FP310moonbitgis12supercluster3src15parse__polygons(_tmp);
      let _tmp$2;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp$2 = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      r = new _M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonERPC15error5ErrorE2Ok(_tmp$2);
      break _L;
    }
    const e = _try_err;
    r = new _M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7PolygonERPC15error5ErrorE3Err(e);
  }
  let polys;
  _L$2: {
    if (r.$tag === 1) {
      const _Ok = r;
      const _polys = _Ok._0;
      polys = _polys;
      break _L$2;
    } else {
      return -1;
    }
  }
  _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi12regions__ref.val = polys;
  return _M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(polys);
}
function _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi16sc__build__index(count, coord_sys) {
  const points = new _M0TPB5ArrayGRP310moonbitgis12supercluster3src10InputPointE([], 0);
  const _bind = 0;
  let _tmp = _bind;
  while (true) {
    const i = _tmp;
    if (i < count) {
      const city = _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi14js__data__city(i);
      const name = city >= 0 && city < _M0MPC15array5Array6lengthGRP310moonbitgis12supercluster3src7PolygonE(_M0FP410moonbitgis12supercluster10web_2ddemo5mbapi6cities) ? _M0MPC15array5Array2atGRP310moonbitgis12supercluster3src7PolygonE(_M0FP410moonbitgis12supercluster10web_2ddemo5mbapi6cities, city) : "未知";
      const _bind$2 = [];
      const props = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 0), undefined);
      _M0MPB3Map3setGsRPC14json4JsonE(props, "name", _M0MPC14json4Json6string(name));
      _M0MPC15array5Array4pushGRP310moonbitgis12supercluster3src7PolygonE(points, _M0MP310moonbitgis12supercluster3src10InputPoint2of(_M0FP410moonbitgis12supercluster10web_2ddemo5mbapi13js__data__lng(i), _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi13js__data__lat(i), _M0MPC14json4Json6object(props)));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const coord_system = coord_sys === 1 ? 1 : 0;
  _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi10coord__ref.val = coord_system;
  const index = _M0MP310moonbitgis12supercluster3src12Supercluster4load(_M0MP310moonbitgis12supercluster3src12Supercluster3new(_M0MP310moonbitgis12supercluster3src7Options3new(undefined, 16, 3, new _M0DTPC16option6OptionGdE4Some(60), _M0DTPC16option6OptionGdE4None__, undefined, -1, undefined, _M0DTPC16option6OptionGOWRPC14json4JsonRPC14json4JsonEuE4None__, coord_system, _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi12regions__ref.val)), points);
  _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi10index__ref.val = index;
  return index.num_points;
}
function _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi11point__name(props) {
  let m;
  _L: {
    if (props.$tag === 6) {
      const _Object = props;
      const _m = _Object._0;
      m = _m;
      break _L;
    } else {
      return "";
    }
  }
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(m, "name");
  if (_bind === undefined) {
    return "";
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 4) {
      const _String = _x;
      const _s = _String._0;
      return _s;
    } else {
      return "";
    }
  }
}
function _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi13render__feats(feats) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, "[");
  const _bind = feats.len;
  const _bind$2 = feats.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const f = _bind$2[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger13write__string(buf, ",");
      }
      _M0IPB13StringBuilderPB6Logger13write__string(buf, "{\"lng\":");
      _M0IPB13StringBuilderPB6Logger13write__string(buf, String(f.lng));
      _M0IPB13StringBuilderPB6Logger13write__string(buf, ",\"lat\":");
      _M0IPB13StringBuilderPB6Logger13write__string(buf, String(f.lat));
      if (f.is_cluster) {
        _M0IPB13StringBuilderPB6Logger13write__string(buf, ",\"cluster\":true,\"id\":");
        _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPC13int3Int18to__string_2einner(f.cluster_id, 10));
        _M0IPB13StringBuilderPB6Logger13write__string(buf, ",\"count\":");
        _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPC13int3Int18to__string_2einner(f.point_count, 10));
        _M0IPB13StringBuilderPB6Logger13write__string(buf, "}");
      } else {
        _M0IPB13StringBuilderPB6Logger13write__string(buf, ",\"cluster\":false,\"name\":\"");
        _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi11point__name(f.properties));
        _M0IPB13StringBuilderPB6Logger13write__string(buf, "\"}");
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger13write__string(buf, "]");
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi12sc__clusters(min_lng, min_lat, max_lng, max_lat, zoom) {
  let index;
  _L: {
    const _bind = _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi10index__ref.val;
    if (_bind === undefined) {
      return "[]";
    } else {
      const _Some = _bind;
      const _index = _Some;
      index = _index;
      break _L;
    }
  }
  return _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi13render__feats(_M0MP310moonbitgis12supercluster3src12Supercluster13get__clusters(index, min_lng, min_lat, max_lng, max_lat, zoom));
}
function _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi24sc__clusters__in__region(region_id, min_lng, min_lat, max_lng, max_lat, zoom) {
  let index;
  _L: {
    const _bind = _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi10index__ref.val;
    if (_bind === undefined) {
      return "[]";
    } else {
      const _Some = _bind;
      const _index = _Some;
      index = _index;
      break _L;
    }
  }
  let r;
  let _try_err;
  _L$2: {
    _L$3: {
      const _bind = _M0MP310moonbitgis12supercluster3src12Supercluster25get__clusters__in__region(index, region_id, min_lng, min_lat, max_lng, max_lat, zoom);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$3;
      }
      r = new _M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERPC15error5ErrorE2Ok(_tmp);
      break _L$2;
    }
    const e = _try_err;
    r = new _M0DTPB6ResultGRPB5ArrayGRP310moonbitgis12supercluster3src7FeatureERPC15error5ErrorE3Err(e);
  }
  let feats;
  _L$3: {
    if (r.$tag === 1) {
      const _Ok = r;
      const _feats = _Ok._0;
      feats = _feats;
      break _L$3;
    } else {
      return "[]";
    }
  }
  return _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi13render__feats(feats);
}
(() => {
  _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi11sc__version();
})();
export { _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi11sc__version as sc_version, _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi16sc__set__regions as sc_set_regions, _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi16sc__build__index as sc_build_index, _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi12sc__clusters as sc_clusters, _M0FP410moonbitgis12supercluster10web_2ddemo5mbapi24sc__clusters__in__region as sc_clusters_in_region }
//# sourceMappingURL=mbapi.js.map
