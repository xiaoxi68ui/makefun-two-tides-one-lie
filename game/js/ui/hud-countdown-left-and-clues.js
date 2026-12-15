// HUD: title, giant countdown, giant LEFT counter, clue purse, tide dots,
// nav buttons, and the numeric proof strip that never leaves the frame.
TT.button = function (ctx, x, y, w, h, label, action, opts) {
  opts = opts || {};
  TT.ui.buttons.push({ x: x, y: y, w: w, h: h, label: label, action: action, disabled: !!opts.disabled });
  ctx.fillStyle = opts.disabled ? '#cbbfa5' : (opts.color || '#0e7c86');
  TT.art.rr(ctx, x, y, w, h, opts.r || 12); ctx.fill();
  ctx.strokeStyle = TT.INK; ctx.lineWidth = 3; ctx.stroke();
  TT.art.text(ctx, label, x + w / 2, y + h / 2 + 1, opts.size || 21, opts.textColor || '#ffffff');
};
TT.pill = function (ctx, x, y, w, h, label, value, color) {
  ctx.fillStyle = color;
  TT.art.rr(ctx, x, y, w, h, 16); ctx.fill();
  ctx.strokeStyle = TT.INK; ctx.lineWidth = 4; ctx.stroke();
  TT.art.text(ctx, label, x + w / 2, y + 17, 17, 'rgba(255,255,255,0.9)');
  TT.art.text(ctx, value, x + w / 2, y + h / 2 + 13, 42, '#ffffff');
};
TT.drawHud = function (ctx, run, t) {
  TT.art.text(ctx, 'TWO TIDES, ONE LIE', 24, 30, 31, TT.INK, 'left', 900);
  TT.art.text(ctx, (run.sceneIndex + 1) + '/36 ' + run.scene.meta.timeName + ', ' + run.scene.meta.districtName, 24, 68, 19, '#5a6b72', 'left', 700);
  var urgent = run.timeLeft <= 20 && !run.over;
  var timerColor = urgent && Math.sin(t * 8) > 0 ? '#e63946' : '#173f4f';
  TT.pill(ctx, 386, 10, 158, 80, run.freezeT > 0 ? 'TIDE FROZEN' : 'TIME', TT.fmtTime(run.timeLeft), timerColor);
  TT.pill(ctx, 558, 10, 172, 80, 'DIFFERENCES', TT.remaining(run) + ' LEFT', '#ff5a4e');
  TT.pill(ctx, 744, 10, 128, 80, 'CLUES', String(run.clues), '#f59e0b');
  // tide street readout under the clues pill
  TT.art.text(ctx, 'TIDE ' + run.tide + '/6', 302, 68, 17, '#0e7c86', 'left', 900);
  var bx = 888;
  [['MAP', 'map'], ['CODEX', 'codex'], ['HELP', 'help'], [TT.ui.paused ? 'GO' : 'PAUSE', 'pause'],
   [TT.audio.muted ? 'MUTED' : 'SOUND', 'mute']].forEach(function (b) {
    TT.button(ctx, bx, 18, 70, 56, b[0], b[1], { size: b[0].length > 4 ? 16 : 19 });
    bx += 76;
  });

};
TT.drawProofStrip = function (ctx, run) {
  ctx.fillStyle = '#173f4f';
  TT.art.rr(ctx, 24, TT.LAYOUT.stripY, 1232, 52, 14); ctx.fill();
  TT.art.text(ctx, '36 SCENES  -  288 DIFFERENCES  -  12 TOOLS  -  48 CURIOS',
    396, TT.LAYOUT.stripY + 27, 24, '#ffd166');
  TT.art.text(ctx, 'SCORE ' + run.score + '   BANKED ' + run.banked,
    1062, TT.LAYOUT.stripY + 27, 23, '#ffffff');
};
TT.drawBackdrop = function (ctx) {
  ctx.fillStyle = '#fff3d9';
  ctx.fillRect(0, 0, TT.CW, TT.CH);
  ctx.fillStyle = 'rgba(14,124,134,0.08)';
  for (var x = -40; x < TT.CW; x += 120) {
    ctx.beginPath();
    ctx.ellipse(x, TT.CH + 26, 90, 44, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  }
};
