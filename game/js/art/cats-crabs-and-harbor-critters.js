// The harbor cat: one big black silhouette on the street. Missing,
// recoloured, flipped, doubled — every lie reads at thumbnail size.
TT.drawCat = function (c, p, scene, side) {
  var pal = scene.pal;
  var fx = TT.varFx(TT.kindOf(scene, side, 'cat'));
  if (fx.skip) return;
  function cat(cx, cy, s, flip, color) {
    c.fillStyle = color; c.strokeStyle = pal.ink; c.lineWidth = 3.5;
    // body
    c.beginPath(); c.ellipse(cx, cy, 34 * s, 22 * s, 0, 0, TT.TAU); c.fill(); c.stroke();
    // head
    TT.circle(c, cx + 30 * s * flip, cy - 18 * s, 17 * s, true);
    TT.circle(c, cx + 30 * s * flip, cy - 18 * s, 17 * s, false);
    // ears
    c.beginPath();
    c.moveTo(cx + 18 * s * flip, cy - 30 * s); c.lineTo(cx + 22 * s * flip, cy - 46 * s); c.lineTo(cx + 30 * s * flip, cy - 32 * s);
    c.moveTo(cx + 34 * s * flip, cy - 32 * s); c.lineTo(cx + 42 * s * flip, cy - 46 * s); c.lineTo(cx + 45 * s * flip, cy - 28 * s);
    c.fill(); c.stroke();
    // tail
    c.strokeStyle = color; c.lineWidth = 9 * s; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - 32 * s * flip, cy - 6 * s);
    c.quadraticCurveTo(cx - 52 * s * flip, cy - 34 * s, cx - 40 * s * flip, cy - 52 * s);
    c.stroke();
    // eye
    c.fillStyle = '#ffd23c';
    TT.circle(c, cx + 35 * s * flip, cy - 20 * s, 3.5 * s, true);
  }
  var cx = p.x + (0.28 + fx.dx) * p.w, cy = p.y + 0.90 * p.h;
  cat(cx, cy, fx.scale, fx.flip, fx.swap ? '#e4572e' : (fx.dark ? '#5a6b7a' : '#22303c'));
  if (fx.extra) cat(cx + 86, cy + 6, 0.7, -fx.flip, '#22303c');
  if (fx.symbol) TT.text(c, 'z z', cx + 52, cy - 58, 24, pal.ink);
};
