// Sky art + shared drawing primitives (panel space, bold outlines).
TT.INK = '#173f4f';
TT.art = {
  rr: function (ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  },
  circle: function (ctx, x, y, r, fill, stroke) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 5; ctx.stroke(); }
  },
  poly: function (ctx, pts, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke(); }
  },
  text: function (ctx, str, x, y, size, color, align, weight) {
    ctx.fillStyle = color;
    ctx.font = (weight || 800) + ' ' + size + 'px "Trebuchet MS", Verdana, sans-serif';
    ctx.textAlign = align || 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(str, x, y);
  }
};
TT.drawOrb = function (ctx, o, t) {
  var r = o.w / 2;
  if (o.text === 'moon') {
    TT.art.circle(ctx, o.x, o.y, r, o.c, TT.INK);
    TT.art.circle(ctx, o.x + r * 0.45, o.y - r * 0.25, r * 0.78, 'rgba(160,180,230,0.55)', null);
    TT.art.circle(ctx, o.x - r * 0.3, o.y + r * 0.3, r * 0.14, '#d8d2b8', null);
  } else {
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.rotate(Math.sin(t * 0.4) * 0.05);
    ctx.strokeStyle = '#ff9f1c'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 1.12, Math.sin(a) * r * 1.12);
      ctx.lineTo(Math.cos(a) * r * 1.38, Math.sin(a) * r * 1.38);
      ctx.stroke();
    }
    ctx.restore();
    TT.art.circle(ctx, o.x, o.y, r, o.c, TT.INK);
    TT.art.circle(ctx, o.x - r * 0.32, o.y - r * 0.1, r * 0.09, TT.INK, null);
    TT.art.circle(ctx, o.x + r * 0.32, o.y - r * 0.1, r * 0.09, TT.INK, null);
    ctx.strokeStyle = TT.INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(o.x, o.y + r * 0.12, r * 0.42, 0.25, Math.PI - 0.25); ctx.stroke();
  }
};
TT.drawCloud = function (ctx, o) {
  var w = o.w, h = o.h;
  ctx.fillStyle = o.c;
  ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
  [[-0.3, 0.12, 0.34], [0, -0.14, 0.42], [0.32, 0.1, 0.32]].forEach(function (b) {
    ctx.beginPath();
    ctx.ellipse(o.x + b[0] * w, o.y + b[1] * h, b[2] * w, h * 0.52, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  });
  ctx.fillRect(o.x - w * 0.42, o.y, w * 0.84, h * 0.34);
};
TT.drawGulls = function (ctx, o, t) {
  ctx.strokeStyle = o.c; ctx.lineWidth = 7; ctx.lineCap = 'round';
  var n = Math.max(1, o.count);
  for (var i = 0; i < n; i++) {
    var gx = o.x + (i - (n - 1) / 2) * 52;
    var gy = o.y + ((i % 2) * 30 - 15) + Math.sin(t * 2 + i) * 4;
    var flap = 14 + Math.sin(t * 5 + i * 1.7) * 7;
    ctx.beginPath();
    ctx.moveTo(gx - 26, gy + flap * 0.4);
    ctx.quadraticCurveTo(gx - 8, gy - flap, gx, gy);
    ctx.quadraticCurveTo(gx + 8, gy - flap, gx + 26, gy + flap * 0.4);
    ctx.stroke();
    TT.art.circle(ctx, gx, gy + 3, 6, o.c, null);
  }
};
