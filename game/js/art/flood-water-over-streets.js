// Flood water: the visible price of a wrong tap. Each flooded street
// raises the waterline across both panels; decoy reflections shimmer
// on it, and the Lantern marks them with a red X.
TT.drawFlood = function (c, p, scene, side) {
  var G = TT.G, pal = scene.pal;
  var groundY = p.y + 0.92 * p.h;
  // street
  c.fillStyle = pal.ground;
  c.fillRect(p.x, groundY, p.w, p.y + p.h - groundY);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3;
  for (var i = 1; i < 6; i++) {
    var sx = p.x + p.w * i / 6;
    c.beginPath(); c.moveTo(sx, groundY); c.lineTo(sx - 14, p.y + p.h); c.stroke();
  }
  var share = TT.tideShare();
  if (share > 0) {
    var waterY = p.y + p.h - share * 0.34 * p.h;
    var g = c.createLinearGradient(0, waterY, 0, p.y + p.h);
    g.addColorStop(0, 'rgba(23,116,140,0.82)');
    g.addColorStop(1, 'rgba(10,64,92,0.94)');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(p.x, waterY);
    for (var x = 0; x <= p.w; x += 24) {
      c.lineTo(p.x + x, waterY + Math.sin(x * 0.05 + G.now * 2.4 + side) * 4);
    }
    c.lineTo(p.x + p.w, p.y + p.h); c.lineTo(p.x, p.y + p.h);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3;
    c.beginPath();
    for (var x2 = 0; x2 <= p.w; x2 += 24) {
      var wy = waterY + Math.sin(x2 * 0.05 + G.now * 2.4 + side) * 4;
      if (x2 === 0) c.moveTo(p.x + x2, wy); else c.lineTo(p.x + x2, wy);
    }
    c.stroke();
  }
  // decoy reflections: pretty, plausible, and a trap
  scene.decoys.forEach(function (d) {
    var dx = p.x + d.x * p.w, dy = p.y + d.y * p.h;
    var pulse = 0.55 + 0.35 * Math.sin(G.now * 3 + d.phase);
    c.strokeStyle = 'rgba(255,243,176,' + pulse.toFixed(2) + ')';
    c.lineWidth = 3.5;
    c.beginPath(); c.ellipse(dx, dy, 26, 10, 0, 0, TT.TAU); c.stroke();
    c.beginPath(); c.ellipse(dx, dy, 14, 5.5, 0, 0, TT.TAU); c.stroke();
    if (G.now < G.lanternUntil) {
      c.strokeStyle = '#e63946'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(dx - 15, dy - 15); c.lineTo(dx + 15, dy + 15);
      c.moveTo(dx + 15, dy - 15); c.lineTo(dx - 15, dy + 15);
      c.stroke();
    }
  });
};
