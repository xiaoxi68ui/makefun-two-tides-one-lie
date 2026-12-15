import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadGame } from './load-game-scripts.mjs';

const TT = loadGame();

test('36 scenes, 9 districts, 288 differences, 8 kinds each', () => {
  assert.equal(TT.DISTRICTS.length, 9);
  assert.equal(TT.SCENES.length, 36);
  let total = 0;
  for (let i = 0; i < 36; i++) {
    const scene = TT.makeScene(i);
    assert.equal(scene.diffs.length, 8, scene.name);
    assert.equal(new Set(scene.diffs.map((d) => d.slot)).size, 8);
    assert.equal(new Set(scene.diffs.map((d) => d.kind)).size, 8);
    assert.equal(scene.decoys.length, 3);
    for (const d of scene.diffs) {
      assert.ok(d.r >= 0.055, 'slot big enough to tap: ' + d.slot);
      assert.ok(d.x > 0 && d.x < 1 && d.y > 0 && d.y < 1);
    }
    total += scene.diffs.length;
  }
  assert.equal(total, 288);
});

test('seeded scenes are deterministic', () => {
  const a = TT.makeScene(7), b = TT.makeScene(7);
  assert.deepEqual(a.diffs.map((d) => d.slot + d.kind), b.diffs.map((d) => d.slot + d.kind));
});

test('twin panels own at least 65% of the frame', () => {
  assert.ok(TT.panelAreaShare() >= 0.65, String(TT.panelAreaShare()));
});

test('12 tools and 48 curios, all named', () => {
  assert.equal(TT.TOOLS.length, 12);
  assert.equal(new Set(TT.TOOLS.map((t) => t.key)).size, 12);
  assert.equal(TT.CURIOS.length, 48);
  assert.equal(new Set(TT.CURIOS).size, 48);
});

test('every difference in every scene is findable by tapping it', () => {
  TT.newGame();
  for (let i = 0; i < 36; i++) {
    TT.startScene(i);
    for (const d of [...TT.G.scene.diffs]) {
      assert.equal(TT.judgeTap(i % 2, d.x, d.y), 'found', TT.G.scene.name + ' ' + d.slot);
    }
    assert.equal(TT.G.won, true);
    assert.equal(TT.G.screen, 'result');
  }
});
