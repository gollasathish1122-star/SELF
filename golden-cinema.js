(function () {
  "use strict";

  var canvas = document.getElementById("goldenThreeCanvas");
  var host = document.getElementById("slideGolden");
  if (!canvas || !host) return;

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isVisible = false;
  var activeScene = 0;
  var audioPlaying = false;
  var transitionPulse = 0;
  var pointerX = 0;
  var pointerY = 0;
  var smoothPointerX = 0;
  var smoothPointerY = 0;

  var SCENE_PALETTES = [
    { key: 0xffe2a8, accent: 0xe6c38d, rose: 0xd99b66, beamOpacity: 0.14 },
    { key: 0xffc684, accent: 0xf79d76, rose: 0xffd7a6, beamOpacity: 0.17 },
    { key: 0xffd166, accent: 0xebb04d, rose: 0xf9e5a7, beamOpacity: 0.16 }
  ];

  var bridge = {
    setScene: function (idx) {
      var nextIdx = Number(idx);
      if (!isNaN(nextIdx)) {
        activeScene = ((nextIdx % 3) + 3) % 3;
        transitionPulse = 1.0;
      }
    },
    setAudioPlaying: function (playing) {
      audioPlaying = Boolean(playing);
    },
    pulseTransition: function () {
      transitionPulse = 1.0;
    }
  };
  window.__wishGoldenCinema = bridge;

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

  if (!window.THREE) {
    initFallback2D();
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
    initFallback2D();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  camera.position.set(0, 0.1, 14);

  /* ------------------------------------------------------------
     1. Procedural Canvas Textures (Zero External Asset Deps)
     ------------------------------------------------------------ */
  function createSoftBokehTexture(size, hexagon) {
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var ctx = c.getContext("2d");
    var half = size / 2;

    if (hexagon) {
      ctx.save();
      ctx.beginPath();
      var radius = half * 0.84;
      for (var i = 0; i < 6; i++) {
        var angle = (Math.PI / 3) * i + Math.PI / 6;
        var px = half + Math.cos(angle) * radius;
        var py = half + Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.clip();
      var hGrad = ctx.createRadialGradient(half, half, radius * 0.08, half, half, radius);
      hGrad.addColorStop(0, "rgba(255, 248, 224, 0.92)");
      hGrad.addColorStop(0.58, "rgba(248, 198, 108, 0.44)");
      hGrad.addColorStop(0.92, "rgba(243, 178, 86, 0.14)");
      hGrad.addColorStop(1, "rgba(243, 178, 86, 0)");
      ctx.fillStyle = hGrad;
      ctx.fillRect(0, 0, size, size);
      ctx.restore();
    } else {
      var rGrad = ctx.createRadialGradient(half, half, 0, half, half, half);
      rGrad.addColorStop(0, "rgba(255, 250, 232, 1)");
      rGrad.addColorStop(0.28, "rgba(255, 221, 148, 0.82)");
      rGrad.addColorStop(0.65, "rgba(235, 162, 72, 0.24)");
      rGrad.addColorStop(1, "rgba(235, 162, 72, 0)");
      ctx.fillStyle = rGrad;
      ctx.fillRect(0, 0, size, size);
    }

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createProjectorBeamTexture() {
    var w = 256;
    var h = 512;
    var c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    var ctx = c.getContext("2d");

    ctx.clearRect(0, 0, w, h);
    var vGrad = ctx.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0, "rgba(255, 238, 192, 0.72)");
    vGrad.addColorStop(0.32, "rgba(248, 198, 114, 0.36)");
    vGrad.addColorStop(0.76, "rgba(224, 146, 66, 0.11)");
    vGrad.addColorStop(1, "rgba(224, 146, 66, 0)");

    ctx.beginPath();
    ctx.moveTo(w * 0.42, 0);
    ctx.lineTo(w * 0.58, 0);
    ctx.lineTo(w * 0.96, h);
    ctx.lineTo(w * 0.04, h);
    ctx.closePath();
    ctx.fillStyle = vGrad;
    ctx.filter = "blur(10px)";
    ctx.fill();
    ctx.filter = "none";

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  var discTex = createSoftBokehTexture(128, false);
  var hexTex = createSoftBokehTexture(128, true);
  var beamTex = createProjectorBeamTexture();

  /* ------------------------------------------------------------
     2. Volumetric Overhead Projector Beams (Subtle Amphitheater Light)
     ------------------------------------------------------------ */
  var beamMatPrimary = new THREE.MeshBasicMaterial({
    map: beamTex,
    color: new THREE.Color(SCENE_PALETTES[0].key),
    transparent: true,
    opacity: 0.15,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  var beamMatSecondary = new THREE.MeshBasicMaterial({
    map: beamTex,
    color: new THREE.Color(SCENE_PALETTES[0].accent),
    transparent: true,
    opacity: 0.09,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  var beamPrimary = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 13.5), beamMatPrimary);
  beamPrimary.position.set(0, 0.9, -4.5);
  scene.add(beamPrimary);

  var beamSecondary = new THREE.Mesh(new THREE.PlaneGeometry(15.2, 13.0), beamMatSecondary);
  beamSecondary.position.set(0, 0.4, -5.8);
  beamSecondary.rotation.z = 0.08;
  scene.add(beamSecondary);

  /* ------------------------------------------------------------
     3. Curved 3D Amphitheater Stardust & Projector Motes
     ------------------------------------------------------------ */
  var isNarrow = (host.clientWidth || window.innerWidth) < 760;
  var SPARK_COUNT = reducedMotion ? 36 : (isNarrow ? 90 : 165);
  var sparkPositions = new Float32Array(SPARK_COUNT * 3);
  var sparkColors = new Float32Array(SPARK_COUNT * 3);
  var sparkMeta = [];

  var colorHot = new THREE.Color(0xfff0c8);
  var colorAmber = new THREE.Color(0xf3be68);
  var colorRose = new THREE.Color(0xe8956b);

  for (var s = 0; s < SPARK_COUNT; s++) {
    var angle = ((s / SPARK_COUNT) - 0.5) * Math.PI * 1.35 + (Math.random() - 0.5) * 0.45;
    var arcRadius = 5.4 + Math.random() * 5.4;
    var x = Math.sin(angle) * arcRadius * 1.42;
    var z = -Math.cos(angle) * arcRadius * 0.45 - 1.2 + (Math.random() - 0.5) * 3.4;
    var y = (Math.random() - 0.5) * 9.8;

    sparkPositions[s * 3] = x;
    sparkPositions[s * 3 + 1] = y;
    sparkPositions[s * 3 + 2] = z;

    var cPick = s % 5 === 0 ? colorRose : (s % 2 === 0 ? colorHot : colorAmber);
    sparkColors[s * 3] = cPick.r;
    sparkColors[s * 3 + 1] = cPick.g;
    sparkColors[s * 3 + 2] = cPick.b;

    sparkMeta.push({
      baseX: x,
      baseY: y,
      baseZ: z,
      phase: Math.random() * Math.PI * 2,
      speedY: 0.0022 + Math.random() * 0.0046,
      swayAmp: 0.18 + Math.random() * 0.45,
      swayFreq: 0.25 + Math.random() * 0.45
    });
  }

  var sparkGeom = new THREE.BufferGeometry();
  sparkGeom.setAttribute("position", new THREE.BufferAttribute(sparkPositions, 3));
  sparkGeom.setAttribute("color", new THREE.BufferAttribute(sparkColors, 3));

  var sparkMat = new THREE.PointsMaterial({
    size: 0.24,
    map: discTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  var sparkField = new THREE.Points(sparkGeom, sparkMat);
  scene.add(sparkField);

  /* ------------------------------------------------------------
     4. Soft Foreground Anamorphic Hex Lens Bokeh Orbs
     ------------------------------------------------------------ */
  var BOKEH_COUNT = reducedMotion ? 8 : (isNarrow ? 12 : 20);
  var bokehGroup = new THREE.Group();
  var bokehItems = [];
  scene.add(bokehGroup);

  for (var b = 0; b < BOKEH_COUNT; b++) {
    var useHex = b % 3 !== 0;
    var orbMat = new THREE.SpriteMaterial({
      map: useHex ? hexTex : discTex,
      color: b % 2 === 0 ? 0xf5c876 : 0xffdfa8,
      transparent: true,
      opacity: 0.08 + Math.random() * 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    var orb = new THREE.Sprite(orbMat);
    var side = b % 2 === 0 ? -1 : 1;
    var bx = side * (3.4 + Math.random() * 6.8);
    var by = (Math.random() - 0.5) * 8.6;
    var bz = -3.8 + Math.random() * 5.2;
    var bScale = 0.42 + Math.random() * 0.95;

    orb.position.set(bx, by, bz);
    orb.scale.set(bScale, bScale, 1);
    bokehGroup.add(orb);

    bokehItems.push({
      sprite: orb,
      baseOpacity: orbMat.opacity,
      baseX: bx,
      baseY: by,
      baseScale: bScale,
      phase: Math.random() * Math.PI * 2,
      driftSpeed: 0.18 + Math.random() * 0.28
    });
  }

  /* ------------------------------------------------------------
     5. Resize & Reactive Render Loop
     ------------------------------------------------------------ */
  function resize() {
    var w = host.clientWidth || window.innerWidth;
    var h = host.clientHeight || window.innerHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  resize();
  window.addEventListener("resize", resize);

  var targetKeyColor = new THREE.Color(SCENE_PALETTES[0].key);
  var targetAccentColor = new THREE.Color(SCENE_PALETTES[0].accent);
  var clock = new THREE.Clock();
  var simTime = 0;

  function renderFrame() {
    requestAnimationFrame(renderFrame);
    if (!isVisible && simTime > 0.1) return;

    var dt = Math.min(clock.getDelta(), 0.06);
    var speedMult = reducedMotion ? 0 : (audioPlaying ? 1.38 : 1.0);
    simTime += dt * speedMult;
    transitionPulse = Math.max(0, transitionPulse - dt * 1.45);

    var palette = SCENE_PALETTES[activeScene] || SCENE_PALETTES[0];
    targetKeyColor.setHex(palette.key);
    targetAccentColor.setHex(palette.accent);

    beamMatPrimary.color.lerp(targetKeyColor, 0.05);
    beamMatSecondary.color.lerp(targetAccentColor, 0.05);

    smoothPointerX += (pointerX - smoothPointerX) * 0.055;
    smoothPointerY += (pointerY - smoothPointerY) * 0.055;

    // Gentle camera cinema breath + pointer parallax
    camera.position.x = smoothPointerX * 0.72 + Math.sin(simTime * 0.22) * 0.18;
    camera.position.y = -smoothPointerY * 0.36 + Math.cos(simTime * 0.18) * 0.12 + 0.1;
    camera.lookAt(0, 0, -2.5);

    // Subtle volumetric beam sway & pulse
    var audioPulse = audioPlaying && !reducedMotion ? (Math.sin(simTime * 2.6) * 0.018 + 0.024) : 0;
    beamMatPrimary.opacity = palette.beamOpacity + audioPulse + transitionPulse * 0.08;
    beamMatSecondary.opacity = (palette.beamOpacity * 0.62) + audioPulse * 0.7;

    if (!reducedMotion) {
      beamPrimary.rotation.z = Math.sin(simTime * 0.24) * 0.045 - smoothPointerX * 0.06;
      beamSecondary.rotation.z = 0.08 + Math.cos(simTime * 0.19) * 0.05 + smoothPointerX * 0.04;

      var posAttr = sparkGeom.attributes.position;
      var driftBoost = (audioPlaying ? 1.42 : 1.0) + transitionPulse * 2.2;
      for (var i = 0; i < SPARK_COUNT; i++) {
        var sm = sparkMeta[i];
        var nextY = posAttr.getY(i) + sm.speedY * driftBoost;
        if (nextY > 5.2) nextY = -5.2;
        var nextX = sm.baseX + Math.sin(simTime * sm.swayFreq + sm.phase) * sm.swayAmp;
        var nextZ = sm.baseZ + Math.cos(simTime * 0.32 + sm.phase) * 0.28;
        posAttr.setXYZ(i, nextX, nextY, nextZ);
      }
      posAttr.needsUpdate = true;

      sparkField.rotation.y = Math.sin(simTime * 0.12) * 0.08 + smoothPointerX * 0.05;
      sparkMat.opacity = (audioPlaying ? 0.88 : 0.72) + transitionPulse * 0.16;

      for (var j = 0; j < bokehItems.length; j++) {
        var bk = bokehItems[j];
        bk.sprite.position.x = bk.baseX + Math.sin(simTime * bk.driftSpeed + bk.phase) * 0.42;
        bk.sprite.position.y = bk.baseY + Math.cos(simTime * (bk.driftSpeed * 0.8) + bk.phase) * 0.36;
        var twinkle = 0.72 + Math.sin(simTime * 0.9 + bk.phase) * 0.28;
        bk.sprite.material.opacity = bk.baseOpacity * twinkle * (audioPlaying ? 1.24 : 1.0);
        bk.sprite.material.color.lerp(j % 2 === 0 ? targetKeyColor : targetAccentColor, 0.04);
      }
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(renderFrame);

  /* ------------------------------------------------------------
     6. 2D Canvas Fallback (When WebGL Unavailable)
     ------------------------------------------------------------ */
  function initFallback2D() {
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize2d() {
      canvas.width = host.clientWidth || window.innerWidth;
      canvas.height = host.clientHeight || window.innerHeight;
    }
    resize2d();
    window.addEventListener("resize", resize2d);

    var motes = [];
    var count = reducedMotion ? 18 : 48;
    for (var i = 0; i < count; i++) {
      motes.push({
        x: Math.random() * (canvas.width || 1200),
        y: Math.random() * (canvas.height || 800),
        r: 1.4 + Math.random() * 3.8,
        vy: -(0.18 + Math.random() * 0.45),
        vx: (Math.random() - 0.5) * 0.25,
        alpha: 0.22 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2
      });
    }

    function draw2d() {
      requestAnimationFrame(draw2d);
      if (!isVisible) return;

      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      var grad = ctx.createRadialGradient(w * 0.5, h * 0.12, 10, w * 0.5, h * 0.5, w * 0.65);
      grad.addColorStop(0, "rgba(243, 190, 104, 0.14)");
      grad.addColorStop(0.55, "rgba(217, 136, 59, 0.05)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        if (!reducedMotion) {
          m.y += m.vy * (audioPlaying ? 1.35 : 1);
          m.x += m.vx + Math.sin(m.y * 0.015 + m.phase) * 0.2;
          if (m.y < -12) {
            m.y = h + 12;
            m.x = Math.random() * w;
          }
          if (m.x < -12) m.x = w + 12;
          if (m.x > w + 12) m.x = -12;
        }
        ctx.fillStyle = "rgba(255, 224, 152, " + m.alpha.toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(draw2d);
  }
})();
