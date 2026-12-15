// Tap judging, the heart of the dilemma. One tap, four verdicts:
// found (earn a clue), decoy lie (lose a clue), flooded (drain first),
// miss (the tide takes a street). Panel is 0 = THEN, 1 = NOW.
TT.applyTap = function (run, panel, x, y) {
  if (run.over) return { result: 'over' };
  x = TT.clamp(x, 0, TT.PW); y = TT.clamp(y, 0, TT.PH);

  var diff = TT.diffAt(run.scene, x, y);
  if (diff && !TT.isFound(run, diff.id)) {
    if (TT.isFlooded(run, diff.y) && run.dryBootsT <= 0) {
      run.message = 'Underwater! Drain the tide or wear Dry Boots.';
      run.messageT = 3;
      return { result: 'flooded', diff: diff };
    }
    var points = TT.awardFind(run, diff, 'tap');
    return { result: 'found', diff: diff, points: points };
  }
  if (diff && TT.isFound(run, diff.id)) {
    run.message = 'Already found that one.';
    run.messageT = 2;
    return { result: 'already', diff: diff };
  }

  var decoy = TT.decoyAt(run.scene, x, y);
  if (decoy) {
    run.decoyHits++;
    run.combo = 0; run.comboTimer = 0;
    if (run.clues > 0) {
      run.clues--;
      run.message = 'Reflection lie! It stole 1 clue. No flood.';
    } else {
      run.timeLeft = Math.max(0, run.timeLeft - 5);
      run.message = 'Reflection lie! No clues, so it stole 5 seconds.';
    }
    run.messageT = 3.5;
    run.banner = 'THAT REFLECTION LIED!';
    run.bannerT = Math.max(run.bannerT, 1.8);
    return { result: 'decoy', decoy: decoy };
  }

  // A true miss. Dry Boots absorb one; otherwise a street floods.
  run.misses.push({ panel: panel, x: x, y: y });
  run.combo = 0; run.comboTimer = 0;
  if (run.dryBootsT > 0) {
    run.dryBootsT = 0;
    run.message = 'Dry Boots absorbed the miss. No flood.';
    run.messageT = 3;
    return { result: 'miss-free' };
  }
  var tideResult = TT.raiseTide(run, 'miss');
  return { result: 'miss', tideResult: tideResult };
};
