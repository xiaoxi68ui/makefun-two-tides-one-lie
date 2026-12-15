// Clock and combo: 90 seconds a scene. Fast finds chain the combo
// multiplier; a miss breaks it (unless the net is rigged). Banking
// clues buys seconds back, so the clock is a resource, not a wall.
TT.tickClock = function (dt) {
  var G = TT.G;
  if (G.screen !== 'play' || G.over || G.paused || G.help || G.shot) return;
  if (G.now < G.freezeUntil) return;
  G.time -= dt;
  if (G.time <= 0) {
    G.time = 0;
    TT.loseScene('The clock drowned. Bank clues earlier next tide.');
  }
};
TT.comboLabel = function () {
  return TT.G.combo >= 2 ? 'COMBO x' + Math.min(TT.G.combo, 8) : '';
};
