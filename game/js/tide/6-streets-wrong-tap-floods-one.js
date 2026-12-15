// The tide: 6 streets. A wrong tap floods one street instantly; the tide
// clock floods one every tideEvery seconds. Flooded differences hide under
// water and cannot be tapped until drained (or Dry Boots). Tide 6 = drowned.
TT.raiseTide = function (run, why) {
  if (run.over) return 'over';
  if (run.sandbags > 0) {
    run.sandbags--;
    run.message = 'Sandbag held the flood back!';
    run.messageT = 3;
    return 'blocked';
  }
  run.tide = Math.min(TT.MAX_TIDE, run.tide + 1);
  run.shake = Math.max(run.shake, 0.35);
  run.banner = why === 'miss' ? 'WRONG TAP = TIDE RISES!' : 'THE TIDE TAKES A STREET!';
  run.bannerT = Math.max(run.bannerT, 2.2);
  if (run.tide >= TT.MAX_TIDE) {
    run.over = true; run.won = false;
    run.message = 'The harbor drowned at street 6.';
  } else {
    run.message = 'Street ' + run.tide + ' is underwater!';
  }
  run.messageT = 3;
  return 'rose';
};
TT.isFlooded = function (run, y) { return y > TT.floodY(run.tide); };
TT.tickRun = function (run, dt) {
  if (run.over) return;
  run.elapsed += dt;
  run.timeLeft -= dt;
  if (run.comboTimer > 0) {
    run.comboTimer -= dt;
    if (run.comboTimer <= 0) run.combo = 0;
  }
  ['freezeT', 'dryBootsT', 'hintT', 'mirrorT', 'chartT', 'messageT', 'bannerT', 'shake'].forEach(function (k) {
    if (run[k] > 0) run[k] = Math.max(0, run[k] - dt);
  });
  if (run.hintT <= 0) run.hintId = null;
  if (run.freezeT <= 0) {
    run.tideTimer -= dt;
    if (run.tideTimer <= 0) {
      run.tideTimer = run.scene.tideEvery;
      TT.raiseTide(run, 'clock');
    }
  }
  if (!run.over && run.timeLeft <= 0) {
    run.timeLeft = 0; run.over = true; run.won = false;
    run.message = 'Out of time. The tide keeps the secret.';
    run.messageT = 4;
  }
};
TT.remainingByStreet = function (run) {
  var counts = [0, 0, 0, 0, 0, 0];
  run.scene.differences.forEach(function (d) {
    if (!TT.isFound(run, d.id)) counts[d.street]++;
  });
  return counts;
};
