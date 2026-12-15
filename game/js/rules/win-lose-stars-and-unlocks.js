// Win, lose, stars, unlocks, curios. Three stars for a dry harbor,
// two for a damp one, one for surviving. Perfect finishes also earn
// one of the twelve bonus curios.
TT.winScene = function () {
  var G = TT.G;
  if (G.over) return;
  G.over = true; G.won = true;
  var stars = G.tide === 0 ? 3 : G.tide <= 2 ? 2 : 1;
  G.score += Math.ceil(G.time) * 5 + (TT.TIDE_MAX - G.tide) * 50;
  var save = G.save;
  save.stars[G.sceneIndex] = Math.max(save.stars[G.sceneIndex] || 0, stars);
  save.best[G.sceneIndex] = Math.max(save.best[G.sceneIndex] || 0, G.score);
  save.unlocked = Math.max(save.unlocked, Math.min(36, G.sceneIndex + 2));
  save.finished++;
  var earned = [];
  var curio = TT.CURIOS[G.sceneIndex];
  if (save.curios.indexOf(curio) < 0) { save.curios.push(curio); earned.push(curio); }
  if (G.tide === 0 && G.misses === 0) {
    var bonus = TT.CURIOS[36 + (G.sceneIndex % 12)];
    if (save.curios.indexOf(bonus) < 0) { save.curios.push(bonus); earned.push(bonus); }
  }
  TT.storeSave();
  G.result = { won: true, stars: stars, score: G.score, tide: G.tide,
               timeLeft: Math.ceil(G.time), curios: earned,
               title: 'HARBOR SAVED!', sub: G.scene.name + ' — all 8 lies found' };
  G.screen = 'result';
  TT.sfx('win');
};
TT.loseScene = function (why) {
  var G = TT.G;
  if (G.over) return;
  G.over = true; G.won = false;
  G.result = { won: false, stars: 0, score: G.score, tide: G.tide,
               timeLeft: Math.ceil(G.time), curios: [],
               title: 'THE TIDE WINS', sub: why };
  G.screen = 'result';
  TT.sfx('lose');
};
