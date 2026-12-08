(function () {
  "use strict";

  var DEFAULT_MEMORIES = {
    script: [
      {
        image: "media/script-0.jpg",
        caption: "smelling the flowers",
        wish: "The flowers are pretty, but I can't take my eyes off you. Happy birthday, my love 🌸"
      },
      {
        image: "media/script-1.jpg",
        caption: "Only You stays forever",
        wish: "Even in a crowd full of people, my eyes only find you. Happy birthday, my love 🤍"
      },
      {
        image: "media/script-2.jpg",
        caption: "My Brightest Light",
        wish: "All those lights, and you're still the brightest thing here. Happy birthday, my love 💛"
      },
      {
        image: "media/script-3.jpg",
        caption: "My Dream Girl",
        wish: "You look like a dream, and the best part is that you're mine. Happy birthday, my love 💖"
      }
    ],
    golden: [
      {
        image: "media/golden-0-1796728084278.mp4",
        mediaType: "video",
        clipStart: 0,
        clipDuration: 40.1,
        silent: true,
        caption: "The day everything felt effortless",
        wish: "“Some moments shine brighter every time we look back.”"
      },
      {
        image: "media/golden-1-1796728709256.mp4",
        mediaType: "video",
        clipStart: 0,
        clipDuration: 29.9,
        silent: true,
        caption: "Unstoppable laughter & sunshine",
        wish: "“Here is to a hundred more frames just like this one.”"
      },
      {
        image: "media/golden-2-1796728755497.mp4",
        mediaType: "video",
        clipStart: 0,
        clipDuration: 46.7,
        silent: true,
        caption: "Pure golden-hour magic",
        wish: "“Every frame with you belongs in a favorite movie.”"
      }
    ],
    letters: [
      { image: "media/letters-0.jpg", caption: "A smile that brightens every room", wish: "" },
      { image: "media/letters-1.jpg", caption: "Ready for the brightest year yet", wish: "" },
      { image: "media/letters-2.jpg", caption: "Together is their favorite place", wish: "" },
      { image: "media/letters-3.jpg", caption: "Generations of love", wish: "" },
      { image: "media/letters-4.jpg", caption: "the protector", wish: "" },
      { image: "media/letters-5.jpg", caption: "Smiles passed down", wish: "" },
      { image: "media/letters-6.jpg", caption: "Always family, always home", wish: "" },
      { image: "media/letters-7.jpg", caption: "Forever blessed with you", wish: "" },
      { image: "media/letters-8.jpg", caption: "Our greatest blessing", wish: "" }
    ],
    modern: [
      { image: "", caption: "Main Character Energy", wish: "" },
      { image: "", caption: "Best Vibes", wish: "" },
      { image: "", caption: "Core Memories", wish: "" },
      { image: "", caption: "Here’s to Everything Next", wish: "" }
    ],
    storybook: (function () {
      var presets = [
        { image: "media/book-page1.jpg", caption: "Page 01 Cover", mediaType: "image" },
        { image: "media/book-page2.jpg", caption: "Page 02 Cover", mediaType: "image" },
        { image: "media/book-page3-1.mp4", caption: "Page 03 Clip 01", mediaType: "video", clipDuration: 4.0, silent: true },
        { image: "media/book-page3-2.mp4", caption: "Page 03 Clip 02", mediaType: "video", clipDuration: 2.8, silent: true },
        { image: "media/book-page3-3.mp4", caption: "Page 03 Clip 03", mediaType: "video", clipDuration: 4.2, silent: true },
        { image: "media/book-page3-4.mp4", caption: "Page 03 Clip 04", mediaType: "video", clipDuration: 2.2, silent: true },
        { image: "media/book-page4-1.mp4", caption: "Page 04 Clip 01", mediaType: "video", clipDuration: 11.3, silent: true },
        { image: "media/book-page4-2.mp4", caption: "Page 04 Clip 02", mediaType: "video", clipDuration: 3.7, silent: true },
        { image: "media/storybook-8-1796730872514.mp4", caption: "Photo 09", mediaType: "video", clipDuration: 4.8, silent: true },
        { image: "media/storybook-9-1796730879028.mp4", caption: "Photo 10", mediaType: "video", clipDuration: 6.1, silent: true },
        { image: "media/storybook-10.jpg", caption: "Photo 11", mediaType: "image" },
        { image: "media/storybook-11.jpg", caption: "Photo 12", mediaType: "image" },
        { image: "media/storybook-12.jpg", caption: "Photo 13", mediaType: "image" },
        { image: "media/storybook-13-1796732249273.mp4", caption: "Photo 14", mediaType: "video", clipDuration: 5.2, silent: true },
        { image: "media/storybook-14.jpg", caption: "Photo 15", mediaType: "image" },
        { image: "media/storybook-15-1796731625546.mp4", caption: "Photo 16", mediaType: "video", clipDuration: 3.7, silent: true },
        { image: "media/storybook-16-1796731711592.mp4", caption: "Photo 17", mediaType: "video", clipDuration: 8.4, silent: true },
        { image: "media/storybook-17.jpg", caption: "Photo 18", mediaType: "image" }
      ];
      var bookSlots = [];
      for (var bi = 1; bi <= 18; bi++) {
        var preset = presets[bi - 1];
        bookSlots.push({
          image: preset ? preset.image : "",
          mediaType: preset && preset.mediaType ? preset.mediaType : "image",
          clipStart: 0,
          clipDuration: preset && typeof preset.clipDuration === "number" ? preset.clipDuration : 120,
          silent: Boolean(preset && preset.silent),
          caption: preset ? preset.caption : "Photo " + (bi < 10 ? "0" + bi : bi),
          wish: ""
        });
      }
      return bookSlots;
    })(),
    letterOneTitle: "Thank You for Being Pure Light",
    letterOneBody: "I'm grateful to her for raising such a beautiful soul, and for trusting me to be part of her daughter's life. Without her, there would be no birthday girl to celebrate today. Thank you for her.",
    letterTwoTitle: "For Everything Coming Next",
    letterTwoBody: "Behind her smile, there's a man who worked quietly so she could grow up happy. Everything good in her comes from him. Her kindness, her calm, the way she cares for people. I'm so thankful for him.",
    modernTitle: "Unfiltered Joy. Fearless Year Ahead.",
    modernBody: "Big energy, louder laughter, dream destinations, and every wild goal checked off one by one."
  };

  var state = {
    font: "editorial",
    recipient: "NISHALLUUUU",
    sender: "",
    note: "",
    slowmoTimer: null,
    memories: null,
    locked: true,
    currentBookSpread: 0,
    isBookFlipping: false,
    isOnGoldenSlide: false,
    goldenMusicPausedByUser: false,
    goldenNeedsGesture: false
  };

  // DOM References
  var rootEl = document.documentElement;
  var ambientStarsEl = document.getElementById("ambientStars");
  var slowmoHeroTitleEl = document.getElementById("slowmoHeroTitle");
  var replaySlowmoBtn = document.getElementById("replaySlowmoBtn");
  var senderNoteEl = document.getElementById("senderNoteDisplay");

  var scriptWishBannerEl = document.getElementById("scriptWishBanner");
  var letterOneTitleEl = document.getElementById("letterOneTitle");
  var letterOneBodyEl = document.getElementById("letterOneBody");
  var letterTwoTitleEl = document.getElementById("letterTwoTitle");
  var letterTwoBodyEl = document.getElementById("letterTwoBody");
  var bookFlipLeafEl = document.getElementById("bookFlipLeaf");
  var prevBookSpreadBtn = document.getElementById("prevBookSpreadBtn");
  var nextBookSpreadBtn = document.getElementById("nextBookSpreadBtn");
  var bookPageIndicatorEl = document.getElementById("bookPageIndicator");
  var modernEditionBadgeEl = document.getElementById("modernEditionBadge");
  var modernManifestoTitleEl = document.getElementById("modernManifestoTitle");
  var modernManifestoBodyEl = document.getElementById("modernManifestoBody");
  var goldenSlideEl = document.getElementById("slideGolden");
  var goldenMusicBtn = document.getElementById("goldenMusicBtn");
  var goldenMusicLabelEl = document.getElementById("goldenMusicLabel");
  var goldenSlideAudioEl = document.getElementById("goldenSlideAudio");
  var celebrateConfettiBtn = document.getElementById("celebrateConfettiBtn");

  function buildHeroPhrase() {
    var target = (state.recipient || "NISHALLUUUU").trim();
    return target ? "HAPPY BIRTHDAY " + target.toUpperCase() : "HAPPY BIRTHDAY NISHALLUUUU";
  }

  /* Slow-Motion Character Reveal for "HAPPY BIRTHDAY NISHALLUUUU" */
  function renderSlowMoTitle(playNow) {
    var phrase = buildHeroPhrase();
    slowmoHeroTitleEl.setAttribute("aria-label", phrase);
    slowmoHeroTitleEl.classList.remove("is-playing", "is-settled");
    slowmoHeroTitleEl.innerHTML = "";

    var words = phrase.split(/\s+/);
    var charCounter = 0;

    for (var w = 0; w < words.length; w++) {
      var wordSpan = document.createElement("span");
      wordSpan.className = "word-group";
      if (w === words.length - 1) {
        wordSpan.classList.add("word-highlight");
      }

      var letters = words[w].split("");
      for (var c = 0; c < letters.length; c++) {
        var charSpan = document.createElement("span");
        charSpan.className = "slowmo-char";
        charSpan.style.setProperty("--char-i", String(charCounter));
        charSpan.textContent = letters[c];
        wordSpan.appendChild(charSpan);
        charCounter++;
      }
      slowmoHeroTitleEl.appendChild(wordSpan);
    }

    if (state.slowmoTimer) {
      clearTimeout(state.slowmoTimer);
    }

    if (playNow) {
      void slowmoHeroTitleEl.offsetWidth;
      slowmoHeroTitleEl.classList.add("is-playing");

      var settleMs = charCounter * 115 + 1700;
      state.slowmoTimer = setTimeout(function () {
        slowmoHeroTitleEl.classList.remove("is-playing");
        slowmoHeroTitleEl.classList.add("is-settled");
      }, settleMs);
    } else {
      slowmoHeroTitleEl.classList.add("is-settled");
    }
  }

  function cloneDefaultMemories() {
    return JSON.parse(JSON.stringify(DEFAULT_MEMORIES));
  }

  function mergeSlotList(defaults, incoming) {
    var result = [];
    for (var i = 0; i < defaults.length; i++) {
      var d = defaults[i];
      var inc = incoming && incoming[i] ? incoming[i] : null;
      var hasIncomingMedia = Boolean(inc && typeof inc.image === "string" && inc.image);
      result.push({
        image: hasIncomingMedia ? inc.image : (d.image || ""),
        mediaType: hasIncomingMedia
          ? (inc.mediaType === "video" ? "video" : "image")
          : (d.mediaType === "video" ? "video" : "image"),
        clipStart: hasIncomingMedia && typeof inc.clipStart === "number"
          ? Math.max(0, inc.clipStart)
          : (typeof d.clipStart === "number" ? d.clipStart : 0),
        clipDuration: hasIncomingMedia && typeof inc.clipDuration === "number"
          ? Math.min(120, Math.max(1, inc.clipDuration))
          : (typeof d.clipDuration === "number" ? d.clipDuration : 120),
        silent: hasIncomingMedia ? Boolean(inc.silent || d.silent) : Boolean(d.silent),
        caption: inc && inc.caption ? inc.caption : d.caption,
        wish: inc && typeof inc.wish === "string" ? inc.wish : d.wish
      });
    }
    return result;
  }

  function mergeMemoriesWithDefaults(parsed) {
    var base = cloneDefaultMemories();
    if (!parsed) return base;

    base.script = mergeSlotList(base.script, Array.isArray(parsed.script) ? parsed.script : null);
    base.golden = mergeSlotList(base.golden, Array.isArray(parsed.golden) ? parsed.golden : null);
    base.letters = mergeSlotList(base.letters, Array.isArray(parsed.letters) ? parsed.letters : null);
    base.modern = mergeSlotList(base.modern, Array.isArray(parsed.modern) ? parsed.modern : null);
    var incomingBook = Array.isArray(parsed.storybook) ? parsed.storybook : null;
    if (incomingBook && incomingBook.length !== base.storybook.length) {
      incomingBook = null;
    }
    base.storybook = mergeSlotList(base.storybook, incomingBook);

    if (parsed.letterOneTitle) base.letterOneTitle = parsed.letterOneTitle;
    if (parsed.letterOneBody) base.letterOneBody = parsed.letterOneBody;
    if (parsed.letterTwoTitle) base.letterTwoTitle = parsed.letterTwoTitle;
    if (parsed.letterTwoBody) base.letterTwoBody = parsed.letterTwoBody;
    if (parsed.modernTitle) base.modernTitle = parsed.modernTitle;
    if (parsed.modernBody) base.modernBody = parsed.modernBody;
    return base;
  }

  function hydrateFromConfig() {
    rootEl.setAttribute("data-locked", "true");
    var cfg = window.WISHWELL_SITE_CONFIG;
    if (cfg && typeof cfg === "object") {
      if (cfg.recipient) state.recipient = String(cfg.recipient).slice(0, 36);
      if (typeof cfg.sender === "string") state.sender = cfg.sender.slice(0, 36);
      if (typeof cfg.note === "string") state.note = cfg.note.slice(0, 160);
      if (cfg.font && ["editorial", "storybook", "modern"].indexOf(cfg.font) !== -1) {
        state.font = cfg.font;
      }
      state.memories = cfg.memories ? mergeMemoriesWithDefaults(cfg.memories) : cloneDefaultMemories();
      return;
    }
    state.memories = cloneDefaultMemories();
  }

  function applyThemeAndPersonalization() {
    rootEl.setAttribute("data-font", state.font);
    var heroPhrase = buildHeroPhrase();
    document.title = heroPhrase + " — Wishwell";
    if (scriptWishBannerEl) scriptWishBannerEl.textContent = heroPhrase;

    var cleanRecipient = (state.recipient || "NISHALLUUUU").trim() || "NISHALLUUUU";
    if (modernEditionBadgeEl) {
      modernEditionBadgeEl.textContent = cleanRecipient.toUpperCase() + " & FRIENDS";
    }

    var sender = (state.sender || "").trim();
    var note = (state.note || "").trim();
    if (note || sender) {
      var composed = note || "";
      if (sender) {
        composed = composed ? composed + " — " + sender : "From " + sender + ", with love";
      }
      senderNoteEl.textContent = composed;
      senderNoteEl.classList.remove("hidden");
    } else {
      senderNoteEl.classList.add("hidden");
    }
  }

  function parsePhotoKey(photoKey) {
    var parts = String(photoKey || "script-0").split("-");
    var mode = parts[0];
    var idx = parseInt(parts[1], 10);
    if (["script", "golden", "letters", "modern", "storybook"].indexOf(mode) === -1) mode = "script";
    if (isNaN(idx) || idx < 0) idx = 0;
    return { mode: mode, index: idx };
  }

  function getSlotByKey(memories, photoKey) {
    var parsed = parsePhotoKey(photoKey);
    var list = memories && memories[parsed.mode];
    if (!list || !list[parsed.index]) return null;
    return list[parsed.index];
  }

  function createPlaceholderArtSvg(modeKey, slotIndex) {
    var palettes = {
      script: [
        { bg1: "#f6d6b8", bg2: "#d8835b", accent: "#fff6e5", label: "Script Photo 01" },
        { bg1: "#f3ced5", bg2: "#c2697f", accent: "#fff7f8", label: "Script Photo 02" },
        { bg1: "#d5dfe8", bg2: "#6f86ab", accent: "#f6faff", label: "Script Photo 03" },
        { bg1: "#dce6cc", bg2: "#7d9b67", accent: "#fafdf5", label: "Script Photo 04" }
      ],
      golden: [
        { bg1: "#473124", bg2: "#b4733e", accent: "#ffebd0", label: "Reel Scene 01" },
        { bg1: "#3e272b", bg2: "#9f4d5b", accent: "#ffe4ea", label: "Reel Scene 02" },
        { bg1: "#312e24", bg2: "#977f45", accent: "#fff4d8", label: "Reel Scene 03" }
      ],
      letters: [
        { bg1: "#f5decb", bg2: "#c9795c", accent: "#fff7ef", label: "Family Pic 01" },
        { bg1: "#ebd5df", bg2: "#9c5f7b", accent: "#fff5fa", label: "Family Pic 02" },
        { bg1: "#f1dfc4", bg2: "#b48148", accent: "#fff9ef", label: "Family Pic 03" }
      ],
      storybook: [
        { bg1: "#f4dec1", bg2: "#b47d4e", accent: "#fff9ee", label: "Birthday Girl 01" },
        { bg1: "#ead2c4", bg2: "#a85d5c", accent: "#fff6f2", label: "Birthday Girl 02" },
        { bg1: "#d6e0d4", bg2: "#688169", accent: "#f8fbf7", label: "Birthday Girl 03" }
      ],
      modern: [
        { bg1: "#2d283e", bg2: "#b55d4c", accent: "#ffe4b8", label: "Friends 01" },
        { bg1: "#283546", bg2: "#5a7d9a", accent: "#edf6ff", label: "Friends 02" },
        { bg1: "#3a2738", bg2: "#9d4f72", accent: "#ffeaf3", label: "Friends 03" },
        { bg1: "#2b392e", bg2: "#6c8c64", accent: "#f1faee", label: "Friends 04" }
      ]
    };
    var modeList = palettes[modeKey] || palettes.script;
    var p = modeList[slotIndex % modeList.length];
    var gradId = "phGrad_" + modeKey + "_" + slotIndex;
    return (
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs><linearGradient id="' + gradId + '" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="' + p.bg1 + '"/>' +
          '<stop offset="100%" stop-color="' + p.bg2 + '"/>' +
        '</linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#' + gradId + ')"/>' +
        '<circle cx="310" cy="72" r="36" fill="' + p.accent + '" opacity="0.32"/>' +
        '<circle cx="115" cy="112" r="24" fill="' + p.accent + '" opacity="0.22"/>' +
        '<path d="M0 240 Q120 185 230 225 T400 205 L400 300 L0 300 Z" fill="rgba(36,24,19,0.16)"/>' +
        '<text x="200" y="156" text-anchor="middle" fill="' + p.accent + '" font-family="Georgia,serif" font-size="21" font-weight="700" opacity="0.95">✦ ' + p.label + ' ✦</text>' +
      '</svg>'
    );
  }

  function formatDurationBadge(seconds) {
    var total = Math.max(1, Math.round(seconds || 0));
    if (total < 60) return total + "s";
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    return secs === 0 ? mins + "m" : mins + "m " + secs + "s";
  }

  function isSilentVideoSlot(slotKey, slot) {
    if (slot && slot.silent) return true;
    var key = String(slotKey || "");
    return /^storybook-\d+$/.test(key) || /^golden-\d+$/.test(key);
  }

  function createLoopingVideoEl(slot) {
    var vid = document.createElement("video");
    vid.src = slot.image;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.autoplay = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.preload = "auto";
    vid.setAttribute("aria-label", slot.caption || "Birthday video clip");
    if (slot.silent) {
      vid.volume = 0;
      vid.addEventListener("volumechange", function () {
        if (!vid.muted || vid.volume > 0) {
          vid.muted = true;
          vid.volume = 0;
        }
      });
    }

    var startAt = typeof slot.clipStart === "number" ? Math.max(0, slot.clipStart) : 0;
    var clipLen = typeof slot.clipDuration === "number" ? Math.min(120, Math.max(1, slot.clipDuration)) : 120;

    vid.addEventListener("loadedmetadata", function () {
      if (startAt > 0 && vid.duration && startAt < vid.duration - 0.3) {
        vid.currentTime = startAt;
      }
      vid.play().catch(function () {});
    });

    vid.addEventListener("timeupdate", function () {
      var endAt = startAt + clipLen;
      if (vid.currentTime >= endAt || vid.currentTime < startAt - 0.35) {
        vid.currentTime = startAt;
      }
    });

    return vid;
  }

  function renderMemories() {
    if (!state.memories) state.memories = cloneDefaultMemories();
    var m = state.memories;

    var previews = document.querySelectorAll("[data-slot-preview]");
    for (var i = 0; i < previews.length; i++) {
      var key = previews[i].getAttribute("data-slot-preview");
      var parsed = parsePhotoKey(key);
      var slot = getSlotByKey(m, key);
      if (slot && slot.image) {
        previews[i].innerHTML = "";
        if (slot.mediaType === "video") {
          var isSilent = isSilentVideoSlot(key, slot);
          if (isSilent && !slot.silent) slot.silent = true;
          var vid = createLoopingVideoEl(slot);
          previews[i].appendChild(vid);

          var badge = document.createElement("span");
          badge.className = "video-badge";
          var showLen = typeof slot.clipDuration === "number" ? slot.clipDuration : 120;
          badge.textContent = "🎬 " + formatDurationBadge(showLen);
          previews[i].appendChild(badge);

          if (!isSilent) {
            var muteBtn = document.createElement("button");
            muteBtn.type = "button";
            muteBtn.className = "video-mute-btn";
            muteBtn.setAttribute("aria-label", "Toggle clip sound");
            muteBtn.textContent = "🔇";
            (function (videoNode, btnNode) {
              btnNode.addEventListener("click", function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
                videoNode.muted = !videoNode.muted;
                btnNode.textContent = videoNode.muted ? "🔇" : "🔊";
                if (!videoNode.muted) {
                  videoNode.play().catch(function () {});
                }
              });
            })(vid, muteBtn);
            previews[i].appendChild(muteBtn);
          }
        } else {
          var img = document.createElement("img");
          img.src = slot.image;
          img.alt = slot.caption || (parsed.mode + " photo " + (parsed.index + 1));
          previews[i].appendChild(img);
        }
      } else {
        previews[i].innerHTML = createPlaceholderArtSvg(parsed.mode, parsed.index);
      }
    }

    var captions = document.querySelectorAll("[data-caption-slot]");
    for (var c = 0; c < captions.length; c++) {
      var cKey = captions[c].getAttribute("data-caption-slot");
      var cSlot = getSlotByKey(m, cKey);
      if (cSlot) captions[c].textContent = cSlot.caption;
    }

    var wishes = document.querySelectorAll("[data-wish-slot]");
    for (var w = 0; w < wishes.length; w++) {
      var wKey = wishes[w].getAttribute("data-wish-slot");
      var wSlot = getSlotByKey(m, wKey);
      if (wSlot) wishes[w].textContent = wSlot.wish;
    }

    if (letterOneTitleEl) letterOneTitleEl.textContent = m.letterOneTitle;
    if (letterOneBodyEl) letterOneBodyEl.textContent = m.letterOneBody;
    if (letterTwoTitleEl) letterTwoTitleEl.textContent = m.letterTwoTitle;
    if (letterTwoBodyEl) letterTwoBodyEl.textContent = m.letterTwoBody;
    if (modernManifestoTitleEl) modernManifestoTitleEl.textContent = m.modernTitle;
    if (modernManifestoBodyEl) modernManifestoBodyEl.textContent = m.modernBody;
    syncGoldenMusicSource();
  }

  var DEFAULT_GOLDEN_AUDIO_VIDEO = "media/golden-0-1796728084278.mp4";
  var DEFAULT_GOLDEN_AUDIO_SRC = "media/golden-theme.m4a";
  var activeGoldenTrackBounds = { start: 0, duration: 120 };

  function updateGoldenMusicUI(isPlaying, needsTap) {
    if (!goldenMusicBtn || !goldenMusicLabelEl) return;
    goldenMusicBtn.classList.toggle("is-playing", Boolean(isPlaying));
    goldenMusicBtn.setAttribute("aria-pressed", String(Boolean(isPlaying)));
    if (isPlaying) {
      goldenMusicLabelEl.textContent = "Slide 5 Music: On";
    } else if (needsTap) {
      goldenMusicLabelEl.textContent = "Tap for Slide 5 Music";
    } else {
      goldenMusicLabelEl.textContent = "Play Slide 5 Music";
    }
  }

  function syncGoldenMusicSource() {
    if (!goldenSlideAudioEl) return;
    var m = state.memories || DEFAULT_MEMORIES;
    var sceneOne = m.golden && m.golden[0];
    var targetSrc = DEFAULT_GOLDEN_AUDIO_SRC;
    var nextStart = 0;
    var nextDur = 120;

    if (sceneOne && sceneOne.mediaType === "video" && sceneOne.image) {
      if (sceneOne.image === DEFAULT_GOLDEN_AUDIO_VIDEO) {
        targetSrc = DEFAULT_GOLDEN_AUDIO_SRC;
      } else {
        targetSrc = sceneOne.image;
        nextStart = typeof sceneOne.clipStart === "number" ? Math.max(0, sceneOne.clipStart) : 0;
        nextDur = typeof sceneOne.clipDuration === "number" ? Math.min(120, Math.max(1, sceneOne.clipDuration)) : 120;
      }
    }

    activeGoldenTrackBounds.start = nextStart;
    activeGoldenTrackBounds.duration = nextDur;

    if (goldenSlideAudioEl.getAttribute("data-loaded-src") !== targetSrc) {
      var wasPlaying = !goldenSlideAudioEl.paused;
      goldenSlideAudioEl.src = targetSrc;
      goldenSlideAudioEl.setAttribute("data-loaded-src", targetSrc);
      goldenSlideAudioEl.currentTime = nextStart;
      if (wasPlaying && state.isOnGoldenSlide && !state.goldenMusicPausedByUser && window.WishAudio.isSoundEnabled()) {
        goldenSlideAudioEl.play().catch(function () {});
      }
    }
  }

  function startGoldenMusicIfAllowed() {
    if (!goldenSlideAudioEl || !state.isOnGoldenSlide || state.goldenMusicPausedByUser || !window.WishAudio.isSoundEnabled()) {
      return;
    }
    syncGoldenMusicSource();
    var playPromise = goldenSlideAudioEl.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.then(function () {
        state.goldenNeedsGesture = false;
        updateGoldenMusicUI(true, false);
      }).catch(function () {
        state.goldenNeedsGesture = true;
        updateGoldenMusicUI(false, true);
      });
    } else {
      updateGoldenMusicUI(true, false);
    }
  }

  function pauseGoldenMusic() {
    if (!goldenSlideAudioEl) return;
    if (!goldenSlideAudioEl.paused) {
      goldenSlideAudioEl.pause();
    }
    state.goldenNeedsGesture = false;
    updateGoldenMusicUI(false, false);
  }

  /* Scroll-by-Side Slow-Motion Reveal & Active Slide Dot Observer */
  function initScrollChoreography() {
    var slides = document.querySelectorAll(".scroll-slide");
    var dots = document.querySelectorAll(".slide-dot");
    var allReveals = document.querySelectorAll(".reveal-left, .reveal-right, .reveal-fade");

    var welcomeSlide = document.getElementById("slideWelcome");
    if (welcomeSlide) {
      var initialReveals = welcomeSlide.querySelectorAll(".reveal-left, .reveal-right, .reveal-fade");
      for (var r = 0; r < initialReveals.length; r++) {
        initialReveals[r].classList.add("is-visible");
      }
    }

    if ("IntersectionObserver" in window) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            var entry = entries[i];
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
            } else {
              entry.target.classList.remove("is-visible");
            }
          }
        },
        { threshold: 0.08 }
      );

      for (var a = 0; a < allReveals.length; a++) {
        revealObserver.observe(allReveals[a]);
      }

      var dotObserver = new IntersectionObserver(
        function (entries) {
          for (var j = 0; j < entries.length; j++) {
            var sEntry = entries[j];
            if (sEntry.isIntersecting) {
              var targetId = sEntry.target.id;
              for (var d = 0; d < dots.length; d++) {
                dots[d].classList.toggle(
                  "is-active",
                  dots[d].getAttribute("data-slide-target") === targetId
                );
              }
            }
          }
        },
        { threshold: 0.35 }
      );

      for (var s = 0; s < slides.length; s++) {
        dotObserver.observe(slides[s]);
      }

      if (goldenSlideEl) {
        var goldenAudioObserver = new IntersectionObserver(
          function (entries) {
            for (var g = 0; g < entries.length; g++) {
              if (entries[g].isIntersecting) {
                state.isOnGoldenSlide = true;
                startGoldenMusicIfAllowed();
              } else {
                state.isOnGoldenSlide = false;
                pauseGoldenMusic();
              }
            }
          },
          { threshold: 0.25 }
        );
        goldenAudioObserver.observe(goldenSlideEl);
      }
    } else {
      for (var f = 0; f < allReveals.length; f++) {
        allReveals[f].classList.add("is-visible");
      }
    }

    var parallaxTicking = false;
    var leftCurtain = document.querySelector(".side-curtain-left");
    var rightCurtain = document.querySelector(".side-curtain-right");

    window.addEventListener(
      "scroll",
      function () {
        if (parallaxTicking) return;
        parallaxTicking = true;
        requestAnimationFrame(function () {
          var scrollRatio = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
          var shift = Math.round(scrollRatio * 48);
          if (leftCurtain) leftCurtain.style.setProperty("--parallax-x", "-" + shift + "px");
          if (rightCurtain) rightCurtain.style.setProperty("--parallax-x", shift + "px");
          parallaxTicking = false;
        });
      },
      { passive: true }
    );
  }

  /* 3D Photo Book Controls */
  var BOOK_SPREAD_LABELS = [
    "Pages 01–02 of 06",
    "Pages 03–04 of 06",
    "Pages 05–06 of 06"
  ];

  function updateBookControlButtons(spreadIdx) {
    if (bookPageIndicatorEl) {
      bookPageIndicatorEl.textContent = BOOK_SPREAD_LABELS[spreadIdx] || BOOK_SPREAD_LABELS[0];
    }
    var dots = document.querySelectorAll("[data-goto-spread]");
    for (var d = 0; d < dots.length; d++) {
      var dotActive = Number(dots[d].getAttribute("data-goto-spread")) === spreadIdx;
      dots[d].classList.toggle("is-active", dotActive);
      dots[d].setAttribute("aria-selected", String(dotActive));
    }
    if (prevBookSpreadBtn) prevBookSpreadBtn.disabled = state.isBookFlipping || spreadIdx <= 0;
    if (nextBookSpreadBtn) nextBookSpreadBtn.disabled = state.isBookFlipping || spreadIdx >= BOOK_SPREAD_LABELS.length - 1;
  }

  function syncBookSpreadUI(spreadIdx, directionClass) {
    var spreads = document.querySelectorAll("[data-book-spread]");
    for (var i = 0; i < spreads.length; i++) {
      var isActive = Number(spreads[i].getAttribute("data-book-spread")) === spreadIdx;
      spreads[i].classList.remove("is-entering-next", "is-entering-prev");
      spreads[i].classList.toggle("is-active", isActive);
      spreads[i].hidden = !isActive;
      if (isActive && directionClass) {
        spreads[i].classList.add(directionClass);
      }
      var vids = spreads[i].querySelectorAll("video");
      for (var v = 0; v < vids.length; v++) {
        if (isActive) {
          vids[v].play().catch(function () {});
        } else {
          vids[v].pause();
        }
      }
    }
    updateBookControlButtons(spreadIdx);
  }

  function turnBookToSpread(targetIndex) {
    var maxSpread = BOOK_SPREAD_LABELS.length - 1;
    var nextIdx = Math.max(0, Math.min(maxSpread, Number(targetIndex)));
    if (nextIdx === state.currentBookSpread || state.isBookFlipping) return;

    var isForward = nextIdx > state.currentBookSpread;
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    state.currentBookSpread = nextIdx;

    if (!bookFlipLeafEl || reducedMotion || window.innerWidth <= 960) {
      syncBookSpreadUI(nextIdx, isForward ? "is-entering-next" : "is-entering-prev");
      return;
    }

    state.isBookFlipping = true;
    updateBookControlButtons(nextIdx);

    bookFlipLeafEl.classList.remove("is-turning-next", "is-turning-prev");
    void bookFlipLeafEl.offsetWidth;
    bookFlipLeafEl.classList.add(isForward ? "is-turning-next" : "is-turning-prev");

    window.setTimeout(function () {
      syncBookSpreadUI(nextIdx, isForward ? "is-entering-next" : "is-entering-prev");
    }, 330);

    window.setTimeout(function () {
      bookFlipLeafEl.classList.remove("is-turning-next", "is-turning-prev");
      state.isBookFlipping = false;
      updateBookControlButtons(state.currentBookSpread);
    }, 740);
  }

  function bindEvents() {
    if (replaySlowmoBtn) {
      replaySlowmoBtn.addEventListener("click", function () {
        renderSlowMoTitle(true);
      });
    }

    if (celebrateConfettiBtn) {
      celebrateConfettiBtn.addEventListener("click", function () {
        window.WishEffects.launchCelebration();
        window.WishAudio.playCelebrationMelody();
      });
    }

    if (prevBookSpreadBtn) {
      prevBookSpreadBtn.addEventListener("click", function () {
        turnBookToSpread(state.currentBookSpread - 1);
      });
    }
    if (nextBookSpreadBtn) {
      nextBookSpreadBtn.addEventListener("click", function () {
        turnBookToSpread(state.currentBookSpread + 1);
      });
    }
    var bookDotBtns = document.querySelectorAll("[data-goto-spread]");
    for (var bd = 0; bd < bookDotBtns.length; bd++) {
      bookDotBtns[bd].addEventListener("click", function (e) {
        var idx = Number(e.currentTarget.getAttribute("data-goto-spread"));
        turnBookToSpread(idx);
      });
    }

    if (goldenSlideAudioEl) {
      goldenSlideAudioEl.addEventListener("timeupdate", function () {
        var bStart = activeGoldenTrackBounds.start || 0;
        var bEnd = bStart + (activeGoldenTrackBounds.duration || 120);
        if (goldenSlideAudioEl.currentTime >= bEnd || goldenSlideAudioEl.currentTime < bStart - 0.35) {
          goldenSlideAudioEl.currentTime = bStart;
        }
      });
      goldenSlideAudioEl.addEventListener("play", function () {
        updateGoldenMusicUI(true, false);
      });
      goldenSlideAudioEl.addEventListener("pause", function () {
        updateGoldenMusicUI(false, state.isOnGoldenSlide && state.goldenNeedsGesture);
      });
    }

    if (goldenMusicBtn && goldenSlideAudioEl) {
      goldenMusicBtn.addEventListener("click", function () {
        if (!goldenSlideAudioEl.paused) {
          state.goldenMusicPausedByUser = true;
          pauseGoldenMusic();
          return;
        }
        state.goldenMusicPausedByUser = false;
        state.goldenNeedsGesture = false;
        if (!window.WishAudio.isSoundEnabled()) {
          window.WishAudio.setSoundEnabled(true);
        }
        syncGoldenMusicSource();
        goldenSlideAudioEl.play().then(function () {
          updateGoldenMusicUI(true, false);
        }).catch(function () {});
      });
    }

    function unlockGoldenOnGesture(ev) {
      var target = ev && ev.target;
      if (target && goldenMusicBtn && (target === goldenMusicBtn || goldenMusicBtn.contains(target))) {
        return;
      }
      if (state.isOnGoldenSlide && state.goldenNeedsGesture && !state.goldenMusicPausedByUser && window.WishAudio.isSoundEnabled()) {
        startGoldenMusicIfAllowed();
      }
    }
    document.addEventListener("pointerdown", unlockGoldenOnGesture);
    document.addEventListener("keydown", unlockGoldenOnGesture);
  }

  /* Initialization */
  function init() {
    hydrateFromConfig();
    window.WishEffects.populateStars(ambientStarsEl, 64);
    applyThemeAndPersonalization();
    renderMemories();
    syncBookSpreadUI(0, "");
    renderSlowMoTitle(true);
    initScrollChoreography();
    bindEvents();
  }

  init();
})();
