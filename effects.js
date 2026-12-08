(function () {
  "use strict";

  var canvas = document.getElementById("celebrationCanvas");
  var ctx = canvas ? canvas.getContext("2d") : null;
  var particles = [];
  var rafId = null;

  var PALETTE = [
    "#f4c95d",
    "#e57f50",
    "#f6e8c8",
    "#d86c7a",
    "#9fc490",
    "#fff4d2"
  ];

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function spawnConfettiBurst(originX, originY, count) {
    if (!canvas || !ctx) return;
    for (var i = 0; i < count; i++) {
      var angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      var speed = 4 + Math.random() * 10;
      var isStar = Math.random() < 0.28;
      particles.push({
        x: originX + (Math.random() - 0.5) * 48,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        gravity: isStar ? 0.08 : 0.17,
        drag: 0.985,
        size: isStar ? 4 + Math.random() * 4 : 6 + Math.random() * 6,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2,
        alpha: 1,
        decay: isStar ? 0.0085 : 0.0065,
        isStar: isStar
      });
    }
    if (!rafId) {
      rafId = requestAnimationFrame(renderLoop);
    }
  }

  function renderLoop() {
    if (!ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > window.innerHeight + 40) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.isStar) {
        drawFourPointStar(ctx, p.size);
      } else {
        ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.55);
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(renderLoop);
    } else {
      rafId = null;
    }
  }

  function drawFourPointStar(context, radius) {
    context.beginPath();
    for (var i = 0; i < 8; i++) {
      var r = i % 2 === 0 ? radius : radius * 0.36;
      var a = (i * Math.PI) / 4;
      var px = Math.cos(a) * r;
      var py = Math.sin(a) * r;
      if (i === 0) context.moveTo(px, py);
      else context.lineTo(px, py);
    }
    context.closePath();
    context.fill();
  }

  function launchCelebration() {
    resizeCanvas();
    var w = window.innerWidth;
    var h = window.innerHeight;
    spawnConfettiBurst(w * 0.5, h * 0.42, 85);
    setTimeout(function () {
      spawnConfettiBurst(w * 0.28, h * 0.48, 45);
      spawnConfettiBurst(w * 0.72, h * 0.48, 45);
    }, 280);
  }

  function populateStars(container, count) {
    if (!container) return;
    container.innerHTML = "";
    var total = count || 58;
    for (var i = 0; i < total; i++) {
      var star = document.createElement("span");
      star.className = "bg-star";
      star.style.left = (Math.random() * 100).toFixed(2) + "%";
      star.style.top = (Math.random() * 100).toFixed(2) + "%";
      var size = (1.5 + Math.random() * 2.5).toFixed(1) + "px";
      star.style.width = size;
      star.style.height = size;
      star.style.setProperty("--twinkle-dur", (2.8 + Math.random() * 4.2).toFixed(2) + "s");
      star.style.setProperty("--twinkle-delay", (Math.random() * 4).toFixed(2) + "s");
      container.appendChild(star);
    }
  }

  function wrapLines(context, text, maxWidth) {
    var words = (text || "").split(/\s+/);
    var lines = [];
    var current = "";
    for (var i = 0; i < words.length; i++) {
      var candidate = current ? current + " " + words[i] : words[i];
      if (context.measureText(candidate).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = candidate;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function downloadKeepsakeCard(details) {
    var exportCanvas = document.createElement("canvas");
    exportCanvas.width = 1200;
    exportCanvas.height = 840;
    var c = exportCanvas.getContext("2d");

    // Background warm cream gradient
    var grad = c.createLinearGradient(0, 0, 1200, 840);
    grad.addColorStop(0, "#fffdf8");
    grad.addColorStop(1, "#f4e6d0");
    c.fillStyle = grad;
    c.fillRect(0, 0, 1200, 840);

    // Subtle radial candlelight glow behind center
    var aura = c.createRadialGradient(600, 380, 40, 600, 380, 460);
    aura.addColorStop(0, "rgba(235, 175, 92, 0.22)");
    aura.addColorStop(1, "rgba(235, 175, 92, 0)");
    c.fillStyle = aura;
    c.fillRect(0, 0, 1200, 840);

    // Double gold border frame
    c.strokeStyle = "#caa060";
    c.lineWidth = 3;
    c.strokeRect(36, 36, 1128, 768);
    c.strokeStyle = "rgba(202, 160, 96, 0.45)";
    c.lineWidth = 1.5;
    c.strokeRect(52, 52, 1096, 736);

    // Corner stars
    c.fillStyle = "#d99b38";
    var corners = [
      [88, 88], [1112, 88], [88, 752], [1112, 752]
    ];
    for (var i = 0; i < corners.length; i++) {
      c.save();
      c.translate(corners[i][0], corners[i][1]);
      drawFourPointStar(c, 12);
      c.restore();
    }

    // Crest & Date
    c.textAlign = "center";
    c.fillStyle = "#c85c37";
    c.font = "600 22px Georgia, serif";
    c.fillText("✦   WISHWELL BIRTHDAY KEEPSAKE   ✦", 600, 130);

    c.fillStyle = "#7a5e4d";
    c.font = "600 18px sans-serif";
    c.fillText((details.date || "").toUpperCase(), 600, 175);

    // Main Headline
    c.fillStyle = "#241813";
    c.font = "bold 52px Georgia, serif";
    var titleLines = wrapLines(c, details.title || "HAPPY BIRTHDAY NISHALLUUUU", 960);
    var titleY = 260;
    for (var t = 0; t < titleLines.length; t++) {
      c.fillText(titleLines[t], 600, titleY);
      titleY += 62;
    }

    // Divider line
    c.strokeStyle = "rgba(200, 92, 55, 0.35)";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(430, titleY + 10);
    c.lineTo(770, titleY + 10);
    c.stroke();

    // Wish Quote
    c.fillStyle = "#b54e2c";
    c.font = "italic 38px Georgia, serif";
    var quoteLines = wrapLines(c, details.wishText || "Sealed in Starlight ✦", 900);
    var quoteY = titleY + 92;
    for (var q = 0; q < quoteLines.length; q++) {
      c.fillText(quoteLines[q], 600, quoteY);
      quoteY += 50;
    }

    // Meta / Sender Note
    if (details.meta) {
      c.fillStyle = "#685245";
      c.font = "500 22px sans-serif";
      c.fillText(details.meta, 600, 710);
    }

    var safeSlug = (details.recipient || "nishalluuuu")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "birthday-wish";

    var link = document.createElement("a");
    link.download = "birthday-wish-" + safeSlug + ".png";
    link.href = exportCanvas.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  window.WishEffects = {
    launchCelebration: launchCelebration,
    spawnConfettiBurst: spawnConfettiBurst,
    populateStars: populateStars,
    downloadKeepsakeCard: downloadKeepsakeCard
  };
})();
