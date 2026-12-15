// The narrow column between the panels is the tide gauge: six street
// blocks that fill blue as wrong taps flood them. It costs the
// pictures nothing and the price of a miss is always in view.
TT.drawTideGauge = function (c) {
  var G = TT.G;
  var x = TT.W / 2 - 11, top = 150, bh = 58, gap = 10;
  for (var i = 0; i < 6; i++) {
    var y = top + (5 - i) * (bh + gap);
    var flooded = i < G.tide;
    c.fillStyle = flooded ? '#17748c' : '#e7dcc0';
    c.strokeStyle = '#22303c'; c.lineWidth = 3;
    TT.rr(c, x, y, 22, bh, 7); c.fill(); c.stroke();
    if (flooded) {
      c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(x + 3, y + 16);
      c.quadraticCurveTo(x + 11, y + 10, x + 19, y + 16);
      c.stroke();
    }
  }
  TT.text(c, G.tide + '/6', TT.W / 2, top + 6 * (bh + gap) + 8, 17, '#17748c', 'center', 900);
};
