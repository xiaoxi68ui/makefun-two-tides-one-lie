// Help and pause cards: the dilemma in four lines, every key, every trap.
TT.drawHelp = function (ctx) {
  ctx.fillStyle = 'rgba(23,63,79,0.6)';
  ctx.fillRect(0, 0, TT.CW, TT.CH);
  ctx.fillStyle = '#fff7e6';
  TT.art.rr(ctx, 190, 60, 900, 600, 24); ctx.fill();
  ctx.strokeStyle = TT.INK; ctx.lineWidth = 5; ctx.stroke();
  TT.art.text(ctx, 'HOW TO PLAY', 640, 112, 54, TT.INK, 'center', 900);
  var lines = [
    ['Find 8 differences between THEN and NOW. Tap either panel.', '#173f4f'],
    ['WRONG TAP = TIDE RISES one street. The clock floods streets too.', '#e63946'],
    ['Flooded differences hide underwater. Drain them or wear Dry Boots.', '#0e7c86'],
    ['Water reflections LIE: tapping one steals a clue, never floods.', '#7b2cbf'],
    ['Each find earns 1 clue. Spend clues on 12 tools, or BANK them:', '#173f4f'],
    ['banked clues are +50 score each and earn stars. That is the gamble.', '#173f4f'],
    ['Win: find all 8. Lose: time out, or the tide takes street 6.', '#173f4f'],
    ['Keys: arrows move cursor, TAB switches panel, ENTER taps,', '#5a6b72'],
    ['1-9 / 0 / Q / W use tools, H help, M mute, P pause, R retry.', '#5a6b72']
  ];
  lines.forEach(function (line, i) {
    TT.art.text(ctx, line[0], 640, 178 + i * 42, 26, line[1], 'center', 700);
  });
  TT.art.text(ctx, '36 SCENES - 288 DIFFERENCES - 12 TOOLS - 48 CURIOS', 640, 580, 27, '#f59e0b');
  TT.button(ctx, 540, 600, 200, 50, 'CLOSE', 'help', { size: 21 });
};
TT.drawPaused = function (ctx) {
  ctx.fillStyle = 'rgba(23,63,79,0.55)';
  ctx.fillRect(0, 0, TT.CW, TT.CH);
  TT.art.text(ctx, 'PAUSED', 640, 300, 92, '#ffffff', 'center', 900);
  TT.art.text(ctx, 'The tide waits for no one. Except now.', 640, 368, 28, '#ffd166');
  TT.button(ctx, 440, 420, 180, 58, 'RESUME', 'pause', { size: 22, color: '#ff5a4e' });
  TT.button(ctx, 660, 420, 180, 58, 'RETRY', 'retry', { size: 22 });
};
