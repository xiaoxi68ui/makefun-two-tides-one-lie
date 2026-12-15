// Street furniture: barrels, crates and the anchor sign. Big shapes,
// thick outlines, one slot each.
TT.drawStreet = function (c, p, scene, side) {
  var pal = scene.pal, groundY = p.y + 0.92 * p.h;
  // barrels
  var fx = TT.varFx(TT.kindOf(scene, side, 'barrel'));
  if (!fx.skip) {
    var bx = p.x + (0.35 + fx.dx) * p.w, bw = 0.045 * p.w * fx.scale, bh = 0.11 * p.h;
    var n = fx.extra ? 3 : 2;
    for (var i = 0; i < n; i++) {
      var x = bx + (i - (n - 1) / 2) * (bw + 6);
      c.fillStyle = fx.swap ? '#2a9d8f' : '#a9713f';
      c.strokeStyle = pal.ink; c.lineWidth = 4;
      TT.rr(c, x - bw / 2, groundY - bh, bw, bh, 10); c.fill(); c.stroke();
      c.beginPath();
      c.moveTo(x - bw / 2, groundY - bh * 0.68); c.lineTo(x + bw / 2, groundY - bh * 0.68);
      c.moveTo(x - bw / 2, groundY - bh * 0.32); c.lineTo(x + bw / 2, groundY - bh * 0.32);
      c.stroke();
    }
    if (fx.symbol) TT.text(c, 'RUM', bx, groundY - bh / 2, 17, '#ffffff');
  }
  // crates
  fx = TT.varFx(TT.kindOf(scene, side, 'crate'));
  if (!fx.skip) {
    var cx = p.x + (0.70 + fx.dx) * p.w, cs = 0.052 * p.w * fx.scale;
    function crate(x, y, s) {
      c.fillStyle = fx.swap ? '#e9c46a' : '#c98d4b';
      c.strokeStyle = pal.ink; c.lineWidth = 4;
      TT.rr(c, x - s / 2, y - s, s, s, 4); c.fill(); c.stroke();
      c.beginPath();
      c.moveTo(x - s / 2, y - s); c.lineTo(x + s / 2, y);
      c.moveTo(x + s / 2, y - s); c.lineTo(x - s / 2, y);
      c.stroke();
    }
    crate(cx - cs * 0.55, groundY, cs);
    crate(cx + cs * 0.55, groundY, cs);
    crate(cx, groundY - cs, cs * 0.9);
    if (fx.extra) crate(cx, groundY - cs * 1.9, cs * 0.8);
    if (fx.symbol) TT.text(c, 'FISH', cx, groundY - cs * 1.45, 16, pal.ink);
  }
  // anchor sign hanging right of the hero
  fx = TT.varFx(TT.kindOf(scene, side, 'anchor'));
  if (!fx.skip) {
    var ax = p.x + (0.76 + fx.dx) * p.w, ay = p.y + 0.38 * p.h, as = 0.038 * p.w * fx.scale;
    c.strokeStyle = pal.ink; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(ax, ay - as * 1.7); c.lineTo(ax, ay - as * 0.9); c.stroke();
    c.fillStyle = fx.swap ? '#ffd23c' : pal.hero;
    TT.circle(c, ax, ay, as * 1.25, true);
    c.lineWidth = 4; TT.circle(c, ax, ay, as * 1.25, false);
    c.strokeStyle = fx.dark ? '#8d99ae' : pal.accent; c.lineWidth = 6;
    if (fx.symbol) {
      TT.text(c, '?', ax, ay + 2, 40, pal.accent);
    } else {
      c.beginPath();
      c.moveTo(ax, ay - as * 0.75); c.lineTo(ax, ay + as * 0.75);
      c.moveTo(ax - as * 0.5, ay - as * 0.35); c.lineTo(ax + as * 0.5, ay - as * 0.35);
      c.stroke();
      c.beginPath(); c.arc(ax, ay + as * 0.25, as * 0.62, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    }
    if (fx.extra) TT.text(c, '*', ax + as * 1.5, ay - as, 28, '#ffd23c');
  }
};
