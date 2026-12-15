// Flood water: translucent teal with a white wave crest, street ruler on
// the left edge, and the lying reflections shimmering in the harbor band.
TT.drawFlood = function (ctx, run, t) {
  if (run.tide <= 0) return;
  var fy = TT.floodY(run.tide);
  ctx.fillStyle = 'rgba(8,120,150,0.66)';
  ctx.beginPath();
  ctx.moveTo(0, fy);
  for (var x = 0; x <= TT.PW; x += 40) {
    ctx.lineTo(x, fy + Math.sin(t * 3 + x * 0.02) * 7);
  }
  ctx.lineTo(TT.PW, TT.PH); ctx.lineTo(0, TT.PH);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 6;
  ctx.beginPath();
  for (var x2 = 0; x2 <= TT.PW; x2 += 40) {
    var yy = fy + Math.sin(t * 3 + x2 * 0.02) * 7;
    if (x2 === 0) ctx.moveTo(x2, yy); else ctx.lineTo(x2, yy);
  }
  ctx.stroke();
  // rising bubbles under the crest
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (var i = 0; i < 14; i++) {
    var bx = (i * 173 + ((t * 30 + i * 47) % 90)) % TT.PW;
    var by = fy + 26 + ((i * 61 + t * 22) % Math.max(30, TT.PH - fy - 40));
    ctx.beginPath(); ctx.arc(bx, by, 5 + (i % 3) * 2.5, 0, Math.PI * 2); ctx.fill();
  }
};
TT.drawDecoyReflection = function (ctx, decoy, panel, t, marked) {
  var color = panel === 0 ? decoy.thenColor : decoy.nowColor;
  var shape = panel === 0 ? decoy.thenShape : decoy.nowShape;
  var wob = Math.sin(t * 4 + decoy.x) * 5;
  ctx.save();
  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = color; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (var i = 0; i < 3; i++) {
    var yy = decoy.y - 18 + i * 18;
    var len = 74 - i * 16 + (shape === i ? 26 : 0);
    ctx.beginPath();
    ctx.moveTo(decoy.x - len / 2 + wob, yy);
    ctx.quadraticCurveTo(decoy.x + wob, yy + 9, decoy.x + len / 2 + wob, yy);
    ctx.stroke();
  }
  if (shape === 1) TT.art.circle(ctx, decoy.x + wob, decoy.y - 34, 15, color, TT.INK);
  if (shape === 2) TT.art.poly(ctx, [[decoy.x - 20 + wob, decoy.y - 20], [decoy.x + 20 + wob, decoy.y - 20], [decoy.x + wob, decoy.y - 52]], color, TT.INK);
  ctx.restore();
  if (marked) {
    ctx.strokeStyle = '#7b2cbf'; ctx.lineWidth = 7;
    ctx.setLineDash([14, 10]);
    ctx.beginPath(); ctx.arc(decoy.x, decoy.y, decoy.r * 0.92, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    TT.art.text(ctx, 'LIE!', decoy.x, decoy.y - decoy.r - 16, 40, '#7b2cbf');
  }
};
TT.drawStreetRuler = function (ctx, run) {
  for (var s = 0; s < TT.MAX_TIDE; s++) {
    var y = TT.PH - (s + 1) * (TT.PH / TT.MAX_TIDE);
    ctx.strokeStyle = 'rgba(23,63,79,0.16)'; ctx.lineWidth = 3;
    ctx.setLineDash([10, 12]);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(TT.PW, y); ctx.stroke();
    ctx.setLineDash([]);
    var flooded = s < run.tide;
    ctx.fillStyle = flooded ? '#0e7c86' : 'rgba(255,247,230,0.85)';
    TT.art.rr(ctx, 8, y + 8, 44, 34, 8); ctx.fill();
    TT.art.text(ctx, String(s + 1), 30, y + 26, 26, flooded ? '#ffffff' : TT.INK);
  }
};
