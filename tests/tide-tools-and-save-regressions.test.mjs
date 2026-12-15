// Gameplay regressions: full playthroughs by simulated taps, wrong-tap
// flooding, decoy clue theft, every tool, win/lose, forged-save sanitising.
import { TT, check, report } from './load-game-scripts.mjs';

// --- Full playthrough: tap all 8 differences in several scenes -> win.
for (const idx of [0, 5, 17, 35]) {
  const run = TT.newRun(idx);
  run.tide = 0; // keep low differences dry for the pure tap test
  for (const d of run.scene.differences) {
    const res = TT.applyTap(run, 1, d.points[0].x, d.points[0].y);
    check(`scene ${idx} tap finds ${d.id}`, res.result === 'found', res.result);
  }
  check(`scene ${idx} won`, run.over && run.won);
  check(`scene ${idx} earned clues`, run.clues >= 8, run.clues);
  const save = TT.freshSave();
  save.unlocked = idx + 1;
  const fresh = TT.settleRun(run, save);
  check(`scene ${idx} settles stars`, run.stars >= 1 && run.stars <= 3, run.stars);
  check(`scene ${idx} grants scene curio`, save.curios.includes(idx));
  check(`scene ${idx} unlocks next`, save.unlocked >= Math.min(36, idx + 2));
  check(`scene ${idx} settle is idempotent`, TT.settleRun(run, save).length === 0 && fresh.length >= 1);
}

// --- Wrong tap floods exactly one street; six floods drown the scene.
{
  const run = TT.newRun(0);
  run.tide = 0;
  // Find a guaranteed-empty spot far from diffs and decoys.
  let empty = null;
  outer: for (let x = 40; x < 1000; x += 40) {
    for (let y = 40; y < 760; y += 40) {
      if (!TT.diffAt(run.scene, x, y) && !TT.decoyAt(run.scene, x, y)) { empty = { x, y }; break outer; }
    }
  }
  check('found empty tap spot', !!empty);
  for (let i = 1; i <= 6; i++) {
    const res = TT.applyTap(run, 0, empty.x, empty.y);
    check(`miss ${i} floods to street ${i}`, res.result === 'miss' && run.tide === i, `${res.result}/${run.tide}`);
  }
  check('tide 6 loses', run.over && !run.won);
  check('taps after loss are inert', TT.applyTap(run, 0, empty.x, empty.y).result === 'over');
}

// --- Decoy: steals a clue, never floods; with no clues steals time.
{
  const run = TT.newRun(2);
  const decoy = run.scene.decoys[0];
  const tideBefore = run.tide;
  run.clues = 3;
  const res = TT.applyTap(run, 1, decoy.x, decoy.y);
  check('decoy verdict', res.result === 'decoy', res.result);
  check('decoy steals 1 clue', run.clues === 2);
  check('decoy never floods', run.tide === tideBefore);
  check('decoy is not a difference', TT.remaining(run) === 8);
  run.clues = 0;
  const timeBefore = run.timeLeft;
  TT.applyTap(run, 1, decoy.x, decoy.y);
  check('broke decoy steals 5 seconds', run.timeLeft === timeBefore - 5);
}

// --- Flooded difference refuses taps until drained.
{
  const run = TT.newRun(1);
  const low = run.scene.differences.slice().sort((a, b) => b.y - a.y)[0];
  run.tide = 6 - 1; // street 5: almost everything underwater, not yet lost
  run.over = false;
  const res = TT.applyTap(run, 1, low.points[0].x, low.points[0].y);
  check('flooded tap refused', res.result === 'flooded', res.result);
  run.clues = 5;
  check('drain tool works', TT.useTool(run, 'drain').ok && run.tide === 3);
  run.tide = 0;
  check('drained tap finds', TT.applyTap(run, 1, low.points[0].x, low.points[0].y).result === 'found');
}

// --- Every tool: cost, uses, and effect.
{
  const run = TT.newRun(3);
  run.clues = 30; run.tide = 4;
  check('freeze', TT.useTool(run, 'freeze').ok && run.freezeT === 15);
  check('sandbag', TT.useTool(run, 'sandbag').ok && run.sandbags === 1);
  const tideBefore = run.tide;
  TT.raiseTide(run, 'miss');
  check('sandbag blocks flood', run.tide === tideBefore && run.sandbags === 0);
  check('hint targets a remaining diff', TT.useTool(run, 'hint').ok && !!run.hintId);
  check('mirror', TT.useTool(run, 'mirror').ok && run.mirrorT === 8);
  const foundBefore = run.foundIds.length;
  check('second look finds', TT.useTool(run, 'second').ok && run.foundIds.length === foundBefore + 1);
  check('second look single use', !TT.useTool(run, 'second').ok);
  const timeBefore = run.timeLeft;
  check('clock +20s', TT.useTool(run, 'clock').ok && run.timeLeft === timeBefore + 20);
  check('magnet', TT.useTool(run, 'magnet').ok && run.magnetFinds === 3);
  check('chart', TT.useTool(run, 'chart').ok && run.chartT === 8);
  check('boots', TT.useTool(run, 'boots').ok && run.dryBootsT === 12);
  check('bell freeze+hint', TT.useTool(run, 'bell').ok && run.freezeT === 15 && !!run.hintId);
  const cluesBeforeBank = run.clues;
  const scoreBeforeBank = run.score;
  check('bank all clues', TT.useTool(run, 'bank').ok && run.clues === 0 &&
    run.banked === cluesBeforeBank && run.score === scoreBeforeBank + cluesBeforeBank * 50);
  check('bank with no clues refused', !TT.useTool(run, 'bank').ok);
  run.clues = 0;
  check('unaffordable tool refused', !TT.useTool(run, 'drain').ok);
  check('unknown tool refused', !TT.useTool(run, 'nope').ok);
}

