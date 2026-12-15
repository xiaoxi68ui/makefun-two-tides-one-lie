// The fixed harbor stage: ~28 big readable objects per scene, laid out in
// panel space (1000x760). Seed jitter keeps districts from feeling cloned
// while every object stays large enough to spot at thumbnail size.
TT.SIGN_WORDS = ['FISH', 'TEA', 'PIER', 'CAFE', 'BOATS', 'MARKET', 'HOTEL', 'BAKERY'];
TT.harborSlots = function (meta, rand) {
  var pal = meta.palette;
  var j = function (amt) { return (rand() * 2 - 1) * amt; };
  var roof = function (i) { return pal.roofs[i % pal.roofs.length]; };
  var objs = [];
  function add(kind, x, y, w, h, extra) {
    var o = { id: kind + '-' + objs.length, kind: kind, x: x + j(10), y: y + j(6), w: w, h: h,
              c: pal.accent, v: 0, flip: false, count: 3, lit: 3, text: '' };
    if (extra) for (var k in extra) o[k] = extra[k];
    objs.push(o); return o;
  }
  add('orb', 852, 104, 118, 118, { c: meta.orb === 'moon' ? '#f4f1de' : '#ffd166', text: meta.orb });
  add('cloud', 190, 92, 210, 74, { c: '#ffffff' });
  add('cloud', 505, 66, 170, 60, { c: '#ffffff' });
  add('cloud', 700, 168, 150, 54, { c: '#ffffff' });
  add('gulls', 340, 178, 230, 84, { count: 4 + Math.floor(rand() * 3), c: '#264653' });
  add('lighthouse', 78, 348, 104, 330, { c: pal.accent });
  add('clock', 928, 322, 96, 300, { c: roof(1) });
  var houseX = [205, 355, 505, 655, 800];
  for (var i = 0; i < 5; i++) {
    add('house', houseX[i], 392, 138, 196, { c: roof(i), lit: 2 + Math.floor(rand() * 4), flip: i % 2 === 0 });
  }
  add('bell', 862, 452, 84, 96, { c: '#ffb703' });
  add('sign', 572, 486, 118, 128, { c: pal.accent, text: TT.pick(TT.SIGN_WORDS, rand) });
  add('lamp', 138, 492, 56, 150, { c: '#ffd166' });
  add('lamp', 742, 492, 56, 150, { c: '#ffd166' });
  add('stall', 268, 552, 196, 142, { c: roof(2), text: TT.pick(TT.SIGN_WORDS, rand), v: Math.floor(rand() * 3) });
  add('stall', 540, 560, 196, 142, { c: roof(3), text: TT.pick(TT.SIGN_WORDS, rand), v: Math.floor(rand() * 3) });
  add('stall', 806, 552, 180, 142, { c: roof(0), text: TT.pick(TT.SIGN_WORDS, rand), v: Math.floor(rand() * 3) });
  add('crates', 128, 618, 116, 92, { count: 3, c: '#c98a4b' });
  add('barrels', 676, 622, 116, 92, { count: 3, c: '#a9713f' });
  add('cat', 420, 634, 92, 76, { c: '#3b3b4f', flip: rand() < 0.5 });
  add('crab', 918, 656, 96, 64, { c: '#ef476f' });
  add('boat', 248, 700, 250, 128, { c: roof(1), v: Math.floor(rand() * 3), flip: false });
  add('boat', 590, 708, 270, 136, { c: roof(2), v: Math.floor(rand() * 3), flip: true });
  add('boat', 868, 714, 210, 112, { c: roof(3), v: Math.floor(rand() * 3), flip: false });
  return objs;
};
