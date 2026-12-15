// Help overlay, pause card and the result settlement. The result
// screen is the consequence audit: stars, tide, clock, curios earned.
TT.drawHelp = function (c) {
  c.fillStyle = 'rgba(34,48,60,0.88)';
  c.fillRect(0, 0, TT.W, TT.H);
  TT.text(c, 'TWO TIDES, ONE LIE', TT.W / 2, 92, 52, '#ffd23c', 'center', 900);
  var lines = [
    'Two pictures, THEN and NOW. 8 lies hide between them.',
    'Tap either picture. Found lies ring gold and number up.',
    'WRONG TAP = TIDE RISES. Six flooded streets and you lose.',
    'Every find pays 1 clue. Spend clues on 12 tools,',
    'or BANK them for +4 seconds and +25 points each.',
    'Beware 3 decoy reflections shimmering in the water.',
    '',
    'Mouse tap · Arrows + Enter cursor · 1-9 0 Q W tools',
    'B bank · H help · P pause · M mute · Esc map'
  ];
  lines.forEach(function (line, i) {
    TT.text(c, line, TT.W / 2, 168 + i * 42, 27, '#ffffff', 'center', 800);
  });
  TT.button(c, TT.W / 2 - 130, 580, 260, 64, 'BACK', 'help', '#ffb703', '#22303c', 30);
};
TT.drawPause = function (c) {
  c.fillStyle = 'rgba(34,48,60,0.72)';
  c.fillRect(0, 0, TT.W, TT.H);
  TT.text(c, 'PAUSED', TT.W / 2, 300, 72, '#ffffff', 'center', 900);
  TT.text(c, 'the tide waits for no one — except now', TT.W / 2, 356, 26, '#ffd23c', 'center', 800);
  TT.button(c, TT.W / 2 - 130, 410, 260, 64, 'RESUME', 'pause', '#ffb703', '#22303c', 30);
};
TT.drawResult = function (c) {
  var G = TT.G, r = G.result;
  TT.drawBackdrop(c);
  TT.text(c, r.title, TT.W / 2, 110, 76, r.won ? '#1d7f4f' : '#d63c2f', 'center', 900);
  TT.text(c, r.sub, TT.W / 2, 168, 28, '#5a4632', 'center', 800);
  if (r.won) {
    for (var i = 0; i < 3; i++) {
      TT.text(c, '*', TT.W / 2 + (i - 1) * 110, 252, 96,
              i < r.stars ? '#ffb703' : '#d8cfb8', 'center', 900);
    }
  }
  var stats = [
    [r.score, 'POINTS'],
    [r.tide + '/6', 'STREETS FLOODED'],
    [TT.fmtClock(r.timeLeft), 'CLOCK LEFT'],
    [TT.foundCount(G.scene) + '/8', 'LIES FOUND']
  ];
  stats.forEach(function (s, i) {
    var x = 90 + i * 285;
    c.fillStyle = '#fff8e6'; c.strokeStyle = '#22303c'; c.lineWidth = 4;
    TT.rr(c, x, 330, 265, 118, 18); c.fill(); c.stroke();
    TT.text(c, String(s[0]), x + 132, 376, 48, '#22303c', 'center', 900);
    TT.text(c, s[1], x + 132, 420, 20, '#8a5a3b', 'center', 900);
  });
  if (r.curios.length) {
    TT.pill(c, TT.W / 2, 500, 720, 54, '#ffb703');
    TT.text(c, 'CURIO EARNED: ' + r.curios.join(' + ').toUpperCase(),
            TT.W / 2, 501, 26, '#22303c', 'center', 900);
  }
  if (r.won && G.sceneIndex < 35) {
    TT.button(c, TT.W / 2 - 380, 566, 240, 68, 'NEXT', 'next', '#1d7f4f', '#ffffff', 32);
  }
  TT.button(c, TT.W / 2 - 110, 566, 220, 68, 'RETRY', 'retry', '#ffb703', '#22303c', 32);
  TT.button(c, TT.W / 2 + 140, 566, 220, 68, 'MAP', 'map', '#22303c', '#ffd23c', 32);
};
