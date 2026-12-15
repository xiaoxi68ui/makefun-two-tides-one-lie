// Tap judging: either panel counts. A tap inside a lie's big radius
// finds it; a tap on a decoy reflection or anywhere else floods a
// street. Found lies are numbered in the order you found them.
TT.foundDiff = function (diff, byBell) {
  var G = TT.G;
  if (diff.found || G.over) return false;
  diff.found = true;
  diff.order = TT.foundCount(G.scene);
  G.combo++;
  G.bestCombo = Math.max(G.bestCombo, G.combo);
  var pts = 100 * Math.min(G.combo, 8);
  G.score += pts;
  G.clues += 1;
  TT.say('FOUND ' + diff.order + '/8: ' + diff.name + ' ' + diff.kindLabel +
         '  +' + pts + '  +1 clue', 'good', 2.6);
  TT.burst(diff);
  TT.sfx(byBell ? 'bell' : 'found');
  if (TT.leftCount(G.scene) === 0) TT.winScene();
  return true;
};
TT.judgeTap = function (panel, nx, ny) {
  var G = TT.G;
  if (G.screen !== 'play' || G.over || G.paused || G.help) return 'ignored';
  var reach = G.now < G.spyglassUntil ? 1.45 : 1;
  var best = null, bestD = 1e9;
  G.scene.diffs.forEach(function (d) {
    if (d.found) return;
    var dx = nx - d.x, dy = (ny - d.y) * 1.19; // panels are wider than tall
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist <= d.r * reach && dist < bestD) { best = d; bestD = dist; }
  });
  if (best) { TT.foundDiff(best, false); return 'found'; }
  if (TT.decoyAt(G.scene, nx, ny)) {
    TT.missMark(panel, nx, ny);
    TT.sfx('miss');
    return TT.wrongTap('decoy');
  }
  TT.missMark(panel, nx, ny);
  TT.sfx('miss');
  return TT.wrongTap('miss');
};
