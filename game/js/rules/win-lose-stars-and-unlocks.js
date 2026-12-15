// Settlement: stars, scene unlocks and curio unlocks (scene / district
// perfect / legend). Runs once per finished run; returns new curios.
TT.settleRun = function (run, save) {
  if (!run.over || run.settled) return [];
  run.settled = true;
  run.stars = TT.starRating(run);
  var fresh = [];
  function grant(id) {
    if (save.curios.indexOf(id) < 0) { save.curios.push(id); fresh.push(TT.CURIOS[id]); }
  }
  if (run.won) {
    save.wins++;
    var prev = save.stars[run.sceneIndex] || 0;
    if (run.stars > prev) save.stars[run.sceneIndex] = run.stars;
    save.unlocked = Math.max(save.unlocked, Math.min(36, run.sceneIndex + 2));
    save.bankedTotal += run.banked;
    save.bestScore = Math.max(save.bestScore, run.score);
    grant(run.sceneIndex);                                   // scene curio
    var district = Math.floor(run.sceneIndex / 4);
    var perfect = true;
    for (var i = 0; i < 4; i++) if ((save.stars[district * 4 + i] || 0) < 3) perfect = false;
    if (perfect) grant(36 + district);                       // district curio
    if (run.banked >= 12) grant(45);                         // Vault Keeper Seal
    if (run.decoyHits === 0) grant(46);                      // Lie Spotter Lens
    if (run.tide >= 5) grant(47);                            // Tide Tamer Charm
  }
  save.curios.sort(function (a, b) { return a - b; });
  run.newCurios = fresh;
  return fresh;
};
TT.totalStars = function (save) {
  var n = 0;
  for (var k in save.stars) n += save.stars[k] || 0;
  return n;
};
