// Codex: all 48 curios, owned in gold, missing as silhouettes with
// their names still readable — a checklist worth finishing.
TT.drawCodex = function (c) {
  var save = TT.G.save;
  TT.text(c, '48 CURIOS', 40, 58, 54, '#22303c', 'left', 900);
  TT.text(c, save.curios.length + ' collected · finish scenes, keep streets dry',
          42, 102, 24, '#8a5a3b', 'left', 800);
  var cols = 6, w = (TT.W - 80) / cols, h = 62, top = 140;
  TT.CURIOS.forEach(function (name, i) {
    var x = 40 + (i % cols) * w, y = top + Math.floor(i / cols) * h;
    var owned = save.curios.indexOf(name) >= 0;
    c.fillStyle = owned ? '#ffb703' : '#e7dcc0';
    c.strokeStyle = '#22303c'; c.lineWidth = 3;
    TT.rr(c, x + 5, y + 5, w - 10, h - 10, 12); c.fill(); c.stroke();
    TT.text(c, owned ? '*' : '?', x + 30, y + h / 2, 30, owned ? '#22303c' : '#9a8d6e', 'center', 900);
    TT.text(c, name, x + 52, y + h / 2 + 1, 19, owned ? '#22303c' : '#9a8d6e', 'left', 800);
  });
  TT.button(c, 40, 652, 220, 56, 'MAP', 'map', '#22303c', '#ffd23c', 28);
  TT.button(c, 280, 652, 220, 56, 'PLAY', 'play', '#1d7f4f', '#ffffff', 28);
};
