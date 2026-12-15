// All twelve tools, each a real effect bought with clues. Spending a
// clue here means not banking it: that tension is the game.
TT.useTool = function (id) {
  var G = TT.G, tool = TT.toolById(id);
  if (!tool || G.screen !== 'play' || G.over || G.paused) return false;
  if (G.clues < tool.cost) {
    TT.say(tool.name + ' needs ' + tool.cost + ' clues. Bank less, find more!', 'bad', 2.2);
    return false;
  }
  var unfound = G.scene.diffs.filter(function (d) { return !d.found; });
  G.clues -= tool.cost;
  if (id === 'hint' && unfound.length) {
    G.hintSlot = unfound[0].slot; G.hintUntil = G.now + 2.5;
    TT.say('Hint: watch the pulsing ring.', 'info');
  } else if (id === 'freeze') {
    G.freezeUntil = G.now + 10; TT.say('Clock frozen for 10 seconds.', 'good');
  } else if (id === 'drain') {
    G.tide = Math.max(0, G.tide - 1); TT.say('Drained: ' + G.tide + '/6 streets flooded.', 'good');
  } else if (id === 'sandbag') {
    G.sandbag = true; TT.say('Sandbag ready: next flood is blocked.', 'good');
  } else if (id === 'lantern') {
    G.lanternUntil = G.now + 5; TT.say('Lantern lit: decoys exposed!', 'good');
  } else if (id === 'compass') {
    var left = unfound.filter(function (d) { return d.x < 0.5; }).length;
    TT.say('Compass: ' + left + ' lies west, ' + (unfound.length - left) + ' east.', 'info', 3);
  } else if (id === 'bell') {
    G.time += 8; TT.say('Harbor bell: +8 seconds.', 'good');
  } else if (id === 'net') {
    G.comboNet = true; TT.say('Combo net rigged: a miss keeps your combo.', 'good');
  } else if (id === 'anchor') {
    G.anchorUntil = G.now + 20; TT.say('Anchored: tide held for 20 seconds.', 'good');
  } else if (id === 'spyglass') {
    G.spyglassUntil = G.now + 12; TT.say('Spyglass: taps reach further.', 'good');
  } else if (id === 'chart') {
    var top = unfound.filter(function (d) { return d.y < 0.5; }).length;
    TT.say('Tide chart: ' + top + ' lies high, ' + (unfound.length - top) + ' low.', 'info', 3);
  } else if (id === 'second' && unfound.length) {
    TT.foundDiff(unfound[0], true);
  }
  TT.sfx('tool');
  return true;
};
TT.bankClues = function () {
  var G = TT.G;
  if (G.screen !== 'play' || G.over) return false;
  if (G.clues <= 0) { TT.say('No clues to bank. Find a lie first!', 'bad', 2); return false; }
  var n = G.clues;
  G.time += n * TT.BANK_SECONDS_PER_CLUE;
  G.score += n * TT.BANK_POINTS_PER_CLUE;
  G.clues = 0;
  TT.say('Banked ' + n + ' clues: +' + (n * TT.BANK_SECONDS_PER_CLUE) + 's, +' +
         (n * TT.BANK_POINTS_PER_CLUE) + ' pts.', 'good', 2.6);
  TT.sfx('bank');
  return true;
};
