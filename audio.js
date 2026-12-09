(function () {
  "use strict";

  var audioCtx = null;
  var soundEnabled = true;

  function ensureContext() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, volume, type) {
    var ctx = ensureContext();
    if (!ctx) return;

    var now = ctx.currentTime + startOffset;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();

    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function playCelebrationMelody() {
    if (!soundEnabled) return;
    // Gentle music-box phrasing of the Happy Birthday motif + warm final chord
    var notes = [
      { f: 392.0, t: 0.0, d: 0.24 },   // G4
      { f: 392.0, t: 0.24, d: 0.2 },   // G4
      { f: 440.0, t: 0.46, d: 0.42 },  // A4
      { f: 392.0, t: 0.9, d: 0.42 },   // G4
      { f: 523.25, t: 1.34, d: 0.42 }, // C5
      { f: 493.88, t: 1.78, d: 0.78 }, // B4
      // Shimmering triad resolve
      { f: 523.25, t: 2.65, d: 1.1 },  // C5
      { f: 659.25, t: 2.72, d: 1.1 },  // E5
      { f: 783.99, t: 2.8, d: 1.15 }   // G5
    ];
    for (var i = 0; i < notes.length; i++) {
      playTone(notes[i].f, notes[i].t, notes[i].d, 0.065, "sine");
      playTone(notes[i].f * 2, notes[i].t, notes[i].d * 0.7, 0.018, "triangle");
    }
    if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
      try {
        window.dispatchEvent(new CustomEvent("wishwell:chime-start", { detail: { durationMs: 4100 } }));
      } catch (err) { }
    }
  }

  function getNoiseBuffer(ctx, durationSec) {
    var sampleRate = ctx.sampleRate || 44100;
    var length = Math.max(1, Math.floor(sampleRate * durationSec));
    var buf = ctx.createBuffer(1, length, sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  function playRocketAscent() {
    var ctx = ensureContext();
    if (!ctx) return;
    var now = ctx.currentTime;

    var src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx, 0.65);

    var filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(2.6, now);
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + 0.56);

    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    src.start(now);
    src.stop(now + 0.6);
  }

  function playFireworkBlast() {
    var ctx = ensureContext();
    if (!ctx) return;
    var now = ctx.currentTime;

    // 1. Deep aerial sub-boom punch
    var subOsc = ctx.createOscillator();
    var subGain = ctx.createGain();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(135, now);
    subOsc.frequency.exponentialRampToValueAtTime(32, now + 0.42);
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.42, now + 0.015);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 0.58);

    // 2. Wide sky concussion burst noise
    var burstSrc = ctx.createBufferSource();
    burstSrc.buffer = getNoiseBuffer(ctx, 1.15);
    var burstFilter = ctx.createBiquadFilter();
    burstFilter.type = "lowpass";
    burstFilter.frequency.setValueAtTime(2400, now);
    burstFilter.frequency.exponentialRampToValueAtTime(160, now + 0.72);
    var burstGain = ctx.createGain();
    burstGain.gain.setValueAtTime(0.001, now);
    burstGain.gain.linearRampToValueAtTime(0.36, now + 0.012);
    burstGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.88);
    burstSrc.connect(burstFilter);
    burstFilter.connect(burstGain);
    burstGain.connect(ctx.destination);
    burstSrc.start(now);
    burstSrc.stop(now + 0.92);

    // 3. Crisp shimmering golden crackle snaps
    var crackleOffsets = [0.07, 0.14, 0.21, 0.29, 0.38, 0.49];
    for (var c = 0; c < crackleOffsets.length; c++) {
      var st = now + crackleOffsets[c];
      var crSrc = ctx.createBufferSource();
      crSrc.buffer = getNoiseBuffer(ctx, 0.045);
      var crFilter = ctx.createBiquadFilter();
      crFilter.type = "bandpass";
      crFilter.frequency.setValueAtTime(3000 + c * 320, st);
      crFilter.Q.setValueAtTime(3.2, st);
      var crGain = ctx.createGain();
      crGain.gain.setValueAtTime(0.001, st);
      crGain.gain.linearRampToValueAtTime(0.095 - c * 0.011, st + 0.004);
      crGain.gain.exponentialRampToValueAtTime(0.0001, st + 0.04);
      crSrc.connect(crFilter);
      crFilter.connect(crGain);
      crGain.connect(ctx.destination);
      crSrc.start(st);
      crSrc.stop(st + 0.045);
    }
  }

  function setSoundEnabled(enabled) {
    soundEnabled = Boolean(enabled);
    if (soundEnabled) {
      ensureContext();
    }
  }

  function isSoundEnabled() {
    return soundEnabled;
  }

  var siteBgmInitEl = typeof document !== "undefined" ? document.getElementById("siteBgmAudio") : null;
  if (siteBgmInitEl) {
    siteBgmInitEl.muted = false;
    siteBgmInitEl.volume = 0.006;
  }

  window.WishAudio = {
    setSoundEnabled: setSoundEnabled,
    isSoundEnabled: isSoundEnabled,
    playCelebrationMelody: playCelebrationMelody,
    playRocketAscent: playRocketAscent,
    playFireworkBlast: playFireworkBlast
  };
})();
