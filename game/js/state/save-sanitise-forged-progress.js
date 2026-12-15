// Save data + forged/corrupt-save sanitising. Anything out of range, the
// wrong type, or from a tampered file is clamped or dropped, never trusted.
TT.SAVE_KEY = 'two-tides-one-lie-save-v1';
TT.freshSave = function () {
  return { unlocked: 1, stars: {}, curios: [], bankedTotal: 0, bestScore: 0, muted: false, wins: 0 };
};
TT.sanitiseSave = function (raw) {
  var save = TT.freshSave();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return save;
  var num = function (v, lo, hi, dflt) {
    v = Number(v);
    if (!isFinite(v)) return dflt;
    return TT.clamp(Math.floor(v), lo, hi);
  };
  save.unlocked = num(raw.unlocked, 1, 36, 1);
  save.bankedTotal = num(raw.bankedTotal, 0, 100000, 0);
  save.bestScore = num(raw.bestScore, 0, 10000000, 0);
  save.wins = num(raw.wins, 0, 100000, 0);
  save.muted = raw.muted === true;
  if (raw.stars && typeof raw.stars === 'object' && !Array.isArray(raw.stars)) {
    for (var k in raw.stars) {
      var idx = Number(k);
      if (isFinite(idx) && idx >= 0 && idx < 36 && Math.floor(idx) === idx) {
        var s = num(raw.stars[k], 0, 3, 0);
        if (s > 0) save.stars[idx] = s;
      }
    }
  }
  if (Array.isArray(raw.curios)) {
    var seen = {};
    raw.curios.forEach(function (c) {
      var id = Number(c);
      if (isFinite(id) && id >= 0 && id < 48 && Math.floor(id) === id && !seen[id]) {
        seen[id] = true; save.curios.push(id);
      }
    });
    save.curios.sort(function (a, b) { return a - b; });
  }
  // Unlocks can never run ahead of proven stars by more than one scene.
  var proven = 0;
  for (var i = 0; i < 36; i++) if (save.stars[i] > 0) proven = i + 1;
  save.unlocked = Math.min(save.unlocked, Math.max(1, proven + 1));
  return save;
};
TT.loadSave = function () {
  try {
    if (typeof localStorage === 'undefined') return TT.freshSave();
    var text = localStorage.getItem(TT.SAVE_KEY);
    if (!text) return TT.freshSave();
    return TT.sanitiseSave(JSON.parse(text));
  } catch (e) {
    return TT.freshSave();
  }
};
TT.storeSave = function (save) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(TT.SAVE_KEY, JSON.stringify(TT.sanitiseSave(save)));
    }
  } catch (e) { /* private mode: play on without persistence */ }
};
