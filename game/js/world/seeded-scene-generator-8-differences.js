// Seeded scene generator: 36 scenes x 8 differences = 288 lies.
// Each scene picks 8 distinct big slots and deals the 8 kinds across
// them, so no two scenes lie in quite the same places.
TT.makeScene = function (index) {
  var meta = TT.SCENES[index];
  var rand = TT.rng(0x71DE5 + index * 7919);
  var slots = TT.shuffle(TT.SLOTS, rand).slice(0, 8);
  var kinds = TT.shuffle(TT.DIFF_KINDS, rand);
  var diffs = slots.map(function (slot, i) {
    return {
      slot: slot.id, name: slot.name,
      x: slot.x, y: slot.y, r: slot.r,
      kind: kinds[i].id, kindLabel: kinds[i].label,
      found: false, order: 0
    };
  });
  return {
    index: index, name: meta.name, district: meta.district,
    hero: meta.hero, pal: meta.pal, night: meta.night,
    diffs: diffs, decoys: TT.makeDecoys(rand),
    variant: diffs.reduce(function (m, d) { m[d.slot] = d.kind; return m; }, {})
  };
};
TT.leftCount = function (scene) {
  return scene.diffs.filter(function (d) { return !d.found; }).length;
};
TT.foundCount = function (scene) { return 8 - TT.leftCount(scene); };
