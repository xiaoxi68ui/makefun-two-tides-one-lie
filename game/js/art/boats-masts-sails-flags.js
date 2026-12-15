// The little boat bottom-right owns the sail slot; the buoy owns its
// own. Both sit in the water where the flood will reach them last.
TT.drawBoat = function (c, p, scene, side) {
  var pal = scene.pal;
  var fx = TT.varFx(TT.kindOf(scene, side, 'sail'));
  var bx = p.x + (0.84 + fx.dx) * p.w, by = p.y + 0.94 * p.h;
  // hull
  c.fillStyle = pal.roof; c.strokeStyle = pal.ink; c.lineWidth = 4;
  c.beginPath();
  c.moveTo(bx - 62, by - 18); c.lineTo(bx + 62, by - 18);
  c.lineTo(bx + 42, by + 8); c.lineTo(bx - 42, by + 8);
  c.closePath(); c.fill(); c.stroke();
  // mast and sail
  c.strokeStyle = pal.ink; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(bx, by - 18); c.lineTo(bx, by - 118 * fx.scale); c.stroke();
  if (!fx.skip) {
    c.fillStyle = fx.swap ? '#4cc9f0' : (fx.dark ? '#8d99ae' : '#ffffff');
    c.beginPath();
    c.moveTo(bx + 4 * fx.flip, by - 116 * fx.scale);
    c.lineTo(bx + 52 * fx.flip * fx.scale, by - 26);
    c.lineTo(bx + 4 * fx.flip, by - 26);
    c.closePath(); c.fill(); c.stroke();
    c.fillStyle = pal.accent;
    c.beginPath();
    c.moveTo(bx + 4 * fx.flip, by - 88 * fx.scale);
    c.lineTo(bx + 34 * fx.flip * fx.scale, by - 26);
    c.lineTo(bx + 4 * fx.flip, by - 26);
    c.closePath(); c.fill();
    if (fx.symbol) TT.text(c, '~', bx + 20 * fx.flip, by - 62, 34, pal.ink);
    if (fx.extra) TT.text(c, '*', bx - 30, by - 92, 30, '#ffd23c');
  }
  // buoy
  fx = TT.varFx(TT.kindOf(scene, side, 'buoy'));
  if (!fx.skip) {
    var ux = p.x + (0.58 + fx.dx) * p.w, uy = p.y + 0.90 * p.h, ur = 0.028 * p.w * fx.scale;
    c.fillStyle = fx.swap ? '#2a9d8f' : '#e4572e';
    c.strokeStyle = pal.ink; c.lineWidth = 4;
    TT.circle(c, ux, uy, ur, true); TT.circle(c, ux, uy, ur, false);
    c.fillStyle = '#ffffff';
    c.fillRect(ux - ur, uy - ur * 0.28, ur * 2, ur * 0.56);
    if (fx.symbol) TT.text(c, '!', ux, uy - ur - 12, 26, pal.accent);
    if (fx.extra) { c.fillStyle = '#e4572e'; TT.circle(c, ux + ur * 2.4, uy + 4, ur * 0.7, true); }
  }
};
