// Backdrop and bottom strip. The bottom carries exactly one line of
// big numbers — 36 / 288 / 12 / 48 — and the scene name. Everything
// smaller than that was deleted on purpose.
TT.drawBackdrop = function (c) {
  c.fillStyle = '#f7ecd2';
  c.fillRect(0, 0, TT.W, TT.H);
  c.fillStyle = '#efe0bd';
  for (var x = 0; x < TT.W; x += 64) c.fillRect(x, 0, 2, TT.H);
};
TT.drawBottomStrip = function (c) {
  var G = TT.G;
  TT.text(c, '36 SCENES  ·  288 DIFFERENCES  ·  12 TOOLS  ·  48 CURIOS',
          18, 602, 30, '#22303c', 'left', 900);
  TT.text(c, (G.sceneIndex + 1) + '/36  ' + G.scene.name.split(' at ')[0].toUpperCase(),
          TT.W - 18, 602, 24, '#8a5a3b', 'right', 900);
};
TT.button = function (c, x, y, w, h, label, action, fill, ink, size) {
  c.fillStyle = fill;
  c.strokeStyle = '#22303c'; c.lineWidth = 3.5;
  TT.rr(c, x, y, w, h, 14); c.fill(); c.stroke();
  TT.text(c, label, x + w / 2, y + h / 2 + 1, size || 24, ink || '#22303c', 'center', 900);
  TT.buttons.push({ x: x, y: y, w: w, h: h, action: action });
};
