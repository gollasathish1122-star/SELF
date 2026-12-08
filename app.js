(function () {
  "use strict";

  var MEMORIES_STORAGE_KEY = "wishwell_memories_v3";
  var MODE_KEY_MAP = {
    editorial: "script",
    golden: "golden",
    letters: "letters",
    modern: "modern",
    storybook: "storybook"
  };

  var DEFAULT_MEMORIES = {
    script: [
      {
        image: "media/script-0.jpg",
        caption: "Golden hours & endless smiles",
        wish: "“May your year shimmer softer and brighter than candlelight.”"
      },
      {
        image: "media/script-1.jpg",
        caption: "Laughter that stays forever",
        wish: "“Wishing you spontaneous adventures and cozy late nights.”"
      },
      {
        image: "media/script-2.jpg",
        caption: "Moments worth framing twice",
        wish: "“May every silent wish you make tonight bloom into reality.”"
      },
      {
        image: "media/script-3.jpg",
        caption: "To many more chapters",
        wish: "“Always surrounded by warmth, music, and people who adore you.”"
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
      {
        image: "media/letters-0.jpg",
        caption: "The warmth of family together",
        wish: ""
      },
      {
        image: "media/letters-1.jpg",
        caption: "Our proudest moments",
        wish: ""
      },
      {
        image: "media/letters-2.jpg",
        caption: "Together is our favorite place",
        wish: ""
      },
      {
        image: "media/letters-3.jpg",
        caption: "Generations of love",
        wish: ""
      },
      {
        image: "media/letters-4.jpg",
        caption: "Festivals, meals & memories",
        wish: ""
      },
      {
        image: "media/letters-5.jpg",
        caption: "Smiles passed down",
        wish: ""
      },
      {
        image: "media/letters-6.jpg",
        caption: "Always family, always home",
        wish: ""
      },
      {
        image: "media/letters-7.jpg",
        caption: "Forever blessed with you",
        wish: ""
      },
      {
        image: "media/letters-8.jpg",
        caption: "Our greatest blessing",
        wish: ""
      }
    ],
    modern: [
      {
        image: "",
        caption: "Partner in Crime",
        wish: ""
      },
      {
        image: "",
        caption: "Always Laughing",
        wish: ""
      },
      {
        image: "",
        caption: "Best Memories",
        wish: ""
      },
      {
        image: "",
        caption: "Cheers to Every Adventure",
        wish: ""
      }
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
        { image: "media/storybook-8-1796730872514.mp4", caption: "Page 04 Clip 03", mediaType: "video", clipDuration: 4.8, silent: true },
        { image: "media/storybook-9-1796730879028.mp4", caption: "Page 04 Clip 04", mediaType: "video", clipDuration: 6.1, silent: true },
        { image: "media/storybook-10.jpg", caption: "Photo 11", mediaType: "image" },
        { image: "media/storybook-11.jpg", caption: "Photo 12", mediaType: "image" },
        { image: "media/storybook-12.jpg", caption: "Photo 13", mediaType: "image" },
        { image: "media/storybook-13-1796732249273.mp4", caption: "Page 05 Clip 04", mediaType: "video", clipDuration: 5.2, silent: true },
        { image: "media/storybook-14.jpg", caption: "Photo 15", mediaType: "image" },
        { image: "media/storybook-15-1796731625546.mp4", caption: "Page 06 Clip 02", mediaType: "video", clipDuration: 3.7, silent: true },
        { image: "media/storybook-16-1796731711592.mp4", caption: "Page 06 Clip 03", mediaType: "video", clipDuration: 8.4, silent: true },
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
    letterOneTitle: "Where Every Laugh Begins at Home",
    letterOneBody: "Every milestone feels sweeter because we get to celebrate it together as a family. Thank you for filling our home with laughter, kindness, and endless light.",
    letterTwoTitle: "Always Cheering You On",
    letterTwoBody: "No matter where life takes you this year, you always have a family cheering the loudest for your dreams and waiting with open arms at home.",
    modernTitle: "Real Friends. Unforgettable Memories.",
    modernBody: "Late-night talks, inside jokes nobody else gets, spontaneous trips, and friendships that feel like home."
  };

  var state = {
    font: "editorial",
    recipient: "NISHALLUUUU",
    sender: "",
    note: "",
    slowmoTimer: null,
    activePhotoKey: "script-0",
    activeMemoriesTab: "editorial",
    memories: null,
    locked: false,
    trimPending: null,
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

  var directPhotoInputEl = document.getElementById("directPhotoInput");
  var memoriesModalEl = document.getElementById("memoriesModal");
  var closeMemoriesModalBtn = document.getElementById("closeMemoriesModalBtn");
  var memoriesFormEl = document.getElementById("memoriesForm");
  var memoriesSlotsGridEl = document.getElementById("memoriesSlotsGrid");
  var memoriesLettersFieldsEl = document.getElementById("memoriesLettersFields");
  var memoriesModernFieldsEl = document.getElementById("memoriesModernFields");
  var inputLetterOneTitleEl = document.getElementById("inputLetterOneTitle");
  var inputLetterOneBodyEl = document.getElementById("inputLetterOneBody");
  var inputLetterTwoTitleEl = document.getElementById("inputLetterTwoTitle");
  var inputLetterTwoBodyEl = document.getElementById("inputLetterTwoBody");
  var inputModernTitleEl = document.getElementById("inputModernTitle");
  var inputModernBodyEl = document.getElementById("inputModernBody");
  var resetMemoriesBtn = document.getElementById("resetMemoriesBtn");

  // Share / Personalize & Lock Modal
  var shareModalEl = document.getElementById("shareModal");
  var openShareModalBtn = document.getElementById("openShareModalBtn");
  var closeShareModalBtn = document.getElementById("closeShareModalBtn");
  var personalizeFormEl = document.getElementById("personalizeForm");
  var previewPersonalizedBtn = document.getElementById("previewPersonalizedBtn");
  var inputRecipientEl = document.getElementById("inputRecipient");
  var inputSenderEl = document.getElementById("inputSender");
  var inputNoteEl = document.getElementById("inputNote");
  var shareUrlBoxEl = document.getElementById("shareUrlBox");
  var generatedShareUrlEl = document.getElementById("generatedShareUrl");
  var copyShareUrlBtn = document.getElementById("copyShareUrlBtn");
  var shareLockNoticeEl = document.getElementById("shareLockNotice");
  var shareLockStatusTextEl = document.getElementById("shareLockStatusText");
  var downloadConfigBtn = document.getElementById("downloadConfigBtn");
  var generateLockLinkBtn = document.getElementById("generateLockLinkBtn");

  // 5-7s Video Clip Trimmer Modal
  var videoTrimModalEl = document.getElementById("videoTrimModal");
  var closeVideoTrimBtn = document.getElementById("closeVideoTrimBtn");
  var cancelVideoTrimBtn = document.getElementById("cancelVideoTrimBtn");
  var confirmVideoTrimBtn = document.getElementById("confirmVideoTrimBtn");
  var videoTrimPreviewEl = document.getElementById("videoTrimPreview");
  var videoTrimInfoEl = document.getElementById("videoTrimInfo");
  var trimStartRangeEl = document.getElementById("trimStartRange");
  var trimStartLabelEl = document.getElementById("trimStartLabel");
  var trimEndLabelEl = document.getElementById("trimEndLabel");

  function buildHeroPhrase() {
    var target = (state.recipient || "NISHALLUUUU").trim();
    if (!target) target = "NISHALLUUUU";
    return "HAPPY BIRTHDAY " + target.toUpperCase();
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

  /* Locked Site Config & URL Parameter Hydration */
  function applyLockedUiState() {
    if (state.locked) {
      rootEl.setAttribute("data-locked", "true");
      var slotEls = document.querySelectorAll("[data-photo-slot]");
      for (var i = 0; i < slotEls.length; i++) {
        slotEls[i].removeAttribute("tabindex");
        slotEls[i].removeAttribute("role");
      }
    } else {
      rootEl.removeAttribute("data-locked");
    }
  }

  function hydrateFromConfigAndQuery() {
    var cfg = window.WISHWELL_SITE_CONFIG;
    if (cfg && cfg.locked === true) {
      state.locked = true;
      if (cfg.recipient) state.recipient = String(cfg.recipient).slice(0, 36);
      if (typeof cfg.sender === "string") state.sender = cfg.sender.slice(0, 36);
      if (typeof cfg.note === "string") state.note = cfg.note.slice(0, 160);
      if (cfg.font && ["editorial", "storybook", "modern"].indexOf(cfg.font) !== -1) {
        state.font = cfg.font;
      }
      state.memories = cfg.memories ? mergeMemoriesWithDefaults(cfg.memories) : cloneDefaultMemories();
      applyLockedUiState();
      return;
    }

    var params = new URLSearchParams(window.location.search);
    if (params.get("locked") === "1") {
      state.locked = true;
    }
    if (params.has("to")) state.recipient = (params.get("to") || "NISHALLUUUU").slice(0, 36);
    if (params.has("from")) state.sender = (params.get("from") || "").slice(0, 36);
    if (params.has("note")) state.note = (params.get("note") || "").slice(0, 160);

    var qFont = params.get("font");
    if (qFont && ["editorial", "storybook", "modern"].indexOf(qFont) !== -1) {
      state.font = qFont;
    }

    state.memories = loadMemories();
    applyLockedUiState();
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

    if (state.note || state.sender) {
      var composed = state.note ? "“" + state.note + "”" : "";
      if (state.sender) {
        composed += (composed ? " — " : "With love from ") + state.sender;
      }
      senderNoteEl.textContent = composed;
      senderNoteEl.classList.remove("hidden");
    } else {
      senderNoteEl.classList.add("hidden");
    }
  }

  /* Independent Memories & Photos Persistence per Slide */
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

  function loadMemories() {
    var base = cloneDefaultMemories();
    try {
      var raw = localStorage.getItem(MEMORIES_STORAGE_KEY);
      if (!raw) return base;
      return mergeMemoriesWithDefaults(JSON.parse(raw));
    } catch (e) {}
    return base;
  }

  function saveMemories() {
    try {
      localStorage.setItem(MEMORIES_STORAGE_KEY, JSON.stringify(state.memories));
    } catch (e) {}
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
        { bg1: "#f1dfc4", bg2: "#b48148", accent: "#fff9ef", label: "Family Pic 03" },
        { bg1: "#dbe3d3", bg2: "#6f8a65", accent: "#f8fbf6", label: "Family Pic 04" },
        { bg1: "#d9e0ea", bg2: "#5d789b", accent: "#f6faff", label: "Family Pic 05" },
        { bg1: "#f2d3cf", bg2: "#b86464", accent: "#fff7f6", label: "Family Pic 06" },
        { bg1: "#e6d8ea", bg2: "#856499", accent: "#fbf7fd", label: "Family Pic 07" },
        { bg1: "#f3e2c3", bg2: "#c27d4e", accent: "#fff8ed", label: "Family Pic 08" },
        { bg1: "#dce7df", bg2: "#5d8774", accent: "#f6fdf9", label: "Family Pic 09" }
      ],
      storybook: [
        { bg1: "#f4dec1", bg2: "#b47d4e", accent: "#fff9ee", label: "Birthday Girl 01" },
        { bg1: "#ead2c4", bg2: "#a85d5c", accent: "#fff6f2", label: "Birthday Girl 02" },
        { bg1: "#d6e0d4", bg2: "#688169", accent: "#f8fbf7", label: "Birthday Girl 03" },
        { bg1: "#f3dcd3", bg2: "#bd6d58", accent: "#fff8f4", label: "Birthday Girl 04" },
        { bg1: "#e2dce9", bg2: "#7d6896", accent: "#faf8fd", label: "Birthday Girl 05" },
        { bg1: "#f4e5c8", bg2: "#c28e48", accent: "#fffbf0", label: "Birthday Girl 06" },
        { bg1: "#dbe6ec", bg2: "#5d8299", accent: "#f4fafd", label: "Birthday Girl 07" },
        { bg1: "#eed4dc", bg2: "#a65973", accent: "#fff5f8", label: "Birthday Girl 08" },
        { bg1: "#e4e3d3", bg2: "#858152", accent: "#faf9f2", label: "Birthday Girl 09" },
        { bg1: "#f5dec9", bg2: "#c85c37", accent: "#fffaf2", label: "Birthday Girl 10" }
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
    var displayLabel = modeKey === "storybook"
      ? "Photo " + (slotIndex < 9 ? "0" + (slotIndex + 1) : slotIndex + 1)
      : p.label;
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
        '<text x="200" y="148" text-anchor="middle" fill="' + p.accent + '" font-family="Georgia,serif" font-size="21" font-weight="700" opacity="0.95">✦ ' + displayLabel + ' ✦</text>' +
        '<text x="200" y="176" text-anchor="middle" fill="' + p.accent + '" font-family="sans-serif" font-size="13" opacity="0.88">Photo or video (up to 2 min)</text>' +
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

  function formatTimestamp(seconds) {
    var total = Math.max(0, Math.round(seconds || 0));
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    return mins + ":" + (secs < 10 ? "0" + secs : secs);
  }

  function isSilentBookSlot(slotKey, slot) {
    if (slot && slot.silent) return true;
    var key = String(slotKey || "");
    return /^storybook-\d+$/.test(key) || /^golden-\d+$/.test(key);
  }

  function createLoopingVideoEl(slot, isThumb) {
    var vid = document.createElement("video");
    vid.src = slot.image;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.autoplay = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.preload = isThumb ? "metadata" : "auto";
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
    if (!state.memories) state.memories = loadMemories();
    var m = state.memories;

    var previews = document.querySelectorAll("[data-slot-preview]");
    for (var i = 0; i < previews.length; i++) {
      var key = previews[i].getAttribute("data-slot-preview");
      var parsed = parsePhotoKey(key);
      var slot = getSlotByKey(m, key);
      if (slot && slot.image) {
        previews[i].innerHTML = "";
        if (slot.mediaType === "video") {
          var isSilent = isSilentBookSlot(key, slot);
          if (isSilent && !slot.silent) slot.silent = true;
          var vid = createLoopingVideoEl(slot, false);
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

    var cleanRecipient = (state.recipient || "NISHALLUUUU").trim() || "NISHALLUUUU";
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

  function compressImageFile(file, callback) {
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var maxDim = 640;
        var w = img.width;
        var h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        var canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        callback(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function getFileExtension(filename, fallback) {
    var match = String(filename || "").match(/(\.[a-z0-9]{2,5})$/i);
    return match ? match[1].toLowerCase() : (fallback || ".mp4");
  }

  function uploadMediaFileToServer(file, slotKey, callback) {
    var fallbackExt = file && file.type && file.type.indexOf("image/") === 0 ? ".jpg" : ".mp4";
    var ext = getFileExtension(file.name, fallbackExt);
    if (fallbackExt === ".jpg" && [".jpg", ".jpeg", ".png", ".webp"].indexOf(ext) === -1) {
      ext = ".jpg";
    }
    fetch("/api/upload-media", {
      method: "POST",
      headers: {
        "X-Slot-Key": slotKey,
        "X-File-Ext": ext
      },
      body: file
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Upload failed: " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.url) throw new Error("Missing upload URL");
        callback(data.url, true);
      })
      .catch(function () {
        // Fallback for file:// preview without server.py
        callback(URL.createObjectURL(file), false);
      });
  }

  function assignMediaToSlot(slotKey, payload, onComplete) {
    var parsed = parsePhotoKey(slotKey);
    var slot = state.memories && state.memories[parsed.mode] && state.memories[parsed.mode][parsed.index];
    if (!slot) return;
    slot.image = payload.image || "";
    slot.mediaType = payload.mediaType === "video" ? "video" : "image";
    slot.clipStart = typeof payload.clipStart === "number" ? payload.clipStart : 0;
    slot.clipDuration = typeof payload.clipDuration === "number" ? payload.clipDuration : 120;
    slot.silent = Boolean(payload.silent) || isSilentBookSlot(slotKey, slot);
    saveMemories();
    renderMemories();
    if (onComplete) onComplete();
  }

  function closeVideoTrimModal(keepObjectUrl) {
    if (videoTrimPreviewEl) {
      videoTrimPreviewEl.pause();
      videoTrimPreviewEl.removeAttribute("src");
      videoTrimPreviewEl.load();
    }
    if (state.trimPending && state.trimPending.objectUrl && !keepObjectUrl) {
      URL.revokeObjectURL(state.trimPending.objectUrl);
    }
    state.trimPending = null;
    if (videoTrimModalEl) closeModal(videoTrimModalEl);
  }

  function syncTrimControlsUi() {
    if (!state.trimPending) return;
    var p = state.trimPending;
    var maxStart = Math.max(0, p.totalDuration - p.clipDuration);
    if (p.clipStart > maxStart) p.clipStart = maxStart;

    trimStartRangeEl.max = maxStart.toFixed(1);
    trimStartRangeEl.value = p.clipStart.toFixed(1);
    trimStartLabelEl.textContent = formatTimestamp(p.clipStart);
    trimEndLabelEl.textContent = formatTimestamp(p.clipStart + p.clipDuration);
    confirmVideoTrimBtn.textContent = "Attach " + formatDurationBadge(p.clipDuration) + " Clip";

    var durBtns = document.querySelectorAll("[data-trim-duration]");
    for (var i = 0; i < durBtns.length; i++) {
      var val = parseInt(durBtns[i].getAttribute("data-trim-duration"), 10);
      durBtns[i].classList.toggle("is-active", val === p.clipDuration);
    }
  }

  function openVideoTrimmer(file, slotKey, objectUrl, totalDuration, onComplete) {
    state.trimPending = {
      file: file,
      slotKey: slotKey,
      objectUrl: objectUrl,
      totalDuration: totalDuration,
      clipStart: 0,
      clipDuration: Math.min(120, Math.floor(totalDuration)),
      onComplete: onComplete
    };

    videoTrimInfoEl.textContent =
      "Your video is " + formatTimestamp(totalDuration) + " long. Pick any clip up to 2 minutes to play on this slide.";
    videoTrimPreviewEl.src = objectUrl;
    videoTrimPreviewEl.currentTime = 0;
    syncTrimControlsUi();
    openModal(videoTrimModalEl);
    videoTrimPreviewEl.play().catch(function () {});
  }

  function handleSelectedMediaFile(file, slotKey, onComplete) {
    if (!file) return;
    if (file.type && file.type.indexOf("video/") === 0) {
      var probeUrl = URL.createObjectURL(file);
      var probeVideo = document.createElement("video");
      probeVideo.preload = "metadata";
      probeVideo.onloadedmetadata = function () {
        var dur = probeVideo.duration;
        if (!dur || isNaN(dur) || dur < 1) {
          URL.revokeObjectURL(probeUrl);
          alert("Please choose a video clip that is at least 1 second long.");
          return;
        }
        if (dur <= 120.5) {
          URL.revokeObjectURL(probeUrl);
          var exactDur = Math.max(1, Math.min(120, Number(dur.toFixed(1))));
          uploadMediaFileToServer(file, slotKey, function (mediaUrl) {
            assignMediaToSlot(
              slotKey,
              { image: mediaUrl, mediaType: "video", clipStart: 0, clipDuration: exactDur },
              onComplete
            );
          });
        } else {
          openVideoTrimmer(file, slotKey, probeUrl, dur, onComplete);
        }
      };
      probeVideo.onerror = function () {
        URL.revokeObjectURL(probeUrl);
        alert("Could not read this video format. Try MP4 or WebM.");
      };
      probeVideo.src = probeUrl;
      return;
    }

    uploadMediaFileToServer(file, slotKey, function (mediaUrl, savedOnServer) {
      if (savedOnServer) {
        assignMediaToSlot(
          slotKey,
          { image: mediaUrl, mediaType: "image", clipStart: 0, clipDuration: 120 },
          onComplete
        );
        return;
      }
      if (mediaUrl && mediaUrl.indexOf("blob:") === 0) {
        URL.revokeObjectURL(mediaUrl);
      }
      compressImageFile(file, function (dataUrl) {
        assignMediaToSlot(
          slotKey,
          { image: dataUrl, mediaType: "image", clipStart: 0, clipDuration: 120 },
          onComplete
        );
      });
    });
  }

  function commitMemoriesEditorInputs() {
    if (!state.memories) return;
    var modeKey = MODE_KEY_MAP[state.activeMemoriesTab] || "script";
    var list = state.memories[modeKey];
    var defaultsList = DEFAULT_MEMORIES[modeKey];

    if (memoriesSlotsGridEl && list) {
      var capInputs = memoriesSlotsGridEl.querySelectorAll("[data-edit-caption]");
      for (var k = 0; k < capInputs.length; k++) {
        var idx = parseInt(capInputs[k].getAttribute("data-edit-caption"), 10);
        if (list[idx]) {
          list[idx].caption = capInputs[k].value.trim() || defaultsList[idx].caption;
        }
      }
      var wishInputs = memoriesSlotsGridEl.querySelectorAll("[data-edit-wish]");
      for (var w = 0; w < wishInputs.length; w++) {
        var wIdx = parseInt(wishInputs[w].getAttribute("data-edit-wish"), 10);
        if (list[wIdx]) {
          list[wIdx].wish = wishInputs[w].value.trim() || defaultsList[wIdx].wish;
        }
      }
    }

    if (state.activeMemoriesTab === "letters") {
      state.memories.letterOneTitle = inputLetterOneTitleEl.value.trim() || DEFAULT_MEMORIES.letterOneTitle;
      state.memories.letterOneBody = inputLetterOneBodyEl.value.trim() || DEFAULT_MEMORIES.letterOneBody;
      state.memories.letterTwoTitle = inputLetterTwoTitleEl.value.trim() || DEFAULT_MEMORIES.letterTwoTitle;
      state.memories.letterTwoBody = inputLetterTwoBodyEl.value.trim() || DEFAULT_MEMORIES.letterTwoBody;
    } else if (state.activeMemoriesTab === "modern") {
      state.memories.modernTitle = inputModernTitleEl.value.trim() || DEFAULT_MEMORIES.modernTitle;
      state.memories.modernBody = inputModernBodyEl.value.trim() || DEFAULT_MEMORIES.modernBody;
    }
  }

  function renderMemoriesEditorModal() {
    if (!memoriesSlotsGridEl) return;
    var m = state.memories || loadMemories();
    var activeTab = state.activeMemoriesTab || "editorial";
    var modeKey = MODE_KEY_MAP[activeTab] || "script";
    var slotsList = m[modeKey] || m.script;

    var tabBtns = document.querySelectorAll("[data-memories-tab]");
    for (var t = 0; t < tabBtns.length; t++) {
      var isTabActive = tabBtns[t].getAttribute("data-memories-tab") === activeTab;
      tabBtns[t].classList.toggle("is-active", isTabActive);
      tabBtns[t].setAttribute("aria-selected", String(isTabActive));
    }

    if (memoriesLettersFieldsEl) memoriesLettersFieldsEl.classList.toggle("hidden", activeTab !== "letters");
    if (memoriesModernFieldsEl) memoriesModernFieldsEl.classList.toggle("hidden", activeTab !== "modern");

    memoriesSlotsGridEl.innerHTML = "";

    for (var i = 0; i < slotsList.length; i++) {
      (function (slotIdx) {
        var slot = slotsList[slotIdx];
        var card = document.createElement("div");
        card.className = "memory-slot-editor";

        var head = document.createElement("div");
        head.className = "memory-slot-head";

        var thumb = document.createElement("div");
        thumb.className = "memory-thumb";
        if (slot.image) {
          if (slot.mediaType === "video") {
            thumb.appendChild(createLoopingVideoEl(slot, true));
          } else {
            var img = document.createElement("img");
            img.src = slot.image;
            img.alt = modeKey + " photo " + (slotIdx + 1);
            thumb.appendChild(img);
          }
        } else {
          thumb.innerHTML = createPlaceholderArtSvg(modeKey, slotIdx);
        }

        var actions = document.createElement("div");
        actions.className = "memory-slot-actions";

        var uploadLabel = document.createElement("label");
        uploadLabel.className = "mini-upload-label";
        uploadLabel.textContent = slot.image ? "Replace Media " + (slotIdx + 1) : "Photo / Clip (2m)";

        var fileInput = document.createElement("input");
        fileInput.type = "file";
        fileInput.accept = "image/*,video/mp4,video/webm,video/quicktime,video/*";
        fileInput.className = "hidden";
        fileInput.addEventListener("change", function (e) {
          var f = e.target.files && e.target.files[0];
          if (!f) return;
          commitMemoriesEditorInputs();
          var slotKey = modeKey + "-" + slotIdx;
          handleSelectedMediaFile(f, slotKey, function () {
            renderMemoriesEditorModal();
          });
        });
        uploadLabel.appendChild(fileInput);
        actions.appendChild(uploadLabel);

        if (slot.image) {
          var clearBtn = document.createElement("button");
          clearBtn.type = "button";
          clearBtn.className = "mini-clear-btn";
          clearBtn.textContent = "Remove";
          clearBtn.addEventListener("click", function () {
            commitMemoriesEditorInputs();
            state.memories[modeKey][slotIdx].image = "";
            state.memories[modeKey][slotIdx].mediaType = "image";
            saveMemories();
            renderMemories();
            renderMemoriesEditorModal();
          });
          actions.appendChild(clearBtn);
        }

        head.appendChild(thumb);
        head.appendChild(actions);
        card.appendChild(head);

        if (activeTab !== "storybook") {
          var capInput = document.createElement("input");
          capInput.type = "text";
          capInput.maxLength = 65;
          capInput.placeholder = "Photo caption…";
          capInput.value = slot.caption;
          capInput.setAttribute("data-edit-caption", String(slotIdx));
          card.appendChild(capInput);
        }

        if (activeTab === "editorial" || activeTab === "golden") {
          var wishInput = document.createElement("input");
          wishInput.type = "text";
          wishInput.maxLength = 120;
          wishInput.placeholder = activeTab === "golden" ? "Scene note…" : "Wish line under photo…";
          wishInput.value = slot.wish;
          wishInput.setAttribute("data-edit-wish", String(slotIdx));
          card.appendChild(wishInput);
        }

        memoriesSlotsGridEl.appendChild(card);
      })(i);
    }

    inputLetterOneTitleEl.value = m.letterOneTitle;
    inputLetterOneBodyEl.value = m.letterOneBody;
    inputLetterTwoTitleEl.value = m.letterTwoTitle;
    inputLetterTwoBodyEl.value = m.letterTwoBody;
    inputModernTitleEl.value = m.modernTitle;
    inputModernBodyEl.value = m.modernBody;
  }

  /* Scroll-by-Side Slow-Motion Reveal & Active Slide Dot Observer */
  function initScrollChoreography() {
    var slides = document.querySelectorAll(".scroll-slide");
    var dots = document.querySelectorAll(".slide-dot");
    var allReveals = document.querySelectorAll(".reveal-left, .reveal-right, .reveal-fade");

    // Mark Slide 1 visible immediately on initial load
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

    // Gentle scroll-linked opposing drift on side curtains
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

  /* Modal Helpers */
  function openModal(modalEl) {
    modalEl.classList.remove("hidden");
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
  }

  function countAttachedMedia() {
    if (!state.memories) return 0;
    var modes = ["script", "letters", "modern", "golden", "storybook"];
    var total = 0;
    for (var m = 0; m < modes.length; m++) {
      var list = state.memories[modes[m]] || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i] && list[i].image) total++;
      }
    }
    return total;
  }

  function countTotalSlots() {
    if (!state.memories) return 38;
    var modes = ["script", "letters", "modern", "golden", "storybook"];
    var total = 0;
    for (var m = 0; m < modes.length; m++) {
      var list = state.memories[modes[m]] || [];
      total += list.length;
    }
    return total;
  }

  function populateModalFromState() {
    inputRecipientEl.value = state.recipient || "NISHALLUUUU";
    inputSenderEl.value = state.sender || "";
    inputNoteEl.value = state.note || "";
    shareUrlBoxEl.classList.add("hidden");
    if (downloadConfigBtn) downloadConfigBtn.classList.add("hidden");
    if (generateLockLinkBtn) {
      generateLockLinkBtn.disabled = false;
      generateLockLinkBtn.textContent = "Lock Photos & Generate Link";
    }
    if (shareLockNoticeEl && shareLockStatusTextEl) {
      var attached = countAttachedMedia();
      var totalSlots = countTotalSlots();
      shareLockStatusTextEl.textContent = attached === 0
        ? "0 of " + totalSlots + " photos/clips attached yet — close this modal and attach your photos or video clips (up to 2 min) on Slides 2–6 before locking."
        : attached + " of " + totalSlots + " photos/clips attached and ready to lock into your website.";
      shareLockNoticeEl.classList.remove("hidden");
    }
  }

  function readModalIntoState() {
    state.recipient = (inputRecipientEl.value || "NISHALLUUUU").trim().slice(0, 36);
    state.sender = inputSenderEl.value.trim().slice(0, 36);
    state.note = inputNoteEl.value.trim().slice(0, 160);
    applyThemeAndPersonalization();
    renderMemories();
    renderSlowMoTitle(true);
  }

  function buildShareUrl(lockedFlag) {
    var base = window.location.href.split("?")[0];
    var params = new URLSearchParams();
    if (state.recipient) params.set("to", state.recipient);
    if (state.sender) params.set("from", state.sender);
    if (state.note) params.set("note", state.note);
    params.set("font", state.font);
    if (lockedFlag) params.set("locked", "1");
    return base + "?" + params.toString();
  }

  function buildPublishPayload() {
    return {
      locked: true,
      recipient: state.recipient,
      sender: state.sender,
      note: state.note,
      font: state.font,
      memories: state.memories
    };
  }

  function downloadSiteConfigFile(payload) {
    var content = "window.WISHWELL_SITE_CONFIG = " + JSON.stringify(payload) + ";\n";
    var blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "site-config.js";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* Event Bindings */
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
    replaySlowmoBtn.addEventListener("click", function () {
      renderSlowMoTitle(true);
    });

    // Celebrate button on Slide 6 (Birthday Book)
    if (celebrateConfettiBtn) {
      celebrateConfettiBtn.addEventListener("click", function () {
        window.WishEffects.launchCelebration();
        window.WishAudio.playCelebrationMelody();
      });
    }

    // Book page-turning controls (Slide 6)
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

    // Slide 5 continuous Scene 1 soundtrack controls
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

    // Direct click/Enter on any photo slot to upload personal photo (independent per slide, disabled once locked)
    var photoSlotEls = document.querySelectorAll("[data-photo-slot]");
    for (var ps = 0; ps < photoSlotEls.length; ps++) {
      (function (el) {
        function triggerUpload() {
          if (state.locked) return;
          state.activePhotoKey = el.getAttribute("data-photo-slot") || "script-0";
          if (directPhotoInputEl) {
            directPhotoInputEl.value = "";
            directPhotoInputEl.click();
          }
        }
        el.addEventListener("click", triggerUpload);
        el.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            triggerUpload();
          }
        });
      })(photoSlotEls[ps]);
    }

    if (directPhotoInputEl) {
      directPhotoInputEl.addEventListener("change", function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        handleSelectedMediaFile(file, state.activePhotoKey);
      });
    }

    // 5-7s Video Trimmer Modal bindings
    if (videoTrimPreviewEl) {
      videoTrimPreviewEl.addEventListener("timeupdate", function () {
        if (!state.trimPending) return;
        var p = state.trimPending;
        if (videoTrimPreviewEl.currentTime >= p.clipStart + p.clipDuration || videoTrimPreviewEl.currentTime < p.clipStart - 0.3) {
          videoTrimPreviewEl.currentTime = p.clipStart;
        }
      });
    }

    var trimDurBtns = document.querySelectorAll("[data-trim-duration]");
    for (var td = 0; td < trimDurBtns.length; td++) {
      trimDurBtns[td].addEventListener("click", function (e) {
        if (!state.trimPending) return;
        state.trimPending.clipDuration = parseInt(e.currentTarget.getAttribute("data-trim-duration"), 10) || 120;
        syncTrimControlsUi();
        videoTrimPreviewEl.currentTime = state.trimPending.clipStart;
      });
    }

    if (trimStartRangeEl) {
      trimStartRangeEl.addEventListener("input", function () {
        if (!state.trimPending) return;
        state.trimPending.clipStart = parseFloat(trimStartRangeEl.value) || 0;
        syncTrimControlsUi();
        videoTrimPreviewEl.currentTime = state.trimPending.clipStart;
      });
    }

    if (closeVideoTrimBtn) closeVideoTrimBtn.addEventListener("click", function () { closeVideoTrimModal(false); });
    if (cancelVideoTrimBtn) cancelVideoTrimBtn.addEventListener("click", function () { closeVideoTrimModal(false); });
    if (videoTrimModalEl) {
      videoTrimModalEl.addEventListener("click", function (e) {
        if (e.target === videoTrimModalEl) closeVideoTrimModal(false);
      });
    }

    if (confirmVideoTrimBtn) {
      confirmVideoTrimBtn.addEventListener("click", function () {
        if (!state.trimPending) return;
        var p = state.trimPending;
        confirmVideoTrimBtn.disabled = true;
        confirmVideoTrimBtn.textContent = "Attaching…";
        uploadMediaFileToServer(p.file, p.slotKey, function (mediaUrl, savedOnServer) {
          assignMediaToSlot(
            p.slotKey,
            {
              image: mediaUrl,
              mediaType: "video",
              clipStart: p.clipStart,
              clipDuration: p.clipDuration
            },
            p.onComplete
          );
          confirmVideoTrimBtn.disabled = false;
          closeVideoTrimModal(!savedOnServer);
        });
      });
    }

    // Open Memories Modal from Slide 2 / 3 / 4 edit button
    var openMemBtns = document.querySelectorAll("[data-open-memories-tab]");
    for (var om = 0; om < openMemBtns.length; om++) {
      openMemBtns[om].addEventListener("click", function (e) {
        if (state.locked) return;
        state.activeMemoriesTab = e.currentTarget.getAttribute("data-open-memories-tab") || "editorial";
        renderMemoriesEditorModal();
        openModal(memoriesModalEl);
      });
    }

    var memoriesTabBtns = document.querySelectorAll("[data-memories-tab]");
    for (var mt = 0; mt < memoriesTabBtns.length; mt++) {
      memoriesTabBtns[mt].addEventListener("click", function (e) {
        commitMemoriesEditorInputs();
        state.activeMemoriesTab = e.currentTarget.getAttribute("data-memories-tab") || "editorial";
        renderMemoriesEditorModal();
      });
    }

    if (closeMemoriesModalBtn) {
      closeMemoriesModalBtn.addEventListener("click", function () {
        closeModal(memoriesModalEl);
      });
    }
    if (memoriesModalEl) {
      memoriesModalEl.addEventListener("click", function (e) {
        if (e.target === memoriesModalEl) closeModal(memoriesModalEl);
      });
    }
    if (memoriesFormEl) {
      memoriesFormEl.addEventListener("submit", function (e) {
        e.preventDefault();
        commitMemoriesEditorInputs();
        saveMemories();
        renderMemories();
        closeModal(memoriesModalEl);
      });
    }
    if (resetMemoriesBtn) {
      resetMemoriesBtn.addEventListener("click", function () {
        state.memories = cloneDefaultMemories();
        saveMemories();
        renderMemories();
        renderMemoriesEditorModal();
      });
    }

    // Share / Personalize & Lock Modal
    openShareModalBtn.addEventListener("click", function () {
      if (state.locked) return;
      populateModalFromState();
      openModal(shareModalEl);
    });
    closeShareModalBtn.addEventListener("click", function () {
      closeModal(shareModalEl);
    });
    previewPersonalizedBtn.addEventListener("click", function () {
      if (state.locked) return;
      readModalIntoState();
      closeModal(shareModalEl);
    });
    personalizeFormEl.addEventListener("submit", function (e) {
      e.preventDefault();
      if (state.locked) return;
      if (countAttachedMedia() === 0) {
        var proceedEmpty = window.confirm(
          "You haven't attached any photos or video clips yet. Lock the website without photos?"
        );
        if (!proceedEmpty) return;
      }
      readModalIntoState();
      var payload = buildPublishPayload();
      generatedShareUrlEl.value = buildShareUrl(true);
      shareUrlBoxEl.classList.remove("hidden");
      generatedShareUrlEl.select();

      if (generateLockLinkBtn) {
        generateLockLinkBtn.disabled = true;
        generateLockLinkBtn.textContent = "Locking…";
      }

      fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Publish returned " + res.status);
          return res.json();
        })
        .then(function () {
          state.locked = true;
          window.WISHWELL_SITE_CONFIG = payload;
          applyLockedUiState();
          if (shareLockNoticeEl && shareLockStatusTextEl) {
            shareLockStatusTextEl.textContent =
              "✓ Locked! Your photos, captions, story, and greeting are saved into site-config.js. No visitor opening this website or link can change them.";
            shareLockNoticeEl.classList.remove("hidden");
          }
          if (downloadConfigBtn) downloadConfigBtn.classList.add("hidden");
          if (generateLockLinkBtn) generateLockLinkBtn.textContent = "Locked ✓";
        })
        .catch(function () {
          state.locked = true;
          applyLockedUiState();
          if (shareLockNoticeEl && shareLockStatusTextEl) {
            shareLockStatusTextEl.textContent =
              "Link generated in locked mode! To bake your uploaded photos into your personal website folder for every device, download site-config.js and replace it in your website folder.";
            shareLockNoticeEl.classList.remove("hidden");
          }
          if (downloadConfigBtn) {
            downloadConfigBtn.classList.remove("hidden");
            downloadConfigBtn.onclick = function () {
              downloadSiteConfigFile(payload);
            };
          }
          if (generateLockLinkBtn) generateLockLinkBtn.textContent = "Locked ✓";
        });
    });

    copyShareUrlBtn.addEventListener("click", function () {
      var url = generatedShareUrlEl.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          copyShareUrlBtn.textContent = "Copied!";
          setTimeout(function () {
            copyShareUrlBtn.textContent = "Copy Link";
          }, 1800);
        }).catch(function () {
          generatedShareUrlEl.select();
        });
      } else {
        generatedShareUrlEl.select();
      }
    });

    shareModalEl.addEventListener("click", function (e) {
      if (e.target === shareModalEl) closeModal(shareModalEl);
    });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeVideoTrimModal(false);
        closeModal(shareModalEl);
        if (memoriesModalEl) closeModal(memoriesModalEl);
      }
    });
  }

  /* Initialization */
  function init() {
    hydrateFromConfigAndQuery();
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
