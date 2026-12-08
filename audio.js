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

  function playNoiseBurst(duration, cutoffFreq, volume) {
    var ctx = ensureContext();
    if (!ctx) return;

    var sampleCount = Math.floor(ctx.sampleRate * duration);
    var buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.45));
    }

    var source = ctx.createBufferSource();
    source.buffer = buffer;

    var filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = cutoffFreq || 750;
    filter.Q.value = 1.2;

    var gain = ctx.createGain();
    gain.gain.value = volume || 0.08;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
  }

  function playIgnite(stepIndex) {
    if (!soundEnabled) return;
    var scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    var pitch = scale[(stepIndex || 0) % scale.length];
    playNoiseBurst(0.09, 1400, 0.045);
    playTone(pitch, 0, 0.35, 0.055, "triangle");
  }

  function playExtinguish() {
    if (!soundEnabled) return;
    playNoiseBurst(0.18, 520, 0.09);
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

  /* Live Microphone Blow Detector */
  function createMicBlowDetector() {
    var stream = null;
    var micCtx = null;
    var analyser = null;
    var rafId = null;
    var running = false;

    function stop() {
      running = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (stream) {
        var tracks = stream.getTracks();
        for (var i = 0; i < tracks.length; i++) {
          tracks[i].stop();
        }
        stream = null;
      }
      if (micCtx && micCtx.state !== "closed") {
        micCtx.close().catch(function () {});
        micCtx = null;
      }
      analyser = null;
    }

    function start(onStrength, onError) {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (onError) onError("Microphone access is not available in this browser.");
        return;
      }

      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(function (mediaStream) {
          stream = mediaStream;
          var Ctx = window.AudioContext || window.webkitAudioContext;
          micCtx = new Ctx();
          var source = micCtx.createMediaStreamSource(stream);
          analyser = micCtx.createAnalyser();
          analyser.fftSize = 256;
          analyser.smoothingTimeConstant = 0.72;
          source.connect(analyser);

          var freqData = new Uint8Array(analyser.frequencyBinCount);
          running = true;

          function tick() {
            if (!running || !analyser) return;
            analyser.getByteFrequencyData(freqData);

            // Air rushing across a mic concentrates energy in low-mid bins
            var lowSum = 0;
            var bins = Math.min(28, freqData.length);
            for (var i = 1; i < bins; i++) {
              lowSum += freqData[i];
            }
            var avg = lowSum / (bins - 1);
            // Map ~36..125 intensity into 0..1 blow strength
            var strength = Math.max(0, Math.min(1, (avg - 34) / 78));
            if (onStrength) onStrength(strength);

            rafId = requestAnimationFrame(tick);
          }

          tick();
        })
        .catch(function () {
          stop();
          if (onError) {
            onError("Could not access microphone — hold the Blow button or click flames instead.");
          }
        });
    }

    return {
      start: start,
      stop: stop,
      isRunning: function () { return running; }
    };
  }

  window.WishAudio = {
    setSoundEnabled: setSoundEnabled,
    isSoundEnabled: isSoundEnabled,
    playIgnite: playIgnite,
    playExtinguish: playExtinguish,
    playCelebrationMelody: playCelebrationMelody,
    createMicBlowDetector: createMicBlowDetector
  };
})();
