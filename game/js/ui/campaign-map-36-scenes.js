// Campaign map: 9 district columns x 4 scenes, stars on cleared nodes,
// locks on the rest. One giant title, one giant number.
TT.drawMap = function (ctx, save) {
  TT.art.text(ctx, '36 SCENES', 640, 62, 76, TT.INK, 'center', 900);
  TT.art.text(ctx, '9 districts - every wrong tap floods a street - ' + TT.totalStars(save) + '/108 stars',
    640, 112, 25, '#5a6b72');
  var colW = 132, rowH = 104, x0 = 640 - colW * 4.5, y0 = 150;
  for (var d = 0; d < 9; d++) {
    var pal = TT.DISTRICTS[d];
    var cx = x0 + d * colW + colW / 2;
    ctx.fillStyle = pal.accent;
    TT.art.rr(ctx, x0 + d * colW + 6, y0, colW - 12, 52, 12); ctx.fill();
    var words = pal.name.split(' ');
    TT.art.text(ctx, words[0].toUpperCase(), cx, y0 + 18, 19, '#ffffff');
    TT.art.text(ctx, (words[1] || '').toUpperCase(), cx, y0 + 38, (words[1] || '').length > 8 ? 15 : 19, '#ffffff');
    for (var s = 0; s < 4; s++) {
      var idx = d * 4 + s;
      var nx = x0 + d * colW + 10, ny = y0 + 66 + s * rowH;
      var unlocked = idx < save.unlocked;
      var stars = save.stars[idx] || 0;
      TT.ui.buttons.push({ x: nx, y: ny, w: colW - 20, h: rowH - 14, label: 'Scene ' + (idx + 1),
                           action: 'scene:' + idx, disabled: !unlocked });
      ctx.fillStyle = unlocked ? '#fff7e6' : '#ddd2ba';
      TT.art.rr(ctx, nx, ny, colW - 20, rowH - 14, 14); ctx.fill();
      ctx.strokeStyle = stars === 3 ? '#f59e0b' : TT.INK;
      ctx.lineWidth = stars === 3 ? 5 : 3; ctx.stroke();
      if (unlocked) {
        TT.art.circle(ctx, cx, ny + 32, 24, pal.sea, TT.INK);
        TT.art.text(ctx, String(idx + 1), cx, ny + 33, 26, '#ffffff');
        TT.art.text(ctx, TT.TIMES[s].name.toUpperCase(), cx, ny + 66, 14, '#5a6b72');
        var starStr = '';
        for (var k = 0; k < 3; k++) starStr += k < stars ? '\u2605' : '\u2606';
        TT.art.text(ctx, starStr, cx, ny + 82, 19, '#f59e0b');
      } else {
        TT.art.text(ctx, 'LOCKED', cx, ny + 38, 19, '#8a7d63');
        ctx.strokeStyle = '#8a7d63'; ctx.lineWidth = 5;
        ctx.strokeRect(cx - 14, ny + 52, 28, 24);
        ctx.beginPath(); ctx.arc(cx, ny + 52, 11, Math.PI, 0); ctx.stroke();
      }
    }
  }
  TT.button(ctx, 540, 656, 200, 52, 'BACK TO GAME', 'back', { size: 20 });
};
