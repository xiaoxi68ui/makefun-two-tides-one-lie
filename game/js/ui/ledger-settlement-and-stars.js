// Ledger: the long game on one screen — stars, curios, scenes, and
// the twelve tools with their clue prices. Big numbers, no fine print.
TT.drawLedger = function (c) {
  var G = TT.G, save = G.save;
  TT.text(c, 'LEDGER', 40, 62, 60, '#22303c', 'left', 900);
  TT.text(c, 'bank the clue or spend it — the tide keeps the books',
          42, 110, 24, '#8a5a3b', 'left', 800);
  var stats = [
    [TT.totalStars(save) + '/108', 'STARS'],
    [save.curios.length + '/48', 'CURIOS'],
    [Object.keys(save.stars).length + '/36', 'SCENES SAVED'],
    [save.finished, 'HARBORS SAVED']
  ];
  stats.forEach(function (s, i) {
    var x = 40 + i * 305;
    c.fillStyle = i % 2 ? '#22303c' : '#ffb703';
    c.strokeStyle = '#22303c'; c.lineWidth = 4;
    TT.rr(c, x, 140, 285, 120, 18); c.fill(); c.stroke();
    TT.text(c, String(s[0]), x + 142, 188, 52, i % 2 ? '#ffd23c' : '#22303c', 'center', 900);
    TT.text(c, s[1], x + 142, 232, 22, i % 2 ? '#ffffff' : '#7a5200', 'center', 900);
  });
  TT.text(c, '12 TOOLS · PAID IN CLUES', 40, 306, 30, '#22303c', 'left', 900);
  TT.TOOLS.forEach(function (tool, i) {
    var x = 40 + (i % 4) * 305, y = 336 + Math.floor(i / 4) * 92;
    c.fillStyle = '#fff8e6'; c.strokeStyle = '#22303c'; c.lineWidth = 3.5;
    TT.rr(c, x, y, 285, 80, 14); c.fill(); c.stroke();
    TT.text(c, tool.icon, x + 40, y + 41, 40, '#e4572e', 'center', 900);
    TT.text(c, tool.name.toUpperCase(), x + 76, y + 28, 21, '#22303c', 'left', 900);
    TT.text(c, tool.cost + ' clue' + (tool.cost > 1 ? 's' : '') + ' · key ' + tool.key,
            x + 76, y + 56, 19, '#8a5a3b', 'left', 800);
  });
  TT.button(c, 40, 632, 220, 62, 'MAP', 'map', '#22303c', '#ffd23c', 30);
  TT.button(c, 280, 632, 220, 62, 'PLAY', 'play', '#1d7f4f', '#ffffff', 30);
  TT.button(c, 520, 632, 240, 62, 'CURIOS', 'codex', '#8a5a3b', '#ffffff', 30);
};
