// Twin panel renderer: THEN (left) vs NOW (right), identical harbor,
// 8 differences, 3 lying reflections, flood water over the streets.
TT.LAYOUT = {
  panels: [
    { x: 24, y: 92, w: 604, h: 492 },
    { x: 652, y: 92, w: 604, h: 492 }
  ],
  beltY: 592, beltH: 64, stripY: 664
};
TT.panelToCanvas = function (panel, x, y) {
  var p = TT.LAYOUT.panels[panel];
  return { x: p.x + x / TT.PW * p.w, y: p.y + y / TT.PH * p.h };
};
TT.canvasToPanel = function (cx, cy) {
  for (var i = 0; i < 2; i++) {
    var p = TT.LAYOUT.panels[i];
    if (cx >= p.x && cx <= p.x + p.w && cy >= p.y && cy <= p.y + p.h) {
      return { panel: i, x: (cx - p.x) / p.w * TT.PW, y: (cy - p.y) / p.h * TT.PH };
    }
  }
  return null;
};
TT.drawObject = function (ctx, o, t) {
  switch (o.kind) {
    case 'orb': TT.drawOrb(ctx, o, t); break;
    case 'cloud': TT.drawCloud(ctx, o); break;
    case 'gulls': TT.drawGulls(ctx, o, t); break;
    case 'lighthouse': TT.drawLighthouse(ctx, o, t); break;
    case 'clock': TT.drawClock(ctx, o); break;
    case 'house': TT.drawHouse(ctx, o); break;
    case 'bell': TT.drawBell(ctx, o, t); break;
    case 'sign': TT.drawSign(ctx, o); break;
    case 'lamp': TT.drawLamp(ctx, o, t); break;
    case 'stall': TT.drawStall(ctx, o); break;
    case 'crates': TT.drawCrates(ctx, o); break;
    case 'barrels': TT.drawBarrels(ctx, o); break;
    case 'cat': TT.drawCat(ctx, o, t); break;
    case 'crab': TT.drawCrab(ctx, o, t); break;
    case 'boat': TT.drawBoat(ctx, o, t); break;
  }
};
TT.drawPanel = function (ctx, run, panel, t) {
  var p = TT.LAYOUT.panels[panel];
  var pal = run.scene.palette;
  ctx.save();
  TT.art.rr(ctx, p.x - 4, p.y - 4, p.w + 8, p.h + 8, 18);
  ctx.fillStyle = TT.INK; ctx.fill();
  TT.art.rr(ctx, p.x, p.y, p.w, p.h, 14);
  ctx.clip();
  ctx.translate(p.x, p.y);
  ctx.scale(p.w / TT.PW, p.h / TT.PH);
  // sky + hills + ground + harbor water (identical on both panels)
  var grad = ctx.createLinearGradient(0, 0, 0, TT.PH);
  grad.addColorStop(0, pal.sky); grad.addColorStop(0.55, pal.sky2);
  grad.addColorStop(0.56, pal.ground); grad.addColorStop(0.83, pal.ground);
  grad.addColorStop(0.84, pal.sea); grad.addColorStop(1, pal.sea);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, TT.PW, TT.PH);
  ctx.fillStyle = 'rgba(14,124,134,0.45)';
  ctx.beginPath();
  ctx.moveTo(0, 430);
  ctx.quadraticCurveTo(220, 330, 460, 420);
  ctx.quadraticCurveTo(720, 500, 1000, 400);
  ctx.lineTo(1000, 470); ctx.lineTo(0, 470);
  ctx.closePath(); ctx.fill();
  // cobbled street lines
  ctx.strokeStyle = 'rgba(23,63,79,0.14)'; ctx.lineWidth = 4;
  for (var sx = 0; sx <= TT.PW; sx += 84) {
    ctx.beginPath(); ctx.moveTo(sx, 470); ctx.lineTo(sx - 30, 640); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  for (var wx = 30; wx < TT.PW; wx += 96) {
    ctx.beginPath();
    ctx.ellipse(wx + Math.sin(t * 2 + wx) * 6, 668 + (wx % 3) * 26, 30, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // objects back-to-front by y
  var objs = run.scene.objects.slice().sort(function (a, b) {
    var ao = panel === 0 ? a.then : a.now, bo = panel === 0 ? b.then : b.now;
    return (ao ? ao.y : 0) - (bo ? bo.y : 0);
  });
  objs.forEach(function (entry) {
    var o = panel === 0 ? entry.then : entry.now;
    if (o) TT.drawObject(ctx, o, t);
  });
  run.scene.decoys.forEach(function (d) {
    TT.drawDecoyReflection(ctx, d, panel, t, run.mirrorT > 0);
  });
  TT.drawFlood(ctx, run, t);
  TT.drawStreetRuler(ctx, run);
  TT.drawPanelMarks(ctx, run, panel, t);
  ctx.restore();
  // THEN / NOW chip
  ctx.fillStyle = panel === 0 ? '#0e7c86' : '#ff5a4e';
  var chipX = panel === 0 ? p.x + 14 : p.x + p.w - 146;
  TT.art.rr(ctx, chipX, p.y + 12, 132, 46, 12); ctx.fill();
  ctx.strokeStyle = '#fff7e6'; ctx.lineWidth = 3; ctx.stroke();
  TT.art.text(ctx, panel === 0 ? 'THEN' : 'NOW', chipX + 66, p.y + 36, 32, '#ffffff');
};
