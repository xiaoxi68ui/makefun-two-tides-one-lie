// The ONE LIE: 3 water reflections that differ between panels but are NOT
// differences. Tapping one costs a clue (or 5 seconds) and breaks combo,
// but never floods a street. Mirror Check marks them for 8 seconds.
TT.makeDecoys = function (rand, palette, differences) {
  // Candidate water gaps between the boats; keep every decoy at least 105
  // panel units from any real difference so a lie never masks a truth.
  var candidates = [];
  for (var gx = 56; gx <= 948; gx += 16) {
    candidates.push({ x: gx + (rand() * 10 - 5), y: 716 + rand() * 22 });
  }
  candidates = TT.shuffle(candidates, rand);
  var spots = [];
  // Greedy maximin: each decoy sits as far as possible from every real
  // difference and from the decoys already placed.
  while (spots.length < 3) {
    var best = null, bestScore = -1;
    candidates.forEach(function (c) {
      var score = 400;
      (differences || []).forEach(function (d) {
        d.points.forEach(function (pt) {
          score = Math.min(score, Math.sqrt(TT.dist2(c.x, c.y, pt.x, pt.y)));
        });
      });
      spots.forEach(function (s) {
        score = Math.min(score, Math.sqrt(TT.dist2(c.x, c.y, s.x, s.y)) * 0.8);
      });
      if (score > bestScore) { bestScore = score; best = c; }
    });
    spots.push(best);
  }
  return spots.map(function (s, i) {
    return {
      id: 'decoy-' + i, x: s.x, y: s.y, r: 62,
      thenColor: palette.accent, nowColor: TT.CONTRAST[(i * 3 + 1) % TT.CONTRAST.length],
      thenShape: i % 3, nowShape: (i + 1) % 3,
      label: 'Reflection lie'
    };
  });
};
TT.decoyAt = function (scene, x, y) {
  for (var i = 0; i < scene.decoys.length; i++) {
    var d = scene.decoys[i];
    if (TT.dist2(x, y, d.x, d.y) <= d.r * d.r) return d;
  }
  return null;
};
