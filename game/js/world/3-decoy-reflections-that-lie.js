// Three decoy reflections shimmer in the flood water of every scene.
// They look like differences and are not: tapping one is a wrong tap
// and the tide rises. The Lantern tool exposes them for five seconds.
TT.makeDecoys = function (rand) {
  var decoys = [];
  for (var i = 0; i < 3; i++) {
    decoys.push({
      x: 0.12 + rand() * 0.76,
      y: 0.86 + rand() * 0.10,
      r: 0.045,
      phase: rand() * TT.TAU
    });
  }
  return decoys;
};
TT.decoyAt = function (scene, nx, ny) {
  for (var i = 0; i < scene.decoys.length; i++) {
    var d = scene.decoys[i];
    var dx = nx - d.x, dy = (ny - d.y) * 1.2;
    if (dx * dx + dy * dy <= d.r * d.r) return d;
  }
  return null;
};
