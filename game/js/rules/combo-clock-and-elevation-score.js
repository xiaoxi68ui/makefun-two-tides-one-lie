// Scoring: fast chains build combo; low-street finds pay more because the
// tide was about to take them. Elevation x combo x clock interlock here.
TT.awardFind = function (run, diff, via) {
  if (TT.isFound(run, diff.id)) return 0;
  run.foundIds.push(diff.id);
  run.combo = run.comboTimer > 0 ? run.combo + 1 : 1;
  run.bestCombo = Math.max(run.bestCombo, run.combo);
  run.comboTimer = 9;
  var elevationBonus = (5 - diff.street) * 15;
  var dangerBonus = diff.street < run.tide ? 60 : 0;   // rescued from underwater
  var points = 100 + (run.combo - 1) * 25 + elevationBonus + dangerBonus;
  run.score += points;
  var clues = 1;
  if (run.magnetFinds > 0) { clues += 1; run.magnetFinds--; }
  run.clues += clues;
  run.message = diff.label + '  +' + points + (clues > 1 ? '  (+2 clues!)' : '  (+1 clue)');
  run.messageT = 3.5;
  if (TT.remaining(run) <= 0 && !run.over) {
    run.over = true; run.won = true;
    run.score += Math.ceil(run.timeLeft) * 2 + run.banked * 10;
    run.message = 'All 8 found. The harbor keeps its feet dry!';
    run.messageT = 5;
  }
  return points;
};
TT.starRating = function (run) {
  if (!run.won) return 0;
  var stars = 1;
  var clean = run.misses.length + run.decoyHits <= 1;
  var rich = run.banked >= 3 || run.timeLeft >= 45;
  if (clean || rich) stars = 2;
  if (clean && rich) stars = 3;
  return stars;
};