// --- Clock: timer expiry loses; tide clock floods on schedule; freeze holds.
{
  const run = TT.newRun(0);
  run.timeLeft = 0.5;
  TT.tickRun(run, 1);
  check('time out loses', run.over && !run.won);

  const run2 = TT.newRun(0);
  run2.tide = 1;
  TT.tickRun(run2, run2.scene.tideEvery + 0.1);
  check('tide clock floods a street', run2.tide === 2, run2.tide);

  const run3 = TT.newRun(0);
  run3.freezeT = 60;
  TT.tickRun(run3, 30);
  check('freeze holds the tide clock', run3.tide === 1, run3.tide);
}

// --- Combo + magnet clue economy.
{
  const run = TT.newRun(4);
  run.tide = 0; run.clues = 0;
  TT.useTool(run, 'magnet'); // costs 1 but clues=0 -> refused; grant first
  run.clues = 5;
  check('magnet armed', TT.useTool(run, 'magnet').ok);
  const cluesBefore = run.clues;
  const d = run.scene.differences[0];
  TT.applyTap(run, 0, d.points[0].x, d.points[0].y);
  check('magnet find earns 2 clues', run.clues === cluesBefore + 2, run.clues);
  check('combo starts', run.combo === 1);
  const d2 = run.scene.differences[1];
  TT.applyTap(run, 0, d2.points[0].x, d2.points[0].y);
  check('combo chains', run.combo === 2 && run.bestCombo === 2);
}

// --- Forged / corrupt save sanitising.
{
  const forged = TT.sanitiseSave({
    unlocked: 999, stars: { 0: 3, 1: 99, 40: 3, x: 2, '2': -5 },
    curios: [0, 1, 1, 47, 48, -3, '5', null, {}],
    bankedTotal: -50, bestScore: 'lots', wins: 2.9, muted: 'yes'
  });
  check('forged unlock clamped to proven+1', forged.unlocked === 3, forged.unlocked);
  check('forged stars clamped', forged.stars[0] === 3 && forged.stars[1] === 3 && !forged.stars[40] && !forged.stars[2]);
  check('forged curios deduped/ranged', JSON.stringify(forged.curios) === JSON.stringify([0, 1, 5, 47]), forged.curios);
  check('forged numbers sanitised', forged.bankedTotal === 0 && forged.bestScore === 0 && forged.wins === 2);
  check('forged muted not trusted', forged.muted === false);
  check('null save -> fresh', TT.sanitiseSave(null).unlocked === 1);
  check('string save -> fresh', TT.sanitiseSave('hacked').unlocked === 1);
  check('array save -> fresh', TT.sanitiseSave([1, 2]).curios.length === 0);
  const legit = TT.sanitiseSave({ unlocked: 5, stars: { 0: 3, 1: 2, 2: 3, 3: 1 }, curios: [0, 1, 2, 3], muted: true });
  check('legit save preserved', legit.unlocked === 5 && legit.muted === true && legit.curios.length === 4);
}

// --- R1 polish layout: twin panels dominate, belt/strip never overlap them.
{
  const panels = TT.LAYOUT.panels;
  check('panels are 492 tall', panels.every((q) => q.h === 492));
  check('panels end above belt', panels[0].y + panels[0].h <= TT.LAYOUT.beltY);
  check('belt ends above strip', TT.LAYOUT.beltY + TT.LAYOUT.beltH <= TT.LAYOUT.stripY);
  check('strip fits canvas', TT.LAYOUT.stripY + 46 <= 720);
  check('center badge renderer exists', typeof TT.drawCenterBadge === 'function');
  const c = TT.canvasToPanel(panels[1].x + panels[1].w / 2, panels[1].y + panels[1].h / 2);
  check('panel center maps to panel space', c && c.panel === 1 && Math.abs(c.x - 500) < 1 && Math.abs(c.y - 380) < 1, JSON.stringify(c));
}

report('tide-tools-and-save-regressions');
