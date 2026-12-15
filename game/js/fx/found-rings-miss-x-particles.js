// Found rings: fat gold circle + numbered badge on BOTH panels, so
// progress is countable from across the room. Misses leave a red X
// that fades; finds burst gold sparks.
TT.missMarks = [];
TT.drawFoundRings = function (c, p, scene, side) {
  var G = TT.G;
  scene.diffs.forEach(function (d) {
    var x = p.x + d.x * p.w, y = p.y + d.y * p.h, r = d.r * p.w * 0.92;
    if (d.found) {
      c.strokeStyle = '#ffb703'; c.lineWidth = 8;
      TT.circle(c, x, y, r, false);
      c.strokeStyle = '#22303c'; c.lineWidth = 2.5;
      TT.circle(c, x, y, r + 5, false);
      // numbered badge at the ring's top-left
      var bx = x - r * 0.72, by = y - r * 0.72;
      c.fillStyle = '#ffb703'; TT.circle(c, bx, by, 19, true);
      c.strokeStyle = '#22303c'; c.lineWidth = 3.5; TT.circle(c, bx, by, 19, false);
      TT.text(c, String(d.order), bx, by + 1, 24, '#22303c');
    } else if (G.hintSlot === d.slot && G.now < G.hintUntil) {
      var pulse = r * (1 + 0.18 * Math.sin(G.now * 9));
      c.strokeStyle = '#e63946'; c.lineWidth = 6;
      c.setLineDash([12, 9]);
      TT.circle(c, x, y, pulse, false);
      c.setLineDash([]);
    }
  });
};
TT.missMark = function (panel, nx, ny) {
  TT.missMarks.push({ panel: panel, x: nx, y: ny, until: TT.G.now + 1.1 });
  if (TT.missMarks.length > 12) TT.missMarks.shift();
};
TT.drawMissMarks = function (c, p, side) {
  TT.missMarks = TT.missMarks.filter(function (m) { return TT.G.now < m.until; });
  TT.missMarks.forEach(function (m) {
    if (m.panel !== side) return;
    var x = p.x + m.x * p.w, y = p.y + m.y * p.h, s = 22;
    c.strokeStyle = '#e63946'; c.lineWidth = 8; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - s, y - s); c.lineTo(x + s, y + s);
    c.moveTo(x + s, y - s); c.lineTo(x - s, y + s);
    c.stroke();
  });
};
TT.burst = function (diff) {
  TT.PANELS.forEach(function (p) {
    for (var i = 0; i < 14; i++) {
      var a = Math.random() * TT.TAU, v = 60 + Math.random() * 150;
      TT.particles.push({
        x: p.x + diff.x * p.w, y: p.y + diff.y * p.h,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60,
        life: 0.7, color: i % 3 ? '#ffb703' : '#ffffff'
      });
    }
  });
  TT.floaters.push({ text: '+1 CLUE', x: TT.W / 2, y: 120, until: TT.G.now + 1.2 });
};
TT.tickFx = function (dt) {
  TT.particles = TT.particles.filter(function (pt) {
    pt.life -= dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 320 * dt;
    return pt.life > 0;
  });
  TT.floaters = TT.floaters.filter(function (f) { return TT.G.now < f.until; });
};
TT.drawFx = function (c) {
  TT.particles.forEach(function (pt) {
    c.globalAlpha = Math.max(0, pt.life / 0.7);
    c.fillStyle = pt.color;
    TT.circle(c, pt.x, pt.y, 5, true);
  });
  c.globalAlpha = 1;
  TT.floaters.forEach(function (f) {
    TT.pill(c, f.x, f.y, 150, 40, '#22303c');
    TT.text(c, f.text, f.x, f.y + 1, 24, '#ffd23c');
  });
};
