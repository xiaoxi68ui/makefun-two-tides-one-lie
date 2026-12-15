// Save sanitising: a forged or corrupted save can never unlock the
// whole harbor, invent stars, or crash the boot. Every field is
// clamped to what real play can produce.
TT.SAVE_KEY = 'two-tides-one-lie-v3';
TT.defaultSave = function () {
  return { unlocked: 1, stars: {}, curios: [], best: {}, muted: false, finished: 0 };
};
TT.sanitiseSave = function (raw) {
  var s = TT.defaultSave();
  if (!raw || typeof raw !== 'object') return s;
  s.unlocked = TT.clamp(Math.floor(Number(raw.unlocked) || 1), 1, 36);
  s.muted = raw.muted === true;
  s.finished = TT.clamp(Math.floor(Number(raw.finished) || 0), 0, 100000);
  if (raw.stars && typeof raw.stars === 'object') {
    Object.keys(raw.stars).forEach(function (k) {
      var idx = Number(k);
      if (Number.isInteger(idx) && idx >= 0 && idx < 36) {
        s.stars[idx] = TT.clamp(Math.floor(Number(raw.stars[k]) || 0), 0, 3);
      }
    });
  }
  if (raw.best && typeof raw.best === 'object') {
    Object.keys(raw.best).forEach(function (k) {
      var idx = Number(k), v = Number(raw.best[k]);
      if (Number.isInteger(idx) && idx >= 0 && idx < 36 && isFinite(v)) {
        s.best[idx] = TT.clamp(Math.floor(v), 0, 999999);
      }
    });
  }
  if (Array.isArray(raw.curios)) {
    raw.curios.forEach(function (name) {
      if (TT.CURIOS.indexOf(name) >= 0 && s.curios.indexOf(name) < 0) s.curios.push(name);
    });
  }
  // Unlocks must be earned in order: never past the first unstarred scene + 1.
  var earned = 1;
  while (earned < 36 && (s.stars[earned - 1] || 0) > 0) earned++;
  s.unlocked = Math.min(s.unlocked, earned);
  return s;
};
TT.loadSave = function () {
  try {
    return TT.sanitiseSave(JSON.parse(localStorage.getItem(TT.SAVE_KEY) || 'null'));
  } catch (e) { return TT.defaultSave(); }
};
TT.storeSave = function () {
  try { localStorage.setItem(TT.SAVE_KEY, JSON.stringify(TT.G.save)); } catch (e) { /* private mode */ }
};
TT.totalStars = function (save) {
  return Object.keys(save.stars).reduce(function (n, k) { return n + save.stars[k]; }, 0);
};
