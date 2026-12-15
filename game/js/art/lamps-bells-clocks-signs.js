// Harbor lamp, hero flag and hero clock: the three slots that ride on
// or beside the giant subject, so the eye lands on them first.
TT.drawLamp = function (c, p, scene, side) {
  var pal = scene.pal;
  var fx = TT.varFx(TT.kindOf(scene, side, 'lamp'));
  var lx = p.x + (0.23 + fx.dx) * p.w, topY = p.y + 0.40 * p.h, groundY = p.y + 0.92 * p.h;
  c.strokeStyle = pal.ink; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(lx, groundY); c.lineTo(lx, topY + 30); c.stroke();
  if (!fx.skip) {
    var lr = 0.034 * p.w * fx.scale, ly = p.y + 0.47 * p.h;
    if (!fx.dark) {
      var g = c.createRadialGradient(lx, ly, 4, lx, ly, lr * 3.2);
      g.addColorStop(0, 'rgba(255,210,60,0.55)');
      g.addColorStop(1, 'rgba(255,210,60,0)');
      c.fillStyle = g; TT.circle(c, lx, ly, lr * 3.2, true);
    }
    c.fillStyle = fx.swap ? '#4cc9f0' : (fx.dark ? '#5a6b7a' : '#ffd23c');
    c.strokeStyle = pal.ink; c.lineWidth = 4;
    TT.circle(c, lx, ly, lr, true); TT.circle(c, lx, ly, lr, false);
    c.fillStyle = pal.roof;
    c.beginPath();
    c.moveTo(lx - lr * 1.3, ly - lr * 0.8); c.lineTo(lx, ly - lr * 1.9); c.lineTo(lx + lr * 1.3, ly - lr * 0.8);
    c.closePath(); c.fill(); c.stroke();
    if (fx.symbol) TT.text(c, '!', lx, ly + 1, 26, pal.ink);
    if (fx.extra) { c.fillStyle = '#ffd23c'; TT.circle(c, lx + lr * 2.2, ly + lr, lr * 0.6, true); }
  }
};
TT.drawFlagAndClock = function (c, p, scene, side) {
  var pal = scene.pal;
  // flag on the hero's peak
  var fx = TT.varFx(TT.kindOf(scene, side, 'flag'));
  var fxX = p.x + 0.50 * p.w, fy = p.y + 0.07 * p.h;
  c.strokeStyle = pal.ink; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(fxX, fy + 44); c.lineTo(fxX, fy - 26); c.stroke();
  if (!fx.skip) {
    var fw = 0.085 * p.w * fx.scale, fh = 34 * fx.scale;
    c.fillStyle = fx.swap ? '#2a9d8f' : pal.accent;
    c.strokeStyle = pal.ink; c.lineWidth = 3.5;
    c.beginPath();
    c.moveTo(fxX, fy - 26);
    c.lineTo(fxX + fw * fx.flip, fy - 26 + fh * 0.32);
    c.lineTo(fxX, fy - 26 + fh);
    c.closePath(); c.fill(); c.stroke();
    if (fx.symbol) TT.text(c, '*', fxX + fw * 0.3 * fx.flip, fy - 26 + fh * 0.36, 22, '#ffffff');
    if (fx.extra) TT.text(c, '*', fxX - fw * 0.5, fy, 26, '#ffd23c');
  }
  // clock / rose window at the hero's heart
  fx = TT.varFx(TT.kindOf(scene, side, 'clock'));
  if (!fx.skip) {
    var cx = p.x + (0.50 + fx.dx) * p.w, cy = p.y + 0.36 * p.h, cr = 0.052 * p.w * fx.scale;
    c.fillStyle = fx.dark ? '#33566e' : '#ffffff';
    c.strokeStyle = pal.ink; c.lineWidth = 6;
    TT.circle(c, cx, cy, cr, true); TT.circle(c, cx, cy, cr, false);
    c.strokeStyle = fx.swap ? '#8e44ad' : pal.accent; c.lineWidth = 6; c.lineCap = 'round';
    var hAng = fx.flip > 0 ? -0.6 : 2.2, mAng = fx.symbol ? 2.8 : 0.9;
    c.beginPath();
    c.moveTo(cx, cy); c.lineTo(cx + Math.cos(hAng) * cr * 0.55, cy + Math.sin(hAng) * cr * 0.55);
    c.moveTo(cx, cy); c.lineTo(cx + Math.cos(mAng) * cr * 0.82, cy + Math.sin(mAng) * cr * 0.82);
    c.stroke();
    c.fillStyle = pal.ink; TT.circle(c, cx, cy, 5, true);
    if (fx.extra) TT.text(c, '12', cx, cy - cr - 14, 22, pal.ink);
  }
};
