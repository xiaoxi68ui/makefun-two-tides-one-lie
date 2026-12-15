// Boats: hull, mast, sail side (flip), flag variant (sign change) and a
// porthole row. The sail flip is the loudest difference on the water.
TT.drawBoat = function (ctx, o, t) {
  var w = o.w, h = o.h;
  var bob = Math.sin(t * 1.6 + o.x * 0.01) * 4;
  var y = o.y + bob, dir = o.flip ? -1 : 1;
  // sail behind mast
  TT.art.poly(ctx, [
    [o.x, y - h * 0.78],
    [o.x, y + h * 0.08],
    [o.x + dir * w * 0.38, y + h * 0.08]
  ], '#ffffff', TT.INK);
  TT.art.poly(ctx, [
    [o.x, y - h * 0.6],
    [o.x, y + h * 0.08],
    [o.x - dir * w * 0.24, y + h * 0.08]
  ], o.c, TT.INK);
  // mast + flag variant
  ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(o.x, y - h * 0.86); ctx.lineTo(o.x, y + h * 0.2); ctx.stroke();
  var flagColors = ['#e63946', '#ffd166', '#06d6a0'];
  if (o.v % 3 === 2) {
    TT.art.poly(ctx, [[o.x, y - h * 0.86], [o.x + dir * 52, y - h * 0.74], [o.x, y - h * 0.62]], flagColors[o.v % 3], TT.INK);
  } else {
    ctx.fillStyle = flagColors[o.v % 3]; ctx.strokeStyle = TT.INK; ctx.lineWidth = 4;
    var fx = dir > 0 ? o.x : o.x - 52;
    ctx.fillRect(fx, y - h * 0.86, 52, 30); ctx.strokeRect(fx, y - h * 0.86, 52, 30);
    if (o.v % 3 === 1) { ctx.fillStyle = '#ffffff'; ctx.fillRect(fx, y - h * 0.86 + 10, 52, 10); }
  }
  // hull
  TT.art.poly(ctx, [
    [o.x - w / 2, y + h * 0.12], [o.x + w / 2, y + h * 0.12],
    [o.x + w * 0.36, y + h * 0.48], [o.x - w * 0.36, y + h * 0.48]
  ], o.c, TT.INK);
  ctx.fillStyle = '#fff7e6';
  ctx.fillRect(o.x - w / 2, y + h * 0.12, w, 14);
  ctx.strokeStyle = TT.INK; ctx.lineWidth = 4;
  ctx.strokeRect(o.x - w / 2, y + h * 0.12, w, 14);
  for (var i = -1; i <= 1; i++) TT.art.circle(ctx, o.x + i * w * 0.22, y + h * 0.32, 11, '#ffd166', TT.INK);
  // wake
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(o.x - w * 0.55, y + h * 0.56);
  ctx.quadraticCurveTo(o.x, y + h * 0.66, o.x + w * 0.55, y + h * 0.56);
  ctx.stroke();
};
