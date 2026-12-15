// Floating score text and the giant signal banner: the dilemma, shouted
// across both panels whenever the tide takes a street.
TT.floatText = function (panel, x, y, text, color) {
  var c = TT.panelToCanvas(panel, x, y);
  TT.ui.floaters.push({ x: c.x, y: c.y - 30, text: text, color: color || '#06d6a0', life: 1.4 });
};
TT.drawFloaters = function (ctx) {
  TT.ui.floaters.forEach(function (f) {
    ctx.globalAlpha = TT.clamp(f.life, 0, 1);
    ctx.strokeStyle = '#fff7e6'; ctx.lineWidth = 7;
    ctx.font = '900 38px "Trebuchet MS", Verdana, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.strokeText(f.text, f.x, f.y);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, f.y);
  });
  ctx.globalAlpha = 1;
};
TT.drawSignalBanner = function (ctx, run, t) {
  if (run.bannerT <= 0 || !run.banner) return;
  var scale = 1 + Math.sin(Math.min(1, (4 - run.bannerT)) * Math.PI) * 0.04;
  ctx.save();
  ctx.translate(640, 272);
  ctx.rotate(-0.022);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(230,57,70,0.96)';
  TT.art.rr(ctx, -462, -46, 924, 92, 20); ctx.fill();
  ctx.strokeStyle = '#fff7e6'; ctx.lineWidth = 6; ctx.stroke();
  TT.art.text(ctx, run.banner, 0, 2, 58, '#ffffff');
  ctx.restore();
};
TT.drawMessageBar = function (ctx, run) {
  if (run.messageT <= 0 || !run.message) return;
  ctx.fillStyle = 'rgba(23,63,79,0.92)';
  var w = Math.min(980, 60 + run.message.length * 15);
  TT.art.rr(ctx, 640 - w / 2, 500, w, 50, 14); ctx.fill();
  TT.art.text(ctx, run.message, 640, 526, 27, '#fff7e6');
};
