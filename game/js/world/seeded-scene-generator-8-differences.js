// Deterministic scene builder: same index -> same harbor, same 8
// differences, same 3 decoys, forever. Differences are picked far apart
// (>=120 panel units) so tap targets never overlap.
TT.generateScene = function (index) {
  var meta = TT.sceneMeta(index);
  var rand = TT.rng(TT.hashStr('two-tides-scene-' + index));
  var objects = TT.harborSlots(meta, rand);
  var kinds = TT.shuffle(TT.DIFF_KINDS, rand);
  var pool = TT.shuffle(objects, rand);
  var chosen = [], usedKinds = {};
  // First pass: one difference of each of the 8 kinds when a fit exists.
  for (var k = 0; k < kinds.length && chosen.length < 8; k++) {
    var kind = kinds[k];
    for (var i = 0; i < pool.length; i++) {
      var o = pool[i];
      if (usedKinds[o.id]) continue;
      if ((TT.KIND_FITS[o.kind] || []).indexOf(kind) < 0) continue;
      if (!farFromChosen(o, chosen)) continue;
      chosen.push({ obj: o, kind: kind }); usedKinds[o.id] = true; break;
    }
  }
  // Second pass: fill any gap with whatever fits, still far apart.
  for (var p = 0; p < pool.length && chosen.length < 8; p++) {
    var o2 = pool[p];
    if (usedKinds[o2.id] || !farFromChosen(o2, chosen)) continue;
    var fits = TT.KIND_FITS[o2.kind] || ['recolor'];
    chosen.push({ obj: o2, kind: TT.pick(fits, rand) }); usedKinds[o2.id] = true;
  }
  // Third pass: relax spacing rather than ever ship fewer than 8.
  for (var q = 0; q < pool.length && chosen.length < 8; q++) {
    var o3 = pool[q];
    if (usedKinds[o3.id]) continue;
    chosen.push({ obj: o3, kind: TT.pick(TT.KIND_FITS[o3.kind] || ['recolor'], rand) });
    usedKinds[o3.id] = true;
  }

  var diffByObj = {};
  var differences = chosen.map(function (c, i) {
    var then = TT.cloneObj(c.obj);
    var now = TT.mutateObject(c.obj, c.kind, rand, meta.palette);
    if (c.kind === 'extra') then = null;
    var anchor = now || then;
    var d = {
      id: 'diff-' + i, objId: c.obj.id, kind: c.kind,
      x: anchor.x, y: anchor.y,
      r: TT.clamp(Math.max(anchor.w, anchor.h) * 0.52, 58, 86),
      label: TT.diffLabel(c.kind, c.obj),
      street: TT.streetOf(anchor.y),
      points: []
    };
    if (then) d.points.push({ x: then.x, y: then.y });
    if (now && (!then || now.x !== then.x || now.y !== then.y)) d.points.push({ x: now.x, y: now.y });
    diffByObj[c.obj.id] = { then: then, now: now };
    return d;
  });

  var renderObjects = objects.map(function (o) {
    var pair = diffByObj[o.id];
    return { id: o.id, kind: o.kind, then: pair ? pair.then : o, now: pair ? pair.now : o };
  });

  return {
    index: index, meta: meta, name: meta.name, palette: meta.palette,
    objects: renderObjects, differences: differences,
    decoys: TT.makeDecoys(rand, meta.palette, differences),
    timeLimit: meta.timeLimit, tideEvery: meta.tideEvery
  };
  function farFromChosen(o, list) {
    for (var i = 0; i < list.length; i++) {
      if (TT.dist2(o.x, o.y, list[i].obj.x, list[i].obj.y) < 120 * 120) return false;
    }
    return true;
  }
};
TT.diffAt = function (scene, x, y) {
  var best = null, bestD = Infinity;
  for (var i = 0; i < scene.differences.length; i++) {
    var d = scene.differences[i];
    for (var p = 0; p < d.points.length; p++) {
      var dd = TT.dist2(x, y, d.points[p].x, d.points[p].y);
      if (dd <= d.r * d.r && dd < bestD) { best = d; bestD = dd; }
    }
  }
  return best;
};
