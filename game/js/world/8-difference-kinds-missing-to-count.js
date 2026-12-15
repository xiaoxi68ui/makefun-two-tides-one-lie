// The 8 difference kinds. Each mutation returns the NOW-panel version of an
// object (or null when it vanished). Every change is oversized on purpose:
// a difference you cannot see at 320px wide is not a difference.
TT.DIFF_KINDS = ['missing', 'extra', 'recolor', 'moved', 'flipped', 'resized', 'sign', 'count'];
TT.CONTRAST = ['#e63946', '#118ab2', '#06d6a0', '#ffbe0b', '#7b2cbf', '#ff6b35', '#2a9d8f', '#ef476f'];
// Which kinds read clearly on which object kinds.
TT.KIND_FITS = {
  orb: ['resized', 'recolor', 'moved'],
  cloud: ['missing', 'extra', 'moved', 'resized'],
  gulls: ['count', 'moved', 'missing'],
  lighthouse: ['recolor', 'flipped', 'sign'],
  clock: ['sign', 'recolor', 'resized'],
  house: ['recolor', 'count', 'flipped'],
  bell: ['missing', 'extra', 'recolor', 'resized'],
  sign: ['sign', 'recolor', 'flipped'],
  lamp: ['missing', 'extra', 'recolor', 'moved'],
  stall: ['recolor', 'sign', 'flipped'],
  crates: ['count', 'missing', 'extra'],
  barrels: ['count', 'missing', 'extra', 'recolor'],
  cat: ['missing', 'extra', 'flipped', 'moved', 'resized', 'recolor'],
  crab: ['missing', 'extra', 'moved', 'resized'],
  boat: ['flipped', 'recolor', 'sign', 'resized', 'moved']
};
TT.mutateObject = function (obj, kind, rand, palette) {
  var now = TT.cloneObj(obj);
  var contrast = TT.CONTRAST.filter(function (c) { return c !== obj.c; });
  switch (kind) {
    case 'missing': return null;
    case 'extra': return now; // generator removes it from THEN instead
    case 'recolor': now.c = TT.pick(contrast, rand); break;
    case 'moved': now.x = TT.clamp(obj.x + (obj.x > 500 ? -92 : 92), 70, 930); break;
    case 'flipped': now.flip = !obj.flip; break;
    case 'resized': now.w = Math.round(obj.w * 1.5); now.h = Math.round(obj.h * 1.5); break;
    case 'sign': {
      var words = TT.SIGN_WORDS.filter(function (w) { return w !== obj.text; });
      if (obj.kind === 'boat' || obj.kind === 'lighthouse' || obj.kind === 'clock') {
        now.v = (obj.v + 1 + Math.floor(rand() * 2)) % 3;   // flag / stripe / hand change
        now.c = TT.pick(contrast, rand);
      } else {
        now.text = TT.pick(words, rand);
        now.c = TT.pick(contrast, rand);
      }
      break;
    }
    case 'count':
      if (obj.kind === 'house') now.lit = obj.lit >= 4 ? obj.lit - 3 : obj.lit + 3;
      else now.count = obj.count >= 4 ? obj.count - 2 : obj.count + 2;
      break;
  }
  return now;
};
TT.diffLabel = function (kind, obj) {
  var names = { orb: 'sun', cloud: 'cloud', gulls: 'gulls', lighthouse: 'lighthouse', clock: 'clock tower',
    house: 'house', bell: 'bell', sign: 'sign', lamp: 'lamp', stall: 'market stall', crates: 'crates',
    barrels: 'barrels', cat: 'cat', crab: 'crab', boat: 'boat' };
  var n = names[obj.kind] || obj.kind;
  switch (kind) {
    case 'missing': return 'The ' + n + ' vanished';
    case 'extra': return 'A new ' + n + ' appeared';
    case 'recolor': return 'The ' + n + ' changed color';
    case 'moved': return 'The ' + n + ' moved';
    case 'flipped': return 'The ' + n + ' flipped';
    case 'resized': return 'The ' + n + ' grew';
    case 'sign': return 'The ' + n + ' sign changed';
    case 'count': return 'The ' + n + ' count changed';
  }
  return n;
};
