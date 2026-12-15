// One game state, five screens: play, map, ledger, codex, result.
// The play screen is the cover: twin panels, one signal row, tools.
TT.G = null;
TT.newGame = function () {
  TT.G = {
    save: TT.loadSave(),
    screen: 'play', scene: null, sceneIndex: 0,
    time: 90, tide: 0, clues: 2, score: 0, combo: 0, bestCombo: 0,
    misses: 0, message: '', messageUntil: 0, messageKind: 'info',
    freezeUntil: 0, anchorUntil: 0, lanternUntil: 0, spyglassUntil: 0,
    hintUntil: 0, hintSlot: null, sandbag: false, comboNet: false,
    paused: false, help: false, over: false, won: false,
    cursor: { panel: 0, x: 0.5, y: 0.5, on: false },
    mouse: { x: -99, y: -99 },
    startedAt: 0, now: 0, result: null, shot: null
  };
  return TT.G;
};
TT.startScene = function (index) {
  var G = TT.G;
  G.sceneIndex = TT.clamp(index, 0, 35);
  G.scene = TT.makeScene(G.sceneIndex);
  G.screen = 'play';
  G.time = 90; G.tide = 0; G.clues = 2; G.score = 0; G.combo = 0;
  G.bestCombo = 0; G.misses = 0; G.over = false; G.won = false;
  G.sandbag = false; G.comboNet = false; G.paused = false; G.help = false;
  G.freezeUntil = G.anchorUntil = G.lanternUntil = G.spyglassUntil = G.hintUntil = 0;
  G.hintSlot = null; G.result = null;
  TT.say('Find 8 lies. Wrong tap = tide rises!', 'info', 3.2);
};
TT.say = function (msg, kind, secs) {
  TT.G.message = msg;
  TT.G.messageKind = kind || 'info';
  TT.G.messageUntil = TT.G.now + (secs || 2.4);
};
