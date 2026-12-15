// Street furniture: glowing lamps, the harbor bell and word signs whose
// text swap is a headline difference.
TT.drawLamp = function (ctx, o, t) {
  var h = o.h;
  ctx.strokeStyle = TT.INK; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(o.x, o.y + h / 2); ctx.lineTo(o.x, o.y - h / 2 + 26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(o.x - 22, o.y + h / 2); ctx.lineTo(o.x + 22, o.y + h / 2); ctx.stroke();
  var glow = 0.75 + Math.sin(t * 3 + o.x) * 0.12;
  TT.art.circle(ctx, o.x, o.y - h / 2 + 8, 40 * glow, 'rgba(255,209,102,0.4)', null);
  TT.art.circle(ctx, o.x, o.y - h / 2 + 8, 24, o.c, TT.INK);
  TT.art.poly(ctx, [[o.x - 30, o.y - h / 2 - 8], [o.x, o.y - h / 2 - 34], [o.x + 30, o.y - h / 2 - 8]], TT.INK, TT.INK);
};
TT.drawBell = function (ctx, o, t) {
  var w = o.w, h = o.h, swing = Math.sin(t * 1.8) * 0.06;
  ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(o.x - w * 0.62, o.y + h / 2); ctx.lineTo(o.x - w * 0.62, o.y - h / 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(o.x + w * 0.62, o.y + h / 2); ctx.lineTo(o.x + w * 0.62, o.y - h / 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(o.x - w * 0.72, o.y - h / 2); ctx.lineTo(o.x + w * 0.72, o.y - h / 2); ctx.stroke();
  ctx.save();
  ctx.translate(o.x, o.y - h / 2 + 6);
  ctx.rotate(swing);
  ctx.fillStyle = o.c; ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-w * 0.16, 0);
  ctx.quadraticCurveTo(-w * 0.42, h * 0.3, -w * 0.46, h * 0.62);
  ctx.lineTo(w * 0.46, h * 0.62);
  ctx.quadraticCurveTo(w * 0.42, h * 0.3, w * 0.16, 0);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillRect(-w * 0.5, h * 0.6, w, 14); ctx.strokeRect(-w * 0.5, h * 0.6, w, 14);
  TT.art.circle(ctx, 0, h * 0.8, 12, TT.INK, null);
  ctx.restore();
};
TT.drawSign = function (ctx, o) {
  var w = o.w, h = o.h, dir = o.flip ? -1 : 1;
  ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(o.x, o.y + h / 2); ctx.lineTo(o.x, o.y - h / 2); ctx.stroke();
  ctx.fillStyle = o.c; ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
  var bw = w * 1.25, bh = 52;
  var bx = dir > 0 ? o.x - 14 : o.x - bw + 14;
  TT.art.rr(ctx, bx, o.y - h / 2, bw, bh, 10); ctx.fill(); ctx.stroke();
  TT.art.poly(ctx, [
    [bx + (dir > 0 ? bw : 0), o.y - h / 2],
    [bx + (dir > 0 ? bw + 26 : -26), o.y - h / 2 + bh / 2],
    [bx + (dir > 0 ? bw : 0), o.y - h / 2 + bh]
  ], o.c, TT.INK);
  TT.art.text(ctx, o.text || 'PIER', bx + bw / 2, o.y - h / 2 + bh / 2 + 1, 32, '#ffffff');
  ctx.fillStyle = '#fff7e6';
  TT.art.rr(ctx, o.x - 44, o.y - 6, 88, 40, 8); ctx.fill(); ctx.stroke();
  TT.art.text(ctx, dir > 0 ? '->' : '<-', o.x, o.y + 15, 30, TT.INK);
};
