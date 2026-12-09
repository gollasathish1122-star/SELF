(function () {
  "use strict";

  var canvas = document.getElementById("storybookThreeCanvas");
  var host = document.getElementById("slideBlastFinale") || document.getElementById("slideStorybook");
  if (!canvas || !host) return;

  var reducedMotion = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  var isVisible = false;
  var celebrateBoost = 0;
  var isCelebrated = false;
  var blastActive = false;
  var blastElapsed = 0;
  var pointerX = 0;
  var pointerY = 0;
  var smoothX = 0;
  var smoothY = 0;
  var petalBurstFired = false;
  var activeRecipient = "NISHALLUUUU";

  if ("IntersectionObserver" in window) {
    var visObserver = new IntersectionObserver(
      function (entries) {
        if (entries[0]) isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.04 }
    );
    visObserver.observe(host);
  } else {
    isVisible = true;
  }

  host.addEventListener("pointermove", function (e) {
    var rect = host.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  }, { passive: true });

  host.addEventListener("pointerleave", function () {
    pointerX = 0;
    pointerY = 0;
  }, { passive: true });

  var fallbackCtrl = null;
  if (!window.THREE) {
    fallbackCtrl = initFallback2D();
    window.__wishStorybookFinale = {
      celebrate: function (recipientName) {
        isCelebrated = true;
        celebrateBoost = 1;
        if (fallbackCtrl) fallbackCtrl.blast(recipientName);
      },
      triggerBigBlast: function (recipientName) {
        isCelebrated = true;
        celebrateBoost = 1;
        if (fallbackCtrl) fallbackCtrl.blast(recipientName);
      },
      resetFinale: function () {
        isCelebrated = false;
        celebrateBoost = 0;
        if (fallbackCtrl) fallbackCtrl.reset();
      }
    };
    return;
  }

  var THREE = window.THREE;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
  } catch (err) {
    fallbackCtrl = initFallback2D();
    window.__wishStorybookFinale = {
      celebrate: function (recipientName) {
        isCelebrated = true;
        celebrateBoost = 1;
        if (fallbackCtrl) fallbackCtrl.blast(recipientName);
      },
      triggerBigBlast: function (recipientName) {
        isCelebrated = true;
        celebrateBoost = 1;
        if (fallbackCtrl) fallbackCtrl.blast(recipientName);
      },
      resetFinale: function () {
        isCelebrated = false;
        celebrateBoost = 0;
        if (fallbackCtrl) fallbackCtrl.reset();
      }
    };
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(44, 1, 0.1, 90);
  camera.position.set(0, 0, 14);

  // Warm celebration key light for 3D falling bougainvillea & jasmine petals
  scene.add(new THREE.HemisphereLight(0xffe6c4, 0x24102b, 1.05));
  var keyLight = new THREE.DirectionalLight(0xffd48b, 1.45);
  keyLight.position.set(-4, 6, 8);
  scene.add(keyLight);

  function createGlowTexture(size, fourPointStar) {
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var ctx = c.getContext("2d");
    var half = size / 2;

    if (fourPointStar) {
      var core = ctx.createRadialGradient(half, half, 0, half, half, half * 0.65);
      core.addColorStop(0, "rgba(255, 252, 238, 1)");
      core.addColorStop(0.35, "rgba(248, 212, 138, 0.62)");
      core.addColorStop(1, "rgba(248, 212, 138, 0)");
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, size, size);

      ctx.save();
      ctx.translate(half, half);
      for (var k = 0; k < 2; k++) {
        ctx.rotate(Math.PI / 2);
        var ray = ctx.createLinearGradient(-half * 0.9, 0, half * 0.9, 0);
        ray.addColorStop(0, "rgba(255, 244, 214, 0)");
        ray.addColorStop(0.5, "rgba(255, 248, 224, 0.88)");
        ray.addColorStop(1, "rgba(255, 244, 214, 0)");
        ctx.fillStyle = ray;
        ctx.beginPath();
        ctx.ellipse(0, 0, half * 0.88, size * 0.036, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else {
      var g = ctx.createRadialGradient(half, half, 0, half, half, half);
      g.addColorStop(0, "rgba(255, 248, 224, 1)");
      g.addColorStop(0.28, "rgba(246, 200, 118, 0.72)");
      g.addColorStop(0.7, "rgba(220, 134, 72, 0.2)");
      g.addColorStop(1, "rgba(220, 134, 72, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    }

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createBougainvilleaTexture(pal) {
    var size = 256;
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var ctx = c.getContext("2d");

    function tracePath() {
      // Botanical ovate-pointed bougainvillea paper bract (slender base -> tapered tip)
      ctx.beginPath();
      ctx.moveTo(128, 240);
      ctx.bezierCurveTo(90, 212, 62, 160, 68, 108);
      ctx.bezierCurveTo(72, 66, 98, 28, 128, 12);
      ctx.bezierCurveTo(158, 28, 184, 66, 188, 108);
      ctx.bezierCurveTo(194, 160, 166, 212, 128, 240);
      ctx.closePath();
    }

    ctx.save();
    tracePath();
    ctx.clip();
    var grad = ctx.createRadialGradient(128, 206, 12, 128, 118, 165);
    grad.addColorStop(0, pal.base);
    grad.addColorStop(0.55, pal.mid);
    grad.addColorStop(0.92, pal.edge);
    grad.addColorStop(1, "rgba(255, 168, 204, 0.72)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle papery midrib & branching lateral veins
    ctx.strokeStyle = "rgba(255, 218, 232, 0.32)";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(128, 236);
    ctx.quadraticCurveTo(125, 128, 128, 20);
    ctx.stroke();

    ctx.lineWidth = 1.1;
    ctx.strokeStyle = "rgba(255, 214, 228, 0.22)";
    var veinRows = [
      [188, 86, 146],
      [154, 78, 108],
      [118, 84, 72],
      [82, 98, 46]
    ];
    for (var v = 0; v < veinRows.length; v++) {
      var vy = veinRows[v][0];
      var lx = veinRows[v][1];
      var ty = veinRows[v][2];
      ctx.beginPath();
      ctx.moveTo(128, vy);
      ctx.quadraticCurveTo(lx + 18, (vy + ty) * 0.52, lx, ty);
      ctx.moveTo(128, vy);
      ctx.quadraticCurveTo(256 - lx - 18, (vy + ty) * 0.52, 256 - lx, ty);
      ctx.stroke();
    }
    ctx.restore();

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createShockRingTexture() {
    var size = 256;
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var ctx = c.getContext("2d");
    var half = size / 2;
    var g = ctx.createRadialGradient(half, half, half * 0.12, half, half, half);
    g.addColorStop(0, "rgba(255, 236, 186, 0)");
    g.addColorStop(0.58, "rgba(255, 216, 138, 0)");
    g.addColorStop(0.74, "rgba(255, 224, 158, 0.72)");
    g.addColorStop(0.84, "rgba(255, 168, 202, 0.45)");
    g.addColorStop(1, "rgba(255, 216, 138, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createJasmineTexture() {
    var size = 192;
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var ctx = c.getContext("2d");
    ctx.translate(96, 96);
    for (var i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 6);
      var grad = ctx.createRadialGradient(0, -14, 2, 0, -44, 52);
      grad.addColorStop(0, "#fff8dc");
      grad.addColorStop(0.5, "#fffdf8");
      grad.addColorStop(1, "rgba(255, 248, 240, 0.9)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -3);
      ctx.bezierCurveTo(17, -18, 19, -58, 0, -78);
      ctx.bezierCurveTo(-19, -58, -17, -18, 0, -3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    var ctr = ctx.createRadialGradient(0, 0, 1, 0, 0, 12);
    ctr.addColorStop(0, "#ffd875");
    ctr.addColorStop(1, "rgba(255, 232, 165, 0)");
    ctx.fillStyle = ctr;
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();
    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  var lanternTex = createGlowTexture(128, false);
  var starTex = createGlowTexture(128, true);

  /* ------------------------------------------------------------
     1. Deep Constellation Twinkle Field
     ------------------------------------------------------------ */
  var isNarrow = (host.clientWidth || window.innerWidth) < 760;
  var STAR_COUNT = reducedMotion ? 45 : (isNarrow ? 115 : 195);
  var starPos = new Float32Array(STAR_COUNT * 3);
  var starColors = new Float32Array(STAR_COUNT * 3);
  var starMeta = [];

  var cIvory = new THREE.Color(0xfff4d8);
  var cGold = new THREE.Color(0xf4cf86);
  var cRose = new THREE.Color(0xdf4580);

  for (var i = 0; i < STAR_COUNT; i++) {
    var sx = (Math.random() - 0.5) * 24;
    var sy = (Math.random() - 0.5) * 14;
    var sz = -4 - Math.random() * 10;
    starPos[i * 3] = sx;
    starPos[i * 3 + 1] = sy;
    starPos[i * 3 + 2] = sz;

    var sc = i % 6 === 0 ? cRose : (i % 2 === 0 ? cGold : cIvory);
    starColors[i * 3] = sc.r;
    starColors[i * 3 + 1] = sc.g;
    starColors[i * 3 + 2] = sc.b;

    starMeta.push({
      baseY: sy,
      phase: Math.random() * Math.PI * 2,
      speed: 0.0008 + Math.random() * 0.0022
    });
  }

  var starGeom = new THREE.BufferGeometry();
  starGeom.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  starGeom.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

  var starMat = new THREE.PointsMaterial({
    size: 0.34,
    map: starTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  var starPoints = new THREE.Points(starGeom, starMat);
  scene.add(starPoints);

  /* ------------------------------------------------------------
     2. Floating Warm Sky Lanterns
     ------------------------------------------------------------ */
  var LANTERN_COUNT = reducedMotion ? 6 : (isNarrow ? 12 : 20);
  var lanternGroup = new THREE.Group();
  var lanterns = [];
  scene.add(lanternGroup);

  for (var j = 0; j < LANTERN_COUNT; j++) {
    var lMat = new THREE.SpriteMaterial({
      map: lanternTex,
      color: j % 3 === 0 ? 0xffc67c : 0xf6d58e,
      transparent: true,
      opacity: 0.14 + Math.random() * 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    var sprite = new THREE.Sprite(lMat);
    var side = j % 2 === 0 ? -1 : 1;
    var lx = side * (4.0 + Math.random() * 6.4);
    var ly = (Math.random() - 0.5) * 10;
    var lz = -3 + Math.random() * 4.5;
    var lScale = 0.45 + Math.random() * 0.85;

    sprite.position.set(lx, ly, lz);
    sprite.scale.set(lScale, lScale, 1);
    lanternGroup.add(sprite);

    lanterns.push({
      sprite: sprite,
      baseX: lx,
      baseOp: lMat.opacity,
      vy: 0.0036 + Math.random() * 0.0048,
      swayAmp: 0.22 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2
    });
  }

  /* ------------------------------------------------------------
     3. Grand Blast Shockwave Halo (Soft Feathered Aura Pulse)
     ------------------------------------------------------------ */
  var shockGeom = new THREE.PlaneGeometry(1.5, 1.5);
  var shockMat = new THREE.MeshBasicMaterial({
    map: createShockRingTexture(),
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  var shockMesh = new THREE.Mesh(shockGeom, shockMat);
  shockMesh.position.set(0, 0.15, -0.4);
  shockMesh.visible = false;
  scene.add(shockMesh);

  /* ------------------------------------------------------------
     4. Multi-Shell & Continuous Aerial Golden Firecrackers
     ------------------------------------------------------------ */
  var FW_SHELLS = 7;
  var FW_PER_SHELL = isNarrow ? 150 : 250;
  var FW_TOTAL = FW_SHELLS * FW_PER_SHELL;
  var fwPositions = new Float32Array(FW_TOTAL * 3);
  var fwColors = new Float32Array(FW_TOTAL * 3);
  var fwTrailPos = new Float32Array(FW_TOTAL * 2 * 3);
  var fwTrailCol = new Float32Array(FW_TOTAL * 2 * 3);
  var fwData = [];

  for (var f = 0; f < FW_TOTAL; f++) {
    fwPositions[f * 3] = 0;
    fwPositions[f * 3 + 1] = -99;
    fwPositions[f * 3 + 2] = 0;
    fwColors[f * 3] = 1;
    fwColors[f * 3 + 1] = 0.85;
    fwColors[f * 3 + 2] = 0.55;
    fwTrailPos[f * 6 + 1] = -99;
    fwTrailPos[f * 6 + 4] = -99;
    fwData.push({
      shell: Math.floor(f / FW_PER_SHELL),
      vx: 0,
      vy: 0,
      vz: 0,
      ox: 0,
      oy: 0,
      oz: 0,
      r: 1,
      g: 0.85,
      b: 0.54
    });
  }

  var fwGeom = new THREE.BufferGeometry();
  fwGeom.setAttribute("position", new THREE.BufferAttribute(fwPositions, 3));
  fwGeom.setAttribute("color", new THREE.BufferAttribute(fwColors, 3));

  var fwMat = new THREE.PointsMaterial({
    size: isNarrow ? 0.34 : 0.44,
    map: starTex,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  var fwPoints = new THREE.Points(fwGeom, fwMat);
  fwPoints.visible = false;
  fwPoints.frustumCulled = false;
  scene.add(fwPoints);

  var fwTrailGeom = new THREE.BufferGeometry();
  fwTrailGeom.setAttribute("position", new THREE.BufferAttribute(fwTrailPos, 3));
  fwTrailGeom.setAttribute("color", new THREE.BufferAttribute(fwTrailCol, 3));
  var fwTrailMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  var fwTrails = new THREE.LineSegments(fwTrailGeom, fwTrailMat);
  fwTrails.visible = false;
  fwTrails.frustumCulled = false;
  scene.add(fwTrails);

  var shellConfigs = [
    { delay: 0.16, cx: 0.0, cy: 2.3, cz: 0.4, c1: new THREE.Color(0xffdf94), c2: new THREE.Color(0xfff7e2), speed: 7.4 },
    { delay: 0.34, cx: -4.4, cy: 2.9, cz: -0.4, c1: new THREE.Color(0xffc966), c2: new THREE.Color(0xfff3d0), speed: 6.4 },
    { delay: 0.54, cx: 4.5, cy: 2.8, cz: -0.3, c1: new THREE.Color(0xffd88a), c2: new THREE.Color(0xffb5cf), speed: 6.5 },
    { delay: 0.84, cx: -2.6, cy: 1.9, cz: 0.8, c1: new THREE.Color(0xffb347), c2: new THREE.Color(0xffe9a8), speed: 6.0 },
    { delay: 1.12, cx: 2.7, cy: 3.3, cz: 0.5, c1: new THREE.Color(0xdf3574), c2: new THREE.Color(0xffd88a), speed: 6.7 },
    { delay: 1.44, cx: -4.9, cy: 2.1, cz: 0.1, c1: new THREE.Color(0xffd88a), c2: new THREE.Color(0xfff6e8), speed: 6.2 },
    { delay: 1.76, cx: 0.2, cy: 3.5, cz: 0.7, c1: new THREE.Color(0xfff6e8), c2: new THREE.Color(0xffbf58), speed: 7.1 }
  ];
  var shellTriggered = [false, false, false, false, false, false, false];

  // Continuous Background Aerial Golden Firecracker Rockets (3 channels firing sequentially in the air)
  var LOOP_COUNT = 3;
  var LOOP_SPARKS = isNarrow ? 90 : 140;
  var LOOP_TOTAL = LOOP_COUNT * LOOP_SPARKS;
  var loopPos = new Float32Array(LOOP_TOTAL * 3);
  var loopCol = new Float32Array(LOOP_TOTAL * 3);
  var loopTrailPos = new Float32Array(LOOP_TOTAL * 2 * 3);
  var loopTrailCol = new Float32Array(LOOP_TOTAL * 2 * 3);
  var loopSparks = [];
  for (var lp = 0; lp < LOOP_TOTAL; lp++) {
    loopPos[lp * 3 + 1] = -99;
    loopTrailPos[lp * 6 + 1] = -99;
    loopTrailPos[lp * 6 + 4] = -99;
    loopSparks.push({
      vx: 0,
      vy: 0,
      vz: 0,
      r: 1,
      g: 0.84,
      b: 0.45
    });
  }
  var loopGeom = new THREE.BufferGeometry();
  loopGeom.setAttribute("position", new THREE.BufferAttribute(loopPos, 3));
  loopGeom.setAttribute("color", new THREE.BufferAttribute(loopCol, 3));
  var loopMat = new THREE.PointsMaterial({
    size: isNarrow ? 0.42 : 0.56,
    map: starTex,
    vertexColors: true,
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  var loopPoints = new THREE.Points(loopGeom, loopMat);
  loopPoints.visible = false;
  loopPoints.frustumCulled = false;
  scene.add(loopPoints);

  var loopTrailGeom = new THREE.BufferGeometry();
  loopTrailGeom.setAttribute("position", new THREE.BufferAttribute(loopTrailPos, 3));
  loopTrailGeom.setAttribute("color", new THREE.BufferAttribute(loopTrailCol, 3));
  var loopTrailMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  var loopTrails = new THREE.LineSegments(loopTrailGeom, loopTrailMat);
  loopTrails.visible = false;
  loopTrails.frustumCulled = false;
  scene.add(loopTrails);

  var rocketHeads = [];
  for (var rk = 0; rk < LOOP_COUNT; rk++) {
    var rkMat = new THREE.SpriteMaterial({
      map: starTex,
      color: 0xffdf8e,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    var rkSp = new THREE.Sprite(rkMat);
    rkSp.scale.set(0.65, 0.95, 1);
    rkSp.visible = false;
    scene.add(rkSp);
    rocketHeads.push({
      sprite: rkSp,
      mat: rkMat,
      phase: "idle",
      timer: rk * 1.15,
      x: 0,
      y: -5,
      z: -1.5,
      targetY: 3.0,
      burstAge: 0
    });
  }

  function launchLoopRocket(channelIdx) {
    var rk = rocketHeads[channelIdx];
    var span = isNarrow ? 2.4 : 5.4;
    var lane = channelIdx % 3;
    var side = lane === 0 ? -1 : (lane === 1 ? 1 : 0);
    rk.x = side === 0 ? (Math.random() - 0.5) * 3.2 : side * (2.4 + Math.random() * span * 0.58);
    rk.y = -4.8;
    rk.z = -0.2 + Math.random() * 1.4;
    rk.targetY = 1.7 + Math.random() * 2.2;
    rk.phase = "climb";
    rk.timer = 0;
    rk.sprite.visible = true;
    rk.sprite.position.set(rk.x, rk.y, rk.z);
    rk.mat.opacity = 0.95;

    var baseIdx = channelIdx * LOOP_SPARKS;
    for (var s = 0; s < LOOP_SPARKS; s++) {
      loopPos[(baseIdx + s) * 3 + 1] = -99;
      loopTrailPos[(baseIdx + s) * 6 + 1] = -99;
      loopTrailPos[(baseIdx + s) * 6 + 4] = -99;
    }
  }

  function detonateLoopRocket(channelIdx) {
    var rk = rocketHeads[channelIdx];
    rk.phase = "burst";
    rk.burstAge = 0;
    rk.sprite.visible = false;
    rk.mat.opacity = 0;

    var baseIdx = channelIdx * LOOP_SPARKS;
    var spread = isNarrow ? 0.65 : 1.0;
    var goldA = new THREE.Color(0xffdf88);
    var goldB = new THREE.Color(0xfff6dc);
    var goldC = new THREE.Color(0xffab3d);

    for (var s = 0; s < LOOP_SPARKS; s++) {
      var phi = Math.acos(1 - (2 * (s + 0.5)) / LOOP_SPARKS);
      var theta = Math.PI * (1 + Math.sqrt(5)) * s + (Math.random() - 0.5) * 0.3;
      var spd = (5.0 + Math.random() * 3.6) * spread;
      var k = baseIdx + s;
      var spk = loopSparks[k];
      spk.vx = Math.sin(phi) * Math.cos(theta) * spd;
      spk.vy = Math.cos(phi) * spd * 0.9 + 0.8;
      spk.vz = Math.sin(phi) * Math.sin(theta) * spd * 0.55;

      var c = s % 5 === 0 ? goldC : (s % 2 === 0 ? goldA : goldB);
      spk.r = c.r;
      spk.g = c.g;
      spk.b = c.b;

      loopPos[k * 3] = rk.x;
      loopPos[k * 3 + 1] = rk.targetY;
      loopPos[k * 3 + 2] = rk.z;
      loopTrailPos[k * 6] = rk.x;
      loopTrailPos[k * 6 + 1] = rk.targetY;
      loopTrailPos[k * 6 + 2] = rk.z;
      loopTrailPos[k * 6 + 3] = rk.x;
      loopTrailPos[k * 6 + 4] = rk.targetY;
      loopTrailPos[k * 6 + 5] = rk.z;
    }
    loopGeom.attributes.position.needsUpdate = true;
    loopTrailGeom.attributes.position.needsUpdate = true;
  }

  function detonateShell(shellIdx) {
    var cfg = shellConfigs[shellIdx];
    var spreadMul = isNarrow ? 0.68 : 1.0;
    var startIdx = shellIdx * FW_PER_SHELL;
    var endIdx = startIdx + FW_PER_SHELL;

    for (var k = startIdx; k < endIdx; k++) {
      // Uniform golden Fibonacci sphere burst direction
      var localIdx = k - startIdx;
      var phi = Math.acos(1 - (2 * (localIdx + 0.5)) / FW_PER_SHELL);
      var theta = Math.PI * (1 + Math.sqrt(5)) * localIdx + (Math.random() - 0.5) * 0.28;
      var sp = cfg.speed * (0.58 + Math.random() * 0.52) * spreadMul;

      var d = fwData[k];
      d.ox = cfg.cx * spreadMul;
      d.oy = cfg.cy;
      d.oz = cfg.cz;
      d.vx = Math.sin(phi) * Math.cos(theta) * sp;
      d.vy = Math.cos(phi) * sp * 0.92 + 1.1;
      d.vz = Math.sin(phi) * Math.sin(theta) * sp * 0.65;

      var blendC = Math.random() < 0.62 ? cfg.c1 : cfg.c2;
      d.r = blendC.r;
      d.g = blendC.g;
      d.b = blendC.b;

      fwPositions[k * 3] = d.ox;
      fwPositions[k * 3 + 1] = d.oy;
      fwPositions[k * 3 + 2] = d.oz;
      fwTrailPos[k * 6] = d.ox;
      fwTrailPos[k * 6 + 1] = d.oy;
      fwTrailPos[k * 6 + 2] = d.oz;
      fwTrailPos[k * 6 + 3] = d.ox;
      fwTrailPos[k * 6 + 4] = d.oy;
      fwTrailPos[k * 6 + 5] = d.oz;
    }
  }

  /* ------------------------------------------------------------
     5. Starlight Morph Constellation ("HAPPY BIRTHDAY NISHALLUUUU")
     ------------------------------------------------------------ */
  var MORPH_COUNT = isNarrow ? 750 : 1450;
  var morphPos = new Float32Array(MORPH_COUNT * 3);
  var morphCol = new Float32Array(MORPH_COUNT * 3);
  var morphStart = new Float32Array(MORPH_COUNT * 3);
  var morphTarget = new Float32Array(MORPH_COUNT * 3);
  var morphSeeds = new Float32Array(MORPH_COUNT * 2);

  for (var m = 0; m < MORPH_COUNT; m++) {
    morphPos[m * 3] = 0;
    morphPos[m * 3 + 1] = -99;
    morphPos[m * 3 + 2] = 0;
    var mc = m % 5 === 0 ? cRose : (m % 2 === 0 ? cGold : cIvory);
    morphCol[m * 3] = mc.r;
    morphCol[m * 3 + 1] = mc.g;
    morphCol[m * 3 + 2] = mc.b;
    morphSeeds[m * 2] = Math.random() * Math.PI * 2;
    morphSeeds[m * 2 + 1] = 0.65 + Math.random() * 0.7;
  }

  var morphGeom = new THREE.BufferGeometry();
  morphGeom.setAttribute("position", new THREE.BufferAttribute(morphPos, 3));
  morphGeom.setAttribute("color", new THREE.BufferAttribute(morphCol, 3));

  var morphMat = new THREE.PointsMaterial({
    size: isNarrow ? 0.14 : 0.17,
    map: starTex,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  var morphPoints = new THREE.Points(morphGeom, morphMat);
  morphPoints.visible = false;
  morphPoints.frustumCulled = false;
  scene.add(morphPoints);

  function buildConstellationTargets(recipientName) {
    var cleanName = String(recipientName || "NISHALLUUUU").trim().toUpperCase() || "NISHALLUUUU";
    var tc = document.createElement("canvas");
    tc.width = 512;
    tc.height = 170;
    var tctx = tc.getContext("2d");
    tctx.clearRect(0, 0, tc.width, tc.height);
    tctx.fillStyle = "#ffffff";
    tctx.textAlign = "center";
    tctx.textBaseline = "middle";
    tctx.font = "700 32px Georgia, serif";
    tctx.fillText("HAPPY BIRTHDAY", 256, 54);
    tctx.font = "italic 700 58px Georgia, serif";
    tctx.fillText(cleanName, 256, 118);

    var pixels = tctx.getImageData(0, 0, tc.width, tc.height).data;
    var pts = [];
    for (var py = 0; py < tc.height; py += 2) {
      for (var px = 0; px < tc.width; px += 2) {
        if (pixels[(py * tc.width + px) * 4 + 3] > 110) {
          pts.push([px / tc.width - 0.5, 0.5 - py / tc.height]);
        }
      }
    }

    var spanW = isNarrow ? 5.6 : 11.4;
    var spanH = isNarrow ? 2.1 : 3.9;

    for (var i = 0; i < MORPH_COUNT; i++) {
      var a = (i / MORPH_COUNT) * Math.PI * 10;
      var rad = 0.25 + Math.random() * 1.4;
      morphStart[i * 3] = Math.cos(a) * rad;
      morphStart[i * 3 + 1] = -0.65 + (Math.random() - 0.5) * 0.9;
      morphStart[i * 3 + 2] = 0.8 + Math.sin(a) * rad * 0.6;

      if (pts.length > 0) {
        var chosen = pts[Math.floor((i * 19 + Math.random() * pts.length) % pts.length)];
        morphTarget[i * 3] = chosen[0] * spanW + (Math.random() - 0.5) * 0.08;
        morphTarget[i * 3 + 1] = chosen[1] * spanH + 0.15 + (Math.random() - 0.5) * 0.08;
        morphTarget[i * 3 + 2] = 0.2 + (Math.random() - 0.5) * 0.35;
      } else {
        morphTarget[i * 3] = (Math.random() - 0.5) * spanW;
        morphTarget[i * 3 + 1] = (Math.random() - 0.5) * spanH;
        morphTarget[i * 3 + 2] = 0.2;
      }
      morphPos[i * 3] = morphStart[i * 3];
      morphPos[i * 3 + 1] = morphStart[i * 3 + 1];
      morphPos[i * 3 + 2] = morphStart[i * 3 + 2];
    }
    morphGeom.attributes.position.needsUpdate = true;
  }

  /* ------------------------------------------------------------
     6. 3D Botanical Floral Blast + Slow-Falling Petals & Jasmine
     ------------------------------------------------------------ */
  function createCurvedPetalPlane(width, height, arch) {
    var geom = new THREE.PlaneGeometry(width, height, 6, 8);
    var pos = geom.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i);
      var y = pos.getY(i);
      var nx = x / (width * 0.5);
      var ny = y / (height * 0.5);
      pos.setZ(i, -(nx * nx) * arch + Math.sin(ny * 2.2) * (arch * 0.5));
    }
    geom.computeVertexNormals();
    return geom;
  }

  var bractGeom = createCurvedPetalPlane(0.46, 0.64, 0.08);
  var jasGeom = createCurvedPetalPlane(0.42, 0.42, 0.06);
  var bractMats = [
    { base: "#9e1449", mid: "#d83371", edge: "#f57aa7" },
    { base: "#b61d58", mid: "#e84a86", edge: "#ff9cc1" }
  ].map(function (pal) {
    return new THREE.MeshStandardMaterial({
      map: createBougainvilleaTexture(pal),
      roughness: 0.45,
      metalness: 0.02,
      emissive: new THREE.Color(0x4a0b24),
      emissiveIntensity: 0.28,
      side: THREE.DoubleSide,
      transparent: true,
      alphaTest: 0.05,
      depthWrite: false
    });
  });
  var jasmineMat = new THREE.MeshStandardMaterial({
    map: createJasmineTexture(),
    roughness: 0.4,
    metalness: 0.02,
    emissive: new THREE.Color(0x3a2a14),
    emissiveIntensity: 0.22,
    side: THREE.DoubleSide,
    transparent: true,
    alphaTest: 0.05,
    depthWrite: false
  });

  var petalGroup = new THREE.Group();
  petalGroup.visible = false;
  scene.add(petalGroup);

  var PETAL_COUNT = reducedMotion ? 0 : (isNarrow ? 26 : 44);
  var petals = [];
  for (var p = 0; p < PETAL_COUNT; p++) {
    var isJas = p % 4 === 0;
    var mesh = new THREE.Mesh(
      isJas ? jasGeom : bractGeom,
      isJas ? jasmineMat : bractMats[p % bractMats.length]
    );
    petalGroup.add(mesh);
    petals.push({
      mesh: mesh,
      vx: 0,
      vy: 0,
      vz: 0,
      rx: (Math.random() - 0.5) * 2.2,
      ry: (Math.random() - 0.5) * 2.6,
      rz: (Math.random() - 0.5) * 1.9,
      fallSpeed: 0.95 + Math.random() * 1.05,
      swayAmp: 0.4 + Math.random() * 0.65,
      swayFreq: 0.7 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
      baseScale: 0.56 + Math.random() * 0.55
    });
  }

  function launchFloralBlast() {
    if (!PETAL_COUNT) return;
    petalGroup.visible = true;
    var spanX = isNarrow ? 3.8 : 10.5;
    var scaleMul = isNarrow ? 0.58 : 0.92;
    for (var i = 0; i < petals.length; i++) {
      var pt = petals[i];
      var angle = Math.random() * Math.PI * 2;
      var elev = 1.4 + Math.random() * (isNarrow ? 5.2 : 6.8);
      var radial = 1.8 + Math.random() * (isNarrow ? 3.8 : 6.2);
      pt.mesh.position.set(
        (Math.random() - 0.5) * (isNarrow ? 0.9 : 1.4),
        -0.35 + (Math.random() - 0.5) * 0.7,
        -0.4 + Math.random() * 1.4
      );
      pt.mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      pt.mesh.scale.setScalar(pt.baseScale * scaleMul * (0.85 + Math.random() * 0.35));
      pt.vx = Math.cos(angle) * radial * (spanX / 10);
      pt.vy = elev;
      pt.vz = (Math.random() - 0.5) * 1.8;
    }
  }

  function triggerBigBlast(recipientName) {
    resize();
    isVisible = true;
    activeRecipient = recipientName || "NISHALLUUUU";
    isCelebrated = true;
    celebrateBoost = 1.0;

    if (reducedMotion) return;

    blastActive = true;
    blastElapsed = 0;
    petalBurstFired = false;
    for (var i = 0; i < shellTriggered.length; i++) {
      shellTriggered[i] = false;
    }

    shockMesh.visible = true;
    shockMesh.scale.setScalar(0.3);
    shockMat.opacity = 0.92;

    fwPoints.visible = true;
    fwMat.opacity = 1.0;
    fwTrails.visible = true;
    fwTrailMat.opacity = 0.78;
    detonateShell(0);
    shellTriggered[0] = true;

    loopPoints.visible = true;
    loopTrails.visible = true;
    for (var rk = 0; rk < LOOP_COUNT; rk++) {
      rocketHeads[rk].phase = "wait";
      rocketHeads[rk].timer = rk * 0.55;
      rocketHeads[rk].sprite.visible = false;
    }

    buildConstellationTargets(activeRecipient);
    morphPoints.visible = true;
    morphMat.opacity = 0.92;

    launchFloralBlast();
  }

  function resetFinale() {
    isCelebrated = false;
    celebrateBoost = 0;
    blastActive = false;
    blastElapsed = 0;
    shockMesh.visible = false;
    shockMat.opacity = 0;
    fwPoints.visible = false;
    fwMat.opacity = 0;
    fwTrails.visible = false;
    fwTrailMat.opacity = 0;
    loopPoints.visible = false;
    loopTrails.visible = false;
    for (var rk = 0; rk < rocketHeads.length; rk++) {
      rocketHeads[rk].phase = "idle";
      rocketHeads[rk].sprite.visible = false;
    }
    morphPoints.visible = false;
    morphMat.opacity = 0;
    petalGroup.visible = false;
  }

  window.__wishStorybookFinale = {
    celebrate: triggerBigBlast,
    triggerBigBlast: triggerBigBlast,
    resetFinale: resetFinale,
    getStats: function () {
      return {
        isCelebrated: isCelebrated,
        blastElapsed: Number(blastElapsed.toFixed(2)),
        morphVisible: Boolean(morphPoints && morphPoints.visible),
        loopCrackersActive: Boolean(loopPoints && loopPoints.visible),
        petalVisible: Boolean(petalGroup && petalGroup.visible)
      };
    }
  };

  function resize() {
    var w = host.clientWidth || window.innerWidth;
    var h = host.clientHeight || window.innerHeight;
    if (!w || !h) return;
    isNarrow = w < 760;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  resize();
  window.addEventListener("resize", resize);

  var clock = new THREE.Clock();
  var simTime = 0;

  function tick() {
    requestAnimationFrame(tick);
    if (!isVisible && simTime > 0.1) return;

    var dt = Math.min(clock.getDelta(), 0.05);
    if (!reducedMotion) {
      simTime += dt * (isCelebrated ? 1.3 : 1.0);
    }
    celebrateBoost = Math.max(0, celebrateBoost - dt * 0.36);

    smoothX += (pointerX - smoothX) * 0.05;
    smoothY += (pointerY - smoothY) * 0.05;
    camera.position.x = smoothX * 0.65;
    camera.position.y = -smoothY * 0.35;
    camera.lookAt(0, 0, -2.5);

    starMat.opacity = (isCelebrated ? 0.92 : 0.7) + celebrateBoost * 0.2;
    starMat.size = 0.34 + celebrateBoost * 0.14;

    if (!reducedMotion) {
      // Twinkling celestial starfield & sky lanterns
      var sPos = starGeom.attributes.position;
      var sLift = 1 + celebrateBoost * 3.8;
      for (var i = 0; i < STAR_COUNT; i++) {
        var sm = starMeta[i];
        var ny = sPos.getY(i) + sm.speed * sLift;
        if (ny > 7.5) ny = -7.5;
        sPos.setY(i, ny);
      }
      sPos.needsUpdate = true;
      starPoints.rotation.z = Math.sin(simTime * 0.08) * 0.035;

      var lSpeedBoost = (isCelebrated ? 1.55 : 1.0) + celebrateBoost * 2.5;
      for (var j = 0; j < lanterns.length; j++) {
        var lt = lanterns[j];
        var nextY = lt.sprite.position.y + lt.vy * lSpeedBoost;
        if (nextY > 6.4) nextY = -6.4;
        lt.sprite.position.y = nextY;
        lt.sprite.position.x = lt.baseX + Math.sin(simTime * 0.36 + lt.phase) * lt.swayAmp;
        var pulse = 0.75 + Math.sin(simTime * 1.1 + lt.phase) * 0.25;
        lt.sprite.material.opacity = Math.min(0.68, lt.baseOp * pulse * (isCelebrated ? 1.55 : 1.0) + celebrateBoost * 0.22);
      }

      if (blastActive && isCelebrated) {
        blastElapsed += dt;

        // 1. Shockwave Ring Expansion
        if (shockMesh.visible) {
          var swProg = Math.min(1, blastElapsed / 1.05);
          var swEase = 1 - Math.pow(1 - swProg, 3);
          shockMesh.scale.setScalar(0.6 + swEase * (isNarrow ? 6.2 : 13.5));
          shockMat.opacity = Math.max(0, 0.76 * (1 - swProg));
          if (swProg >= 1) shockMesh.visible = false;
        }

        // 2. Staggered Multi-Shell 3D Firecrackers + Streaking Trails
        for (var s = 0; s < shellConfigs.length; s++) {
          if (!shellTriggered[s] && blastElapsed >= shellConfigs[s].delay) {
            shellTriggered[s] = true;
            detonateShell(s);
          }
        }
        var maxShellLife = 4.6;
        if (blastElapsed < maxShellLife) {
          var drag = Math.pow(0.34, dt);
          for (var f = 0; f < FW_TOTAL; f++) {
            var fd = fwData[f];
            if (!shellTriggered[fd.shell]) continue;
            var sAge = blastElapsed - shellConfigs[fd.shell].delay;
            if (sAge < 0 || sAge > 2.8) {
              fwPositions[f * 3 + 1] = -99;
              fwTrailPos[f * 6 + 1] = -99;
              fwTrailPos[f * 6 + 4] = -99;
              continue;
            }
            fd.vx *= drag;
            fd.vy = fd.vy * drag - 1.75 * dt;
            fd.vz *= drag;

            var px = fwPositions[f * 3] + fd.vx * dt;
            var py = fwPositions[f * 3 + 1] + fd.vy * dt;
            var pz = fwPositions[f * 3 + 2] + fd.vz * dt;
            fwPositions[f * 3] = px;
            fwPositions[f * 3 + 1] = py;
            fwPositions[f * 3 + 2] = pz;

            fwTrailPos[f * 6] = px - fd.vx * 0.055;
            fwTrailPos[f * 6 + 1] = py - fd.vy * 0.055;
            fwTrailPos[f * 6 + 2] = pz - fd.vz * 0.055;
            fwTrailPos[f * 6 + 3] = px;
            fwTrailPos[f * 6 + 4] = py;
            fwTrailPos[f * 6 + 5] = pz;

            var dim = Math.max(0, 1 - sAge / 2.65);
            fwColors[f * 3] = fd.r * dim;
            fwColors[f * 3 + 1] = fd.g * dim;
            fwColors[f * 3 + 2] = fd.b * dim;
            fwTrailCol[f * 6] = fd.r * dim * 0.35;
            fwTrailCol[f * 6 + 1] = fd.g * dim * 0.35;
            fwTrailCol[f * 6 + 2] = fd.b * dim * 0.35;
            fwTrailCol[f * 6 + 3] = fd.r * dim;
            fwTrailCol[f * 6 + 4] = fd.g * dim;
            fwTrailCol[f * 6 + 5] = fd.b * dim;
          }
          fwGeom.attributes.position.needsUpdate = true;
          fwGeom.attributes.color.needsUpdate = true;
          fwTrailGeom.attributes.position.needsUpdate = true;
          fwTrailGeom.attributes.color.needsUpdate = true;
          var shellOp = Math.max(0, Math.min(1, (maxShellLife - blastElapsed) / 1.1));
          fwMat.opacity = shellOp;
          fwTrailMat.opacity = shellOp * 0.78;
        } else {
          fwPoints.visible = false;
          fwTrails.visible = false;
        }

        // 2b. Continuous Background Golden Aerial Firecrackers in the Air
        if (blastElapsed >= 1.2) {
          var lDrag = Math.pow(0.36, dt);
          for (var c = 0; c < LOOP_COUNT; c++) {
            var rkh = rocketHeads[c];
            if (rkh.phase === "wait") {
              rkh.timer -= dt;
              if (rkh.timer <= 0) launchLoopRocket(c);
            } else if (rkh.phase === "climb") {
              rkh.timer += dt;
              var climbP = Math.min(1, rkh.timer / 0.56);
              var climbEase = 1 - Math.pow(1 - climbP, 2);
              var curY = -4.8 + (rkh.targetY - -4.8) * climbEase;
              rkh.sprite.position.set(rkh.x + Math.sin(climbP * 9) * 0.08, curY, rkh.z);
              rkh.mat.opacity = 0.92;
              if (climbP >= 1) detonateLoopRocket(c);
            } else if (rkh.phase === "burst") {
              rkh.burstAge += dt;
              var bBase = c * LOOP_SPARKS;
              if (rkh.burstAge > 2.75) {
                for (var clr = 0; clr < LOOP_SPARKS; clr++) {
                  loopPos[(bBase + clr) * 3 + 1] = -99;
                  loopTrailPos[(bBase + clr) * 6 + 1] = -99;
                  loopTrailPos[(bBase + clr) * 6 + 4] = -99;
                }
                rkh.phase = "wait";
                rkh.timer = 0.2 + Math.random() * 0.35;
              } else {
                var bDim = Math.max(0, 1 - rkh.burstAge / 2.7);
                for (var bi = 0; bi < LOOP_SPARKS; bi++) {
                  var kIdx = bBase + bi;
                  var spk = loopSparks[kIdx];
                  spk.vx *= lDrag;
                  spk.vy = spk.vy * lDrag - 1.5 * dt;
                  spk.vz *= lDrag;

                  var lx = loopPos[kIdx * 3] + spk.vx * dt;
                  var ly = loopPos[kIdx * 3 + 1] + spk.vy * dt;
                  var lz = loopPos[kIdx * 3 + 2] + spk.vz * dt;
                  loopPos[kIdx * 3] = lx;
                  loopPos[kIdx * 3 + 1] = ly;
                  loopPos[kIdx * 3 + 2] = lz;

                  loopTrailPos[kIdx * 6] = lx - spk.vx * 0.085;
                  loopTrailPos[kIdx * 6 + 1] = ly - spk.vy * 0.085;
                  loopTrailPos[kIdx * 6 + 2] = lz - spk.vz * 0.085;
                  loopTrailPos[kIdx * 6 + 3] = lx;
                  loopTrailPos[kIdx * 6 + 4] = ly;
                  loopTrailPos[kIdx * 6 + 5] = lz;

                  loopCol[kIdx * 3] = spk.r * bDim;
                  loopCol[kIdx * 3 + 1] = spk.g * bDim;
                  loopCol[kIdx * 3 + 2] = spk.b * bDim;
                  loopTrailCol[kIdx * 6] = spk.r * bDim * 0.35;
                  loopTrailCol[kIdx * 6 + 1] = spk.g * bDim * 0.35;
                  loopTrailCol[kIdx * 6 + 2] = spk.b * bDim * 0.35;
                  loopTrailCol[kIdx * 6 + 3] = spk.r * bDim;
                  loopTrailCol[kIdx * 6 + 4] = spk.g * bDim;
                  loopTrailCol[kIdx * 6 + 5] = spk.b * bDim;
                }
              }
            }
          }
          loopGeom.attributes.position.needsUpdate = true;
          loopGeom.attributes.color.needsUpdate = true;
          loopTrailGeom.attributes.position.needsUpdate = true;
          loopTrailGeom.attributes.color.needsUpdate = true;
        }

        // 3. Starlight Morph Aura ("HAPPY BIRTHDAY NISHALLUUUU") that dissolves cleanly to zero (no frozen dot halo!)
        if (morphPoints.visible) {
          var mPos = morphGeom.attributes.position;
          if (blastElapsed < 1.15) {
            var k = 1 - Math.pow(1 - blastElapsed / 1.15, 3);
            for (var m = 0; m < MORPH_COUNT; m++) {
              var ph = morphSeeds[m * 2];
              var swirl = (1 - k) * 1.4;
              mPos.setXYZ(
                m,
                morphStart[m * 3] + (morphTarget[m * 3] - morphStart[m * 3]) * k + Math.cos(ph + k * 4) * swirl,
                morphStart[m * 3 + 1] + (morphTarget[m * 3 + 1] - morphStart[m * 3 + 1]) * k + Math.sin(ph + k * 4) * swirl * 0.45,
                morphStart[m * 3 + 2] + (morphTarget[m * 3 + 2] - morphStart[m * 3 + 2]) * k
              );
            }
            morphMat.opacity = Math.min(0.88, k * 1.1);
          } else {
            // Dissolves all the way down to opacity 0 by ~3.8s so NO lingering dot cloud remains behind typography
            var holdFade = blastElapsed < 2.35
              ? 0.52
              : Math.max(0, 0.52 - (blastElapsed - 2.35) * 0.42);
            for (var h = 0; h < MORPH_COUNT; h++) {
              var mph = morphSeeds[h * 2];
              var msp = morphSeeds[h * 2 + 1];
              mPos.setXYZ(
                h,
                morphTarget[h * 3] + Math.sin(simTime * msp + mph) * 0.06,
                morphTarget[h * 3 + 1] + Math.cos(simTime * msp * 0.8 + mph) * 0.05,
                morphTarget[h * 3 + 2]
              );
            }
            morphMat.opacity = holdFade;
            if (holdFade <= 0.005) {
              morphPoints.visible = false;
            }
          }
          mPos.needsUpdate = true;
        }

        // 4. Radial Floral Blast -> Gentle Continuous Falling Bougainvillea & Jasmine Rain
        if (petalGroup.visible) {
          var isBurstPhase = blastElapsed < 1.45;
          var spanX = isNarrow ? 3.2 : 11.2;
          for (var ptIdx = 0; ptIdx < petals.length; ptIdx++) {
            var pt = petals[ptIdx];
            if (isBurstPhase) {
              var burstDrag = Math.pow(0.45, dt);
              pt.vx *= burstDrag;
              pt.vy = pt.vy * burstDrag - 2.2 * dt;
              pt.vz *= burstDrag;
              pt.mesh.position.x += pt.vx * dt;
              pt.mesh.position.y += pt.vy * dt;
              pt.mesh.position.z = Math.max(-2.4, Math.min(2.4, pt.mesh.position.z + pt.vz * dt));
            } else {
              pt.mesh.position.y -= pt.fallSpeed * dt;
              pt.mesh.position.x += Math.sin(simTime * pt.swayFreq + pt.phase) * pt.swayAmp * dt;
              if (pt.mesh.position.y < -6.8) {
                pt.mesh.position.y = 6.8 + Math.random() * 1.8;
                pt.mesh.position.x = (Math.random() - 0.5) * spanX * 2;
                pt.mesh.position.z = -1.8 + Math.random() * 3.6;
              }
            }
            pt.mesh.rotation.x += pt.rx * dt;
            pt.mesh.rotation.y += pt.ry * dt;
            pt.mesh.rotation.z += pt.rz * dt;
          }
        }
      }
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(tick);

  function initFallback2D() {
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;

    function resize2d() {
      canvas.width = host.clientWidth || window.innerWidth;
      canvas.height = host.clientHeight || window.innerHeight;
    }
    resize2d();
    window.addEventListener("resize", resize2d);

    var fallingPetals = [];
    function spawnPetals() {
      fallingPetals = [];
      var count = reducedMotion ? 10 : 32;
      for (var i = 0; i < count; i++) {
        fallingPetals.push({
          x: Math.random() * (canvas.width || 1200),
          y: Math.random() * (canvas.height || 800),
          r: 6 + Math.random() * 7,
          vy: 0.7 + Math.random() * 1.1,
          vx: (Math.random() - 0.5) * 0.6,
          rot: Math.random() * Math.PI * 2,
          color: i % 4 === 0 ? "rgba(255, 248, 224, 0.75)" : "rgba(223, 53, 116, 0.78)"
        });
      }
    }

    function draw2d() {
      requestAnimationFrame(draw2d);
      if (!isVisible) return;
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < fallingPetals.length; i++) {
        var fp = fallingPetals[i];
        if (!reducedMotion) {
          fp.y += fp.vy;
          fp.x += fp.vx;
          fp.rot += 0.02;
          if (fp.y > h + 20) {
            fp.y = -20;
            fp.x = Math.random() * w;
          }
        }
        ctx.save();
        ctx.translate(fp.x, fp.y);
        ctx.rotate(fp.rot);
        ctx.fillStyle = fp.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, fp.r * 0.55, fp.r, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    requestAnimationFrame(draw2d);

    return {
      blast: function () { spawnPetals(); },
      reset: function () { fallingPetals = []; }
    };
  }
})();
