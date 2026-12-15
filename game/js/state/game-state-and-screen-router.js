// One run = one scene attempt. Screen router state lives in TT.ui so the
// renderer, input and screenshot presets all read the same truth.
TT.newRun = function (sceneIndex) {
  var scene = TT.generateScene(sceneIndex);
  return {
    sceneIndex: sceneIndex, scene: scene,
    foundIds: [], misses: [], decoyHits: 0,
    tide: 1, tideTimer: scene.tideEvery, timeLeft: scene.timeLimit,
    clues: 1, banked: 0, combo: 0, bestCombo: 0, comboTimer: 0,
    score: 0, toolsUsed: {}, freezeT: 0, sandbags: 0, dryBootsT: 0,
    hintId: null, hintT: 0, mirrorT: 0, chartT: 0, magnetFinds: 0,
    over: false, won: false, stars: 0, message: 'Find 8 differences. Wrong tap = tide rises!',
    messageT: 5, banner: 'WRONG TAP = TIDE RISES!', bannerT: 4,
    shake: 0, elapsed: 0, settled: false, newCurios: []
  };
};
TT.ui = {
  screen: 'play',          // play | map | codex | ledger
  help: false, paused: false,
  save: null, run: null,
  cursor: { panel: 1, x: 500, y: 380, visible: false },
  buttons: [], fx: [], floaters: [],
  shot: null, time: 0
};
TT.remaining = function (run) { return TT.DIFFS_PER_SCENE - run.foundIds.length; };
TT.isFound = function (run, diffId) { return run.foundIds.indexOf(diffId) >= 0; };
TT.startScene = function (index) {
  TT.ui.run = TT.newRun(index);
  TT.ui.screen = 'play';
  TT.ui.paused = false; TT.ui.help = false;
  TT.ui.fx = []; TT.ui.floaters = [];
};
