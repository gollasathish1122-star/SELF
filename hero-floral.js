(function () {
  "use strict";

  var canvas = document.getElementById("heroFloralCanvas");
  var viewport = document.getElementById("universeFloralSticky") || document.getElementById("bannerChapterViewport") || (canvas ? canvas.parentElement : null);
  var host = document.getElementById("storyUniverseStage") || document.getElementById("bannerChapterStage") || document.getElementById("slideWelcome");
  if (!canvas || !host || !viewport) return;

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isVisible = true;

  if ("IntersectionObserver" in window) {
    var visObserver = new IntersectionObserver(
      function (entries) {
        if (entries[0]) isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    visObserver.observe(host);
  }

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
  if (THREE.ACESFilmicToneMapping) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
  }

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 14);

  // Golden-hour lighting matching media/hero/banner.webp (warm sun upper-left, plum shadow bounce)
  var hemiLight = new THREE.HemisphereLight(0xffe7c2, 0x2b0f22, 0.95);
  scene.add(hemiLight);

  var sunKeyLight = new THREE.DirectionalLight(0xffcf82, 1.5);
  sunKeyLight.position.set(-6, 7, 6);
  scene.add(sunKeyLight);

  var rimLight = new THREE.DirectionalLight(0xff7aa8, 0.72);
  rimLight.position.set(5, -2, -5);
  scene.add(rimLight);

  /* ------------------------------------------------------------
     1. Procedural Botanical Textures (Diffuse + Bump)
     ------------------------------------------------------------ */
  function createBougainvilleaTextures(palette) {
    var size = 256;
    var diffCanvas = document.createElement("canvas");
    diffCanvas.width = size;
    diffCanvas.height = size;
    var dCtx = diffCanvas.getContext("2d");

    var bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    var bCtx = bumpCanvas.getContext("2d");

    // Draw organic heart/ovate bract silhouette
    function traceBractPath(ctx) {
      ctx.beginPath();
      ctx.moveTo(128, 240);
      ctx.bezierCurveTo(60, 218, 28, 152, 46, 88);
      ctx.bezierCurveTo(60, 42, 98, 20, 128, 14);
      ctx.bezierCurveTo(158, 20, 196, 42, 210, 88);
      ctx.bezierCurveTo(228, 152, 196, 218, 128, 240);
      ctx.closePath();
    }

    // Diffuse gradient (deep base -> vibrant mid -> sunlit papery edge)
    dCtx.save();
    traceBractPath(dCtx);
    dCtx.clip();

    var grad = dCtx.createRadialGradient(128, 205, 16, 128, 120, 185);
    grad.addColorStop(0, palette.base);
    grad.addColorStop(0.5, palette.mid);
    grad.addColorStop(1, palette.edge);
    dCtx.fillStyle = grad;
    dCtx.fillRect(0, 0, size, size);

    // Subtle papery mottling
    for (var m = 0; m < 18; m++) {
      var mx = 50 + Math.random() * 156;
      var my = 30 + Math.random() * 185;
      var mr = 14 + Math.random() * 28;
      var mGrad = dCtx.createRadialGradient(mx, my, 0, mx, my, mr);
      mGrad.addColorStop(0, "rgba(255, 225, 235, 0.10)");
      mGrad.addColorStop(1, "rgba(255, 225, 235, 0)");
      dCtx.fillStyle = mGrad;
      dCtx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
    }

    // Central midrib + branching lateral veins
    dCtx.strokeStyle = palette.vein;
    dCtx.lineCap = "round";
    dCtx.lineWidth = 2.6;
    dCtx.beginPath();
    dCtx.moveTo(128, 238);
    dCtx.quadraticCurveTo(125, 130, 128, 22);
    dCtx.stroke();

    dCtx.lineWidth = 1.4;
    for (var v = 0; v < 6; v++) {
      var vy = 200 - v * 28;
      var span = 56 - v * 5;
      var tipY = vy - 34;
      dCtx.beginPath();
      dCtx.moveTo(128, vy);
      dCtx.quadraticCurveTo(128 - span * 0.55, vy - 10, 128 - span, tipY);
      dCtx.stroke();

      dCtx.beginPath();
      dCtx.moveTo(128, vy - 4);
      dCtx.quadraticCurveTo(128 + span * 0.55, vy - 14, 128 + span, tipY - 4);
      dCtx.stroke();
    }
    dCtx.restore();

    // Soft feathered outer edge for organic anti-aliasing
    dCtx.save();
    dCtx.globalCompositeOperation = "destination-in";
    traceBractPath(dCtx);
    dCtx.fillStyle = "#000";
    dCtx.fill();
    dCtx.restore();

    // Bump map for papery vein relief
    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, size, size);
    bCtx.strokeStyle = "#d8d8d8";
    bCtx.lineCap = "round";
    bCtx.lineWidth = 3.2;
    bCtx.beginPath();
    bCtx.moveTo(128, 238);
    bCtx.quadraticCurveTo(125, 130, 128, 22);
    bCtx.stroke();

    bCtx.lineWidth = 1.6;
    for (var bv = 0; bv < 6; bv++) {
      var bvy = 200 - bv * 28;
      var bspan = 56 - bv * 5;
      var btipY = bvy - 34;
      bCtx.beginPath();
      bCtx.moveTo(128, bvy);
      bCtx.quadraticCurveTo(128 - bspan * 0.55, bvy - 10, 128 - bspan, btipY);
      bCtx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(128, bvy - 4);
      bCtx.quadraticCurveTo(128 + bspan * 0.55, bvy - 14, 128 + bspan, btipY - 4);
      bCtx.stroke();
    }

    var map = new THREE.CanvasTexture(diffCanvas);
    var bumpMap = new THREE.CanvasTexture(bumpCanvas);
    return { map: map, bumpMap: bumpMap };
  }

  function createJasmineTexture() {
    var size = 256;
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var ctx = c.getContext("2d");

    ctx.translate(128, 128);
    var petalCount = 6;
    for (var i = 0; i < petalCount; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / petalCount);
      var grad = ctx.createRadialGradient(0, -18, 4, 0, -56, 68);
      grad.addColorStop(0, "#fff8dc");
      grad.addColorStop(0.35, "#fffdf8");
      grad.addColorStop(1, "rgba(255, 248, 240, 0.92)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(22, -24, 24, -76, 0, -102);
      ctx.bezierCurveTo(-24, -76, -22, -24, 0, -4);
      ctx.closePath();
      ctx.fill();

      // Delicate central crease
      ctx.strokeStyle = "rgba(235, 215, 185, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(0, -84);
      ctx.stroke();
      ctx.restore();
    }

    // Warm golden-cream flower center
    var centerGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, 15);
    centerGrad.addColorStop(0, "#ffd875");
    centerGrad.addColorStop(0.65, "#f5be52");
    centerGrad.addColorStop(1, "rgba(255, 232, 165, 0)");
    ctx.fillStyle = centerGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();

    return new THREE.CanvasTexture(c);
  }

  /* ------------------------------------------------------------
     2. Curved 3D Petal Geometry & Materials
     ------------------------------------------------------------ */
  function createCurvedPetalPlane(width, height, archDepth, crinkle) {
    var geom = new THREE.PlaneGeometry(width, height, 10, 12);
    var pos = geom.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i);
      var y = pos.getY(i);
      var nx = x / (width * 0.5);
      var ny = y / (height * 0.5);
      // Cupping across width + gentle S-wave along length + subtle papery crinkle
      var z = -(nx * nx) * archDepth + Math.sin(ny * 2.2) * (archDepth * 0.55) + Math.sin(nx * 3.5 + ny * 2.5) * crinkle;
      pos.setZ(i, z);
    }
    geom.computeVertexNormals();
    return geom;
  }

  var bractGeom = createCurvedPetalPlane(0.76, 0.86, 0.11, 0.025);
  var jasmineGeom = createCurvedPetalPlane(0.66, 0.66, 0.08, 0.015);

  var bractPalettes = [
    { base: "#a8134f", mid: "#df3574", edge: "#f57aa7", vein: "rgba(255, 200, 220, 0.36)" },
    { base: "#bd1d5c", mid: "#ea4d88", edge: "#ff9bc0", vein: "rgba(255, 214, 228, 0.34)" },
    { base: "#931246", mid: "#cf2967", edge: "#f16b98", vein: "rgba(255, 190, 212, 0.32)" }
  ];

  var bractMaterials = bractPalettes.map(function (pal) {
    var tex = createBougainvilleaTextures(pal);
    return new THREE.MeshStandardMaterial({
      map: tex.map,
      bumpMap: tex.bumpMap,
      bumpScale: 0.022,
      roughness: 0.48,
      metalness: 0.02,
      emissive: new THREE.Color(0x4a0b24),
      emissiveIntensity: 0.22,
      side: THREE.DoubleSide,
      transparent: true,
      alphaTest: 0.04,
      depthWrite: false
    });
  });

  var jasmineMat = new THREE.MeshStandardMaterial({
    map: createJasmineTexture(),
    roughness: 0.42,
    metalness: 0.02,
    emissive: new THREE.Color(0x3a2a14),
    emissiveIntensity: 0.18,
    side: THREE.DoubleSide,
    transparent: true,
    alphaTest: 0.04,
    depthWrite: false
  });

  var bokehMat = new THREE.MeshBasicMaterial({
    map: bractMaterials[1].map,
    color: 0xff8ab5,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.32,
    depthWrite: false
  });

  function createBougainvilleaCluster(mat) {
    var group = new THREE.Group();
    for (var i = 0; i < 3; i++) {
      var angle = (i * Math.PI * 2) / 3 + (Math.random() - 0.5) * 0.2;
      var pivot = new THREE.Group();
      pivot.rotation.z = angle;
      var petal = new THREE.Mesh(bractGeom, mat);
      petal.position.y = 0.26;
      petal.rotation.x = -0.34 - Math.random() * 0.14;
      pivot.add(petal);
      group.add(pivot);
    }
    return group;
  }

  /* ------------------------------------------------------------
     3. Multi-Layer Floral Population (Background, Midground, Bokeh)
     ------------------------------------------------------------ */
  var floralGroup = new THREE.Group();
  scene.add(floralGroup);

  var florals = [];
  var TOTAL_FLORALS = reducedMotion ? 16 : 44;

  function spawnFloralItem(item, randomY) {
    var layer = item.layer; // "bg", "mid", "bokeh"
    if (layer === "bg") {
      item.obj.position.z = -5.5 + Math.random() * 3.0;
      item.baseScale = 0.35 + Math.random() * 0.3;
      item.vy = 0.0045 + Math.random() * 0.005;
      item.vx = 0.003 + Math.random() * 0.004;
    } else if (layer === "bokeh") {
      item.obj.position.z = 3.6 + Math.random() * 2.4;
      item.baseScale = 1.15 + Math.random() * 0.55;
      item.vy = 0.011 + Math.random() * 0.009;
      item.vx = 0.006 + Math.random() * 0.006;
    } else {
      item.obj.position.z = -1.6 + Math.random() * 4.0;
      item.baseScale = (item.isCluster ? 0.52 : 0.62) + Math.random() * 0.42;
      item.vy = 0.007 + Math.random() * 0.008;
      item.vx = 0.0045 + Math.random() * 0.0055;
    }

    item.obj.position.x = (Math.random() - 0.5) * 21;
    item.obj.position.y = randomY ? (Math.random() - 0.5) * 14 : 7.8 + Math.random() * 2.8;
    item.obj.scale.setScalar(item.baseScale);
    item.obj.rotation.set(
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2
    );

    item.swayAmp = 0.003 + Math.random() * 0.006;
    item.swayFreq = 0.55 + Math.random() * 0.95;
    item.flutterFreq = 1.4 + Math.random() * 1.8;
    item.phase = Math.random() * Math.PI * 2;
    item.rx = (Math.random() - 0.5) * 0.012;
    item.ry = (Math.random() - 0.5) * 0.015;
    item.rz = (Math.random() - 0.5) * 0.011;
  }

  for (var i = 0; i < TOTAL_FLORALS; i++) {
    var obj;
    var layer = "mid";
    var isCluster = false;

    if (i < 5) {
      layer = "bokeh";
      obj = new THREE.Mesh(bractGeom, bokehMat);
    } else if (i < 16) {
      layer = "bg";
      obj = new THREE.Mesh(bractGeom, bractMaterials[i % bractMaterials.length]);
    } else if (i % 5 === 0) {
      // 3-bract bougainvillea blossom clusters
      isCluster = true;
      obj = createBougainvilleaCluster(bractMaterials[i % bractMaterials.length]);
    } else if (i % 4 === 0) {
      // White jasmine blossoms matching her hair gajra
      obj = new THREE.Mesh(jasmineGeom, jasmineMat);
    } else {
      obj = new THREE.Mesh(bractGeom, bractMaterials[i % bractMaterials.length]);
    }

    floralGroup.add(obj);
    var item = { obj: obj, layer: layer, isCluster: isCluster };
    spawnFloralItem(item, true);
    florals.push(item);
  }

  /* ------------------------------------------------------------
     4. Golden-Hour Pollen & Sunlit Dust Motes
     ------------------------------------------------------------ */
  function createGlowTexture() {
    var c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    var g = c.getContext("2d");
    var grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 245, 212, 1)");
    grad.addColorStop(0.35, "rgba(255, 212, 132, 0.55)");
    grad.addColorStop(1, "rgba(255, 200, 120, 0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  var MOTE_COUNT = reducedMotion ? 18 : 64;
  var motePositions = new Float32Array(MOTE_COUNT * 3);
  var moteMeta = [];
  for (var m = 0; m < MOTE_COUNT; m++) {
    motePositions[m * 3] = (Math.random() - 0.5) * 19;
    motePositions[m * 3 + 1] = (Math.random() - 0.5) * 12;
    motePositions[m * 3 + 2] = (Math.random() - 0.5) * 6;
    moteMeta.push({
      vy: 0.0018 + Math.random() * 0.0036,
      phase: Math.random() * Math.PI * 2
    });
  }

  var moteGeom = new THREE.BufferGeometry();
  moteGeom.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
  var moteMat = new THREE.PointsMaterial({
    size: 0.24,
    map: createGlowTexture(),
    transparent: true,
    opacity: 0.68,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  scene.add(new THREE.Points(moteGeom, moteMat));

  /* ------------------------------------------------------------
     5. Pointer Breeze Parallax, Mood Lighting & Render Loop
     ------------------------------------------------------------ */
  var targetCamX = 0;
  var targetCamY = 0;
  var pointerVX = 0;
  var momentRimColors = [
    new THREE.Color(0xff7aa8),
    new THREE.Color(0xc6d4ec),
    new THREE.Color(0xffbe55),
    new THREE.Color(0xff9ec2)
  ];
  var baseRimColor = new THREE.Color(0xff7aa8);
  var familyRimColor = new THREE.Color(0xffbe59);
  var friendsRimColor = new THREE.Color(0xf486c8);
  var targetRimColor = new THREE.Color(0xff7aa8);
  var baseSunColor = new THREE.Color(0xffcf82);
  var familySunColor = new THREE.Color(0xffe4b2);
  var friendsSunColor = new THREE.Color(0xffe1b8);
  var targetSunColor = new THREE.Color(0xffcf82);
  var familyEmissiveColor = new THREE.Color(0x6b3a0c);
  var friendsEmissiveColor = new THREE.Color(0x521646);
  var baseEmissiveColor = new THREE.Color(0x4a0b24);
  var targetEmissiveColor = new THREE.Color(0x4a0b24);

  window.addEventListener(
    "pointermove",
    function (e) {
      if (!isVisible) return;
      var rect = viewport.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var nx = (e.clientX - rect.left) / rect.width - 0.5;
      var ny = (e.clientY - rect.top) / rect.height - 0.5;
      pointerVX = (nx * 0.65 - targetCamX) * 0.08;
      targetCamX = nx * 0.72;
      targetCamY = -ny * 0.45;
    },
    { passive: true }
  );

  function resize() {
    var w = viewport.clientWidth || window.innerWidth;
    var h = viewport.clientHeight || window.innerHeight;
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  window.addEventListener("resize", resize);
  resize();

  var startTime = performance.now();

  function animate(now) {
    requestAnimationFrame(animate);
    if (!isVisible) return;

    var t = (now - startTime) * 0.001;
    var trans = window.__wishHeroTransition || { progress: 0, moment: 0, exitProgress: 0, familyProgress: 0, friendsProgress: 0 };
    var tProg = typeof trans.progress === "number" ? trans.progress : 0;
    var momentIdx = typeof trans.moment === "number" ? trans.moment : 0;
    var exitProg = typeof trans.exitProgress === "number" ? trans.exitProgress : 0;
    var famProg = typeof trans.familyProgress === "number" ? trans.familyProgress : 0;
    var frProg = typeof trans.friendsProgress === "number" ? trans.friendsProgress : 0;

    // Gentle breeze sweep across Slide 1 -> Slide 2 and Slide 2 -> Slide 3 dissolves
    var transitionGust = Math.sin(Math.min(1, Math.max(0, tProg)) * Math.PI) * 0.016 + Math.sin(Math.min(1, Math.max(0, exitProg)) * Math.PI) * 0.012;
    var gust = Math.sin(t * 0.35) * 0.0025 + pointerVX * 0.15 + transitionGust;
    pointerVX *= 0.94;

    if (frProg > 0.2) {
      targetRimColor.copy(friendsRimColor);
      targetSunColor.copy(friendsSunColor);
      targetEmissiveColor.copy(friendsEmissiveColor);
    } else if (famProg > 0.15) {
      targetRimColor.copy(familyRimColor);
      targetSunColor.copy(familySunColor);
      targetEmissiveColor.copy(familyEmissiveColor);
    } else if (tProg > 0.35 && momentRimColors[momentIdx]) {
      targetRimColor.copy(momentRimColors[momentIdx]);
      targetSunColor.copy(baseSunColor);
      targetEmissiveColor.copy(baseEmissiveColor);
    } else {
      targetRimColor.copy(baseRimColor);
      targetSunColor.copy(baseSunColor);
      targetEmissiveColor.copy(baseEmissiveColor);
    }
    rimLight.color.lerp(targetRimColor, 0.045);
    sunKeyLight.color.lerp(targetSunColor, 0.045);

    // Lighten florals cleanly after Slide 1 so they feel airy and stay behind portraits
    var edgeFrameStrength = Math.max(Math.min(1, Math.max(0, (tProg - 0.3) / 0.45)), famProg, frProg);
    var targetBractOpacity = 0.88 - edgeFrameStrength * 0.54;
    var targetBokehOpacity = 0.32 * (1 - Math.min(1, edgeFrameStrength * 1.4));
    var targetScaleMul = 1 - edgeFrameStrength * 0.34;
    for (var bm = 0; bm < bractMaterials.length; bm++) {
      bractMaterials[bm].emissive.lerp(targetEmissiveColor, 0.04);
      bractMaterials[bm].opacity += (targetBractOpacity - bractMaterials[bm].opacity) * 0.06;
    }
    bokehMat.opacity += (targetBokehOpacity - bokehMat.opacity) * 0.08;
    jasmineMat.opacity += ((0.84 - edgeFrameStrength * 0.36) - jasmineMat.opacity) * 0.06;
    moteMat.opacity += ((0.68 + Math.max(famProg, frProg) * 0.18) - moteMat.opacity) * 0.05;

    if (!reducedMotion) {
      for (var i = 0; i < florals.length; i++) {
        var f = florals[i];
        var flutter = Math.sin(t * f.flutterFreq + f.phase);
        var centerDist = Math.abs(f.obj.position.x);
        var marginRepel = edgeFrameStrength > 0.05 && centerDist < 4.8
          ? (f.obj.position.x >= 0 ? 1 : -1) * (4.8 - centerDist) * 0.0028 * edgeFrameStrength
          : 0;

        f.obj.scale.setScalar(f.baseScale * targetScaleMul);
        f.obj.position.y -= f.vy * (0.85 + 0.25 * Math.cos(t * f.swayFreq + f.phase));
        f.obj.position.x += f.vx + gust + marginRepel + Math.sin(t * f.swayFreq + f.phase) * f.swayAmp;
        f.obj.rotation.x += f.rx + flutter * 0.004;
        f.obj.rotation.y += f.ry;
        f.obj.rotation.z += f.rz + flutter * 0.003;

        if (f.obj.position.y < -7.8 || f.obj.position.x > 11.8) {
          spawnFloralItem(f, false);
          if (edgeFrameStrength > 0.25 && Math.abs(f.obj.position.x) < 4.5) {
            f.obj.position.x = (f.obj.position.x >= 0 ? 1 : -1) * (4.8 + Math.random() * 5.2);
          }
          if (f.obj.position.x > 11.8) {
            f.obj.position.x = -11.0;
          }
        }
      }

      var posAttr = moteGeom.attributes.position;
      var emberBoost = 1 + famProg * 0.85;
      for (var m = 0; m < MOTE_COUNT; m++) {
        var mm = moteMeta[m];
        var y = posAttr.getY(m) + mm.vy * emberBoost;
        var x = posAttr.getX(m) + Math.sin(t * 0.45 + mm.phase) * 0.0022 + transitionGust * 0.45;
        if (y > 6.5) y = -6.5;
        posAttr.setXY(m, x, y);
      }
      posAttr.needsUpdate = true;
    }

    camera.position.x += (targetCamX - camera.position.x) * 0.04;
    camera.position.y += (targetCamY - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);

  function initFallback2D() {
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var colors = ["rgba(230,62,122,0.72)", "rgba(242,114,156,0.68)", "rgba(255,250,240,0.68)"];
    var items = [];
    function resize2d() {
      canvas.width = viewport.clientWidth || window.innerWidth;
      canvas.height = viewport.clientHeight || window.innerHeight;
    }
    resize2d();
    window.addEventListener("resize", resize2d);

    for (var i = 0; i < (reducedMotion ? 10 : 28); i++) {
      items.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 5 + Math.random() * 7,
        vy: 0.4 + Math.random() * 0.7,
        vx: 0.2 + Math.random() * 0.4,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.02,
        color: colors[i % colors.length]
      });
    }

    function draw2d() {
      requestAnimationFrame(draw2d);
      if (!isVisible) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (!reducedMotion) {
          it.y += it.vy;
          it.x += it.vx;
          it.rot += it.vr;
          if (it.y > canvas.height + 20) {
            it.y = -20;
            it.x = Math.random() * canvas.width;
          }
          if (it.x > canvas.width + 20) it.x = -20;
        }
        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.rotate(it.rot);
        ctx.fillStyle = it.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, it.r * 0.6, it.r, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    requestAnimationFrame(draw2d);
  }
})();
