// Houses with colored roofs, door side (flip) and lit-window count; the
// lighthouse with stripe direction and the clock tower with hand variant.
TT.drawHouse = function (ctx, o) {
  var w = o.w, h = o.h, x = o.x - w / 2, y = o.y - h / 2;
  ctx.fillStyle = '#fff7e6'; ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
  ctx.fillRect(x, y + h * 0.34, w, h * 0.66);
  ctx.strokeRect(x, y + h * 0.34, w, h * 0.66);
  TT.art.poly(ctx, [[x - 12, y + h * 0.38], [o.x, y], [x + w + 12, y + h * 0.38]], o.c, TT.INK);
  // chimney
  ctx.fillStyle = '#b08968';
  var cx = o.flip ? x + w * 0.16 : x + w * 0.72;
  ctx.fillRect(cx, y + h * 0.08, 20, 44); ctx.strokeRect(cx, y + h * 0.08, 20, 44);
  // door on flip side
  var dx = o.flip ? x + w * 0.12 : x + w * 0.66;
  ctx.fillStyle = o.c;
  TT.art.rr(ctx, dx, y + h * 0.62, w * 0.22, h * 0.38, 10); ctx.fill(); ctx.stroke();
  TT.art.circle(ctx, dx + w * 0.16, y + h * 0.82, 5, '#ffd166', TT.INK);
  // 6 windows, first `lit` glow
  for (var i = 0; i < 6; i++) {
    var col = i % 3, row = Math.floor(i / 3);
    var wx = x + w * (0.14 + col * 0.3), wy = y + h * (0.44 + row * 0.2);
    if (row === 1 && ((o.flip && col === 0) || (!o.flip && col === 2))) continue; // door slot
    ctx.fillStyle = i < o.lit ? '#ffd166' : '#9fc5d8';
    ctx.fillRect(wx, wy, w * 0.17, h * 0.13);
    ctx.strokeRect(wx, wy, w * 0.17, h * 0.13);
  }
};
TT.drawLighthouse = function (ctx, o, t) {
  var w = o.w, h = o.h, x = o.x - w / 2, y = o.y - h / 2;
  // light beam
  ctx.fillStyle = 'rgba(255,209,102,0.35)';
  var dir = o.flip ? -1 : 1;
  TT.art.poly(ctx, [[o.x, y + 34], [o.x + dir * 210, y - 6], [o.x + dir * 210, y + 84]], 'rgba(255,209,102,0.35)', null);
  for (var i = 0; i < 4; i++) {
    var sy = y + 64 + i * (h - 64) / 4, sh = (h - 64) / 4;
    var inset = i * 4;
    ctx.fillStyle = i % 2 === 0 ? o.c : '#fff7e6';
    ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 14 - inset, sy); ctx.lineTo(x + w - 14 + inset, sy);
    ctx.lineTo(x + w - 10 + inset, sy + sh); ctx.lineTo(x + 10 - inset, sy + sh);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = TT.INK;
  ctx.fillRect(x + 8, y + 40, w - 16, 26);
  TT.art.circle(ctx, o.x, y + 30, 26, '#ffd166', TT.INK);
  TT.art.poly(ctx, [[x, y + 16], [o.x, y - 26], [x + w, y + 16]], o.c, TT.INK);
  TT.art.rr(ctx, o.x - 15, y + h - 58, 30, 58, 12);
  ctx.fillStyle = TT.INK; ctx.fill();
};
TT.drawClock = function (ctx, o) {
  var w = o.w, h = o.h, x = o.x - w / 2, y = o.y - h / 2;
  ctx.fillStyle = '#fff7e6'; ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
  ctx.fillRect(x, y + 56, w, h - 56); ctx.strokeRect(x, y + 56, w, h - 56);
  TT.art.poly(ctx, [[x - 10, y + 62], [o.x, y], [x + w + 10, y + 62]], o.c, TT.INK);
  TT.art.circle(ctx, o.x, y + 116, 40, '#ffffff', TT.INK);
  var angles = [[-1.2, 0.6], [0.4, 2.4], [2.2, -2.0]][o.v % 3];
  ctx.strokeStyle = TT.INK; ctx.lineCap = 'round';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(o.x, y + 116);
  ctx.lineTo(o.x + Math.sin(angles[0]) * 24, y + 116 - Math.cos(angles[0]) * 24); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(o.x, y + 116);
  ctx.lineTo(o.x + Math.sin(angles[1]) * 33, y + 116 - Math.cos(angles[1]) * 33); ctx.stroke();
  TT.art.circle(ctx, o.x, y + 116, 6, o.c, TT.INK);
  for (var i = 0; i < 3; i++) {
    ctx.fillStyle = i % 2 ? '#ffd166' : '#9fc5d8';
    ctx.fillRect(o.x - 16, y + 180 + i * 44, 32, 30);
    ctx.strokeRect(o.x - 16, y + 180 + i * 44, 32, 30);
  }
};
