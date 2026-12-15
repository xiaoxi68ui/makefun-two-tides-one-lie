// Mouse/touch: buttons first, then either panel. A tap is judged in panel
// space so THEN and NOW share one coordinate system.
TT.handleAction = function (action) {
  var run = TT.ui.run, save = TT.ui.save;
  TT.sfx('click');
  if (action === 'map') { TT.ui.screen = 'map'; return; }
  if (action === 'codex') { TT.ui.screen = 'codex'; return; }
  if (action === 'ledger') { TT.ui.screen = 'ledger'; return; }
  if (action === 'back') { TT.ui.screen = 'play'; return; }
  if (action === 'help') { TT.ui.help = !TT.ui.help; return; }
  if (action === 'pause') { if (!run.over) TT.ui.paused = !TT.ui.paused; return; }
  if (action === 'mute') {
    TT.audio.muted = !TT.audio.muted;
    save.muted = TT.audio.muted;
    if (!TT.ui.shot) TT.storeSave(save);
    return;
  }
  if (action === 'retry') { TT.startScene(run.sceneIndex); return; }
  if (action.indexOf('scene:') === 0) {
    var idx = parseInt(action.slice(6), 10);
    if (idx >= 0 && idx < 36 && (idx < save.unlocked || TT.ui.shot)) TT.startScene(idx);
    return;
  }
  if (action.indexOf('tool:') === 0) { TT.activateTool(action.slice(5)); return; }
};
TT.activateTool = function (toolId) {
  var run = TT.ui.run;
  if (TT.ui.screen !== 'play' || TT.ui.paused || TT.ui.help) return;
  var before = run.foundIds.length;
  var res = TT.useTool(run, toolId);
  if (res.ok) {
    TT.sfx(toolId === 'bank' ? 'bank' : 'tool');
    if (run.foundIds.length > before) {
      var diff = run.scene.differences.filter(function (d) { return d.id === run.foundIds[run.foundIds.length - 1]; })[0];
      if (diff) { TT.burst(0, diff.x, diff.y, '#06d6a0'); TT.burst(1, diff.x, diff.y, '#06d6a0'); }
    }
    TT.afterRunChange();
  } else {
    run.message = res.message; run.messageT = 2.5;
    TT.sfx('decoy');
  }
};
TT.tapPanel = function (panel, x, y) {
  var run = TT.ui.run;
  if (TT.ui.screen !== 'play' || TT.ui.paused || TT.ui.help || run.over) return;
  var res = TT.applyTap(run, panel, x, y);
  if (res.result === 'found') {
    TT.sfx('found');
    TT.burst(panel, res.diff.x, res.diff.y, '#06d6a0');
    TT.floatText(panel, res.diff.x, res.diff.y, '+' + res.points, '#06d6a0');
  } else if (res.result === 'miss') {
    TT.sfx('miss'); TT.sfx('flood');
    TT.burst(panel, x, y, '#e63946');
    TT.floatText(panel, x, y, 'TIDE RISES!', '#e63946');
  } else if (res.result === 'decoy') {
    TT.sfx('decoy');
    TT.burst(panel, x, y, '#7b2cbf');
    TT.floatText(panel, x, y, 'LIE!', '#7b2cbf');
  } else if (res.result === 'flooded') {
    TT.sfx('decoy');
    TT.floatText(panel, x, y, 'UNDERWATER', '#0e7c86');
  } else if (res.result === 'miss-free') {
    TT.sfx('tool');
    TT.floatText(panel, x, y, 'BOOTS SAVED YOU', '#f59e0b');
  }
  TT.afterRunChange();
};
TT.afterRunChange = function () {
  var run = TT.ui.run;
  if (run.over && !run.settled) {
    TT.settleRun(run, TT.ui.save);
    TT.sfx(run.won ? 'win' : 'lose');
    if (!TT.ui.shot) TT.storeSave(TT.ui.save);
  }
};
TT.attachMouse = function (canvas) {
  function toCanvas(evt) {
    var rect = canvas.getBoundingClientRect();
    var cx = (evt.clientX - rect.left) / rect.width * TT.CW;
    var cy = (evt.clientY - rect.top) / rect.height * TT.CH;
    return { x: cx, y: cy };
  }
  canvas.addEventListener('pointerdown', function (evt) {
    TT.ensureAudio();
    var pos = toCanvas(evt);
    for (var i = TT.ui.buttons.length - 1; i >= 0; i--) {
      var b = TT.ui.buttons[i];
      if (pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h) {
        if (!b.disabled) TT.handleAction(b.action);
        else if (b.action.indexOf('tool:') === 0) TT.activateTool(b.action.slice(5));
        return;
      }
    }
    var hit = TT.canvasToPanel(pos.x, pos.y);
    if (hit) {
      TT.ui.cursor.panel = hit.panel;
      TT.ui.cursor.x = hit.x; TT.ui.cursor.y = hit.y;
      TT.tapPanel(hit.panel, hit.x, hit.y);
    }
  });
};
