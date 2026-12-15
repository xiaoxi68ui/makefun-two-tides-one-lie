// Tool belt: twelve big clickable tools along the bottom, each with
// its key and clue cost. Gold when you can afford it, grey when the
// bank-or-spend dilemma says no. BANK and MAP close the row.
TT.drawToolBelt = function (c) {
  var G = TT.G;
  var y = 628, h = 80, w = 78, gap = 6, x = 14;
  TT.TOOLS.forEach(function (tool) {
    var afford = G.clues >= tool.cost;
    c.fillStyle = afford ? '#fff8e6' : '#e3dac4';
    c.strokeStyle = afford ? '#ffb703' : '#b8ab8c';
    c.lineWidth = afford ? 4 : 3;
    TT.rr(c, x, y, w, h, 14); c.fill(); c.stroke();
    TT.text(c, tool.icon, x + w / 2, y + 30, 36, afford ? '#22303c' : '#9a8d6e', 'center', 900);
    TT.text(c, tool.name.split(' ')[0].toUpperCase(), x + w / 2, y + 58, 14,
            afford ? '#5a4632' : '#9a8d6e', 'center', 800);
    TT.text(c, tool.key + ' · ' + tool.cost + 'c', x + w / 2, y + 73, 13,
            afford ? '#b07d10' : '#9a8d6e', 'center', 800);
    TT.buttons.push({ x: x, y: y, w: w, h: h, action: 'tool:' + tool.id });
    x += w + gap;
  });
  TT.button(c, x + 2, y, 128, h, 'BANK', 'bank', '#1d7f4f', '#ffffff', 28);
  TT.text(c, '+4s / clue', x + 66, y + h - 14, 15, '#d8f3dc', 'center', 800);
  TT.button(c, x + 138, y, 104, h, 'MAP', 'map', '#22303c', '#ffd23c', 28);
};
