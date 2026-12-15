// Keyboard: arrows move a crosshair cursor in the panels, Enter taps,
// tool keys fire tools, B banks. Fully playable without a mouse.
TT.bindKeys = function () {
  document.addEventListener('keydown', function (ev) {
    var G = TT.G, k = ev.key;
    if (k === 'h' || k === 'H') { G.help = !G.help; return; }
    if (k === 'p' || k === 'P') { G.paused = !G.paused; return; }
    if (k === 'm' || k === 'M') {
      G.save.muted = !G.save.muted; TT.storeSave();
      TT.say(G.save.muted ? 'Sound off.' : 'Sound on.', 'info', 1.4);
      return;
    }
    if (k === 'Escape') { G.help = false; G.paused = false; G.screen = 'map'; return; }
    if (G.screen !== 'play' || G.help || G.paused) return;
    var cur = G.cursor, step = ev.shiftKey ? 0.02 : 0.055;
    if (k.indexOf('Arrow') === 0) {
      cur.on = true;
      if (k === 'ArrowLeft') cur.x -= step;
      if (k === 'ArrowRight') cur.x += step;
      if (k === 'ArrowUp') cur.y -= step;
      if (k === 'ArrowDown') cur.y += step;
      if (cur.x < 0 && cur.panel === 1) { cur.panel = 0; cur.x = 0.98; }
      if (cur.x > 1 && cur.panel === 0) { cur.panel = 1; cur.x = 0.02; }
      cur.x = TT.clamp(cur.x, 0, 1); cur.y = TT.clamp(cur.y, 0, 1);
      ev.preventDefault();
      return;
    }
    if (k === 'Enter' || k === ' ') {
      cur.on = true;
      TT.judgeTap(cur.panel, cur.x, cur.y);
      ev.preventDefault();
      return;
    }
    if (k === 'b' || k === 'B') { TT.bankClues(); return; }
    var tool = TT.TOOLS.filter(function (t) { return t.key === k.toUpperCase(); })[0];
    if (tool) TT.useTool(tool.id);
  });
};
TT.drawCursor = function (c) {
  var G = TT.G;
  if (!G.cursor.on || G.screen !== 'play') return;
  var p = TT.PANELS[G.cursor.panel];
  var x = p.x + G.cursor.x * p.w, y = p.y + G.cursor.y * p.h;
  c.strokeStyle = '#e63946'; c.lineWidth = 4;
  TT.circle(c, x, y, 26, false);
  c.beginPath();
  c.moveTo(x - 38, y); c.lineTo(x - 14, y);
  c.moveTo(x + 14, y); c.lineTo(x + 38, y);
  c.moveTo(x, y - 38); c.lineTo(x, y - 14);
  c.moveTo(x, y + 14); c.lineTo(x, y + 38);
  c.stroke();
};
