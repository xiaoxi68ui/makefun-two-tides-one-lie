// Campaign map: 9 districts across, 4 stops down, 36 scenes. Stars
// under every cleared stop; locked stops are grey and honest about it.
TT.drawMap = function (c) {
  var G = TT.G, save = G.save;
  TT.text(c, '36 SCENES', 40, 58, 54, '#22303c', 'left', 900);
  TT.text(c, '9 districts · 288 differences · wrong tap = tide rises',
          42, 102, 24, '#8a5a3b', 'left', 800);
  TT.text(c, TT.totalStars(save) + ' STARS', TT.W - 40, 58, 40, '#b07d10', 'right', 900);
  var colW = (TT.W - 80) / 9, top = 170, rowH = 108;
  TT.DISTRICTS.forEach(function (d, di) {
    var cx = 40 + colW * di + colW / 2;
    c.fillStyle = d.pal.sky2;
    TT.rr(c, 40 + colW * di + 5, 132, colW - 10, 30, 10); c.fill();
    TT.text(c, d.hero.toUpperCase(), cx, 148, 16, '#ffffff', 'center', 900);
    d.scenes.forEach(function (name, si) {
      var idx = di * 4 + si, y = top + si * rowH + 34;
      var unlocked = idx < save.unlocked, stars = save.stars[idx] || 0;
      c.fillStyle = unlocked ? (stars ? '#ffb703' : '#ffffff') : '#d8cfb8';
      c.strokeStyle = '#22303c'; c.lineWidth = 4;
      TT.circle(c, cx, y, 34, true); TT.circle(c, cx, y, 34, false);
      TT.text(c, unlocked ? String(idx + 1) : 'x', cx, y + 1, 28,
              unlocked ? '#22303c' : '#9a8d6e', 'center', 900);
      TT.text(c, stars ? '***'.slice(0, stars) : '', cx, y + 52, 22, '#e4572e', 'center', 900);
      if (unlocked) TT.buttons.push({ x: cx - 40, y: y - 40, w: 80, h: 80, action: 'scene:' + idx });
    });
  });
  TT.button(c, 40, 636, 220, 62, 'PLAY', 'play', '#1d7f4f', '#ffffff', 30);
  TT.button(c, 280, 636, 240, 62, 'LEDGER', 'ledger', '#22303c', '#ffd23c', 30);
  TT.button(c, 540, 636, 220, 62, 'CURIOS', 'codex', '#8a5a3b', '#ffffff', 30);
  TT.text(c, save.curios.length + '/48 curios collected', TT.W - 40, 668, 26, '#22303c', 'right', 900);
};
