// Ledger settlement: stars, the full accounting of the scene (found,
// misses, decoy lies, clues banked vs spent), and all 12 tools with use.
TT.drawLedger = function (ctx, run, save) {
  TT.art.text(ctx, 'LEDGER', 400, 60, 78, TT.INK, 'center', 900);
  var starStr = '';
  for (var k = 0; k < 3; k++) starStr += k < run.stars ? '\u2605' : '\u2606';
  TT.art.text(ctx, starStr, 820, 62, 84, '#f59e0b');
  TT.art.text(ctx, (run.won ? 'Scene clear: ' : 'Scene lost: ') + run.scene.name,
    640, 122, 27, '#5a6b72');
  // accounting card
  ctx.fillStyle = '#fff7e6';
  TT.art.rr(ctx, 60, 152, 520, 430, 18); ctx.fill();
  ctx.strokeStyle = TT.INK; ctx.lineWidth = 4; ctx.stroke();
  var spent = 0;
  TT.TOOLS.forEach(function (tool) { spent += (run.toolsUsed[tool.id] || 0) * tool.cost; });
  var rows = [
    ['Differences found', run.foundIds.length + ' / 8'],
    ['Wrong taps (streets flooded)', String(run.misses.length)],
    ['Reflection lies tapped', String(run.decoyHits)],
    ['Best combo', 'x' + Math.max(1, run.bestCombo)],
    ['Time left', TT.fmtTime(run.timeLeft)],
    ['Final tide street', String(run.tide) + ' / 6'],
    ['Clues banked', run.banked + ' (+' + run.banked * 50 + ')'],
    ['Clues spent on tools', String(spent)],
    ['Scene score', String(run.score)],
    ['Curios owned', save.curios.length + ' / 48']
  ];
  rows.forEach(function (row, i) {
    var y = 196 + i * 40;
    if (i % 2 === 0) { ctx.fillStyle = 'rgba(14,124,134,0.08)'; ctx.fillRect(80, y - 18, 480, 36); }
    TT.art.text(ctx, row[0], 96, y, 23, TT.INK, 'left', 700);
    TT.art.text(ctx, row[1], 544, y, 25, '#0e7c86', 'right', 900);
  });
  if (run.newCurios && run.newCurios.length) {
    TT.art.text(ctx, 'NEW CURIO: ' + run.newCurios.map(function (c) { return c.name; }).join(', '),
      320, 610, 24, '#c9184a');
  }
  // 12 tools card
  ctx.fillStyle = '#173f4f';
  TT.art.rr(ctx, 612, 152, 608, 430, 18); ctx.fill();
  TT.art.text(ctx, '12 TOOLS', 916, 188, 40, '#ffd166');
  TT.TOOLS.forEach(function (tool, i) {
    var col = i % 3, row = Math.floor(i / 3);
    var x = 636 + col * 196, y = 220 + row * 88;
    ctx.fillStyle = '#fff7e6';
    TT.art.rr(ctx, x, y, 184, 76, 12); ctx.fill();
    TT.drawToolIcon(ctx, tool.icon, x + 34, y + 34, TT.INK);
    TT.art.text(ctx, tool.name, x + 112, y + 24, 19, TT.INK);
    TT.art.text(ctx, (tool.cost === 0 ? 'FREE' : tool.cost + ' CLUES') +
      ' - used ' + (run.toolsUsed[tool.id] || 0), x + 112, y + 50, 15, '#0e7c86');
  });
  var nextIdx = Math.min(35, run.sceneIndex + 1);
  TT.button(ctx, 300, 640, 200, 56, 'RETRY', 'retry', { size: 22 });
  TT.button(ctx, 540, 640, 200, 56, 'MAP', 'map', { size: 22 });
  TT.button(ctx, 780, 640, 220, 56, run.sceneIndex >= 35 ? 'PLAY AGAIN' : 'NEXT SCENE',
    'scene:' + nextIdx, { size: 22, color: '#ff5a4e' });
};
TT.drawSettlementOverlay = function (ctx, run) {
  ctx.fillStyle = 'rgba(23,63,79,0.55)';
  ctx.fillRect(0, 0, TT.CW, TT.CH);
  ctx.fillStyle = '#fff7e6';
  TT.art.rr(ctx, 340, 150, 600, 400, 24); ctx.fill();
  ctx.strokeStyle = TT.INK; ctx.lineWidth = 5; ctx.stroke();
  TT.art.text(ctx, run.won ? 'HARBOR SAVED!' : 'THE TIDE WINS', 640, 216, 58,
    run.won ? '#0e7c86' : '#e63946', 'center', 900);
  var starStr = '';
  for (var k = 0; k < 3; k++) starStr += k < run.stars ? '\u2605' : '\u2606';
  TT.art.text(ctx, starStr, 640, 282, 72, '#f59e0b');
  TT.art.text(ctx, 'Found ' + run.foundIds.length + '/8 - Score ' + run.score +
    ' - Banked ' + run.banked + ' clues', 640, 344, 27, TT.INK);
  TT.art.text(ctx, run.message, 640, 388, 23, '#5a6b72');
  if (run.newCurios && run.newCurios.length) {
    TT.art.text(ctx, 'NEW CURIO: ' + run.newCurios[0].name, 640, 428, 25, '#c9184a');
  }
  TT.button(ctx, 390, 462, 160, 56, 'RETRY', 'retry', { size: 21 });
  TT.button(ctx, 570, 462, 160, 56, 'LEDGER', 'ledger', { size: 21 });
  TT.button(ctx, 750, 462, 160, 56, run.sceneIndex >= 35 ? 'MAP' : 'NEXT',
    run.sceneIndex >= 35 ? 'map' : 'scene:' + (run.sceneIndex + 1), { size: 21, color: '#ff5a4e' });
};
