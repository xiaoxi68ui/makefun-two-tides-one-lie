// Keyboard: arrows move the ring cursor, TAB flips panel, ENTER taps,
// 1-9/0/Q/W fire tools, H help, M mute, P pause, R retry, ESC backs out.
TT.attachKeyboard = function () {
  document.addEventListener('keydown', function (evt) {
    var key = evt.key;
    var cur = TT.ui.cursor;
    var step = evt.shiftKey ? 90 : 42;
    if (key === 'ArrowLeft' || key === 'ArrowRight' || key === 'ArrowUp' || key === 'ArrowDown') {
      cur.visible = true;
      if (key === 'ArrowLeft') cur.x -= step;
      if (key === 'ArrowRight') cur.x += step;
      if (key === 'ArrowUp') cur.y -= step;
      if (key === 'ArrowDown') cur.y += step;
      cur.x = TT.clamp(cur.x, 20, TT.PW - 20);
      cur.y = TT.clamp(cur.y, 20, TT.PH - 20);
      evt.preventDefault();
      return;
    }
    if (key === 'Tab') {
      cur.visible = true;
      cur.panel = cur.panel === 0 ? 1 : 0;
      evt.preventDefault();
      return;
    }
    if (key === 'Enter' || key === ' ') {
      TT.ensureAudio();
      if (TT.ui.screen === 'play' && !TT.ui.help && !TT.ui.paused) {
        cur.visible = true;
        TT.tapPanel(cur.panel, cur.x, cur.y);
      }
      evt.preventDefault();
      return;
    }
    var upper = key.toUpperCase();
    if (upper === 'H') { TT.handleAction('help'); return; }
    if (upper === 'M') { TT.handleAction('mute'); return; }
    if (upper === 'P') { TT.handleAction('pause'); return; }
    if (upper === 'R') { TT.handleAction('retry'); return; }
    if (key === 'Escape') {
      if (TT.ui.help) TT.ui.help = false;
      else if (TT.ui.screen !== 'play') TT.ui.screen = 'play';
      else if (!TT.ui.run.over) TT.ui.paused = !TT.ui.paused;
      return;
    }
    var tool = TT.toolByKey(key);
    if (tool) { TT.ensureAudio(); TT.activateTool(tool.id); }
  });
};
