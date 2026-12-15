// Two Tides, One Lie — core constants, seeded RNG, canvas helpers.
// Layout rule learned from the field: the twin pictures own the frame.
// Panels are 612x508 each on a 1280x720 stage: about 67% of all pixels,
// one top signal row, one bottom numeric line, one tool row. Nothing
// else is allowed to sit on top of the pictures.
var TT = {
  W: 1280, H: 720,
  PANELS: [
    { x: 14, y: 60, w: 612, h: 512 },
    { x: 654, y: 60, w: 612, h: 512 }
  ],
  TOP_H: 52, BOTTOM_Y: 580,
  buttons: [], particles: [], floaters: [],
  clamp: function (v, a, b) { return v < a ? a : v > b ? b : v; },
  lerp: function (a, b, t) { return a + (b - a) * t; },
  TAU: Math.PI * 2,
  // mulberry32: same seed, same scene, on every machine and in tests.
  rng: function (seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  },
  shuffle: function (arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  },
  rr: function (c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  },
  circle: function (c, x, y, r, fill) {
    c.beginPath(); c.arc(x, y, r, 0, TT.TAU);
    if (fill) c.fill(); else c.stroke();
  },
  text: function (c, s, x, y, size, color, align, weight) {
    c.fillStyle = color;
    c.font = (weight || 800) + ' ' + size + 'px "Trebuchet MS", Verdana, sans-serif';
    c.textAlign = align || 'center';
    c.textBaseline = 'middle';
    c.fillText(s, x, y);
  },
  pill: function (c, x, y, w, h, fill) {
    c.fillStyle = fill;
    TT.rr(c, x - w / 2, y - h / 2, w, h, h / 2);
    c.fill();
  },
  panelAreaShare: function () {
    var p = TT.PANELS[0];
    return (2 * p.w * p.h) / (TT.W * TT.H);
  },
  fmtClock: function (sec) {
    sec = Math.max(0, Math.ceil(sec));
    return Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2);
  }
};
if (typeof module !== 'undefined') module.exports = TT;
