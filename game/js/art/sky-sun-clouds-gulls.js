// Sky layer: gradient, giant sun, one fat cloud, gulls, one star.
// Each is a difference slot, drawn big enough to judge at 320px.
TT.varFx = function (kind) {
  return {
    skip: kind === 'missing',
    swap: kind === 'colour',
    scale: kind === 'size' ? 1.4 : 1,
    dx: kind === 'moved' ? 0.055 : 0,
    flip: kind === 'flipped' ? -1 : 1,
    extra: kind === 'count',
    dark: kind === 'lit',
    symbol: kind === 'symbol'
  };
};
TT.kindOf = function (scene, side, slot) {
  return side === 1 ? (scene.variant[slot] || null) : null;
};
TT.drawSky = function (c, p, scene, side) {
  var pal = scene.pal;
  var g = c.createLinearGradient(0, p.y, 0, p.y + p.h);
  g.addColorStop(0, pal.sky1); g.addColorStop(0.62, pal.sky2); g.addColorStop(1, pal.sea);
  c.fillStyle = g; c.fillRect(p.x, p.y, p.w, p.h);
  // sun
  var fx = TT.varFx(TT.kindOf(scene, side, 'sun'));
  if (!fx.skip) {
    var sx = p.x + (0.16 + fx.dx) * p.w, sy = p.y + 0.18 * p.h, sr = 0.062 * p.w * fx.scale;
    c.strokeStyle = fx.swap ? '#8e44ad' : '#ffb703'; c.lineWidth = 7; c.lineCap = 'round';
    if (!fx.dark && !scene.night) for (var i = 0; i < 8; i++) {
      var a = i * TT.TAU / 8 + 0.2;
      c.beginPath();
      c.moveTo(sx + Math.cos(a) * sr * 1.25, sy + Math.sin(a) * sr * 1.25);
      c.lineTo(sx + Math.cos(a) * sr * 1.65, sy + Math.sin(a) * sr * 1.65);
      c.stroke();
    }
    c.fillStyle = fx.swap ? '#c77dff' : (fx.dark ? '#e8dcc0' : '#ffd23c');
    TT.circle(c, sx, sy, sr, true);
    c.strokeStyle = pal.ink; c.lineWidth = 4; TT.circle(c, sx, sy, sr, false);
    if (scene.night && !fx.swap) { // the sun slot is a crescent moon at night
      c.fillStyle = pal.sky1;
      TT.circle(c, sx + sr * 0.45, sy - sr * 0.25, sr * 0.82, true);
    }
    if (fx.symbol) { // smiling sun
      c.fillStyle = pal.ink;
      TT.circle(c, sx - sr * 0.35, sy - sr * 0.15, 4, true);
      TT.circle(c, sx + sr * 0.35, sy - sr * 0.15, 4, true);
      c.beginPath(); c.arc(sx, sy + sr * 0.1, sr * 0.45, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    }
    if (fx.extra) { c.fillStyle = '#ffd23c'; TT.circle(c, sx + sr * 2.1, sy + sr * 0.6, sr * 0.55, true); }
  }
  // cloud
  fx = TT.varFx(TT.kindOf(scene, side, 'cloud'));
  if (!fx.skip) {
    var cx = p.x + (0.84 + fx.dx) * p.w, cy = p.y + 0.14 * p.h, cs = 0.05 * p.w * fx.scale;
    c.fillStyle = fx.swap ? '#ffb3c6' : (fx.dark ? '#9aa7b8' : '#ffffff');
    [[0, 0, 1], [-0.9, 0.25, 0.7], [0.9, 0.25, 0.75], [0.2, -0.45, 0.7]].forEach(function (b) {
      TT.circle(c, cx + b[0] * cs * fx.flip, cy + b[1] * cs, b[2] * cs, true);
    });
    if (fx.extra) TT.circle(c, cx - cs * 2.2, cy + cs * 0.9, cs * 0.6, true);
    if (fx.symbol) TT.text(c, '!', cx, cy, 30, pal.accent);
  }
  // gulls: three bold arcs, count is the classic lie
  fx = TT.varFx(TT.kindOf(scene, side, 'gulls'));
  if (!fx.skip) {
    var gx = p.x + (0.33 + fx.dx) * p.w, gy = p.y + 0.11 * p.h;
    c.strokeStyle = fx.swap ? pal.accent : pal.ink; c.lineWidth = 5; c.lineCap = 'round';
    var n = fx.extra ? 5 : 3;
    for (var j = 0; j < n; j++) {
      var ox = (j - (n - 1) / 2) * 44 * fx.flip, oy = (j % 2) * 16;
      c.beginPath();
      c.arc(gx + ox - 13, gy + oy, 14, Math.PI * 1.15, Math.PI * 1.95);
      c.arc(gx + ox + 13, gy + oy, 14, Math.PI * 1.05, Math.PI * 1.85);
      c.stroke();
    }
  }
  // star
  fx = TT.varFx(TT.kindOf(scene, side, 'star'));
  if (!fx.skip) {
    var tx = p.x + (0.69 + fx.dx) * p.w, ty = p.y + 0.10 * p.h, tr = 0.032 * p.w * fx.scale;
    c.fillStyle = fx.swap ? '#4cc9f0' : (fx.dark ? '#8d99ae' : '#fff3b0');
    c.strokeStyle = pal.ink; c.lineWidth = 3;
    c.beginPath();
    for (var k = 0; k < 10; k++) {
      var ang = -Math.PI / 2 + k * Math.PI / 5, rad = k % 2 ? tr * 0.45 : tr;
      var px = tx + Math.cos(ang) * rad, py = ty + Math.sin(ang) * rad;
      if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); c.fill(); c.stroke();
    if (fx.extra) TT.text(c, '*', tx + tr * 1.8, ty + 6, 34, '#fff3b0');
  }
};
