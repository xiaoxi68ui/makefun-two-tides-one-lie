// Tiny WebAudio synth: chime on find, splash on miss, bell on bank.
// No audio files, no network. M toggles mute, saved with progress.
TT.audioCtx = null;
TT.sfx = function (kind) {
  if (!TT.G || TT.G.save.muted || TT.G.shot) return;
  try {
    if (!TT.audioCtx) TT.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    var ctx = TT.audioCtx, t = ctx.currentTime;
    var notes = {
      found: [880, 1318], miss: [196, 147], tool: [660], bank: [784, 988, 1175],
      bell: [1046, 1568], win: [659, 880, 1108, 1318], lose: [392, 330, 262]
    }[kind] || [660];
    notes.forEach(function (freq, i) {
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = kind === 'miss' || kind === 'lose' ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.16, t + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.09 + 0.32);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t + i * 0.09); osc.stop(t + i * 0.09 + 0.36);
    });
  } catch (e) { /* audio is decoration, never a blocker */ }
};
