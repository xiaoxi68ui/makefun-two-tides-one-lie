// Harbor critters: the dock cat (tail side = flip) and the crab whose
// claws wave. Small cast, big silhouettes.
TT.drawCat = function (ctx, o, t) {
  var w = o.w, h = o.h, dir = o.flip ? -1 : 1;
  var bob = Math.sin(t * 2.4 + o.x) * 2;
  var y = o.y + bob;
  // tail on the flip side
  ctx.strokeStyle = o.c; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(o.x - dir * w * 0.36, y + h * 0.3);
  ctx.quadraticCurveTo(o.x - dir * w * 0.72, y + h * 0.1, o.x - dir * w * 0.62, y - h * 0.42);
  ctx.stroke();
  // body
  ctx.fillStyle = o.c; ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(o.x, y + h * 0.18, w * 0.42, h * 0.34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // head + ears
  var hx = o.x + dir * w * 0.3, hy = y - h * 0.24;
  TT.art.poly(ctx, [[hx - 26, hy - 14], [hx - 20, hy - 44], [hx - 2, hy - 24]], o.c, TT.INK);
  TT.art.poly(ctx, [[hx + 26, hy - 14], [hx + 20, hy - 44], [hx + 2, hy - 24]], o.c, TT.INK);
  TT.art.circle(ctx, hx, hy, 30, o.c, TT.INK);
  TT.art.circle(ctx, hx - 11, hy - 4, 5, '#ffd166', null);
  TT.art.circle(ctx, hx + 11, hy - 4, 5, '#ffd166', null);
  TT.art.poly(ctx, [[hx - 5, hy + 6], [hx + 5, hy + 6], [hx, hy + 13]], '#ff8fab', null);
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3;
  [-1, 1].forEach(function (s) {
    ctx.beginPath(); ctx.moveTo(hx + s * 12, hy + 8); ctx.lineTo(hx + s * 34, hy + 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(hx + s * 12, hy + 13); ctx.lineTo(hx + s * 34, hy + 16); ctx.stroke();
  });
  // paws
  TT.art.circle(ctx, o.x - w * 0.2, y + h * 0.48, 13, o.c, TT.INK);
  TT.art.circle(ctx, o.x + w * 0.2, y + h * 0.48, 13, o.c, TT.INK);
};
TT.drawCrab = function (ctx, o, t) {
  var w = o.w, h = o.h;
  var wave = Math.sin(t * 4) * 6;
  ctx.strokeStyle = o.c; ctx.lineWidth = 8; ctx.lineCap = 'round';
  [-1, 1].forEach(function (s) {
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(o.x + s * w * 0.3, o.y + h * 0.14 + i * 6);
      ctx.lineTo(o.x + s * w * 0.58, o.y + h * (0.3 + i * 0.16));
      ctx.stroke();
    }
    // claw
    var cx = o.x + s * w * 0.52, cy = o.y - h * 0.34 + (s > 0 ? wave : -wave);
    TT.art.circle(ctx, cx, cy, 21, o.c, TT.INK);
    TT.art.poly(ctx, [[cx, cy], [cx + s * 30, cy - 20], [cx + s * 8, cy + 6]], o.c, TT.INK);
  });
  ctx.fillStyle = o.c; ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(o.x, o.y, w * 0.42, h * 0.42, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  [-16, 16].forEach(function (dx) {
    ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(o.x + dx, o.y - h * 0.3); ctx.lineTo(o.x + dx, o.y - h * 0.52); ctx.stroke();
    TT.art.circle(ctx, o.x + dx, o.y - h * 0.58, 10, '#ffffff', TT.INK);
    TT.art.circle(ctx, o.x + dx, o.y - h * 0.58, 4.5, TT.INK, null);
  });
  ctx.strokeStyle = TT.INK; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(o.x, o.y + h * 0.08, 18, 0.3, Math.PI - 0.3); ctx.stroke();
};
