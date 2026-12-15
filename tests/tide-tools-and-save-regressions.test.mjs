import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadGame } from './load-game-scripts.mjs';

const TT = loadGame();
function fresh(scene = 0) { TT.newGame(); TT.startScene(scene); TT.G.now = 100; }

test('wrong taps flood six streets, then the tide wins', () => {
  fresh();
  for (let i = 0; i < 5; i++) assert.equal(TT.judgeTap(0, 0.03, 0.55), 'flooded');
  assert.equal(TT.G.tide, 5);
  TT.judgeTap(0, 0.03, 0.55);
  assert.equal(TT.G.tide, 6);
  assert.equal(TT.G.won, false);
  assert.equal(TT.G.screen, 'result');
});

test('decoy reflections are traps, lantern or not', () => {
  fresh();
  const d = TT.G.scene.decoys[0];
  // only a trap if it does not overlap a real difference
  const overlaps = TT.G.scene.diffs.some((x) => Math.hypot(x.x - d.x, x.y - d.y) < x.r);
  if (!overlaps) assert.equal(TT.judgeTap(1, d.x, d.y), 'flooded');
});

test('found pays a clue; banking trades clues for time and points', () => {
  fresh();
  const d = TT.G.scene.diffs[0];
  TT.judgeTap(0, d.x, d.y);
  assert.equal(TT.G.clues, 3);
  const t = TT.G.time, s = TT.G.score;
  assert.equal(TT.bankClues(), true);
  assert.equal(TT.G.clues, 0);
  assert.equal(TT.G.time, t + 12);
  assert.equal(TT.G.score, s + 75);
  assert.equal(TT.bankClues(), false);
});

test('all twelve tools fire and charge their clue cost', () => {
  for (const tool of TT.TOOLS) {
    fresh(3);
    TT.G.clues = 9;
    const before = TT.G.clues;
    assert.equal(TT.useTool(tool.id), true, tool.id);
    // Second Bell finds a lie, which pays a clue back.
    assert.equal(TT.G.clues, before - tool.cost + (tool.id === 'second' ? 1 : 0), tool.id);
  }
  fresh();
  TT.G.clues = 0;
  assert.equal(TT.useTool('drain'), false);
});

test('sandbag and anchor each stop a flood', () => {
  fresh();
  TT.G.clues = 5;
  TT.useTool('sandbag');
  assert.equal(TT.judgeTap(0, 0.03, 0.55), 'blocked');
  assert.equal(TT.G.tide, 0);
  TT.useTool('anchor');
  assert.equal(TT.judgeTap(0, 0.03, 0.55), 'anchored');
  assert.equal(TT.G.tide, 0);
});

test('clock runs out and loses; freeze stops it', () => {
  fresh();
  TT.G.time = 0.5;
  TT.tickClock(0.2);
  assert.ok(TT.G.time > 0);
  TT.G.freezeUntil = TT.G.now + 10;
  TT.tickClock(5);
  assert.ok(TT.G.time > 0);
  TT.G.freezeUntil = 0;
  TT.tickClock(1);
  assert.equal(TT.G.won, false);
});

test('forged saves are clamped to earned progress', () => {
  const s = TT.sanitiseSave({
    unlocked: 36, finished: -5, muted: 'yes',
    stars: { 0: 99, 35: 3, x: 3 }, curios: ['Brass Gull', 'Fake Curio', 'Brass Gull'],
    best: { 0: 1e12 }
  });
  assert.equal(s.unlocked, 2); // only scene 1 starred, so scene 2 unlocked
  assert.equal(s.stars[0], 3);
  assert.equal(s.curios.join(','), 'Brass Gull');
  assert.equal(s.muted, false);
  assert.equal(TT.sanitiseSave(null).unlocked, 1);
  assert.equal(TT.sanitiseSave('junk').unlocked, 1);
});

test('dry finish earns three stars, a curio and the next scene', () => {
  fresh(0);
  for (const d of [...TT.G.scene.diffs]) TT.judgeTap(0, d.x, d.y);
  assert.equal(TT.G.result.stars, 3);
  assert.ok(TT.G.result.curios.length >= 1);
  assert.ok(TT.G.save.unlocked >= 2);
});

test('layout regression: one signal row, no banner over panels', () => {
  // Panels start below the 52px signal row and end above the strip.
  assert.ok(TT.PANELS[0].y >= 52);
  assert.ok(TT.PANELS[0].y + TT.PANELS[0].h <= TT.BOTTOM_Y);
  assert.equal(TT.PANELS[1].x - (TT.PANELS[0].x + TT.PANELS[0].w), 28);
});
