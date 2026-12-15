// Boot, frame loop, screen composition and ?shot= screenshot presets.
// Presets render real game state (never mock art) for the entry collage.
TT.applyShotPreset = function (shot) {
  TT.ui.shot = shot;
  var save = TT.freshSave();
  if (shot === 'cover') {
    save.unlocked = 36;
    TT.ui.save = save;
    TT.startScene(34);                   // Golden Lighthouse, lantern dusk
    var run = TT.ui.run;
    // Find three spread-out differences so rings read across both panels.
    var sorted = run.scene.differences.slice().sort(function (a, b) { return a.y - b.y; });
    [sorted[0], sorted[2], sorted[4]].forEach(function (d) { run.foundIds.push(d.id); });
    run.tide = 2;                        // bottom streets underwater
    run.timeLeft = 42;
    run.clues = 4; run.banked = 2; run.combo = 3; run.bestCombo = 3;
    run.score = 685;
    run.misses.push({ panel: 1, x: 770, y: 250 });
    run.banner = 'WRONG TAP = TIDE RISES!';
    run.bannerT = 999;
    run.message = 'FOUND: ' + sorted[4].label + '  +150 — bank the clue?';
    run.messageT = 999;
    run.sandbags = 1;
    run.toolsUsed = { sandbag: 1, hint: 1 };
  } else if (shot === 'night') {
    save.unlocked = 36;
    TT.ui.save = save;
    TT.startScene(31);                   // Moon Bell at Indigo Wharf
    var nrun = TT.ui.run;
    var nsorted = nrun.scene.differences.slice().sort(function (a, b) { return a.y - b.y; });
    nsorted.slice(0, 7).forEach(function (d) { nrun.foundIds.push(d.id); });
    nrun.tide = 4;                       // two streets left dry, houses still readable
    nrun.timeLeft = 18;
    nrun.clues = 6; nrun.banked = 4; nrun.combo = 5; nrun.bestCombo = 5;
    nrun.score = 1930;
    nrun.banner = 'TWO STREETS LEFT DRY!';
    nrun.bannerT = 999;
    nrun.message = 'FOUND: ' + nsorted[6].label + '  +210';
    nrun.messageT = 999;
    nrun.sandbags = 1;
    nrun.toolsUsed = { drain: 1, sandbag: 1, hint: 1, mirror: 1 };
  } else if (shot === 'map') {
    save.unlocked = 19;
    for (var s = 0; s < 18; s++) save.stars[s] = (s % 3) + 1;
    TT.ui.save = save;
    TT.startScene(18);
    TT.ui.screen = 'map';
  } else if (shot === 'codex') {
    save.unlocked = 36;
    for (var c = 0; c < 31; c++) save.curios.push(c);
    TT.ui.save = save;
    TT.startScene(0);
    TT.ui.screen = 'codex';
  } else if (shot === 'ledger') {
    save.unlocked = 20;
    for (var k = 0; k < 23; k++) save.curios.push(k);
    TT.ui.save = save;
    TT.startScene(11);
    var r = TT.ui.run;
    r.foundIds = r.scene.differences.map(function (d) { return d.id; });
    r.over = true; r.won = true; r.stars = 3; r.settled = true;
    r.misses = [{ panel: 0, x: 200, y: 200 }];
    r.decoyHits = 1; r.bestCombo = 5; r.timeLeft = 57; r.tide = 2;
    r.banked = 5; r.clues = 0; r.score = 1740;
    r.toolsUsed = { drain: 1, freeze: 1, sandbag: 1, hint: 1, mirror: 1, clock: 1, bank: 1 };
    r.newCurios = [TT.CURIOS[11]];
    TT.ui.screen = 'ledger';
  }
};
TT.drawFrame = function (ctx, t) {
  TT.ui.buttons = [];
  TT.drawBackdrop(ctx);
  var run = TT.ui.run, save = TT.ui.save;
  ctx.save();
  if (run && run.shake > 0 && TT.ui.screen === 'play') {
    var mag = run.shake * 14;
    ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
  }
  if (TT.ui.screen === 'map') {
    TT.drawMap(ctx, save);
  } else if (TT.ui.screen === 'codex') {
    TT.drawCodex(ctx, save);
  } else if (TT.ui.screen === 'ledger') {
    TT.drawLedger(ctx, run, save);
  } else {
    TT.drawHud(ctx, run, t);
    TT.drawPanel(ctx, run, 0, t);
    TT.drawPanel(ctx, run, 1, t);
    TT.drawCenterBadge(ctx, run, t);
    if (run.combo >= 2) {
      ctx.fillStyle = '#e63946';
      TT.art.rr(ctx, 582, 404, 116, 32, 10); ctx.fill();
      ctx.strokeStyle = '#fff7e6'; ctx.lineWidth = 3; ctx.stroke();
      TT.art.text(ctx, 'COMBO x' + run.combo, 640, 421, 19, '#ffffff');
    }
    TT.drawToolBelt(ctx, run);
    TT.drawProofStrip(ctx, run);
    TT.drawSignalBanner(ctx, run, t);
    TT.drawMessageBar(ctx, run);
    TT.drawFx(ctx);
    TT.drawFloaters(ctx);
    if (run.over && !TT.ui.shot) TT.drawSettlementOverlay(ctx, run);
    if (TT.ui.paused && !run.over) TT.drawPaused(ctx);
  }
  ctx.restore();
  if (TT.ui.help) TT.drawHelp(ctx);
};
TT.boot = function () {
  var canvas = document.getElementById('game');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var params = new URLSearchParams(window.location.search);
  var shot = params.get('shot');
  if (shot && ['cover', 'night', 'map', 'codex', 'ledger'].indexOf(shot) >= 0) {
    document.body.classList.add('shot');
    TT.applyShotPreset(shot);
  } else {
    TT.ui.save = TT.loadSave();
    TT.audio.muted = TT.ui.save.muted;
    var startAt = Math.min(TT.ui.save.unlocked - 1, 35);
    // Resume at the first uncleared unlocked scene.
    for (var i = 0; i < TT.ui.save.unlocked; i++) {
      if (!TT.ui.save.stars[i]) { startAt = i; break; }
    }
    TT.startScene(startAt);
  }
  TT.attachMouse(canvas);
  TT.attachKeyboard();
  var last = performance.now();
  var lastTickSecond = -1;
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    TT.ui.time += dt;
    var run = TT.ui.run;
    if (!TT.ui.shot && TT.ui.screen === 'play' && !TT.ui.paused && !TT.ui.help) {
      var wasOver = run.over;
      TT.tickRun(run, dt);
      if (run.timeLeft <= 10 && !run.over) {
        var sec = Math.ceil(run.timeLeft);
        if (sec !== lastTickSecond) { lastTickSecond = sec; TT.sfx('tick'); }
      }
      if (run.over && !wasOver) TT.afterRunChange();
    }
    TT.tickFx(dt);
    TT.drawFrame(ctx, TT.ui.time);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};
if (typeof document !== 'undefined' && document.getElementById) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', TT.boot);
  } else {
    TT.boot();
  }
}
