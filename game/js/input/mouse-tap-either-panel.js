// Mouse: tap either panel, click tools and buttons. Canvas scales to
// the window, so clicks are mapped back into stage coordinates.
TT.stagePoint = function (canvas, ev) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - rect.left) * TT.W / rect.width,
    y: (ev.clientY - rect.top) * TT.H / rect.height
  };
};
TT.handleAction = function (action) {
  var G = TT.G;
  if (action.indexOf('tool:') === 0) return TT.useTool(action.slice(5));
  if (action.indexOf('scene:') === 0) return TT.startScene(Number(action.slice(6)));
  if (action === 'bank') return TT.bankClues();
  if (action === 'map') { G.screen = 'map'; return true; }
  if (action === 'ledger') { G.screen = 'ledger'; return true; }
  if (action === 'codex') { G.screen = 'codex'; return true; }
  if (action === 'play') { G.screen = 'play'; if (!G.scene) TT.startScene(0); return true; }
  if (action === 'next') return TT.startScene(Math.min(35, G.sceneIndex + 1));
  if (action === 'retry') return TT.startScene(G.sceneIndex);
  if (action === 'help') { G.help = !G.help; return true; }
  if (action === 'pause') { G.paused = !G.paused; return true; }
  return false;
};
TT.bindMouse = function (canvas) {
  canvas.addEventListener('mousemove', function (ev) {
    TT.G.mouse = TT.stagePoint(canvas, ev);
  });
  canvas.addEventListener('click', function (ev) {
    var pt = TT.stagePoint(canvas, ev), G = TT.G;
    for (var i = TT.buttons.length - 1; i >= 0; i--) {
      var b = TT.buttons[i];
      if (pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h) {
        TT.handleAction(b.action);
        return;
      }
    }
    if (G.screen !== 'play' || G.help || G.paused) return;
    for (var s = 0; s < 2; s++) {
      var p = TT.PANELS[s];
      if (pt.x >= p.x && pt.x <= p.x + p.w && pt.y >= p.y && pt.y <= p.y + p.h) {
        TT.judgeTap(s, (pt.x - p.x) / p.w, (pt.y - p.y) / p.h);
        return;
      }
    }
  });
};
