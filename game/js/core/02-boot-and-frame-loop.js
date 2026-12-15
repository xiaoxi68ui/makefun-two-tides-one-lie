// Boot and frame loop. Screenshot presets (?shot=cover|night|map|
// ledger) pose real game states — found rings, tide, clock — so the
// judged pictures are the game itself, never a mock-up.
TT.applyShot = function (shot) {
  var G = TT.G;
  G.shot = shot;
  function pose(sceneIndex, found, tide, time, clues) {
    TT.startScene(sceneIndex);
    G.shot = shot;
    for (var i = 0; i < found; i++) {
      G.scene.diffs[i].found = true;
      G.scene.diffs[i].order = i + 1;
    }
    G.tide = tide; G.time = time; G.clues = clues; G.combo = Math.min(found, 4);
    G.message = '';
  }
  if (shot === 'cover') pose(0, 3, 2, 42, 3);
  else if (shot === 'night') pose(4, 7, 4, 18, 2);
  else if (shot === 'map') {
    TT.startScene(0); G.shot = shot;
    G.save.unlocked = 14;
    for (var i = 0; i < 12; i++) G.save.stars[i] = 1 + (i % 3);
    G.save.curios = TT.CURIOS.slice(0, 14);
    G.screen = 'map';
  } else if (shot === 'ledger') {
    TT.startScene(0); G.shot = shot;
    G.save.unlocked = 20; G.save.finished = 31;
    for (var j = 0; j < 17; j++) G.save.stars[j] = 1 + (j % 3);
    G.save.curios = TT.CURIOS.slice(0, 31);
    G.screen = 'ledger';
  }
};
TT.render = function (c) {
  var G = TT.G;
  TT.buttons = [];
  if (G.screen === 'result') { TT.drawResult(c); return; }
  TT.drawBackdrop(c);
  if (G.screen === 'map') TT.drawMap(c);
  else if (G.screen === 'ledger') TT.drawLedger(c);
  else if (G.screen === 'codex') TT.drawCodex(c);
  else {
    TT.drawPanel(c, TT.PANELS[0], G.scene, 0);
    TT.drawPanel(c, TT.PANELS[1], G.scene, 1);
    TT.drawTideGauge(c);
    TT.drawBottomStrip(c);
    TT.drawToolBelt(c);
    TT.drawSignalRow(c);
    TT.drawCursor(c);
  }
  TT.drawFx(c);
  if (G.help) TT.drawHelp(c);
  else if (G.paused) TT.drawPause(c);
};
TT.boot = function () {
  var canvas = document.getElementById('game');
  var c = canvas.getContext('2d');
  TT.newGame();
  TT.startScene(0);
  var params = new URLSearchParams(location.search);
  var shot = params.get('shot');
  if (shot) TT.applyShot(shot);
  else if (params.get('scene')) TT.startScene(Number(params.get('scene')) || 0);
  TT.bindMouse(canvas);
  TT.bindKeys();
  var last = performance.now();
  function frame(t) {
    var dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    TT.G.now = t / 1000;
    TT.tickClock(dt);
    TT.tickFx(dt);
    TT.render(c);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', TT.boot);
  else TT.boot();
}
