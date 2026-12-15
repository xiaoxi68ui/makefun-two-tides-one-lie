// Panel marks: found rings on BOTH panels, miss X stamps, hint pulse,
// tide-chart street counts, keyboard cursor, and burst particles.
TT.drawPanelMarks = function (ctx, run, panel, t) {
  run.scene.differences.forEach(function (d) {
    if (TT.isFound(run, d.id)) {
      d.points.forEach(function (pt) {
        ctx.strokeStyle = '#06d6a0'; ctx.lineWidth = 11;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, d.r * 0.82, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, d.r * 0.82, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#06d6a0'; ctx.lineWidth = 13; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pt.x - 26, pt.y + 2);
        ctx.lineTo(pt.x - 7, pt.y + 24);
        ctx.lineTo(pt.x + 30, pt.y - 26);
        ctx.stroke();
      });
    }
    if (run.hintId === d.id && run.hintT > 0) {
      var pulse = d.r * (0.9 + Math.sin(t * 7) * 0.16);
      ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 12;
      ctx.setLineDash([22, 14]);
      d.points.forEach(function (pt) {
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pulse, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.setLineDash([]);
    }
  });
  run.misses.forEach(function (m) {
    if (m.panel !== panel) return;
    ctx.strokeStyle = '#e63946'; ctx.lineWidth = 15; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 30, m.y - 30); ctx.lineTo(m.x + 30, m.y + 30);
    ctx.moveTo(m.x + 30, m.y - 30); ctx.lineTo(m.x - 30, m.y + 30);
    ctx.stroke();
  });
  if (run.chartT > 0) {
    var counts = TT.remainingByStreet(run);
    for (var s = 0; s < 6; s++) {
      var y = TT.PH - (s + 0.5) * (TT.PH / 6);
      ctx.fillStyle = counts[s] > 0 ? '#ffb703' : 'rgba(255,247,230,0.7)';
      TT.art.rr(ctx, TT.PW - 118, y - 26, 106, 52, 12); ctx.fill();
      ctx.strokeStyle = TT.INK; ctx.lineWidth = 4; ctx.stroke();
      TT.art.text(ctx, counts[s] + ' LEFT', TT.PW - 65, y + 1, 30, TT.INK);
    }
  }
  var cur = TT.ui.cursor;
  if (cur.visible && cur.panel === panel && TT.ui.screen === 'play' && !run.over) {
    ctx.strokeStyle = '#ff5a4e'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(cur.x, cur.y, 42, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cur.x - 58, cur.y); ctx.lineTo(cur.x - 20, cur.y);
    ctx.moveTo(cur.x + 20, cur.y); ctx.lineTo(cur.x + 58, cur.y);
    ctx.moveTo(cur.x, cur.y - 58); ctx.lineTo(cur.x, cur.y - 20);
    ctx.moveTo(cur.x, cur.y + 20); ctx.lineTo(cur.x, cur.y + 58);
    ctx.stroke();
  }
};
TT.burst = function (panel, x, y, color) {
  var c = TT.panelToCanvas(panel, x, y);
  for (var i = 0; i < 22; i++) {
    var a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 190;
    TT.ui.fx.push({ x: c.x, y: c.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 70,
                    life: 0.75, max: 0.75, color: color, r: 4 + Math.random() * 6 });
  }
};
TT.tickFx = function (dt) {
  TT.ui.fx = TT.ui.fx.filter(function (f) {
    f.life -= dt; f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 420 * dt;
    return f.life > 0;
  });
  TT.ui.floaters = TT.ui.floaters.filter(function (f) {
    f.life -= dt; f.y -= 44 * dt;
    return f.life > 0;
  });
};
TT.drawFx = function (ctx) {
  TT.ui.fx.forEach(function (f) {
    ctx.globalAlpha = Math.max(0, f.life / f.max);
    TT.art.circle(ctx, f.x, f.y, f.r, f.color, null);
  });
  ctx.globalAlpha = 1;
};
