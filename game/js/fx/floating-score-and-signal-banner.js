// The signal row: ONE row above the pictures carries the whole game.
// Left: the rule in red. Centre: the gold LEFT pill, the biggest type
// on screen. Right: clock, clues, tide pips. Messages ride in the same
// row as a small pill — never a banner across the pictures.
TT.drawSignalRow = function (c) {
  var G = TT.G, scene = G.scene;
  var left = TT.leftCount(scene), found = 8 - left;
  // rule, left
  TT.text(c, 'WRONG TAP = TIDE RISES', 18, 27, 27, '#d63c2f', 'left', 900);
  // centre pill: the one main signal
  TT.pill(c, TT.W / 2, 27, 230, 46, '#ffb703');
  c.strokeStyle = '#22303c'; c.lineWidth = 4;
  TT.rr(c, TT.W / 2 - 115, 4, 230, 46, 23); c.stroke();
  TT.text(c, left + ' LEFT', TT.W / 2 - 28, 28, 36, '#22303c', 'center', 900);
  TT.text(c, found + '/8', TT.W / 2 + 72, 29, 24, '#7a5200', 'center', 900);
  // clock and clues, right (tide lives in the centre gauge)
  var clockColor = G.time <= 15 ? '#d63c2f' : '#22303c';
  TT.text(c, TT.fmtClock(G.time), TT.W - 150, 27, 36, clockColor, 'center', 900);
  TT.pill(c, TT.W - 58, 27, 96, 42, '#22303c');
  TT.text(c, G.clues + ' CLUE' + (G.clues === 1 ? '' : 'S'), TT.W - 58, 28, 20, '#ffd23c', 'center', 900);
  // message pill: small, centred under the row, gone in seconds
  if (G.message && G.now < G.messageUntil && !G.shot) {
    var colors = { good: '#1d7f4f', bad: '#d63c2f', info: '#22303c' };
    c.font = '800 22px "Trebuchet MS", Verdana, sans-serif';
    var w = Math.min(860, c.measureText(G.message).width + 56);
    TT.pill(c, TT.W / 2, 602, w, 42, colors[G.messageKind] || colors.info);
    TT.text(c, G.message, TT.W / 2, 603, 22, '#ffffff');
  }
  var combo = TT.comboLabel();
  if (combo) TT.text(c, combo, 396, 27, 20, '#e4572e', 'left', 900);
};
