// Content proof: 36 scenes x 8 tappable in-bounds differences = 288,
// 3 decoys per scene that never overlap a real difference, deterministic
// regeneration, and every difference visibly changes its object.
import { TT, check, report } from './load-game-scripts.mjs';

check('36 scene names', TT.SCENE_NAMES.length === 36);
check('9 districts', TT.DISTRICTS.length === 9);
check('12 tools', TT.TOOLS.length === 12);
check('48 curios', TT.CURIOS.length === 48);

let totalDiffs = 0;
const kindCounts = {};
for (let i = 0; i < 36; i++) {
  const scene = TT.generateScene(i);
  check(`scene ${i} has 8 differences`, scene.differences.length === 8, scene.differences.length);
  check(`scene ${i} has 3 decoys`, scene.decoys.length === 3);
  check(`scene ${i} has 20+ objects`, scene.objects.length >= 20, scene.objects.length);
  totalDiffs += scene.differences.length;

  const ids = new Set();
  for (const d of scene.differences) {
    kindCounts[d.kind] = (kindCounts[d.kind] || 0) + 1;
    check(`scene ${i} ${d.id} unique object`, !ids.has(d.objId));
    ids.add(d.objId);
    check(`scene ${i} ${d.id} in bounds`, d.x >= 0 && d.x <= 1000 && d.y >= 0 && d.y <= 760, `${d.x},${d.y}`);
    check(`scene ${i} ${d.id} big tap radius`, d.r >= 58, d.r);
    // Tappable: tapping its own point resolves to itself.
    const hit = TT.diffAt(scene, d.points[0].x, d.points[0].y);
    check(`scene ${i} ${d.id} tappable`, hit && hit.id === d.id, hit && hit.id);
    // The object really differs between panels.
    const entry = scene.objects.find((o) => o.id === d.objId);
    const a = entry.then, b = entry.now;
    const differs = (!a && !!b) || (!!a && !b) ||
      (a && b && JSON.stringify(a) !== JSON.stringify(b));
    check(`scene ${i} ${d.id} (${d.kind}) visibly differs`, differs);
    // Decoys never sit on top of a difference.
    for (const decoy of scene.decoys) {
      const dist = Math.hypot(decoy.x - d.x, decoy.y - d.y);
      check(`scene ${i} decoy clear of ${d.id}`, dist > 88, dist);
    }
  }
  // Deterministic: regenerate and compare the full difference set.
  const again = TT.generateScene(i);
  check(`scene ${i} deterministic`,
    JSON.stringify(again.differences) === JSON.stringify(scene.differences) &&
    JSON.stringify(again.decoys) === JSON.stringify(scene.decoys));
}
check('288 differences total', totalDiffs === 288, totalDiffs);
for (const kind of TT.DIFF_KINDS) {
  check(`kind "${kind}" appears across campaign`, (kindCounts[kind] || 0) >= 10, kindCounts[kind]);
}
console.log('kind counts:', kindCounts);
report('36-scenes-288-differences');
