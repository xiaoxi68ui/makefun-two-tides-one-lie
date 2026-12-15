// TWO TIDES, ONE LIE - shared namespace, seeded RNG, small math helpers.
// Classic script (file:// safe). Every other file hangs one job off TT.
var TT = (typeof TT !== 'undefined' && TT) || {};
TT.PW = 1000;          // panel-space width  (both panels share it)
TT.PH = 760;           // panel-space height
TT.CW = 1280;          // canvas internal width
TT.CH = 720;           // canvas internal height
TT.MAX_TIDE = 6;       // six streets; tide reaching 6 drowns the scene
TT.DIFFS_PER_SCENE = 8;
TT.SCENE_COUNT = 36;

TT.clamp = function (v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); };
TT.lerp = function (a, b, t) { return a + (b - a) * t; };
TT.dist2 = function (ax, ay, bx, by) { var dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; };

// mulberry32: tiny deterministic RNG so every scene replays identically.
TT.rng = function (seed) {
  var a = (seed >>> 0) || 1;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
TT.hashStr = function (s) {
  var h = 2166136261;
  for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
};
TT.shuffle = function (arr, rand) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(rand() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
};
TT.pick = function (arr, rand) { return arr[Math.floor(rand() * arr.length)]; };
TT.fmtTime = function (sec) {
  sec = Math.max(0, Math.ceil(sec));
  var m = Math.floor(sec / 60), s = sec % 60;
  return m + ':' + (s < 10 ? '0' : '') + s;
};
TT.cloneObj = function (o) {
  if (!o) return null;
  var c = {}, k;
  for (k in o) if (Object.prototype.hasOwnProperty.call(o, k)) c[k] = o[k];
  return c;
};
// Street index 0 (harbor floor) .. 5 (rooftops). Lower street = floods first.
TT.streetOf = function (y) {
  return TT.clamp(Math.floor((TT.PH - y) / (TT.PH / TT.MAX_TIDE)), 0, TT.MAX_TIDE - 1);
};
TT.floodY = function (tide) { return TT.PH - tide * (TT.PH / TT.MAX_TIDE); };
