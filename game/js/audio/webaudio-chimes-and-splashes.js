// Procedural WebAudio: find chime, miss splash, decoy wobble, tool clink,
// win arpeggio. No audio files, created lazily on first user gesture.
TT.audio = { ctx: null, muted: false };
TT.ensureAudio = function () {
  if (TT.audio.ctx || typeof window === 'undefined') return;
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC) TT.audio.ctx = new AC();
  } catch (e) { /* silent harbor */ }
};
TT.tone = function (freq, dur, type, vol, slideTo, delay) {
  if (TT.audio.muted || !TT.audio.ctx) return;
  var ctx = TT.audio.ctx;
  if (ctx.state === 'suspended') ctx.resume();
  var t0 = ctx.currentTime + (delay || 0);
  var osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
  gain.gain.setValueAtTime(vol || 0.16, t0);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
};
TT.sfx = function (name) {
  TT.ensureAudio();
  switch (name) {
    case 'found': TT.tone(880, 0.16, 'sine', 0.2); TT.tone(1318, 0.22, 'sine', 0.18, null, 0.07); break;
    case 'miss': TT.tone(300, 0.4, 'triangle', 0.22, 70); TT.tone(140, 0.45, 'sine', 0.2, 55, 0.05); break;
    case 'decoy': TT.tone(620, 0.14, 'square', 0.08, 420); TT.tone(420, 0.18, 'square', 0.08, 620, 0.13); break;
    case 'tool': TT.tone(1046, 0.12, 'triangle', 0.16); TT.tone(1568, 0.14, 'triangle', 0.12, null, 0.06); break;
    case 'bank': [784, 988, 1175, 1568].forEach(function (f, i) { TT.tone(f, 0.16, 'triangle', 0.15, null, i * 0.07); }); break;
    case 'flood': TT.tone(220, 0.6, 'sine', 0.2, 60); break;
    case 'win': [523, 659, 784, 1046, 1318].forEach(function (f, i) { TT.tone(f, 0.3, 'triangle', 0.18, null, i * 0.11); }); break;
    case 'lose': [392, 330, 262, 196].forEach(function (f, i) { TT.tone(f, 0.34, 'triangle', 0.16, null, i * 0.14); }); break;
    case 'tick': TT.tone(1200, 0.05, 'square', 0.05); break;
    case 'click': TT.tone(700, 0.06, 'triangle', 0.1); break;
  }
};
