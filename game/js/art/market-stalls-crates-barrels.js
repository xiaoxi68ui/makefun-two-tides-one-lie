// Market stalls with striped awnings and word banners, crate stacks and
// barrel rows whose count is a difference kind.
TT.drawStall = function (ctx, o) {
  var w = o.w, h = o.h, x = o.x - w / 2, y = o.y - h / 2;
  ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  [[x + 12], [x + w - 12]].forEach(function (px) {
    ctx.beginPath(); ctx.moveTo(px[0], y + 30); ctx.lineTo(px[0], y + h); ctx.stroke();
  });
  // awning stripes; flip mirrors the stripe phase
  var stripes = 6;
  for (var i = 0; i < stripes; i++) {
    var sx = x - 8 + (w + 16) * i / stripes;
    ctx.fillStyle = ((i + (o.flip ? 1 : 0)) % 2 === 0) ? o.c : '#fff7e6';
    ctx.strokeStyle = TT.INK; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx, y + 44); ctx.lineTo(sx + (w + 16) / stripes, y + 44);
    ctx.lineTo(sx + (w + 16) / stripes - 8, y); ctx.lineTo(sx + 8, y);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // banner word
  ctx.fillStyle = '#173f4f';
  TT.art.rr(ctx, o.x - 62, y + 50, 124, 38, 8); ctx.fill();
  TT.art.text(ctx, o.text || 'SHOP', o.x, y + 70, 27, '#ffd166');
  // counter + goods
  ctx.fillStyle = '#c98a4b'; ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
  ctx.fillRect(x + 6, y + h * 0.68, w - 12, h * 0.32);
  ctx.strokeRect(x + 6, y + h * 0.68, w - 12, h * 0.32);
  var goods = ['#ff5a4e', '#ffb703', '#06d6a0', '#ff8fab', '#ffd166'];
  for (var g = 0; g < 5; g++) {
    TT.art.circle(ctx, x + w * (0.16 + g * 0.17), y + h * 0.62, 17, goods[(g + o.v) % goods.length], TT.INK);
  }
};
TT.drawCrates = function (ctx, o) {
  var positions = [[-0.26, 0.22], [0.26, 0.22], [0, -0.26], [-0.26, -0.26], [0.26, -0.26]];
  var n = TT.clamp(o.count, 1, 5);
  for (var i = 0; i < n; i++) {
    var cx = o.x + positions[i][0] * o.w, cy = o.y + positions[i][1] * o.h;
    var s = o.w * 0.46;
    ctx.fillStyle = o.c; ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
    ctx.fillRect(cx - s / 2, cy - s / 2, s, s);
    ctx.strokeRect(cx - s / 2, cy - s / 2, s, s);
    ctx.beginPath();
    ctx.moveTo(cx - s / 2, cy - s / 2); ctx.lineTo(cx + s / 2, cy + s / 2);
    ctx.moveTo(cx + s / 2, cy - s / 2); ctx.lineTo(cx - s / 2, cy + s / 2);
    ctx.stroke();
  }
};
TT.drawBarrels = function (ctx, o) {
  var n = TT.clamp(o.count, 1, 5);
  for (var i = 0; i < n; i++) {
    var bx = o.x + (i - (n - 1) / 2) * o.w * 0.34;
    var bw = o.w * 0.32, bh = o.h * 0.92;
    ctx.fillStyle = o.c; ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
    TT.art.rr(ctx, bx - bw / 2, o.y - bh / 2, bw, bh, 16); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#5d3a17'; ctx.lineWidth = 6;
    [-0.28, 0, 0.28].forEach(function (f) {
      ctx.beginPath();
      ctx.moveTo(bx - bw / 2, o.y + f * bh);
      ctx.quadraticCurveTo(bx, o.y + f * bh + 8, bx + bw / 2, o.y + f * bh);
      ctx.stroke();
    });
  }
};
