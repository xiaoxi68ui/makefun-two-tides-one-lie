// The twin panels, THEN vs NOW. One giant hero subject fills the
// middle of each panel (about 40% of panel width, 85% of its height);
// the stripe slot is a band across the hero's waist. Found lies get a
// fat gold ring and a numbered badge you can count at thumbnail size.
TT.drawHero = function (c, p, scene, side) {
  var pal = scene.pal, G = TT.G;
  var cx = p.x + 0.50 * p.w, base = p.y + 0.92 * p.h;
  var hw = 0.17 * p.w; // hero half-width
  c.strokeStyle = pal.ink; c.lineWidth = 5; c.lineJoin = 'round';
  function tower(wTop, wBot, yTop, fill) {
    c.fillStyle = fill;
    c.beginPath();
    c.moveTo(cx - wBot, base); c.lineTo(cx - wTop, yTop);
    c.lineTo(cx + wTop, yTop); c.lineTo(cx + wBot, base);
    c.closePath(); c.fill(); c.stroke();
  }
  function roof(y, w, h, fill) {
    c.fillStyle = fill;
    c.beginPath();
    c.moveTo(cx - w, y); c.lineTo(cx, y - h); c.lineTo(cx + w, y);
    c.closePath(); c.fill(); c.stroke();
  }
  var hero = scene.hero;
  if (hero === 'lighthouse') {
    tower(hw * 0.62, hw, p.y + 0.20 * p.h, pal.hero);
    c.fillStyle = pal.accent;
    c.beginPath();
    c.moveTo(cx - hw * 0.86, p.y + 0.52 * p.h); c.lineTo(cx + hw * 0.86, p.y + 0.52 * p.h);
    c.lineTo(cx + hw * 0.93, p.y + 0.62 * p.h); c.lineTo(cx - hw * 0.93, p.y + 0.62 * p.h);
    c.closePath(); c.fill();
    c.fillStyle = '#ffd23c'; c.strokeStyle = pal.ink;
    TT.rr(c, cx - hw * 0.5, p.y + 0.115 * p.h, hw, 0.085 * p.h, 6); c.fill(); c.stroke();
    roof(p.y + 0.115 * p.h, hw * 0.72, 0.055 * p.h, pal.roof);
    c.fillStyle = 'rgba(255,210,60,0.30)';
    c.beginPath();
    c.moveTo(cx + hw * 0.5, p.y + 0.15 * p.h);
    c.lineTo(p.x + p.w * 0.98, p.y + 0.06 * p.h);
    c.lineTo(p.x + p.w * 0.98, p.y + 0.30 * p.h);
    c.closePath(); c.fill();
  } else if (hero === 'bell') {
    tower(hw * 0.8, hw * 1.05, p.y + 0.16 * p.h, pal.hero);
    roof(p.y + 0.16 * p.h, hw * 1.05, 0.09 * p.h, pal.roof);
    c.fillStyle = '#141c44';
    TT.rr(c, cx - hw * 0.62, p.y + 0.34 * p.h, hw * 1.24, 0.26 * p.h, 40); c.fill(); c.stroke();
    var swing = Math.sin(G.now * 1.6) * 0.06;
    c.save(); c.translate(cx, p.y + 0.36 * p.h); c.rotate(swing);
    c.fillStyle = '#ffc93c';
    c.beginPath();
    c.moveTo(-hw * 0.42, 0.20 * p.h);
    c.quadraticCurveTo(-hw * 0.42, 0.02 * p.h, 0, 0);
    c.quadraticCurveTo(hw * 0.42, 0.02 * p.h, hw * 0.42, 0.20 * p.h);
    c.lineTo(hw * 0.55, 0.24 * p.h); c.lineTo(-hw * 0.55, 0.24 * p.h);
    c.closePath(); c.fill(); c.stroke();
    c.fillStyle = pal.ink; TT.circle(c, 0, 0.27 * p.h, 10, true);
    c.restore();
  } else if (hero === 'clock') {
    tower(hw * 0.78, hw * 1.02, p.y + 0.18 * p.h, pal.hero);
    roof(p.y + 0.18 * p.h, hw * 1.0, 0.11 * p.h, pal.roof);
    c.fillStyle = pal.accent;
    TT.rr(c, cx - hw * 0.55, p.y + 0.76 * p.h, hw * 1.1, 0.16 * p.h, 8); c.fill(); c.stroke();
  } else if (hero === 'windmill') {
    tower(hw * 0.55, hw * 1.05, p.y + 0.24 * p.h, pal.hero);
    roof(p.y + 0.24 * p.h, hw * 0.8, 0.10 * p.h, pal.roof);
    var a0 = G.now * 0.35;
    c.strokeStyle = pal.ink; c.lineWidth = 7; c.lineCap = 'round';
    for (var i = 0; i < 4; i++) {
      var a = a0 + i * Math.PI / 2;
      var ex = cx + Math.cos(a) * hw * 1.55, ey = p.y + 0.30 * p.h + Math.sin(a) * hw * 1.55;
      c.beginPath(); c.moveTo(cx, p.y + 0.30 * p.h); c.lineTo(ex, ey); c.stroke();
      c.fillStyle = '#ffffff'; c.lineWidth = 3.5;
      c.beginPath();
      c.moveTo(ex, ey);
      c.lineTo(ex + Math.cos(a + 1.2) * hw * 0.55, ey + Math.sin(a + 1.2) * hw * 0.55);
      c.lineTo(cx + Math.cos(a) * hw * 0.7, p.y + 0.30 * p.h + Math.sin(a) * hw * 0.7);
      c.closePath(); c.fill(); c.stroke();
      c.lineWidth = 7;
    }
    c.fillStyle = pal.accent; TT.circle(c, cx, p.y + 0.30 * p.h, 13, true);
    c.strokeStyle = pal.ink; c.lineWidth = 4; TT.circle(c, cx, p.y + 0.30 * p.h, 13, false);
  } else if (hero === 'wheel') {
    var wy = p.y + 0.44 * p.h, wr = 0.30 * p.h;
    c.strokeStyle = pal.ink; c.lineWidth = 8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx - hw, base); c.lineTo(cx, wy); c.lineTo(cx + hw, base); c.stroke();
    c.lineWidth = 6; TT.circle(c, cx, wy, wr, false);
    TT.circle(c, cx, wy, wr * 0.72, false);
    for (var j = 0; j < 8; j++) {
      var ang = G.now * 0.12 + j * TT.TAU / 8;
      var gx = cx + Math.cos(ang) * wr, gy = wy + Math.sin(ang) * wr;
      c.lineWidth = 4;
      c.beginPath(); c.moveTo(cx, wy); c.lineTo(gx, gy); c.stroke();
      c.fillStyle = j % 2 ? pal.accent : '#ffd23c';
      TT.rr(c, gx - 17, gy - 6, 34, 30, 8); c.fill(); c.stroke();
    }
    c.fillStyle = pal.accent; TT.circle(c, cx, wy, 16, true);
    c.strokeStyle = pal.ink; c.lineWidth = 4; TT.circle(c, cx, wy, 16, false);
  } else if (hero === 'pagoda') {
    var tiers = [[1.15, 0.78], [0.95, 0.56], [0.75, 0.36]];
    tiers.forEach(function (t, i) {
      var w = hw * t[0], yBase = p.y + t[1] * p.h + 0.14 * p.h;
      c.fillStyle = pal.hero;
      TT.rr(c, cx - w * 0.72, yBase - 0.14 * p.h, w * 1.44, 0.14 * p.h, 4); c.fill(); c.stroke();
      roof(yBase - 0.14 * p.h, w, 0.075 * p.h, i === 1 ? pal.accent : pal.roof);
    });
    c.fillStyle = pal.hero;
    TT.rr(c, cx - hw * 0.8, base - 0.10 * p.h, hw * 1.6, 0.10 * p.h, 4); c.fill(); c.stroke();
  } else if (hero === 'whale') {
    var bob = Math.sin(G.now * 1.1) * 6;
    c.fillStyle = pal.hero;
    c.beginPath();
    c.ellipse(cx, p.y + 0.58 * p.h + bob, hw * 1.85, 0.20 * p.h, -0.06, 0, TT.TAU);
    c.fill(); c.stroke();
    c.beginPath(); // tail
    c.moveTo(cx + hw * 1.7, p.y + 0.52 * p.h + bob);
    c.lineTo(cx + hw * 2.35, p.y + 0.34 * p.h + bob);
    c.lineTo(cx + hw * 2.15, p.y + 0.56 * p.h + bob);
    c.lineTo(cx + hw * 2.4, p.y + 0.72 * p.h + bob);
    c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.ellipse(cx - hw * 0.3, p.y + 0.68 * p.h + bob, hw * 1.25, 0.10 * p.h, -0.04, 0, Math.PI); c.fill();
    c.fillStyle = pal.ink; TT.circle(c, cx - hw * 1.25, p.y + 0.54 * p.h + bob, 9, true);
    c.strokeStyle = '#bfe8ff'; c.lineWidth = 6; c.lineCap = 'round';
    for (var s = -1; s <= 1; s++) {
      c.beginPath();
      c.moveTo(cx - hw * 0.7, p.y + 0.40 * p.h + bob);
      c.quadraticCurveTo(cx - hw * 0.7 + s * 34, p.y + 0.24 * p.h + bob,
                         cx - hw * 0.7 + s * 58, p.y + 0.30 * p.h + bob);
      c.stroke();
    }
  } else if (hero === 'spire') {
    tower(hw * 0.95, hw * 1.15, p.y + 0.34 * p.h, pal.hero);
    tower(hw * 0.42, hw * 0.6, p.y + 0.16 * p.h, pal.hero);
    roof(p.y + 0.16 * p.h, hw * 0.62, 0.10 * p.h, pal.roof);
    c.fillStyle = pal.accent;
    TT.rr(c, cx - hw * 0.34, base - 0.20 * p.h, hw * 0.68, 0.20 * p.h, 26); c.fill(); c.stroke();
    [-0.72, 0.72].forEach(function (o) {
      c.fillStyle = '#ffd98a';
      TT.rr(c, cx + o * hw - 13, p.y + 0.52 * p.h, 26, 64, 12); c.fill(); c.stroke();
    });
  } else { // ship
    c.fillStyle = pal.roof;
    c.beginPath();
    c.moveTo(cx - hw * 1.7, base - 0.10 * p.h); c.lineTo(cx + hw * 1.7, base - 0.10 * p.h);
    c.lineTo(cx + hw * 1.25, base); c.lineTo(cx - hw * 1.25, base);
    c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = pal.ink; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx, base - 0.10 * p.h); c.lineTo(cx, p.y + 0.14 * p.h); c.stroke();
    c.fillStyle = pal.hero; c.lineWidth = 4;
    c.beginPath();
    c.moveTo(cx + 6, p.y + 0.16 * p.h); c.lineTo(cx + hw * 1.35, base - 0.16 * p.h);
    c.lineTo(cx + 6, base - 0.16 * p.h); c.closePath(); c.fill(); c.stroke();
    c.beginPath();
    c.moveTo(cx - 6, p.y + 0.24 * p.h); c.lineTo(cx - hw * 1.1, base - 0.16 * p.h);
    c.lineTo(cx - 6, base - 0.16 * p.h); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = pal.accent;
    for (var q = 0; q < 4; q++) TT.circle(c, cx - hw + q * hw * 0.66, base - 0.055 * p.h, 9, true);
  }
  // stripe slot: a band across the hero's waist
  var fx = TT.varFx(TT.kindOf(scene, side, 'stripe'));
  if (!fx.skip && hero !== 'whale' && hero !== 'wheel') {
    var sy = p.y + 0.66 * p.h, sh = 0.045 * p.h * fx.scale;
    c.fillStyle = fx.swap ? '#2a9d8f' : (fx.dark ? '#5a6b7a' : pal.accent);
    c.strokeStyle = pal.ink; c.lineWidth = 3.5;
    TT.rr(c, cx - hw * 0.80 + fx.dx * p.w, sy - sh / 2, hw * 1.60, sh, 6);
    c.fill(); c.stroke();
    if (fx.extra) { TT.rr(c, cx - hw * 0.80, sy + sh, hw * 1.60, sh * 0.7, 6); c.fill(); c.stroke(); }
    if (fx.symbol) TT.text(c, '* * *', cx, sy + 1, 22, '#ffffff');
  }
};
TT.drawPanel = function (c, p, scene, side) {
  c.save();
  TT.rr(c, p.x, p.y, p.w, p.h, 18); c.clip();
  TT.drawSky(c, p, scene, side);
  // sea band behind the street
  c.fillStyle = scene.pal.sea;
  c.fillRect(p.x, p.y + 0.80 * p.h, p.w, 0.12 * p.h);
  TT.drawHero(c, p, scene, side);
  TT.drawFlagAndClock(c, p, scene, side);
  TT.drawHouses(c, p, scene, side);
  TT.drawLamp(c, p, scene, side);
  TT.drawStreet(c, p, scene, side);
  TT.drawCat(c, p, scene, side);
  TT.drawFlood(c, p, scene, side);
  TT.drawBoat(c, p, scene, side);
  TT.drawFoundRings(c, p, scene, side);
  TT.drawMissMarks(c, p, side);
  c.restore();
  c.strokeStyle = '#22303c'; c.lineWidth = 5;
  TT.rr(c, p.x, p.y, p.w, p.h, 18); c.stroke();
};
