// Tool effects: spend clue tokens or bank them. Returns {ok, message}.
// Banking is free and final for those clues: that is the core dilemma.
TT.useTool = function (run, toolId) {
  var tool = TT.toolById(toolId);
  if (!tool) return { ok: false, message: 'Unknown tool' };
  if (run.over) return { ok: false, message: 'Scene is over' };
  var used = run.toolsUsed[toolId] || 0;
  if (used >= tool.uses) return { ok: false, message: tool.full + ' is spent' };
  if (run.clues < tool.cost) return { ok: false, message: 'Need ' + tool.cost + ' clues for ' + tool.full };

  var msg = '';
  switch (toolId) {
    case 'drain':
      if (run.tide <= 0) return { ok: false, message: 'Tide is already at the floor' };
      run.tide = Math.max(0, run.tide - 2);
      msg = 'Drain Pump: tide drops 2 streets!';
      break;
    case 'freeze': run.freezeT = 15; msg = 'Tide frozen for 15 seconds.'; break;
    case 'sandbag': run.sandbags++; msg = 'Sandbag stacked. Next flood is blocked.'; break;
    case 'hint': case 'bell': {
      var target = TT.hintTarget(run);
      if (!target) return { ok: false, message: 'Nothing left to hint' };
      run.hintId = target.id; run.hintT = 5;
      if (toolId === 'bell') { run.freezeT = 15; msg = 'Bell tolls: tide frozen, lantern lit!'; }
      else msg = 'Hint Lantern pulses on one difference.';
      break;
    }
    case 'mirror': run.mirrorT = 8; msg = 'Mirror Check: lying reflections marked!'; break;
    case 'second': {
      var found = TT.secondLook(run);
      if (!found) return { ok: false, message: 'Nothing left to find' };
      msg = 'Second Look found: ' + found.label;
      break;
    }
    case 'clock': run.timeLeft += 20; msg = 'Clock Wind: +20 seconds.'; break;
    case 'magnet': run.magnetFinds = 3; msg = 'Clue Magnet: next 3 finds earn +1 clue.'; break;
    case 'chart': run.chartT = 8; msg = 'Tide Chart: left per street shown.'; break;
    case 'boots': run.dryBootsT = 12; msg = 'Dry Boots: tap flooded spots, one miss is free.'; break;
    case 'bank':
      if (run.clues <= 0) return { ok: false, message: 'No clues to bank' };
      run.banked += run.clues;
      run.score += run.clues * 50;
      msg = 'Banked ' + run.clues + ' clues for +' + (run.clues * 50) + ' score!';
      run.clues = 0;
      break;
  }
  run.clues -= tool.cost;
  run.toolsUsed[toolId] = used + 1;
  run.message = msg; run.messageT = 3.5;
  return { ok: true, message: msg, tool: tool };
};
TT.hintTarget = function (run) {
  // Prefer the difference closest to drowning: lowest street first.
  var left = run.scene.differences.filter(function (d) { return !TT.isFound(run, d.id); });
  if (!left.length) return null;
  left.sort(function (a, b) { return a.street - b.street || b.y - a.y; });
  return left[0];
};
TT.secondLook = function (run) {
  var left = run.scene.differences.filter(function (d) { return !TT.isFound(run, d.id); });
  if (!left.length) return null;
  var dry = left.filter(function (d) { return !TT.isFlooded(run, d.y); });
  var target = (dry.length ? dry : left)[0];
  TT.awardFind(run, target, 'second');
  return target;
};
