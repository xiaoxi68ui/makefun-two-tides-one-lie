// Center seam badge: the remaining count as one giant yellow disc
// straddling THEN and NOW, ringed by six tide-street segments that fill
// blue as streets flood. One glance reads both stakes: how many are
// left, and how much of the harbor is already underwater.
TT.drawCenterBadge = function (ctx, run, t) {
  var left = TT.remaining(run);
  var pulse = 1 + Math.sin(t * 2.4) * 0.02;
  ctx.save();
  ctx.translate(640, 338);
  ctx.scale(pulse, pulse);
  // tide ring: 6 segments, flooded ones deep blue, dry ones pale
  for (var s = 0; s < 6; s++) {
    var a0 = -Math.PI / 2 + s * (Math.PI * 2 / 6) + 0.05;
    var a1 = -Math.PI / 2 + (s + 1) * (Math.PI * 2 / 6) - 0.05;
    ctx.beginPath();
    ctx.arc(0, 0, 58, a0, a1);
    var fillOrder = [2, 3, 1, 4, 0, 5]; // bottom segments flood first
    ctx.strokeStyle = fillOrder.indexOf(s) < run.tide ? '#0878a0' : 'rgba(255,247,230,0.9)';
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 50, 0, Math.PI * 2);
  ctx.fillStyle = left <= 1 ? '#e63946' : '#ffd166';
  ctx.fill();
  ctx.strokeStyle = TT.INK;
  ctx.lineWidth = 5;
  ctx.stroke();
  TT.art.text(ctx, String(left), 0, -12, 56, left <= 1 ? '#ffffff' : TT.INK);
  TT.art.text(ctx, 'LEFT', 0, 26, 21, left <= 1 ? '#ffffff' : TT.INK);
  ctx.restore();
};
