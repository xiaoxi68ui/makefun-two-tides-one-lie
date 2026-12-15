// Two big houses flank the hero. Left house owns the red-door slot,
// right house owns the lit-window slot. Few, large, readable.
TT.drawHouses = function (c, p, scene, side) {
  var pal = scene.pal;
  function house(cx, w, h, roof) {
    var x = p.x + cx * p.w - w / 2, y = p.y + 0.92 * p.h - h;
    c.fillStyle = pal.hero; c.strokeStyle = pal.ink; c.lineWidth = 5;
    TT.rr(c, x, y, w, h, 6); c.fill(); c.stroke();
    c.fillStyle = roof;
    c.beginPath();
    c.moveTo(x - 12, y + 4); c.lineTo(x + w / 2, y - h * 0.42); c.lineTo(x + w + 12, y + 4);
    c.closePath(); c.fill(); c.stroke();
    return { x: x, y: y, w: w, h: h };
  }
  var L = house(0.14, 0.20 * p.w, 0.26 * p.h, pal.roof);
  var R = house(0.87, 0.20 * p.w, 0.30 * p.h, pal.accent);
  // door slot on the left house
  var fx = TT.varFx(TT.kindOf(scene, side, 'door'));
  if (!fx.skip) {
    var dw = 0.055 * p.w * fx.scale, dh = 0.13 * p.h;
    var dx = p.x + (0.14 + fx.dx) * p.w - dw / 2, dy = p.y + 0.92 * p.h - dh;
    c.fillStyle = fx.swap ? '#2a9d8f' : '#d63c2f';
    c.strokeStyle = pal.ink; c.lineWidth = 4;
    TT.rr(c, dx, dy, dw, dh, 16); c.fill(); c.stroke();
    c.fillStyle = '#ffd23c';
    TT.circle(c, dx + dw * (fx.flip > 0 ? 0.78 : 0.22), dy + dh * 0.52, 5, true);
    if (fx.symbol) TT.text(c, '7', dx + dw / 2, dy + dh * 0.3, 26, '#ffffff');
    if (fx.extra) { c.fillStyle = '#d63c2f'; TT.rr(c, dx + dw + 8, dy + 14, dw * 0.7, dh - 14, 12); c.fill(); c.stroke(); }
  }
  // window slot on the right house: lit gold vs dark, count, symbol
  fx = TT.varFx(TT.kindOf(scene, side, 'window'));
  var wx = p.x + (0.87 + fx.dx) * p.w, wy = p.y + 0.66 * p.h, ws = 0.042 * p.w * fx.scale;
  if (!fx.skip) {
    function win(x, y, s, lit) {
      c.fillStyle = lit ? '#ffd23c' : '#33566e';
      c.strokeStyle = pal.ink; c.lineWidth = 4;
      TT.rr(c, x - s / 2, y - s / 2, s, s * 1.15, 6); c.fill(); c.stroke();
      c.beginPath();
      c.moveTo(x, y - s / 2); c.lineTo(x, y + s * 0.65);
      c.moveTo(x - s / 2, y); c.lineTo(x + s / 2, y);
      c.stroke();
    }
    win(wx, wy, ws * 2, !fx.dark && !fx.swap);
    if (fx.extra) win(wx, wy + ws * 2.6, ws * 1.4, true);
    if (fx.symbol) TT.text(c, 'X', wx, wy, 30, pal.accent);
  }
  // small plain windows so houses do not look empty
  c.fillStyle = '#ffd98a'; c.strokeStyle = pal.ink; c.lineWidth = 3;
  [[L.x + 22, L.y + 34], [R.x + R.w - 22, R.y + 30]].forEach(function (w) {
    TT.rr(c, w[0] - 11, w[1] - 13, 22, 26, 4); c.fill(); c.stroke();
  });
};
