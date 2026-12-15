// Loads the browser scripts into a vm sandbox for node tests.
// Rendering and audio are stubbed; logic runs for real.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILES = [
  'game/js/core/01-seeded-rng-and-clamp.js',
  'game/js/data/9-districts-36-scene-names.js',
  'game/js/data/12-tools-clue-economy.js',
  'game/js/data/48-harbor-curios-codex.js',
  'game/js/world/harbor-object-slots-28-per-scene.js',
  'game/js/world/8-difference-kinds-missing-to-count.js',
  'game/js/world/3-decoy-reflections-that-lie.js',
  'game/js/world/seeded-scene-generator-8-differences.js',
  'game/js/state/save-sanitise-forged-progress.js',
  'game/js/state/game-state-and-screen-router.js',
  'game/js/tide/6-streets-wrong-tap-floods-one.js',
  'game/js/tide/drain-freeze-sandbag-tool-effects.js',
  'game/js/rules/combo-clock-and-elevation-score.js',
  'game/js/rules/tap-judging-found-miss-decoy.js',
  'game/js/rules/win-lose-stars-and-unlocks.js',
  'game/js/fx/found-rings-miss-x-particles.js'
];
export function loadGame() {
  const store = {};
  const sandbox = {
    console, Math, JSON, Number, Object, Array, String, Boolean,
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); }
    }
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  for (const f of FILES) {
    vm.runInContext(readFileSync(join(root, f), 'utf8'), sandbox, { filename: f });
  }
  const TT = sandbox.TT;
  TT.sfx = () => {};
  TT.burst = () => {};
  return TT;
}
