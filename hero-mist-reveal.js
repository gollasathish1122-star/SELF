(function () {
  "use strict";

  var veilEl = document.getElementById("heroMistVeil");
  var canvasEl = document.getElementById("heroMistCanvas");
  var promptBtn = document.getElementById("heroRevealBtn");
  if (!veilEl || !canvasEl || !promptBtn) return;

  var rootEl = document.documentElement;
  var reducedMotion = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  var state = {
    active: true,
    evaporating: false,
    disposed: false,
    progress: 0,
    startMs: 0,
    rafId: 0,
    midCallbackFired: false,
    onUnlockAudio: null,
    onMidReveal: null,
    onComplete: null
  };

  rootEl.classList.add("is-hero-veiled");

  var renderer = null;
  var curtainScene = null;
  var orthoCam = null;
  var particleScene = null;
  var perspCam = null;

  var curtainGeom = null;
  var curtainMat = null;
  var wispGeom = null;
  var wispMat = null;
  var wispMeta = [];
  var wispTex = null;
  var dustGeom = null;
  var dustMat = null;
  var dustMeta = [];
  var dustTex = null;
  var halfView = { x: 4.4, y: 2.5 };
  var useWebGL = false;

  var pointerUV = { x: 0.5, y: 0.5 };
  var smoothPointerUV = { x: 0.5, y: 0.5 };
  var pointerPresence = 0;

  function createCloudWispTexture(THREE) {
    var size = 256;
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var ctx = c.getContext("2d");

    // Multi-lobe organic vapor cloud sprite so mist looks soft and volumetric
    var lobes = [
      { x: 128, y: 128, r: 108, a: 0.24 },
      { x: 96, y: 112, r: 78, a: 0.16 },
      { x: 158, y: 120, r: 76, a: 0.16 },
      { x: 122, y: 156, r: 82, a: 0.14 },
      { x: 132, y: 92, r: 70, a: 0.14 }
    ];
    for (var i = 0; i < lobes.length; i++) {
      var l = lobes[i];
      var g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
      g.addColorStop(0, "rgba(255, 246, 232, " + l.a + ")");
      g.addColorStop(0.45, "rgba(232, 206, 224, " + (l.a * 0.55) + ")");
      g.addColorStop(1, "rgba(232, 206, 224, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    }
    return new THREE.CanvasTexture(c);
  }

  function createFineDustTexture(THREE) {
    var size = 64;
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var ctx = c.getContext("2d");
    var g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, "rgba(255, 250, 240, 0.95)");
    g.addColorStop(0.28, "rgba(255, 220, 152, 0.55)");
    g.addColorStop(0.7, "rgba(255, 210, 140, 0.12)");
    g.addColorStop(1, "rgba(255, 210, 140, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(c);
  }

  function initWebGL() {
    if (!window.THREE || reducedMotion) return false;
    var THREE = window.THREE;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch (err) {
      return false;
    }

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.autoClear = false;

    curtainScene = new THREE.Scene();
    orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    particleScene = new THREE.Scene();
    perspCam = new THREE.PerspectiveCamera(44, 1, 0.1, 40);
    perspCam.position.set(0, 0, 6);
    perspCam.lookAt(0, 0, 0);

    var w = veilEl.clientWidth || window.innerWidth || 1280;
    var h = veilEl.clientHeight || window.innerHeight || 720;
    var aspect = w / Math.max(1, h);

    // 1. Domain-Warped Frosted Mist & Silk Smoke Veil Shader
    curtainGeom = new THREE.PlaneGeometry(2, 2);
    curtainMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uAspect: { value: aspect },
        uPointer: { value: new THREE.Vector2(0.5, 0.5) },
        uPointerPresence: { value: 0 }
      },
      vertexShader: [
        "varying vec2 vUv;",
        "void main() {",
        "  vUv = uv;",
        "  gl_Position = vec4(position.xy, 0.0, 1.0);",
        "}"
      ].join("\n"),
      fragmentShader: [
        "precision highp float;",
        "varying vec2 vUv;",
        "uniform float uTime;",
        "uniform float uProgress;",
        "uniform float uAspect;",
        "uniform vec2 uPointer;",
        "uniform float uPointerPresence;",
        "",
        "float hash21(vec2 p) {",
        "  p = fract(p * vec2(127.1, 311.7));",
        "  p += dot(p, p + 34.5);",
        "  return fract(p.x * p.y);",
        "}",
        "",
        "float noise2(vec2 p) {",
        "  vec2 i = floor(p);",
        "  vec2 f = fract(p);",
        "  vec2 u = f * f * (3.0 - 2.0 * f);",
        "  return mix(",
        "    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),",
        "    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),",
        "    u.y",
        "  );",
        "}",
        "",
        "float fbm(vec2 p) {",
        "  float v = 0.0;",
        "  float a = 0.5;",
        "  mat2 m = mat2(0.80, -0.60, 0.60, 0.80);",
        "  for (int i = 0; i < 4; i++) {",
        "    v += a * noise2(p);",
        "    p = m * p * 2.02;",
        "    a *= 0.5;",
        "  }",
        "  return v;",
        "}",
        "",
        "void main() {",
        "  // Upward-rising thermal drift accelerates smoothly while evaporating",
        "  float liftShift = uTime * 0.036 + uProgress * uProgress * 0.65;",
        "  vec2 st = vec2(vUv.x * uAspect, vUv.y - liftShift);",
        "",
        "  // Domain-warped FBM yields flowing silk smoke & frosted mist folds",
        "  vec2 q = vec2(",
        "    fbm(st * 1.45 + vec2(0.0, uTime * 0.045)),",
        "    fbm(st * 1.45 + vec2(5.2, 1.3 - uTime * 0.038))",
        "  );",
        "  vec2 r = vec2(",
        "    fbm(st * 2.15 + 2.4 * q + vec2(1.7, 9.2 - uTime * 0.05)),",
        "    fbm(st * 2.15 + 2.4 * q + vec2(8.3, 2.8 + uTime * 0.035))",
        "  );",
        "  float smokeDensity = fbm(st * 1.75 + 2.15 * r);",
        "",
        "  // Subtle pointer mist parting when cursor glides over the curtain",
        "  float pDist = length(vec2((vUv.x - uPointer.x) * uAspect, vUv.y - uPointer.y));",
        "  float pPart = exp(-pDist * pDist * 9.5) * uPointerPresence * (1.0 - uProgress);",
        "",
        "  // Frosted plum mist base + luminous champagne silk & golden-hour curtain shimmer",
        "  float centerFocus = length(vec2((vUv.x - 0.5) * uAspect, vUv.y - 0.46));",
        "  vec3 plumMistShadow = vec3(0.09, 0.042, 0.115);",
        "  vec3 frostedPlum = vec3(0.205, 0.118, 0.24);",
        "  vec3 champagneMist = vec3(0.96, 0.85, 0.69);",
        "  vec3 roseHaze = vec3(0.72, 0.30, 0.48);",
        "",
        "  vec3 col = mix(plumMistShadow, frostedPlum, smoothstep(0.20, 0.80, smokeDensity));",
        "  float shimmerCurtain = smoothstep(0.42, 0.86, q.x * 0.65 + r.y * 0.45);",
        "  col = mix(col, champagneMist, shimmerCurtain * (0.30 + uProgress * 0.24) + pPart * 0.14);",
        "  col += roseHaze * smoothstep(0.52, 0.90, q.y) * 0.11;",
        "  col *= mix(1.08, 0.74, smoothstep(0.15, 0.95, centerFocus));",
        "",
        "  // Upward evaporation: lower veil pockets lift first while mist curls up and dissolves",
        "  float fadeEnvelope = pow(clamp(1.0 - uProgress, 0.0, 1.0), 0.92);",
        "  float verticalLiftMask = smoothstep(-0.25, 1.05, vUv.y + (smokeDensity - 0.5) * 0.56 + (1.0 - uProgress * 1.42));",
        "  float mistAlpha = mix(0.66, 0.88, smokeDensity) - pPart * 0.20;",
        "  float finalAlpha = clamp(mistAlpha * fadeEnvelope * verticalLiftMask, 0.0, 0.92);",
        "  if (finalAlpha <= 0.002) discard;",
        "",
        "  gl_FragColor = vec4(col, finalAlpha);",
        "}"
      ].join("\n")
    });
    curtainScene.add(new THREE.Mesh(curtainGeom, curtainMat));

    // 2. Soft Rising Billowing Mist / Smoke Wisps
    wispTex = createCloudWispTexture(THREE);
    var wispCount = w <= 720 ? 55 : 92;
    var wispPositions = new Float32Array(wispCount * 3);
    var wispColors = new Float32Array(wispCount * 3);

    for (var i = 0; i < wispCount; i++) {
      var bx = (Math.random() - 0.5) * 2.2;
      var by = (Math.random() - 0.5) * 2.2;
      var bz = -0.6 + Math.random() * 1.4;
      wispPositions[i * 3] = bx;
      wispPositions[i * 3 + 1] = by;
      wispPositions[i * 3 + 2] = bz;

      // Subtle ivory silk mist tinted gently with golden warmth and rose dusk
      var tintRoll = Math.random();
      var col = tintRoll < 0.65
        ? [1.0, 0.95, 0.89]
        : (tintRoll < 0.88 ? [1.0, 0.85, 0.58] : [0.88, 0.56, 0.70]);
      wispColors[i * 3] = col[0];
      wispColors[i * 3 + 1] = col[1];
      wispColors[i * 3 + 2] = col[2];

      wispMeta.push({
        baseX: bx,
        baseY: by,
        baseZ: bz,
        idleVx: (Math.random() - 0.5) * 0.025,
        idleVy: 0.014 + Math.random() * 0.022,
        liftSpeed: 0.65 + Math.random() * 0.95,
        curlFreq: 1.4 + Math.random() * 1.6,
        curlAmp: 0.09 + Math.random() * 0.16,
        phase: Math.random() * Math.PI * 2
      });
    }

    wispGeom = new THREE.BufferGeometry();
    wispGeom.setAttribute("position", new THREE.BufferAttribute(wispPositions, 3));
    wispGeom.setAttribute("color", new THREE.BufferAttribute(wispColors, 3));

    wispMat = new THREE.PointsMaterial({
      size: w <= 720 ? 1.85 : 2.35,
      map: wispTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      blending: THREE.NormalBlending
    });
    particleScene.add(new THREE.Points(wispGeom, wispMat));

    // 3. Ethereal Rising Warm Dust Motes (Evaporate gently into sunlit air)
    dustTex = createFineDustTexture(THREE);
    var dustCount = w <= 720 ? 110 : 210;
    var dustPositions = new Float32Array(dustCount * 3);
    var dustColors = new Float32Array(dustCount * 3);

    for (var d = 0; d < dustCount; d++) {
      var dx = (Math.random() - 0.5) * 2.1;
      var dy = (Math.random() - 0.5) * 2.1;
      var dz = -0.3 + Math.random() * 1.6;
      dustPositions[d * 3] = dx;
      dustPositions[d * 3 + 1] = dy;
      dustPositions[d * 3 + 2] = dz;

      var bright = 0.85 + Math.random() * 0.15;
      dustColors[d * 3] = bright;
      dustColors[d * 3 + 1] = bright * (0.86 + Math.random() * 0.12);
      dustColors[d * 3 + 2] = bright * (0.62 + Math.random() * 0.25);

      dustMeta.push({
        baseX: dx,
        baseY: dy,
        baseZ: dz,
        swayFreq: 1.1 + Math.random() * 1.7,
        phase: Math.random() * Math.PI * 2,
        riseMul: 0.8 + Math.random() * 1.15
      });
    }

    dustGeom = new THREE.BufferGeometry();
    dustGeom.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    dustGeom.setAttribute("color", new THREE.BufferAttribute(dustColors, 3));

    dustMat = new THREE.PointsMaterial({
      size: 0.105,
      map: dustTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    particleScene.add(new THREE.Points(dustGeom, dustMat));

    resizeWebGL();
    return true;
  }

  function resizeWebGL() {
    if (!renderer || state.disposed) return;
    var w = veilEl.clientWidth || window.innerWidth || 1280;
    var h = veilEl.clientHeight || window.innerHeight || 720;
    var aspect = w / Math.max(1, h);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    halfView.y = Math.tan((22 * Math.PI) / 180) * 6.0;
    halfView.x = halfView.y * aspect;

    perspCam.aspect = aspect;
    perspCam.updateProjectionMatrix();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);

    if (curtainMat) {
      curtainMat.uniforms.uAspect.value = aspect;
    }
  }

  function cleanupWebGL() {
    if (state.disposed) return;
    state.disposed = true;
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    window.removeEventListener("resize", resizeWebGL);
    veilEl.removeEventListener("pointermove", onPointerMove);
    veilEl.removeEventListener("pointerleave", onPointerLeave);

    if (curtainGeom) curtainGeom.dispose();
    if (curtainMat) curtainMat.dispose();
    if (wispGeom) wispGeom.dispose();
    if (wispMat) wispMat.dispose();
    if (wispTex) wispTex.dispose();
    if (dustGeom) dustGeom.dispose();
    if (dustMat) dustMat.dispose();
    if (dustTex) dustTex.dispose();
    if (renderer) renderer.dispose();
    renderer = null;
  }

  function finishReveal() {
    state.active = false;
    veilEl.hidden = true;
    rootEl.classList.remove("is-hero-veiled", "is-hero-unpacking");
    cleanupWebGL();
    if (typeof state.onComplete === "function") {
      state.onComplete();
    }
  }

  function easeInOutSine(t) {
    return -(Math.cos(Math.PI * t) - 1) / 2;
  }

  var loopOriginMs = performance.now();

  function tick(now) {
    if (state.disposed) return;
    state.rafId = window.requestAnimationFrame(tick);

    var elapsed = (now - loopOriginMs) * 0.001;
    smoothPointerUV.x += (pointerUV.x - smoothPointerUV.x) * 0.07;
    smoothPointerUV.y += (pointerUV.y - smoothPointerUV.y) * 0.07;
    pointerPresence *= 0.96;

    if (state.evaporating) {
      var rawT = Math.min(1, (now - state.startMs) / 2400);
      state.progress = easeInOutSine(rawT);

      if (!state.midCallbackFired && rawT >= 0.34) {
        state.midCallbackFired = true;
        if (typeof state.onMidReveal === "function") {
          state.onMidReveal();
        }
      }

      if (rawT >= 1) {
        finishReveal();
        return;
      }
    }

    if (useWebGL && renderer) {
      curtainMat.uniforms.uTime.value = elapsed;
      curtainMat.uniforms.uProgress.value = state.progress;
      curtainMat.uniforms.uPointer.value.set(smoothPointerUV.x, smoothPointerUV.y);
      curtainMat.uniforms.uPointerPresence.value = pointerPresence;

      // Update rising billowing vapor wisps
      var wPos = wispGeom.attributes.position;
      var evapCurve = Math.pow(state.progress, 1.45);
      for (var i = 0; i < wispMeta.length; i++) {
        var wm = wispMeta[i];
        var idleShiftY = ((wm.baseY + elapsed * wm.idleVy + 1.1) % 2.2) - 1.1;
        var idleShiftX = wm.baseX + Math.sin(elapsed * 0.45 + wm.phase) * 0.09;
        var worldX = idleShiftX * halfView.x + Math.sin(elapsed * wm.curlFreq + wm.phase) * wm.curlAmp * (0.45 + state.progress * 1.6);
        var worldY = idleShiftY * halfView.y + evapCurve * wm.liftSpeed * halfView.y * 1.35;
        var worldZ = wm.baseZ + state.progress * 1.5;
        wPos.setXYZ(i, worldX, worldY, worldZ);
      }
      wPos.needsUpdate = true;

      // Smoke puffs swell upward into visible curling wisps & fade smoothly out
      wispMat.size = (halfView.x < 3 ? 1.85 : 2.35) + state.progress * 1.25;
      wispMat.opacity = (0.24 + Math.sin(state.progress * Math.PI) * 0.28) * (1 - Math.pow(state.progress, 1.6));

      // Update floating golden dust specks lifting into focus
      var dPos = dustGeom.attributes.position;
      for (var d = 0; d < dustMeta.length; d++) {
        var dm = dustMeta[d];
        var dWorldX = dm.baseX * halfView.x + Math.sin(elapsed * dm.swayFreq + dm.phase) * (0.08 + state.progress * 0.34);
        var dWorldY = (((dm.baseY + elapsed * 0.02 + 1.05) % 2.1) - 1.05) * halfView.y + state.progress * dm.riseMul * halfView.y * 1.05;
        var dWorldZ = dm.baseZ + state.progress * 1.2;
        dPos.setXYZ(d, dWorldX, dWorldY, dWorldZ);
      }
      dPos.needsUpdate = true;

      // Dust intensifies during mist evaporation before gently clearing
      dustMat.opacity = (0.40 + Math.sin(state.progress * Math.PI) * 0.52) * (1 - Math.pow(state.progress, 1.4));

      renderer.clear();
      renderer.render(curtainScene, orthoCam);
      renderer.clearDepth();
      renderer.render(particleScene, perspCam);
    }
  }

  function onPointerMove(e) {
    var rect = veilEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerUV.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    pointerUV.y = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / rect.height));
    pointerPresence = 1;
  }

  function onPointerLeave() {
    pointerPresence = 0;
  }

  function reveal(ev) {
    if (state.evaporating || !state.active) return;
    state.evaporating = true;
    state.startMs = performance.now();

    if (typeof state.onUnlockAudio === "function") {
      state.onUnlockAudio();
    }

    rootEl.classList.remove("is-hero-veiled");
    rootEl.classList.add("is-hero-unpacking", "is-hero-unveiled");
    veilEl.classList.add("is-evaporating");
    promptBtn.classList.add("is-dismissed");

    if (reducedMotion || !useWebGL) {
      if (typeof state.onMidReveal === "function") {
        state.onMidReveal();
      }
      window.setTimeout(finishReveal, reducedMotion ? 160 : 620);
      return;
    }

    // Move focus gently out of the disappearing overlay if triggered via keyboard
    if (ev && ev.detail === 0) {
      var heroTitle = document.getElementById("slowmoHeroTitle");
      if (heroTitle) {
        heroTitle.setAttribute("tabindex", "-1");
        heroTitle.focus({ preventScroll: true });
      }
    }
  }

  veilEl.addEventListener("click", function (e) {
    reveal(e);
  });

  useWebGL = initWebGL();
  if (!useWebGL) {
    veilEl.classList.add("is-css-fallback");
  } else {
    window.addEventListener("resize", resizeWebGL);
    veilEl.addEventListener("pointermove", onPointerMove, { passive: true });
    veilEl.addEventListener("pointerleave", onPointerLeave, { passive: true });
    state.rafId = window.requestAnimationFrame(tick);
  }

  window.WishHeroMist = {
    isActive: function () {
      return state.active;
    },
    configure: function (callbacks) {
      if (!callbacks) return;
      state.onUnlockAudio = callbacks.onUnlockAudio || null;
      state.onMidReveal = callbacks.onMidReveal || null;
      state.onComplete = callbacks.onComplete || null;
    },
    reveal: reveal
  };
})();
