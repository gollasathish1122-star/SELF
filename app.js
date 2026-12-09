(function () {
  "use strict";

  var DEFAULT_MEMORIES = {
    script: [
      {
        image: "media/script/script-0.jpg",
        caption: "smelling the flowers",
        wish: "The flowers are pretty, but I can't take my eyes off you. Happy birthday, my love 🌸"
      },
      {
        image: "media/script/script-1.jpg",
        caption: "Only You stays forever",
        wish: "Even in a crowd full of people, my eyes only find you. Happy birthday, my love 🤍"
      },
      {
        image: "media/script/script-2.jpg",
        caption: "My Brightest Light",
        wish: "All those lights, and you're still the brightest thing here. Happy birthday, my love 💛"
      },
      {
        image: "media/script/script-3.jpg",
        caption: "My Dream Girl",
        wish: "You look like a dream, and the best part is that you're mine. Happy birthday, my love 💖"
      }
    ],
    golden: [
      {
        image: "media/golden/golden-0-1796728084278.mp4",
        mediaType: "video",
        clipStart: 0,
        clipDuration: 40.1,
        silent: true,
        caption: "The day everything felt effortless",
        wish: "“Some moments shine brighter every time we look back.”"
      },
      {
        image: "media/golden/golden-1-1796728709256.mp4",
        mediaType: "video",
        clipStart: 0,
        clipDuration: 29.9,
        silent: true,
        caption: "Unstoppable laughter & sunshine",
        wish: "“Here is to a hundred more frames just like this one.”"
      },
      {
        image: "media/golden/golden-2-1796728755497.mp4",
        mediaType: "video",
        clipStart: 0,
        clipDuration: 46.7,
        silent: true,
        caption: "Pure golden-hour magic",
        wish: "“Every frame with you belongs in a favorite movie.”"
      }
    ],
    letters: [
      { image: "media/family/letters-0.jpg", caption: "A smile that brightens every room", wish: "" },
      { image: "media/family/letters-1.jpg", caption: "Ready for the brightest year yet", wish: "" },
      { image: "media/family/letters-2.jpg", caption: "Together is their favorite place", wish: "" },
      { image: "media/family/letters-3.jpg", caption: "Generations of love", wish: "" },
      { image: "media/family/letters-4.jpg", caption: "the protector", wish: "" },
      { image: "media/family/letters-5.jpg", caption: "Smiles passed down", wish: "" },
      { image: "media/family/letters-6.jpg", caption: "Always family, always home", wish: "" },
      { image: "media/family/letters-7.jpg", caption: "Forever blessed with you", wish: "" },
      { image: "media/family/letters-8.jpg", caption: "Our greatest blessing", wish: "" }
    ],
    modern: [
      { image: "media/friends/amani.mp4", mediaType: "video", clipStart: 0, clipDuration: 4.3, silent: false, caption: "Amani", wish: "Short, sweet, and straight from the heart 💛" },
      { image: "media/friends/charishma.mp4", mediaType: "video", clipStart: 0, clipDuration: 4.3, silent: false, caption: "Charishma", wish: "Big smiles and endless love for your birthday ✨" },
      { image: "media/friends/hamsini.mp4", mediaType: "video", clipStart: 0, clipDuration: 3.3, silent: false, rotate: -90, caption: "Hamsini", wish: "Here’s to endless laughter and inside jokes 💫" },
      { image: "media/friends/saranya.mp4", mediaType: "video", clipStart: 0, clipDuration: 2.9, silent: false, rotate: -90, caption: "Saranya", wish: "Wishing you the brightest birthday ever 🌸" },
      { image: "media/friends/shresta.mp4", mediaType: "video", clipStart: 0, clipDuration: 6.6, silent: false, caption: "Shresta", wish: "Pure joy for our favorite person 💖" },
      { image: "media/friends/yasaswini.mp4", mediaType: "video", clipStart: 0, clipDuration: 4.5, silent: false, caption: "Yasaswini", wish: "Every memory with you is gold 🤍" }
    ],
    storybook: (function () {
      var presets = [
        { image: "media/storybook/book-page1.jpg", caption: "Page 01 Cover", mediaType: "image" },
        { image: "media/storybook/book-page2.jpg", caption: "Page 02 Cover", mediaType: "image" },
        { image: "media/storybook/book-page3-1.mp4", caption: "Page 03 Clip 01", mediaType: "video", clipDuration: 4.0, silent: true, rotate: -90 },
        { image: "media/storybook/book-page3-2.mp4", caption: "Page 03 Clip 02", mediaType: "video", clipDuration: 2.8, silent: true },
        { image: "media/storybook/book-page3-3.mp4", caption: "Page 03 Clip 03", mediaType: "video", clipDuration: 4.2, silent: true },
        { image: "media/storybook/book-page3-4.mp4", caption: "Page 03 Clip 04", mediaType: "video", clipDuration: 2.2, silent: true },
        { image: "media/storybook/book-page4-1.mp4", caption: "Page 04 Clip 01", mediaType: "video", clipDuration: 11.3, silent: true, rotate: -90 },
        { image: "media/storybook/book-page4-2.mp4", caption: "Page 04 Clip 02", mediaType: "video", clipDuration: 3.7, silent: true, rotate: -90 },
        { image: "media/storybook/storybook-8-1796730872514.mp4", caption: "Photo 09", mediaType: "video", clipDuration: 4.8, silent: true },
        { image: "media/storybook/storybook-9-1796730879028.mp4", caption: "Photo 10", mediaType: "video", clipDuration: 6.1, silent: true },
        { image: "media/storybook/storybook-10.jpg", caption: "Photo 11", mediaType: "image" },
        { image: "media/storybook/storybook-11.jpg", caption: "Photo 12", mediaType: "image" },
        { image: "media/storybook/storybook-12.jpg", caption: "Photo 13", mediaType: "image" },
        { image: "media/storybook/storybook-13-1796732249273.mp4", caption: "Photo 14", mediaType: "video", clipDuration: 5.2, silent: true, rotate: -90 },
        { image: "media/storybook/storybook-14.jpg", caption: "Photo 15", mediaType: "image" },
        { image: "media/storybook/storybook-15-1796731625546.mp4", caption: "Photo 16", mediaType: "video", clipDuration: 3.7, silent: true, rotate: -90 },
        { image: "media/storybook/storybook-16-1796731711592.mp4", caption: "Photo 17", mediaType: "video", clipDuration: 8.4, silent: true, rotate: -90 },
        { image: "media/storybook/storybook-17.jpg", caption: "Photo 18", mediaType: "image" }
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
          rotate: preset && typeof preset.rotate === "number" ? preset.rotate : 0,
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
    activeScriptMoment: 0,
    bannerTransitionProgress: 0,
    activeFriendIndex: 0,
    friendSoundUnlocked: true,
    friendNeedsGesture: false,
    friendUserPaused: false,
    isOnFriendsSlide: false,
    currentBookSpread: 0,
    isBookFlipping: false,
    isOnGoldenSlide: false,
    activeGoldenIndex: 0,
    goldenMusicPausedByUser: false,
    siteBgmFadeInActive: true,
    siteBgmTargetVol: 0.30,
    siteBgmRafId: 0,
    blackoutSilenceActive: false,
    blackoutResumeBgm: false,
    blackoutAudioFadeRaf: 0,
    melodyDuckUntil: 0,
    melodyDuckTimer: 0
  };

  // DOM References
  var rootEl = document.documentElement;
  var ambientStarsEl = document.getElementById("ambientStars");
  var slowmoHeroTitleEl = document.getElementById("slowmoHeroTitle");
  var welcomeScrollCueEl = document.getElementById("welcomeScrollCue");
  var senderNoteEl = document.getElementById("senderNoteDisplay");

  var storyUniverseStageEl = document.getElementById("storyUniverseStage");
  var welcomeStickyViewportEl = document.getElementById("welcomeStickyViewport");
  var bannerChapterStageEl = document.getElementById("bannerChapterStage");
  var bannerChapterViewportEl = document.getElementById("bannerChapterViewport");
  var welcomeLayerEl = document.getElementById("welcomeLayer");
  var scriptLayerEl = document.getElementById("scriptLayer");
  var scriptPhotoStageEl = document.getElementById("scriptPhotoStage");
  var scriptPhotoDeckEl = document.getElementById("scriptPhotoDeck");
  var scriptChapterIndexEl = document.getElementById("scriptChapterIndex");
  var scriptChapterMoodEl = document.getElementById("scriptChapterMood");
  var scriptProgressFillEl = document.getElementById("scriptProgressFill");
  var letterOneTitleEl = document.getElementById("letterOneTitle");
  var letterOneBodyEl = document.getElementById("letterOneBody");
  var letterTwoTitleEl = document.getElementById("letterTwoTitle");
  var letterTwoBodyEl = document.getElementById("letterTwoBody");
  var slideLettersEl = document.getElementById("slideLetters");
  var familyLightboxEl = document.getElementById("familyLightbox");
  var familyLightboxBackdropEl = document.getElementById("familyLightboxBackdrop");
  var familyLbCloseBtn = document.getElementById("familyLbClose");
  var familyLbPrevBtn = document.getElementById("familyLbPrev");
  var familyLbNextBtn = document.getElementById("familyLbNext");
  var familyLbImgEl = document.getElementById("familyLbImg");
  var familyLbCaptionEl = document.getElementById("familyLbCaption");
  var modernEditionBadgeEl = document.getElementById("modernEditionBadge");
  var modernManifestoTitleEl = document.getElementById("modernManifestoTitle");
  var modernManifestoBodyEl = document.getElementById("modernManifestoBody");
  var slideModernEl = document.getElementById("slideModern");
  var friendsReelDeckEl = document.getElementById("friendsReelDeck");
  var friendActiveNameEl = document.getElementById("friendActiveName");
  var friendActiveWishEl = document.getElementById("friendActiveWish");
  var friendsEqBarsEl = document.getElementById("friendsEqBars");
  var friendsSoundBtn = document.getElementById("friendsSoundBtn");
  var friendsPauseBtn = document.getElementById("friendsPauseBtn");
  var friendsPauseIconEl = document.getElementById("friendsPauseIcon");
  var goldenSlideEl = document.getElementById("slideGolden");
  var goldenMusicBtn = document.getElementById("goldenMusicBtn");
  var goldenMusicLabelEl = document.getElementById("goldenMusicLabel");
  var goldenSlideAudioEl = document.getElementById("goldenSlideAudio");
  var siteBgmAudioEl = document.getElementById("siteBgmAudio");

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
      tryStartSiteBgm();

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
        rotate: hasIncomingMedia && typeof inc.rotate === "number"
          ? inc.rotate
          : (typeof d.rotate === "number" ? d.rotate : 0),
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

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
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
    var startAt = typeof slot.clipStart === "number" ? Math.max(0, slot.clipStart) : 0;
    var clipLen = typeof slot.clipDuration === "number" ? Math.min(120, Math.max(1, slot.clipDuration)) : 120;
    var rawSrc = String(slot.image || "");
    vid.src = (startAt === 0 && rawSrc && rawSrc.indexOf("#") === -1) ? (rawSrc + "#t=0.06") : rawSrc;
    vid.muted = Boolean(slot && slot.silent);
    vid.defaultMuted = Boolean(slot && slot.silent);
    vid.autoplay = false;
    vid.loop = true;
    vid.playsInline = true;
    vid.preload = "none";
    vid.setAttribute("aria-label", slot.caption || "Birthday video clip");
    if (slot && slot.silent) {
      vid.volume = 0;
      vid.addEventListener("volumechange", function () {
        if (!vid.muted || vid.volume > 0) {
          vid.muted = true;
          vid.volume = 0;
        }
      });
    }

    vid.addEventListener("loadedmetadata", function () {
      if (startAt > 0 && vid.duration && startAt < vid.duration - 0.3) {
        try {
          vid.currentTime = startAt;
        } catch (err) { }
      }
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
          if (parsed.mode === "modern") {
            var friendVid = createFriendStoryVideoEl(slot, parsed.index);
            previews[i].appendChild(friendVid);
          } else {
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
              muteBtn.textContent = vid.muted ? "🔇" : "🔊";
              (function (videoNode, btnNode) {
                btnNode.addEventListener("click", function (ev) {
                  ev.preventDefault();
                  ev.stopPropagation();
                  videoNode.muted = !videoNode.muted;
                  btnNode.textContent = videoNode.muted ? "🔇" : "🔊";
                  if (!videoNode.muted) {
                    videoNode.play().catch(function () { });
                  }
                });
              })(vid, muteBtn);
              previews[i].appendChild(muteBtn);
            }
          }
        } else {
          var img = document.createElement("img");
          img.src = slot.image;
          img.alt = slot.caption || (parsed.mode + " photo " + (parsed.index + 1));
          img.decoding = "async";
          img.loading = (parsed.mode === "script" || (parsed.mode === "letters" && parsed.index < 2)) ? "eager" : "lazy";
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
    syncScriptThumbnails();
    syncGoldenMusicSource();
    if (window.WishGoldenReel) window.WishGoldenReel.refreshMedia();
    if (window.WishStorybook) window.WishStorybook.refresh();
  }

  var friendVideoMap = {};

  function getFriendCount() {
    var list = (state.memories && state.memories.modern) || DEFAULT_MEMORIES.modern;
    return Math.max(1, list ? list.length : 6);
  }

  function createFriendStoryVideoEl(slot, idx) {
    var cardEl = document.querySelector('[data-friend-card="' + idx + '"]');
    if (cardEl) {
      cardEl.classList.toggle("is-rotated-clip", Number(slot.rotate) === -90);
    }
    var vid = document.createElement("video");
    vid.src = slot.image + "#t=0.06";
    vid.dataset.hasVoice = "1";
    vid.muted = !state.friendSoundUnlocked;
    vid.defaultMuted = false;
    vid.loop = false;
    vid.playsInline = true;
    vid.preload = "none";
    vid.setAttribute("aria-label", (slot.caption || "Friend") + " birthday wish video");

    vid.addEventListener("timeupdate", function () {
      if (idx !== state.activeFriendIndex || !vid.duration) return;
      var ratio = Math.max(0, Math.min(1, vid.currentTime / vid.duration));
      var seg = document.querySelector('[data-friend-seg="' + idx + '"] .friends-story-seg-fill');
      if (seg) {
        seg.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      }
    });

    vid.addEventListener("play", syncFriendsAudioUI);
    vid.addEventListener("pause", syncFriendsAudioUI);
    vid.addEventListener("volumechange", syncFriendsAudioUI);

    vid.addEventListener("ended", function () {
      if (idx !== state.activeFriendIndex) return;
      if (!state.isOnFriendsSlide || state.friendUserPaused) return;
      var total = getFriendCount();
      if (idx < total - 1) {
        setActiveFriendIndex(idx + 1, true);
      } else {
        var lastSeg = document.querySelector('[data-friend-seg="' + idx + '"]');
        if (lastSeg) {
          lastSeg.classList.add("is-complete");
          var lastFill = lastSeg.querySelector(".friends-story-seg-fill");
          if (lastFill) lastFill.style.transform = "scaleX(1)";
        }
        state.friendUserPaused = true;
        syncFriendsAudioUI();
      }
    });

    friendVideoMap[idx] = vid;
    return vid;
  }

  function syncFriendsAudioUI() {
    var activeVid = friendVideoMap[state.activeFriendIndex];
    var isPlaying = Boolean(activeVid && !activeVid.paused && !activeVid.ended);
    var isUnmuted = Boolean(state.friendSoundUnlocked && activeVid && !activeVid.muted);

    if (friendsSoundBtn) {
      friendsSoundBtn.classList.toggle("is-muted", !state.friendSoundUnlocked);
      friendsSoundBtn.setAttribute("aria-pressed", String(state.friendSoundUnlocked));
    }
    if (friendsPauseIconEl) {
      friendsPauseIconEl.textContent = state.friendUserPaused ? "▶" : "❚❚";
    }
    if (friendsEqBarsEl) {
      friendsEqBarsEl.classList.toggle("is-active", isPlaying && isUnmuted);
    }

    var cards = document.querySelectorAll("[data-friend-card]");
    for (var i = 0; i < cards.length; i++) {
      var cIdx = Number(cards[i].getAttribute("data-friend-card"));
      cards[i].classList.toggle("is-speaking", cIdx === state.activeFriendIndex && isPlaying && isUnmuted);
    }

    syncSiteBgmDucking();
  }

  function playFriendVideoWithAudio(vid, resetToStart) {
    if (!vid) return;
    if (resetToStart) {
      try { vid.currentTime = 0; } catch (err) { }
    }
    vid.muted = !state.friendSoundUnlocked;
    var p = vid.play();
    if (p && typeof p.then === "function") {
      p.then(function () {
        if (!vid.muted) state.friendNeedsGesture = false;
        syncFriendsAudioUI();
      }).catch(function () {
        if (!vid.muted) {
          state.friendNeedsGesture = true;
          vid.muted = true;
          vid.play().catch(function () { });
          syncFriendsAudioUI();
        }
      });
    } else {
      syncFriendsAudioUI();
    }
  }

  function setActiveFriendIndex(targetIndex, shouldPlay) {
    var total = getFriendCount();
    var idx = ((Number(targetIndex) % total) + total) % total;
    state.activeFriendIndex = idx;

    var cards = document.querySelectorAll("[data-friend-card]");
    for (var i = 0; i < cards.length; i++) {
      var cIdx = Number(cards[i].getAttribute("data-friend-card"));
      var diff = (cIdx - idx + total) % total;
      cards[i].classList.remove("is-active", "is-next-1", "is-next-2", "is-prev-1", "is-prev-2", "is-hidden", "is-speaking");
      if (diff === 0) cards[i].classList.add("is-active");
      else if (diff === 1) cards[i].classList.add("is-next-1");
      else if (diff === 2) cards[i].classList.add("is-next-2");
      else if (diff === total - 1) cards[i].classList.add("is-prev-1");
      else if (diff === total - 2) cards[i].classList.add("is-prev-2");
      else cards[i].classList.add("is-hidden");
    }

    var queueBtns = document.querySelectorAll("[data-friend-goto]");
    for (var q = 0; q < queueBtns.length; q++) {
      var qIdx = Number(queueBtns[q].getAttribute("data-friend-goto"));
      var isSel = qIdx === idx;
      queueBtns[q].classList.toggle("is-active", isSel);
      queueBtns[q].setAttribute("aria-selected", String(isSel));
    }

    var segs = document.querySelectorAll("[data-friend-seg]");
    for (var s = 0; s < segs.length; s++) {
      var sIdx = Number(segs[s].getAttribute("data-friend-seg"));
      segs[s].classList.toggle("is-complete", sIdx < idx);
      var fill = segs[s].querySelector(".friends-story-seg-fill");
      if (fill) {
        fill.style.transform = sIdx < idx ? "scaleX(1)" : "scaleX(0)";
      }
    }

    var list = (state.memories && state.memories.modern) || DEFAULT_MEMORIES.modern;
    var activeSlot = list[idx];
    if (friendActiveNameEl && activeSlot) {
      friendActiveNameEl.textContent = activeSlot.caption || "Friend";
    }
    if (friendActiveWishEl && activeSlot) {
      friendActiveWishEl.textContent = activeSlot.wish || "";
    }

    for (var k = 0; k < total; k++) {
      var v = friendVideoMap[k];
      if (!v) continue;
      if (k !== idx) {
        v.pause();
        v.muted = true;
        try { v.currentTime = 0.06; } catch (err) { }
      }
    }

    var activeVid = friendVideoMap[idx];
    if (activeVid) {
      activeVid.muted = !state.friendSoundUnlocked;
      if (shouldPlay && state.isOnFriendsSlide && !state.friendUserPaused) {
        playFriendVideoWithAudio(activeVid, true);
      }
    }

    syncFriendsAudioUI();
  }

  function pauseAllFriendsVideos() {
    var total = getFriendCount();
    for (var k = 0; k < total; k++) {
      if (friendVideoMap[k]) friendVideoMap[k].pause();
    }
    syncFriendsAudioUI();
  }

  var SCRIPT_MOOD_LABELS = [
    "Golden Hour · Flowers",
    "Through The Crowd · Only You",
    "Temple Glow · Brightest Light",
    "Sunlit Garden · Dream Girl"
  ];

  function syncScriptThumbnails() {
    var scriptList = (state.memories && state.memories.script) || DEFAULT_MEMORIES.script;
    var thumbs = document.querySelectorAll("[data-script-thumb]");
    for (var i = 0; i < thumbs.length; i++) {
      var idx = Number(thumbs[i].getAttribute("data-script-thumb"));
      var slot = scriptList[idx];
      if (!slot || !slot.image) continue;
      thumbs[i].innerHTML = "";
      var img = document.createElement("img");
      img.src = slot.image;
      img.alt = "";
      thumbs[i].appendChild(img);
    }
  }

  function setActiveScriptMoment(targetIndex) {
    var total = 4;
    var nextIdx = ((Number(targetIndex) % total) + total) % total;
    var prevIdx = state.activeScriptMoment;
    if (nextIdx === prevIdx && scriptLayerEl && scriptLayerEl.dataset.initialized === "1") {
      return;
    }
    state.activeScriptMoment = nextIdx;

    if (scriptLayerEl) {
      scriptLayerEl.dataset.initialized = "1";
      scriptLayerEl.setAttribute("data-active-moment", String(nextIdx));
    }
    if (scriptChapterIndexEl) {
      scriptChapterIndexEl.textContent = "0" + (nextIdx + 1) + " / 0" + total;
    }
    if (scriptChapterMoodEl) {
      scriptChapterMoodEl.textContent = SCRIPT_MOOD_LABELS[nextIdx] || SCRIPT_MOOD_LABELS[0];
    }

    var cards = document.querySelectorAll("[data-script-index]");
    for (var i = 0; i < cards.length; i++) {
      var cIdx = Number(cards[i].getAttribute("data-script-index"));
      cards[i].classList.remove("is-active", "is-next", "is-prev", "is-far");
      if (cIdx === nextIdx) {
        cards[i].classList.add("is-active");
      } else if (cIdx === (nextIdx + 1) % total) {
        cards[i].classList.add("is-next");
      } else if (cIdx === (nextIdx - 1 + total) % total) {
        cards[i].classList.add("is-prev");
      } else {
        cards[i].classList.add("is-far");
      }
    }

    var wishSlides = document.querySelectorAll("[data-script-wish]");
    for (var w = 0; w < wishSlides.length; w++) {
      var wIdx = Number(wishSlides[w].getAttribute("data-script-wish"));
      var isActiveWish = wIdx === nextIdx;
      wishSlides[w].classList.toggle("is-active", isActiveWish);
      wishSlides[w].classList.toggle("is-exiting-left", wIdx === prevIdx && nextIdx > prevIdx);
      wishSlides[w].setAttribute("aria-hidden", String(!isActiveWish));
    }

    var thumbBtns = document.querySelectorAll("[data-script-goto]");
    for (var b = 0; b < thumbBtns.length; b++) {
      var bIdx = Number(thumbBtns[b].getAttribute("data-script-goto"));
      var isSelected = bIdx === nextIdx;
      thumbBtns[b].classList.toggle("is-active", isSelected);
      thumbBtns[b].setAttribute("aria-selected", String(isSelected));
    }

    window.__wishHeroTransition = {
      progress: state.bannerTransitionProgress,
      moment: state.activeScriptMoment
    };
  }

  var GOLDEN_SCENE_TRACKS = [
    {
      defaultVideo: "media/golden/golden-0-1796728084278.mp4",
      src: "media/music/emanavo-instrumental.mp3",
      title: "Emanavo Instrumental",
      subtitle: "Scene 01 Score · Loops with Reel"
    },
    {
      defaultVideo: "media/golden/golden-1-1796728709256.mp4",
      src: "media/music/nuvvunte-chaley.mp3",
      title: "Nuvvunte Chaley",
      subtitle: "Scene 02 Score · Loops with Reel"
    },
    {
      defaultVideo: "media/golden/golden-2-1796728755497.mp4",
      src: "media/music/golden-theme.m4a",
      title: "Golden Theme",
      subtitle: "Scene 03 Score · Loops with Reel"
    }
  ];
  var activeGoldenTrackBounds = { start: 0, duration: 120, bounded: false };

  function updateGoldenMusicUI(isPlaying) {
    var playingState = Boolean(isPlaying);
    var deckEl = document.getElementById("goldenSoundtrackDeck");
    if (deckEl) {
      deckEl.classList.toggle("is-playing", playingState);
    }
    if (window.__wishGoldenCinema && typeof window.__wishGoldenCinema.setAudioPlaying === "function") {
      window.__wishGoldenCinema.setAudioPlaying(playingState);
    }
    if (!goldenMusicBtn || !goldenMusicLabelEl) return;
    goldenMusicBtn.classList.toggle("is-playing", playingState);
    goldenMusicBtn.setAttribute("aria-pressed", String(playingState));
    goldenMusicLabelEl.textContent = playingState ? "Score On" : "Play Score";
  }

  function syncGoldenMusicSource(sceneIndex) {
    if (!goldenSlideAudioEl) return;
    var total = GOLDEN_SCENE_TRACKS.length;
    var idx = typeof sceneIndex === "number" && !isNaN(sceneIndex)
      ? ((Math.floor(sceneIndex) % total) + total) % total
      : (((state.activeGoldenIndex || 0) % total) + total) % total;
    state.activeGoldenIndex = idx;

    var track = GOLDEN_SCENE_TRACKS[idx] || GOLDEN_SCENE_TRACKS[0];
    var trackTitleEl = document.getElementById("goldenTrackTitle");
    var trackSubEl = document.getElementById("goldenTrackSub");
    if (trackTitleEl) trackTitleEl.textContent = track.title;
    if (trackSubEl) trackSubEl.textContent = track.subtitle;

    var m = state.memories || DEFAULT_MEMORIES;
    var sceneSlot = m.golden && m.golden[idx];
    var targetSrc = track.src;
    var nextStart = 0;
    var nextDur = 120;
    var isBounded = false;

    if (sceneSlot && sceneSlot.mediaType === "video" && sceneSlot.image && sceneSlot.image !== track.defaultVideo) {
      targetSrc = sceneSlot.image;
      nextStart = typeof sceneSlot.clipStart === "number" ? Math.max(0, sceneSlot.clipStart) : 0;
      nextDur = typeof sceneSlot.clipDuration === "number" ? Math.min(120, Math.max(1, sceneSlot.clipDuration)) : 120;
      isBounded = true;
    }

    activeGoldenTrackBounds.start = nextStart;
    activeGoldenTrackBounds.duration = nextDur;
    activeGoldenTrackBounds.bounded = isBounded;

    var currentAttrSrc = goldenSlideAudioEl.getAttribute("data-loaded-src") || goldenSlideAudioEl.getAttribute("src") || "";
    if (!goldenSlideAudioEl.getAttribute("data-loaded-src") && currentAttrSrc === targetSrc) {
      goldenSlideAudioEl.setAttribute("data-loaded-src", targetSrc);
    }

    if ((goldenSlideAudioEl.getAttribute("data-loaded-src") || "") !== targetSrc) {
      goldenSlideAudioEl.src = targetSrc;
      goldenSlideAudioEl.setAttribute("data-loaded-src", targetSrc);
      try {
        goldenSlideAudioEl.currentTime = nextStart;
      } catch (err) { }
      if ((state.isOnGoldenSlide || isGoldenSectionInView()) && !state.goldenMusicPausedByUser && window.WishAudio.isSoundEnabled()) {
        state.isOnGoldenSlide = true;
        goldenSlideAudioEl.muted = false;
        goldenSlideAudioEl.volume = 1;
        var switchPlay = goldenSlideAudioEl.play();
        if (switchPlay && typeof switchPlay.then === "function") {
          switchPlay.then(function () {
            updateGoldenMusicUI(true);
          }).catch(function () {
            updateGoldenMusicUI(false);
          });
        }
      }
    }
  }

  function isGoldenSectionInView() {
    if (!goldenSlideEl) return false;
    var rect = goldenSlideEl.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    return rect.top < vh * 0.85 && rect.bottom > vh * 0.15;
  }

  function startGoldenMusicIfAllowed() {
    if (!goldenSlideAudioEl || state.goldenMusicPausedByUser || !window.WishAudio.isSoundEnabled()) {
      return;
    }
    if (!state.isOnGoldenSlide && !isGoldenSectionInView()) {
      return;
    }
    state.isOnGoldenSlide = true;
    syncGoldenMusicSource();
    goldenSlideAudioEl.muted = false;
    goldenSlideAudioEl.volume = 1;
    var playPromise = goldenSlideAudioEl.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.then(function () {
        updateGoldenMusicUI(true);
      }).catch(function () {
        updateGoldenMusicUI(false);
      });
    } else {
      updateGoldenMusicUI(true);
    }
  }

  function pauseGoldenMusic() {
    if (!goldenSlideAudioEl) return;
    if (!goldenSlideAudioEl.paused) {
      goldenSlideAudioEl.pause();
    }
    updateGoldenMusicUI(false);
  }

  /* Website-Wide Background Music: Slow Fade-In -> Medium Level -> Auto-Ducking */
  var BGM_NORMAL_VOLUME = 0.30;
  var BGM_DUCK_VOICE_VOLUME = 0.06;
  var BGM_DUCK_MUSIC_VOLUME = 0.03;

  function mediaHasRealAudio(el) {
    if (!el) return false;
    if (el.tagName === "AUDIO") return true;
    if (el.dataset && el.dataset.hasVoice === "1") return true;
    if (typeof el.mozHasAudio === "boolean") return el.mozHasAudio;
    if (el.audioTracks && typeof el.audioTracks.length === "number") {
      return el.audioTracks.length > 0;
    }
    if (typeof el.webkitAudioDecodedByteCount === "number") {
      return el.webkitAudioDecodedByteCount > 0;
    }
    return false;
  }

  function inspectExternalAudioState() {
    var hasExternalVoice = Date.now() < (state.melodyDuckUntil || 0);
    var hasExternalMusic = false;
    var mediaNodes = document.querySelectorAll("video, audio");

    for (var i = 0; i < mediaNodes.length; i++) {
      var el = mediaNodes[i];
      if (!el || el === siteBgmAudioEl) continue;
      if (!el.paused && !el.ended && !el.muted && el.volume > 0.01 && mediaHasRealAudio(el)) {
        if (el === goldenSlideAudioEl) {
          hasExternalMusic = true;
        } else {
          hasExternalVoice = true;
        }
      }
    }

    return {
      hasExternalVoice: hasExternalVoice,
      hasExternalMusic: hasExternalMusic
    };
  }

  function stepSiteBgmVolume() {
    state.siteBgmRafId = 0;
    if (!siteBgmAudioEl || siteBgmAudioEl.paused || siteBgmAudioEl.muted || state.blackoutSilenceActive) return;

    var current = typeof siteBgmAudioEl.volume === "number" ? siteBgmAudioEl.volume : BGM_NORMAL_VOLUME;
    var target = state.siteBgmTargetVol;
    var diff = target - current;

    if (Math.abs(diff) <= 0.003) {
      siteBgmAudioEl.volume = Math.max(0, Math.min(1, target));
      state.siteBgmFadeInActive = false;
      return;
    }

    var nextStep;
    if (diff < 0) {
      // Crisp attenuation down while voices/songs play
      nextStep = diff * 0.16;
      state.siteBgmFadeInActive = false;
    } else if (state.siteBgmFadeInActive) {
      // Gentle slow initial volume rise (increasing smoothly ~2.5s up to medium 0.30)
      nextStep = Math.min(0.0028, Math.max(0.0008, diff * 0.02));
    } else {
      // Smooth warm swell back up after external audio completes
      nextStep = diff * 0.038;
    }

    siteBgmAudioEl.volume = Math.max(0, Math.min(1, current + nextStep));
    state.siteBgmRafId = window.requestAnimationFrame(stepSiteBgmVolume);
  }

  function syncSiteBgmDucking() {
    if (!siteBgmAudioEl || state.blackoutSilenceActive) return;
    var ext = inspectExternalAudioState();
    var nextVol = ext.hasExternalMusic
      ? BGM_DUCK_MUSIC_VOLUME
      : (ext.hasExternalVoice ? BGM_DUCK_VOICE_VOLUME : BGM_NORMAL_VOLUME);

    state.siteBgmTargetVol = nextVol;

    if (window.WishAudio.isSoundEnabled() && !siteBgmAudioEl.paused && !siteBgmAudioEl.muted) {
      if (!state.siteBgmRafId && Math.abs((siteBgmAudioEl.volume || 0) - nextVol) > 0.003) {
        state.siteBgmRafId = window.requestAnimationFrame(stepSiteBgmVolume);
      }
    }
  }

  function tryStartSiteBgm(forceFromReveal) {
    if (!siteBgmAudioEl || !window.WishAudio.isSoundEnabled() || state.blackoutSilenceActive) return;
    if (!forceFromReveal && window.WishHeroMist && window.WishHeroMist.isActive()) {
      return;
    }
    var ext = inspectExternalAudioState();
    var targetVol = ext.hasExternalMusic
      ? BGM_DUCK_MUSIC_VOLUME
      : (ext.hasExternalVoice ? BGM_DUCK_VOICE_VOLUME : BGM_NORMAL_VOLUME);
    state.siteBgmTargetVol = targetVol;

    if (siteBgmAudioEl.paused) {
      state.siteBgmFadeInActive = true;
      siteBgmAudioEl.volume = 0.006;
      siteBgmAudioEl.muted = false;

      var p = siteBgmAudioEl.play();
      if (p && typeof p.then === "function") {
        p.then(function () {
          if (!siteBgmAudioEl.paused && !siteBgmAudioEl.muted) {
            syncSiteBgmDucking();
          }
        }).catch(function () { });
      } else if (!siteBgmAudioEl.paused && !siteBgmAudioEl.muted) {
        syncSiteBgmDucking();
      }
      return;
    }

    siteBgmAudioEl.muted = false;
    syncSiteBgmDucking();
  }

  function fadeOutSiteBgmForBlackout() {
    state.blackoutSilenceActive = true;
    if (state.siteBgmRafId) {
      window.cancelAnimationFrame(state.siteBgmRafId);
      state.siteBgmRafId = 0;
    }
    if (state.blackoutAudioFadeRaf) {
      window.cancelAnimationFrame(state.blackoutAudioFadeRaf);
      state.blackoutAudioFadeRaf = 0;
    }
    pauseGoldenMusic();
    pauseAllFriendsVideos();

    if (!siteBgmAudioEl) return;
    state.blackoutResumeBgm = Boolean(window.WishAudio && window.WishAudio.isSoundEnabled());
    if (siteBgmAudioEl.paused) return;

    var startVol = typeof siteBgmAudioEl.volume === "number" ? siteBgmAudioEl.volume : BGM_NORMAL_VOLUME;
    var startTs = performance.now();
    var FADE_OUT_MS = 480;

    function stepFadeOut(now) {
      state.blackoutAudioFadeRaf = 0;
      if (!siteBgmAudioEl || !state.blackoutSilenceActive) return;
      var p = Math.min(1, (now - startTs) / FADE_OUT_MS);
      var eased = Math.pow(1 - p, 1.5);
      siteBgmAudioEl.volume = Math.max(0, Math.min(1, startVol * eased));
      if (p < 1) {
        state.blackoutAudioFadeRaf = window.requestAnimationFrame(stepFadeOut);
      } else {
        // Silence via muted + volume=0 WITHOUT calling .pause() so browser gesture session stays active during blackout
        siteBgmAudioEl.volume = 0;
        siteBgmAudioEl.muted = true;
      }
    }

    state.blackoutAudioFadeRaf = window.requestAnimationFrame(stepFadeOut);
  }

  function resumeSiteBgmAfterBlast() {
    state.blackoutSilenceActive = false;
    if (state.blackoutAudioFadeRaf) {
      window.cancelAnimationFrame(state.blackoutAudioFadeRaf);
      state.blackoutAudioFadeRaf = 0;
    }
    if (!siteBgmAudioEl || !window.WishAudio || !window.WishAudio.isSoundEnabled()) return;
    if (!state.blackoutResumeBgm && siteBgmAudioEl.paused && siteBgmAudioEl.currentTime <= 0.05) return;

    state.siteBgmFadeInActive = false;
    state.siteBgmTargetVol = BGM_NORMAL_VOLUME;
    siteBgmAudioEl.muted = false;
    // Quick immediate unmute punch synchronized right onto the firework boom (~180ms to full level)
    var punchStartVol = 0.16;
    siteBgmAudioEl.volume = punchStartVol;

    function quickPunchRamp() {
      var rampStart = performance.now();
      function stepQuick(now) {
        state.blackoutAudioFadeRaf = 0;
        if (!siteBgmAudioEl || state.blackoutSilenceActive || siteBgmAudioEl.paused) return;
        var p = Math.min(1, (now - rampStart) / 180);
        var eased = 1 - Math.pow(1 - p, 2);
        siteBgmAudioEl.volume = Math.min(1, punchStartVol + (BGM_NORMAL_VOLUME - punchStartVol) * eased);
        if (p < 1) {
          state.blackoutAudioFadeRaf = window.requestAnimationFrame(stepQuick);
        } else {
          siteBgmAudioEl.volume = BGM_NORMAL_VOLUME;
        }
      }
      state.blackoutAudioFadeRaf = window.requestAnimationFrame(stepQuick);
    }

    if (!siteBgmAudioEl.paused) {
      quickPunchRamp();
      return;
    }

    var playPromise = siteBgmAudioEl.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.then(function () {
        if (!state.blackoutSilenceActive && !siteBgmAudioEl.paused) {
          quickPunchRamp();
        }
      }).catch(function () { });
    }
  }

  /* Scroll-by-Side Slow-Motion Reveal */
  function initScrollChoreography() {
    var allReveals = document.querySelectorAll(".reveal-left, .reveal-right, .reveal-fade");

    var welcomeRegion = document.getElementById("welcomeLayer") || document.getElementById("slideWelcome");
    if (welcomeRegion) {
      var initialReveals = welcomeRegion.querySelectorAll(".reveal-left, .reveal-right, .reveal-fade");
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

      // Warm off-screen slide media progressively (~1.2 screens ahead) so Slide 1 hero + audio get full initial bandwidth
      var mediaWarmObserver = new IntersectionObserver(
        function (entries) {
          for (var w = 0; w < entries.length; w++) {
            if (!entries[w].isIntersecting) continue;
            var sec = entries[w].target;
            var videos = sec.querySelectorAll("video");
            for (var vi = 0; vi < videos.length; vi++) {
              if (videos[vi].preload === "none") {
                videos[vi].preload = "metadata";
              }
            }
            var imgs = sec.querySelectorAll('img[loading="lazy"]');
            for (var ii = 0; ii < imgs.length; ii++) {
              imgs[ii].loading = "eager";
            }
            if (sec.id === "slideGolden" && goldenSlideAudioEl && goldenSlideAudioEl.preload === "none") {
              goldenSlideAudioEl.preload = "metadata";
            }
            mediaWarmObserver.unobserve(sec);
          }
        },
        { rootMargin: "1100px 0px" }
      );
      var warmIds = ["slideLetters", "slideModern", "slideGolden", "slideStorybook"];
      for (var wi = 0; wi < warmIds.length; wi++) {
        var warmEl = document.getElementById(warmIds[wi]);
        if (warmEl) mediaWarmObserver.observe(warmEl);
      }

      if (slideModernEl) {
        var friendsObserver = new IntersectionObserver(
          function (entries) {
            for (var fr = 0; fr < entries.length; fr++) {
              if (entries[fr].isIntersecting) {
                state.isOnFriendsSlide = true;
                if (!state.friendUserPaused) {
                  playFriendVideoWithAudio(friendVideoMap[state.activeFriendIndex], false);
                }
                syncFriendsAudioUI();
              } else {
                state.isOnFriendsSlide = false;
                pauseAllFriendsVideos();
              }
            }
          },
          { threshold: 0.25 }
        );
        friendsObserver.observe(slideModernEl);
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
          { threshold: 0.15 }
        );
        goldenAudioObserver.observe(goldenSlideEl);
        if (isGoldenSectionInView()) {
          state.isOnGoldenSlide = true;
          startGoldenMusicIfAllowed();
        }
      }
    } else {
      for (var f = 0; f < allReveals.length; f++) {
        allReveals[f].classList.add("is-visible");
      }
    }

    var welcomeAnchor = document.getElementById("slideWelcome");
    var scriptAnchor = document.getElementById("slideScript");
    var transitionTicking = false;

    function getScriptScrollBounds() {
      var welcomeH = welcomeAnchor ? Math.max(1, welcomeAnchor.offsetHeight) : window.innerHeight * 0.95;
      var stageH = bannerChapterStageEl ? bannerChapterStageEl.offsetHeight : welcomeH + window.innerHeight * 3.05;
      var viewH = bannerChapterViewportEl ? bannerChapterViewportEl.offsetHeight : window.innerHeight;
      var pinEnd = Math.max(welcomeH + 100, stageH - viewH);
      var exitStart = Math.max(welcomeH + 100, pinEnd - viewH * 0.25);
      return { start: welcomeH, end: pinEnd, exitStart: exitStart };
    }

    function scrollToScriptMoment(momentIndex) {
      var bounds = getScriptScrollBounds();
      var span = Math.max(1, bounds.exitStart - bounds.start);
      var clampedIdx = Math.max(0, Math.min(3, Number(momentIndex) || 0));
      var ratio = clampedIdx / 4;
      window.scrollTo({
        top: bounds.start + span * ratio,
        behavior: "smooth"
      });
    }

    state.scrollToScriptMoment = scrollToScriptMoment;

    function applyBannerScriptTransition() {
      transitionTicking = false;
      if (!bannerChapterViewportEl || !welcomeAnchor) return;
      var bounds = getScriptScrollBounds();
      var range = bounds.start;
      var viewH = bannerChapterViewportEl.offsetHeight || window.innerHeight || 1;
      var y = window.scrollY;
      var t = Math.max(0, Math.min(1, y / range));
      var welcomeFade = Math.max(0, 1 - t * 1.65);
      var scriptT = Math.max(0, Math.min(1, (t - 0.14) / 0.72));

      // Dissolve Slide 2 cleanly into Slide 3 (Family) before unpinning
      var exitStart = Math.max(bounds.start + 100, bounds.end - viewH * 0.25);
      var exitT = Math.max(0, Math.min(1, (y - exitStart) / Math.max(1, viewH * 0.75)));

      state.bannerTransitionProgress = t;
      var varHost = storyUniverseStageEl || bannerChapterViewportEl;
      varHost.style.setProperty("--t", t.toFixed(4));
      varHost.style.setProperty("--welcome-fade", welcomeFade.toFixed(4));
      varHost.style.setProperty("--script-t", scriptT.toFixed(4));
      varHost.style.setProperty("--exit-t", exitT.toFixed(4));
      if (welcomeStickyViewportEl) {
        welcomeStickyViewportEl.style.visibility = t >= 0.99 ? "hidden" : "visible";
      }

      var showScript = t >= 0.48 && exitT < 0.75;
      if (welcomeLayerEl) {
        welcomeLayerEl.classList.toggle("is-interactive", t < 0.48);
        welcomeLayerEl.setAttribute("aria-hidden", String(t >= 0.48));
      }
      if (scriptLayerEl) {
        scriptLayerEl.classList.toggle("is-interactive", showScript);
        scriptLayerEl.setAttribute("aria-hidden", String(!showScript));
      }

      // Drive Slide 2's 4 photos & wishes directly from vertical scroll
      var scriptSpan = Math.max(1, exitStart - bounds.start);
      var scriptProgress = Math.max(0, Math.min(1, (y - bounds.start) / scriptSpan));
      if (scriptProgressFillEl) {
        var visualProgress = 0.08 + scriptProgress * 0.92;
        scriptProgressFillEl.style.transform = "scaleX(" + visualProgress.toFixed(4) + ")";
      }
      var scrollMoment = Math.min(3, Math.floor((scriptProgress + 0.02) * 4));
      setActiveScriptMoment(scrollMoment);
    }

    function scheduleTransitionUpdate() {
      if (transitionTicking) return;
      transitionTicking = true;
      requestAnimationFrame(applyBannerScriptTransition);
    }

    applyBannerScriptTransition();
    window.addEventListener("scroll", scheduleTransitionUpdate, { passive: true });
    window.addEventListener("resize", scheduleTransitionUpdate, { passive: true });
  }

  /* ==========================================================================
     SLIDE 5: GOLDEN REEL (Panoramic 3D Amphitheater Triptych)
     ========================================================================== */
  (function initGoldenReelModule() {
    var GOLDEN_SCENE_MOODS = [
      "Amrita Sai Courtyard · Archival Monochrome",
      "Nuvvunte Chaley · Bokeh & Letters",
      "Thanuu Nenuu · Beneath the Trees"
    ];

    var DEFAULT_CLIP_DURATIONS = [40.1, 29.9, 46.7];

    var reelState = {
      initialized: false,
      activeIndex: 0,
      isVisible: false,
      userPaused: false,
      lastSwipeAt: 0,
      frames: [],
      videos: [],
      slates: []
    };

    function pad2(num) {
      var n = Math.max(0, Math.floor(num || 0));
      return n < 10 ? "0" + n : String(n);
    }

    function getGoldenConfigList() {
      if (state.memories && Array.isArray(state.memories.golden) && state.memories.golden.length) {
        return state.memories.golden;
      }
      return DEFAULT_MEMORIES.golden;
    }

    function getClipBounds(idx) {
      var list = getGoldenConfigList();
      var item = list && list[idx];
      var start = item && typeof item.clipStart === "number" ? Math.max(0, item.clipStart) : 0;
      var dur = item && typeof item.clipDuration === "number"
        ? Math.max(1, item.clipDuration)
        : (DEFAULT_CLIP_DURATIONS[idx] || 40);
      var vid = reelState.videos[idx];
      if (vid && vid.duration && isFinite(vid.duration) && vid.duration > 0) {
        dur = Math.min(dur, Math.max(1, vid.duration - start));
      }
      return { start: start, duration: dur };
    }

    function collectMediaElements() {
      reelState.frames = Array.prototype.slice.call(document.querySelectorAll("[data-golden-frame]"));
      reelState.slates = Array.prototype.slice.call(document.querySelectorAll("[data-golden-slate]"));
      reelState.videos = [];

      for (var i = 0; i < reelState.frames.length; i++) {
        var frameEl = reelState.frames[i];
        var idx = Number(frameEl.getAttribute("data-golden-frame"));
        var vid = frameEl.querySelector("video");
        reelState.videos[idx] = vid || null;
        if (vid) {
          vid.muted = true;
          vid.volume = 0;
          vid.autoplay = false;
          bindVideoEvents(vid, idx);
        }
        bindFrameInteractions(frameEl, idx);
      }
    }

    function bindFrameInteractions(frameEl, idx) {
      if (frameEl.dataset.goldenFrameBound === "1") return;
      frameEl.dataset.goldenFrameBound = "1";
      frameEl.setAttribute("tabindex", "0");
      frameEl.setAttribute("role", "button");

      frameEl.addEventListener("click", function () {
        if (Date.now() - reelState.lastSwipeAt < 350) return;
        reelState.isVisible = true;
        if (idx !== reelState.activeIndex) {
          reelState.userPaused = false;
          setActiveScene(idx, true);
        } else {
          togglePlayPause();
        }
      });

      frameEl.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          reelState.isVisible = true;
          if (idx !== reelState.activeIndex) {
            reelState.userPaused = false;
            setActiveScene(idx, true);
          } else {
            togglePlayPause();
          }
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          reelState.isVisible = true;
          reelState.userPaused = false;
          setActiveScene(reelState.activeIndex + 1, true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          reelState.isVisible = true;
          reelState.userPaused = false;
          setActiveScene(reelState.activeIndex - 1, true);
        }
      });
    }

    function updatePlaybackTelemetry() {
      var idx = reelState.activeIndex;
      var activeVid = reelState.videos[idx];
      var isPlaying = Boolean(activeVid && !activeVid.paused && !activeVid.ended && !reelState.userPaused);
      var statusPill = document.getElementById("goldenPlayStatusPill");
      var statusText = document.getElementById("goldenPlayStatusText");

      if (statusPill) statusPill.classList.toggle("is-paused", !isPlaying);
      if (statusText) statusText.textContent = isPlaying ? "Playing" : "Paused";
    }

    function bindVideoEvents(vid, idx) {
      if (vid.dataset.goldenBound === "1") return;
      vid.dataset.goldenBound = "1";

      vid.addEventListener("loadedmetadata", function () {
        if (idx !== reelState.activeIndex && vid.paused && (vid.currentTime || 0) < 0.2) {
          var previewTime = Math.min(1.4, Math.max(0.2, (vid.duration || 4) * 0.08));
          try {
            vid.currentTime = previewTime;
          } catch (err) { }
        }
        if (idx === reelState.activeIndex) {
          updatePlaybackTelemetry();
        }
      });

      vid.addEventListener("play", function () {
        if (idx !== reelState.activeIndex || !reelState.isVisible || reelState.userPaused) {
          vid.pause();
          return;
        }
        updatePlaybackTelemetry();
      });

      vid.addEventListener("pause", function () {
        if (idx === reelState.activeIndex) updatePlaybackTelemetry();
      });
    }

    function enforcePlaybackState() {
      for (var i = 0; i < reelState.videos.length; i++) {
        var vid = reelState.videos[i];
        if (!vid) continue;
        if (i === reelState.activeIndex && reelState.isVisible && !reelState.userPaused) {
          vid.muted = true;
          vid.volume = 0;
          vid.play().catch(function () { });
        } else {
          if (!vid.paused) vid.pause();
        }
      }
      updatePlaybackTelemetry();
    }

    function computeStagePosition(frameIndex, activeIndex, total) {
      if (frameIndex === activeIndex) return "center";
      if (frameIndex === (activeIndex - 1 + total) % total) return "left";
      return "right";
    }

    function setActiveScene(targetIndex, resetPosition) {
      var total = Math.max(1, reelState.frames.length || 3);
      var idx = ((Number(targetIndex) % total) + total) % total;
      reelState.activeIndex = idx;

      var slideEl = document.getElementById("slideGolden");
      if (slideEl) {
        slideEl.setAttribute("data-active-scene", String(idx));
      }

      if (window.__wishGoldenCinema && typeof window.__wishGoldenCinema.setScene === "function") {
        window.__wishGoldenCinema.setScene(idx);
      }

      syncGoldenMusicSource(idx);

      var slateBadgeEl = document.getElementById("goldenSlateBadge");
      if (slateBadgeEl) {
        slateBadgeEl.textContent = "SCENE " + pad2(idx + 1) + " / " + pad2(total);
      }

      var slateMoodEl = document.getElementById("goldenSlateMood");
      if (slateMoodEl) {
        slateMoodEl.textContent = GOLDEN_SCENE_MOODS[idx] || GOLDEN_SCENE_MOODS[0];
      }

      for (var f = 0; f < reelState.frames.length; f++) {
        var fEl = reelState.frames[f];
        var fIdx = Number(fEl.getAttribute("data-golden-frame"));
        var stagePos = computeStagePosition(fIdx, idx, total);
        var isCenter = stagePos === "center";
        fEl.classList.toggle("is-active", isCenter);
        fEl.setAttribute("data-stage-pos", stagePos);
        fEl.setAttribute(
          "aria-label",
          isCenter
            ? "Active scene " + pad2(fIdx + 1) + ": click to pause or play"
            : "Switch to scene " + pad2(fIdx + 1)
        );
      }

      for (var s = 0; s < reelState.slates.length; s++) {
        var sIdx = Number(reelState.slates[s].getAttribute("data-golden-slate"));
        var isActiveSlate = sIdx === idx;
        reelState.slates[s].classList.toggle("is-active", isActiveSlate);
        reelState.slates[s].setAttribute("aria-hidden", String(!isActiveSlate));
      }

      var activeVid = reelState.videos[idx];
      if (activeVid && resetPosition) {
        var bounds = getClipBounds(idx);
        try {
          activeVid.currentTime = bounds.start;
        } catch (err) { }
      }

      enforcePlaybackState();
    }

    function togglePlayPause() {
      var activeVid = reelState.videos[reelState.activeIndex];
      if (!activeVid) return;
      if (activeVid.paused || reelState.userPaused) {
        reelState.userPaused = false;
        activeVid.muted = true;
        activeVid.play().catch(function () { });
      } else {
        reelState.userPaused = true;
        activeVid.pause();
      }
      updatePlaybackTelemetry();
    }

    function syncSoundtrackDeckUI() {
      var audioEl = document.getElementById("goldenSlideAudio");
      var deckEl = document.getElementById("goldenSoundtrackDeck");
      var btnEl = document.getElementById("goldenMusicBtn");
      if (!audioEl || !deckEl) return;
      var isAudioPlaying = !audioEl.paused && !audioEl.ended;
      deckEl.classList.toggle("is-playing", isAudioPlaying);
      if (btnEl) {
        btnEl.classList.toggle("is-playing", isAudioPlaying);
        btnEl.setAttribute("aria-pressed", String(isAudioPlaying));
      }
      if (window.__wishGoldenCinema && typeof window.__wishGoldenCinema.setAudioPlaying === "function") {
        window.__wishGoldenCinema.setAudioPlaying(isAudioPlaying);
      }
    }

    function bindControls() {
      var apertureEl = document.getElementById("goldenScreenAperture");
      var audioEl = document.getElementById("goldenSlideAudio");

      if (apertureEl) {
        var swipeStartX = null;
        var swipeStartY = null;

        apertureEl.addEventListener("pointerdown", function (e) {
          swipeStartX = e.clientX;
          swipeStartY = e.clientY;
        }, { passive: true });

        apertureEl.addEventListener("pointerup", function (e) {
          if (swipeStartX === null) return;
          var dx = e.clientX - swipeStartX;
          var dy = e.clientY - swipeStartY;
          swipeStartX = null;
          swipeStartY = null;

          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
            reelState.lastSwipeAt = Date.now();
            reelState.isVisible = true;
            reelState.userPaused = false;
            setActiveScene(reelState.activeIndex + (dx < 0 ? 1 : -1), true);
          }
        }, { passive: true });
      }

      if (audioEl) {
        audioEl.addEventListener("play", syncSoundtrackDeckUI);
        audioEl.addEventListener("pause", syncSoundtrackDeckUI);
        audioEl.addEventListener("ended", syncSoundtrackDeckUI);
        syncSoundtrackDeckUI();
      }
    }

    function observeVisibility() {
      var slideEl = document.getElementById("slideGolden");
      if (!slideEl) return;

      if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(
          function (entries) {
            for (var i = 0; i < entries.length; i++) {
              reelState.isVisible = Boolean(entries[i].isIntersecting);
              enforcePlaybackState();
            }
          },
          { threshold: 0.15 }
        );
        observer.observe(slideEl);
      } else {
        reelState.isVisible = true;
        enforcePlaybackState();
      }
    }

    function refreshMedia() {
      collectMediaElements();
      setActiveScene(reelState.activeIndex, false);
    }

    function init() {
      if (reelState.initialized) {
        refreshMedia();
        return;
      }
      var slideEl = document.getElementById("slideGolden");
      if (!slideEl) return;

      reelState.initialized = true;
      collectMediaElements();
      bindControls();
      observeVisibility();
      setActiveScene(0, false);
    }

    window.WishGoldenReel = {
      init: init,
      refreshMedia: refreshMedia,
      setActiveScene: setActiveScene,
      togglePlayPause: togglePlayPause
    };
  })();

  /* ==========================================================================
     SLIDE 6: BIRTHDAY GIRL FOLIO, KEEPSAKE LIGHTBOX & FINALE
     ========================================================================== */
  (function initStorybookModule() {
    var BOOK_SPREAD_LABELS = [
      "01–02 / 06",
      "03–04 / 06",
      "05–06 / 06"
    ];

    var DEFAULT_SLOT_TITLES = [
      "Golden Light Portrait",
      "Under the Birthday Lights",
      "Candid Reel 01",
      "Candid Reel 02",
      "Candid Reel 03",
      "Candid Reel 04",
      "Candid Reel 05",
      "Candid Reel 06",
      "Candid Reel 07",
      "Candid Reel 08",
      "Cherished Frame 11",
      "Cherished Frame 12",
      "Cherished Frame 13",
      "Candid Reel 09",
      "Cherished Frame 15",
      "Candid Reel 10",
      "Candid Reel 11",
      "Campus Memories · Frame 18"
    ];

    var GENERIC_CAPTION_RE = /^(Page\s+\d+\s+(Cover|Clip\s+\d+)|Photo\s+\d+)$/i;
    var activeController = null;

    function formatCleanCaption(slot, index) {
      var raw = slot && slot.caption ? String(slot.caption).trim() : "";
      if (raw && !GENERIC_CAPTION_RE.test(raw)) {
        return raw;
      }
      return DEFAULT_SLOT_TITLES[index] || "Memory " + (index < 9 ? "0" + (index + 1) : index + 1);
    }

    function getSpreadForSlot(slotIndex) {
      if (slotIndex <= 1) return 0;
      if (slotIndex <= 9) return 1;
      return 2;
    }

    function getPageLabelForSlot(slotIndex) {
      if (slotIndex <= 1) return "Page 0" + (slotIndex + 1);
      if (slotIndex <= 5) return "Page 03";
      if (slotIndex <= 9) return "Page 04";
      if (slotIndex <= 13) return "Page 05";
      return "Page 06";
    }

    function init(options) {
      var opts = options || {};
      var slideEl = document.getElementById("slideStorybook");
      if (!slideEl || slideEl.dataset.sbInitialized === "1") return activeController;
      slideEl.dataset.sbInitialized = "1";

      var starfieldEl = document.getElementById("storybookStarfield");
      var embersEl = document.getElementById("storybookEmbers");
      var bookEl = document.getElementById("storybookBook");
      var bookFlipLeafEl = document.getElementById("bookFlipLeaf");
      var prevBookSpreadBtn = document.getElementById("prevBookSpreadBtn");
      var nextBookSpreadBtn = document.getElementById("nextBookSpreadBtn");
      var bookPageIndicatorEl = document.getElementById("bookPageIndicator");
      var motionToggleBtn = document.getElementById("bookMotionToggleBtn");
      var motionIconEl = document.getElementById("bookMotionIcon");
      var motionLabelEl = document.getElementById("bookMotionLabel");

      var coverCaption0El = document.getElementById("storybookCoverCaption0");
      var coverCaption1El = document.getElementById("storybookCoverCaption1");

      var lightboxEl = document.getElementById("storybookLightbox");
      var lbBackdropEl = document.getElementById("storybookLightboxBackdrop");
      var lbDialogEl = lightboxEl ? lightboxEl.querySelector(".storybook-lb-dialog") : null;
      var lbCounterEl = document.getElementById("storybookLbCounter");
      var lbTitleEl = document.getElementById("storybookLbTitle");
      var lbRotateBtn = document.getElementById("storybookLbRotateBtn");
      var lbRotateLabelEl = document.getElementById("storybookLbRotateLabel");
      var lbCloseBtn = document.getElementById("storybookLbClose");
      var lbPrevBtn = document.getElementById("storybookLbPrev");
      var lbNextBtn = document.getElementById("storybookLbNext");
      var lbMobilePrevBtn = document.getElementById("storybookLbMobilePrev");
      var lbMobileNextBtn = document.getElementById("storybookLbMobileNext");
      var lbFigureEl = document.getElementById("storybookLbFigure");
      var lbMediaBoxEl = document.getElementById("storybookLbMediaBox");
      var lbImgEl = document.getElementById("storybookLbImg");
      var lbVideoEl = document.getElementById("storybookLbVideo");
      var lbFallbackEl = document.getElementById("storybookLbFallback");
      var lbCaptionEl = document.getElementById("storybookLbCaption");

      var sbState = {
        currentSpread: 0,
        isFlipping: false,
        isSlideVisible: !("IntersectionObserver" in window),
        reelsPausedByUser: prefersReducedMotion(),
        isLightboxOpen: false,
        activeLbIndex: 0,
        activeLbMediaMode: "none",
        rotationBySlot: {},
        lastTriggerEl: null,
        suppressClickUntil: 0,
        activeClipBounds: { start: 0, duration: 120 }
      };

      function getMemoriesList() {
        if (typeof opts.getMemories === "function") {
          var supplied = opts.getMemories();
          if (Array.isArray(supplied) && supplied.length) return supplied;
        }
        return (state.memories && state.memories.storybook) || DEFAULT_MEMORIES.storybook;
      }

      function populateStars() {
        if (starfieldEl) {
          starfieldEl.innerHTML = "";
          var total = 54;
          for (var i = 0; i < total; i++) {
            var star = document.createElement("span");
            star.className = "sb-star";
            star.style.left = (Math.random() * 100).toFixed(2) + "%";
            star.style.top = (Math.random() * 100).toFixed(2) + "%";
            var size = (1.6 + Math.random() * 2.5).toFixed(1) + "px";
            star.style.width = size;
            star.style.height = size;
            star.style.setProperty("--sb-twinkle", (3.0 + Math.random() * 4.2).toFixed(2) + "s");
            star.style.setProperty("--sb-delay", (Math.random() * 3.8).toFixed(2) + "s");
            starfieldEl.appendChild(star);
          }
        }

        if (embersEl) {
          embersEl.innerHTML = "";
          var emberTotal = 28;
          for (var e = 0; e < emberTotal; e++) {
            var ember = document.createElement("span");
            var isSoft = e % 3 === 0;
            ember.className = isSoft ? "sb-ember is-soft" : "sb-ember";
            // Concentrate glowing fireflies gently around borders & above/below open book
            var leftPct = e % 2 === 0
              ? (4 + Math.random() * 24)
              : (72 + Math.random() * 24);
            if (e % 5 === 0) leftPct = 20 + Math.random() * 60;
            var eSize = (isSoft ? 5.5 + Math.random() * 5.5 : 3 + Math.random() * 3.5).toFixed(1) + "px";
            ember.style.left = leftPct.toFixed(2) + "%";
            ember.style.width = eSize;
            ember.style.height = eSize;
            ember.style.setProperty("--ember-dur", (7.5 + Math.random() * 6.5).toFixed(2) + "s");
            ember.style.setProperty("--ember-delay", (-Math.random() * 11).toFixed(2) + "s");
            ember.style.setProperty("--ember-sway", ((Math.random() < 0.5 ? -1 : 1) * (16 + Math.random() * 36)).toFixed(0) + "px");
            ember.style.setProperty("--ember-op", (isSoft ? 0.36 + Math.random() * 0.22 : 0.55 + Math.random() * 0.32).toFixed(2));
            embersEl.appendChild(ember);
          }
        }
      }

      function syncPersonalizationAndCoverCaptions() {
        var list = getMemoriesList();
        if (coverCaption0El && list[0]) {
          coverCaption0El.textContent = formatCleanCaption(list[0], 0);
        }
        if (coverCaption1El && list[1]) {
          coverCaption1El.textContent = formatCleanCaption(list[1], 1);
        }

        for (var r = 0; r < list.length; r++) {
          var card = slideEl.querySelector('[data-photo-slot="storybook-' + r + '"]');
          if (card) {
            card.classList.toggle("is-rotated-clip", Number(list[r] && list[r].rotate) === -90);
          }
        }
      }

      function spreadHasVideos(spreadIdx) {
        var spreadEl = slideEl.querySelector('[data-book-spread="' + spreadIdx + '"]');
        if (!spreadEl) return false;
        return spreadEl.querySelectorAll("video").length > 0;
      }

      function updateMotionToggleUI() {
        if (!motionToggleBtn) return;
        var hasVideos = spreadHasVideos(sbState.currentSpread);
        motionToggleBtn.hidden = !hasVideos;
        motionToggleBtn.setAttribute("aria-pressed", String(sbState.reelsPausedByUser));
        if (motionIconEl) {
          motionIconEl.textContent = sbState.reelsPausedByUser ? "▶" : "❚❚";
        }
        if (motionLabelEl) {
          motionLabelEl.textContent = sbState.reelsPausedByUser ? "Play" : "Pause";
        }
      }

      function syncVisibleSpreadVideos() {
        var spreads = slideEl.querySelectorAll("[data-book-spread]");
        for (var i = 0; i < spreads.length; i++) {
          var sIdx = Number(spreads[i].getAttribute("data-book-spread"));
          var shouldPlay =
            sIdx === sbState.currentSpread &&
            sbState.isSlideVisible &&
            !sbState.isLightboxOpen &&
            !sbState.reelsPausedByUser;

          var vids = spreads[i].querySelectorAll("video");
          for (var v = 0; v < vids.length; v++) {
            if (shouldPlay) {
              vids[v].play().catch(function () { });
            } else {
              vids[v].pause();
            }
          }
        }
        updateMotionToggleUI();
      }

      function updateBookControls(spreadIdx) {
        if (bookPageIndicatorEl) {
          bookPageIndicatorEl.textContent = BOOK_SPREAD_LABELS[spreadIdx] || BOOK_SPREAD_LABELS[0];
        }

        var gotoControls = slideEl.querySelectorAll("[data-goto-spread]");
        for (var d = 0; d < gotoControls.length; d++) {
          var active = Number(gotoControls[d].getAttribute("data-goto-spread")) === spreadIdx;
          gotoControls[d].classList.toggle("is-active", active);
          if (gotoControls[d].getAttribute("role") === "tab") {
            gotoControls[d].setAttribute("aria-selected", String(active));
          }
        }

        if (prevBookSpreadBtn) {
          prevBookSpreadBtn.disabled = sbState.isFlipping || spreadIdx <= 0;
        }
        if (nextBookSpreadBtn) {
          nextBookSpreadBtn.disabled =
            sbState.isFlipping || spreadIdx >= BOOK_SPREAD_LABELS.length - 1;
        }
      }

      function syncBookSpreadUI(spreadIdx, directionClass) {
        var spreads = slideEl.querySelectorAll("[data-book-spread]");
        for (var i = 0; i < spreads.length; i++) {
          var isActive = Number(spreads[i].getAttribute("data-book-spread")) === spreadIdx;
          spreads[i].classList.remove("is-entering-next", "is-entering-prev");
          spreads[i].classList.toggle("is-active", isActive);
          spreads[i].hidden = !isActive;
          if (isActive && directionClass) {
            spreads[i].classList.add(directionClass);
          }
        }
        sbState.currentSpread = spreadIdx;
        updateBookControls(spreadIdx);
        syncVisibleSpreadVideos();
      }

      function turnBookToSpread(targetIndex, instant) {
        var maxSpread = BOOK_SPREAD_LABELS.length - 1;
        var nextIdx = Math.max(0, Math.min(maxSpread, Number(targetIndex) || 0));
        if (nextIdx === sbState.currentSpread || sbState.isFlipping) return;

        var isForward = nextIdx > sbState.currentSpread;
        sbState.currentSpread = nextIdx;

        if (instant || !bookFlipLeafEl || prefersReducedMotion() || window.innerWidth <= 960) {
          syncBookSpreadUI(
            nextIdx,
            instant ? "" : (isForward ? "is-entering-next" : "is-entering-prev")
          );
          return;
        }

        sbState.isFlipping = true;
        updateBookControls(nextIdx);

        bookFlipLeafEl.classList.remove("is-turning-next", "is-turning-prev");
        void bookFlipLeafEl.offsetWidth;
        bookFlipLeafEl.classList.add(isForward ? "is-turning-next" : "is-turning-prev");

        window.setTimeout(function () {
          syncBookSpreadUI(nextIdx, isForward ? "is-entering-next" : "is-entering-prev");
        }, 330);

        window.setTimeout(function () {
          if (bookFlipLeafEl) {
            bookFlipLeafEl.classList.remove("is-turning-next", "is-turning-prev");
          }
          sbState.isFlipping = false;
          updateBookControls(sbState.currentSpread);
        }, 740);
      }

      function applyLightboxRotation(deg) {
        var cleanDeg = ((Number(deg) || 0) % 360 + 360) % 360;
        var isSideways = cleanDeg === 90 || cleanDeg === 270;

        if (lbMediaBoxEl) {
          lbMediaBoxEl.setAttribute("data-rotated", String(isSideways));
        }
        if (lbImgEl) {
          lbImgEl.style.transform = cleanDeg ? "rotate(" + cleanDeg + "deg)" : "";
        }
        if (lbVideoEl) {
          lbVideoEl.style.transform = cleanDeg ? "rotate(" + cleanDeg + "deg)" : "";
        }
        if (lbRotateBtn) {
          lbRotateBtn.classList.toggle("is-rotated", cleanDeg !== 0);
          lbRotateBtn.setAttribute("aria-pressed", String(cleanDeg !== 0));
        }
        if (lbRotateLabelEl) {
          lbRotateLabelEl.textContent = cleanDeg === 0 ? "Rotate 90°" : "Rotated " + cleanDeg + "°";
        }
      }

      function showLightboxFallback(message) {
        sbState.activeLbMediaMode = "fallback";
        if (lbImgEl) lbImgEl.hidden = true;
        if (lbVideoEl) {
          lbVideoEl.pause();
          lbVideoEl.hidden = true;
        }
        if (lbFallbackEl) {
          lbFallbackEl.hidden = false;
          var p = lbFallbackEl.querySelector("p");
          if (p) p.textContent = message || "This memory could not be displayed right now.";
        }
      }

      function renderLightboxSlot(slotIndex) {
        var list = getMemoriesList();
        var total = list.length || 18;
        var idx = ((Number(slotIndex) % total) + total) % total;
        sbState.activeLbIndex = idx;

        var slot = list[idx];
        var titleText = formatCleanCaption(slot, idx);
        var pageNumber = getPageLabelForSlot(idx);

        if (lbCounterEl) {
          lbCounterEl.textContent =
            (idx < 9 ? "0" : "") + (idx + 1) + " / " + (total < 10 ? "0" : "") + total;
        }
        if (lbTitleEl) {
          lbTitleEl.textContent = pageNumber + " · " + titleText;
        }
        if (lbCaptionEl) {
          var extraWish = slot && slot.wish ? slot.wish.trim() : "";
          lbCaptionEl.textContent =
            extraWish ||
            (slot && slot.mediaType === "video"
              ? "Silent candid reel from " + pageNumber
              : "Keepsake frame from " + pageNumber);
        }

        if (lbFallbackEl) lbFallbackEl.hidden = true;

        var defaultDeg = slot && typeof slot.rotate === "number"
          ? ((Number(slot.rotate) % 360) + 360) % 360
          : 0;
        var savedDeg = typeof sbState.rotationBySlot[idx] === "number"
          ? sbState.rotationBySlot[idx]
          : defaultDeg;
        sbState.rotationBySlot[idx] = savedDeg;
        applyLightboxRotation(savedDeg);

        if (!slot || !slot.image) {
          showLightboxFallback("No media file is assigned to this memory slot yet.");
          return;
        }

        if (slot.mediaType === "video") {
          sbState.activeLbMediaMode = "video";
          if (lbImgEl) {
            lbImgEl.hidden = true;
            lbImgEl.removeAttribute("src");
          }
          if (lbVideoEl) {
            var startAt = typeof slot.clipStart === "number" ? Math.max(0, slot.clipStart) : 0;
            var clipLen =
              typeof slot.clipDuration === "number"
                ? Math.min(120, Math.max(1, slot.clipDuration))
                : 120;
            sbState.activeClipBounds.start = startAt;
            sbState.activeClipBounds.duration = clipLen;

            lbVideoEl.muted = true;
            lbVideoEl.defaultMuted = true;
            lbVideoEl.volume = 0;
            lbVideoEl.hidden = false;
            lbVideoEl.src = slot.image;

            var seekAndPlay = function () {
              if (!sbState.isLightboxOpen || sbState.activeLbIndex !== idx) return;
              if (startAt > 0 && lbVideoEl.duration && startAt < lbVideoEl.duration - 0.3) {
                try {
                  lbVideoEl.currentTime = startAt;
                } catch (err) { }
              }
              lbVideoEl.play().catch(function () { });
            };

            if (lbVideoEl.readyState >= 1) {
              seekAndPlay();
            } else {
              lbVideoEl.addEventListener("loadedmetadata", seekAndPlay, { once: true });
            }
          }
        } else {
          sbState.activeLbMediaMode = "image";
          if (lbVideoEl) {
            lbVideoEl.pause();
            lbVideoEl.hidden = true;
            lbVideoEl.removeAttribute("src");
            lbVideoEl.load();
          }
          if (lbImgEl) {
            lbImgEl.hidden = false;
            lbImgEl.src = slot.image;
            lbImgEl.alt = titleText;
          }
        }

        var targetSpread = getSpreadForSlot(idx);
        if (targetSpread !== sbState.currentSpread && !sbState.isFlipping) {
          syncBookSpreadUI(targetSpread, "");
        }
      }

      function openStorybookLightbox(slotIndex, triggerEl) {
        if (!lightboxEl) return;
        sbState.lastTriggerEl = triggerEl || document.activeElement;
        sbState.isLightboxOpen = true;
        syncVisibleSpreadVideos();

        renderLightboxSlot(slotIndex);
        lightboxEl.hidden = false;
        if (lbCloseBtn) {
          lbCloseBtn.focus();
        }
      }

      function closeStorybookLightbox() {
        if (!lightboxEl || lightboxEl.hidden) return;
        lightboxEl.hidden = true;
        sbState.isLightboxOpen = false;
        sbState.activeLbMediaMode = "none";

        if (lbVideoEl) {
          lbVideoEl.pause();
          lbVideoEl.removeAttribute("src");
          lbVideoEl.load();
        }
        if (lbImgEl) {
          lbImgEl.removeAttribute("src");
        }

        syncVisibleSpreadVideos();

        if (sbState.lastTriggerEl && typeof sbState.lastTriggerEl.focus === "function") {
          sbState.lastTriggerEl.focus();
        }
        sbState.lastTriggerEl = null;
      }

      function rotateActiveLightboxMedia() {
        if (!sbState.isLightboxOpen) return;
        var currentDeg = sbState.rotationBySlot[sbState.activeLbIndex] || 0;
        var nextDeg = (currentDeg + 90) % 360;
        sbState.rotationBySlot[sbState.activeLbIndex] = nextDeg;
        applyLightboxRotation(nextDeg);
      }

      if (prevBookSpreadBtn) {
        prevBookSpreadBtn.addEventListener("click", function () {
          turnBookToSpread(sbState.currentSpread - 1);
        });
      }
      if (nextBookSpreadBtn) {
        nextBookSpreadBtn.addEventListener("click", function () {
          turnBookToSpread(sbState.currentSpread + 1);
        });
      }

      var gotoControls = slideEl.querySelectorAll("[data-goto-spread]");
      for (var g = 0; g < gotoControls.length; g++) {
        gotoControls[g].addEventListener("click", function (e) {
          var idx = Number(e.currentTarget.getAttribute("data-goto-spread"));
          turnBookToSpread(idx);
        });
        gotoControls[g].addEventListener("keydown", function (e) {
          var maxSpread = BOOK_SPREAD_LABELS.length - 1;
          var current = Number(e.currentTarget.getAttribute("data-goto-spread"));
          var target = null;
          if (e.key === "ArrowRight") target = Math.min(maxSpread, current + 1);
          else if (e.key === "ArrowLeft") target = Math.max(0, current - 1);
          else if (e.key === "Home") target = 0;
          else if (e.key === "End") target = maxSpread;
          if (target === null) return;
          e.preventDefault();
          turnBookToSpread(target);
          var listHost = e.currentTarget.parentElement;
          var siblingTab = listHost ? listHost.querySelector('[data-goto-spread="' + target + '"]') : null;
          if (siblingTab) siblingTab.focus();
        });
      }

      if (motionToggleBtn) {
        motionToggleBtn.addEventListener("click", function () {
          sbState.reelsPausedByUser = !sbState.reelsPausedByUser;
          syncVisibleSpreadVideos();
        });
      }

      var plateTriggers = slideEl.querySelectorAll("[data-book-lightbox]");
      for (var p = 0; p < plateTriggers.length; p++) {
        plateTriggers[p].addEventListener("click", function (e) {
          if (Date.now() < sbState.suppressClickUntil) {
            e.preventDefault();
            return;
          }
          var slotIdx = Number(e.currentTarget.getAttribute("data-book-lightbox"));
          openStorybookLightbox(slotIdx, e.currentTarget);
        });
      }

      if (bookEl) {
        var bookSwipeStart = null;
        bookEl.addEventListener("pointerdown", function (e) {
          if (e.pointerType === "mouse") return;
          bookSwipeStart = { x: e.clientX, y: e.clientY };
        }, { passive: true });

        bookEl.addEventListener("pointerup", function (e) {
          if (!bookSwipeStart) return;
          var dx = e.clientX - bookSwipeStart.x;
          var dy = e.clientY - bookSwipeStart.y;
          bookSwipeStart = null;
          if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.35) {
            sbState.suppressClickUntil = Date.now() + 240;
            turnBookToSpread(sbState.currentSpread + (dx < 0 ? 1 : -1));
          }
        }, { passive: true });
      }

      if (lbFigureEl) {
        var lbSwipeStart = null;
        lbFigureEl.addEventListener("pointerdown", function (e) {
          if (e.pointerType === "mouse" || (e.target && e.target.tagName === "VIDEO")) return;
          lbSwipeStart = { x: e.clientX, y: e.clientY };
        }, { passive: true });

        lbFigureEl.addEventListener("pointerup", function (e) {
          if (!lbSwipeStart) return;
          var dx = e.clientX - lbSwipeStart.x;
          var dy = e.clientY - lbSwipeStart.y;
          lbSwipeStart = null;
          if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.35) {
            renderLightboxSlot(sbState.activeLbIndex + (dx < 0 ? 1 : -1));
          }
        }, { passive: true });
      }

      if (lbCloseBtn) lbCloseBtn.addEventListener("click", closeStorybookLightbox);
      if (lbBackdropEl) lbBackdropEl.addEventListener("click", closeStorybookLightbox);
      if (lbRotateBtn) lbRotateBtn.addEventListener("click", rotateActiveLightboxMedia);

      if (lbPrevBtn) {
        lbPrevBtn.addEventListener("click", function () {
          renderLightboxSlot(sbState.activeLbIndex - 1);
        });
      }
      if (lbNextBtn) {
        lbNextBtn.addEventListener("click", function () {
          renderLightboxSlot(sbState.activeLbIndex + 1);
        });
      }
      if (lbMobilePrevBtn) {
        lbMobilePrevBtn.addEventListener("click", function () {
          renderLightboxSlot(sbState.activeLbIndex - 1);
        });
      }
      if (lbMobileNextBtn) {
        lbMobileNextBtn.addEventListener("click", function () {
          renderLightboxSlot(sbState.activeLbIndex + 1);
        });
      }

      if (lbImgEl) {
        lbImgEl.addEventListener("error", function () {
          if (sbState.isLightboxOpen && sbState.activeLbMediaMode === "image") {
            showLightboxFallback("This photo could not be loaded.");
          }
        });
      }

      if (lbVideoEl) {
        lbVideoEl.addEventListener("error", function () {
          if (sbState.isLightboxOpen && sbState.activeLbMediaMode === "video") {
            showLightboxFallback("This video clip could not be played.");
          }
        });
        lbVideoEl.addEventListener("volumechange", function () {
          if (!lbVideoEl.muted || lbVideoEl.volume > 0) {
            lbVideoEl.muted = true;
            lbVideoEl.volume = 0;
          }
        });
        lbVideoEl.addEventListener("click", function () {
          if (lbVideoEl.paused) {
            lbVideoEl.muted = true;
            lbVideoEl.volume = 0;
            lbVideoEl.play().catch(function () { });
          } else {
            lbVideoEl.pause();
          }
        });
        lbVideoEl.addEventListener("timeupdate", function () {
          var bStart = sbState.activeClipBounds.start || 0;
          var bEnd = bStart + (sbState.activeClipBounds.duration || 120);
          if (lbVideoEl.currentTime >= bEnd || lbVideoEl.currentTime < bStart - 0.35) {
            lbVideoEl.currentTime = bStart;
          }
        });
      }

      document.addEventListener("keydown", function (e) {
        if (!lightboxEl || lightboxEl.hidden) return;
        if (e.key === "Escape") {
          e.preventDefault();
          closeStorybookLightbox();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          renderLightboxSlot(sbState.activeLbIndex - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          renderLightboxSlot(sbState.activeLbIndex + 1);
        } else if (e.key === "r" || e.key === "R") {
          e.preventDefault();
          rotateActiveLightboxMedia();
        } else if (e.key === "Tab" && lbDialogEl) {
          var focusables = lbDialogEl.querySelectorAll(
            'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])'
          );
          var visible = [];
          for (var f = 0; f < focusables.length; f++) {
            if (focusables[f].offsetParent !== null && !focusables[f].hidden) {
              visible.push(focusables[f]);
            }
          }
          if (!visible.length) return;
          var first = visible[0];
          var last = visible[visible.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });

      if ("IntersectionObserver" in window) {
        var slideObserver = new IntersectionObserver(
          function (entries) {
            for (var i = 0; i < entries.length; i++) {
              if (entries[i].target === slideEl) {
                sbState.isSlideVisible = entries[i].isIntersecting;
                syncVisibleSpreadVideos();
              }
            }
          },
          { threshold: 0.14 }
        );
        slideObserver.observe(slideEl);
      }

      function refresh() {
        syncPersonalizationAndCoverCaptions();
        syncVisibleSpreadVideos();
      }

      populateStars();
      syncPersonalizationAndCoverCaptions();
      syncBookSpreadUI(0, "");

      activeController = {
        turnToSpread: turnBookToSpread,
        openLightbox: openStorybookLightbox,
        closeLightbox: closeStorybookLightbox,
        refresh: refresh
      };

      return activeController;
    }

    window.WishStorybook = {
      init: init,
      refresh: function () {
        if (activeController) activeController.refresh();
      }
    };
  })();

  /* ==============================================================
     SLIDE 7 FINALE: Soft Deep-Black Fade -> Sudden Golden Fireworks + Oppositely Scrolling Solo Memories (Zero Buttons)
     ============================================================== */
  (function setupSlide7Finale() {
    var slide7El = document.getElementById("slideBlastFinale");
    if (!slide7El) return;

    var backdropEl = document.getElementById("storybookMemoryBackdrop");
    var trackTopEl = document.getElementById("sbMemTrackTop");
    var trackBottomEl = document.getElementById("sbMemTrackBottom");
    var blackoutEl = document.getElementById("finaleBlackoutCurtain");
    var rocketCanvas = document.getElementById("blackoutRocketCanvas");
    var finaleBannerEl = document.getElementById("storybookFinaleBanner");
    var finaleHeroNameEl = document.getElementById("finaleHeroName");
    var finaleStarfieldEl = document.getElementById("finaleStarfield");

    var finState = {
      hasTriggered: false,
      isTransitioning: false,
      hasBlasted: false,
      isSlideVisible: false,
      rocketRafId: 0,
      timers: []
    };

    var sbEl = document.getElementById("slideStorybook");
    var prevScrollY = window.scrollY || 0;
    var sbVisitedOnScreen = false;
    var storybookHoldUntil = 0;
    var lastInteractiveScrollInputTs = 0;
    var lastSnapClampTs = 0;
    var settleCheckTimer = 0;

    function markInteractiveScrollInput() {
      lastInteractiveScrollInputTs = Date.now();
    }

    window.addEventListener("wheel", markInteractiveScrollInput, { passive: true });
    window.addEventListener("touchmove", markInteractiveScrollInput, { passive: true });
    window.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        markInteractiveScrollInput();
      }
    }, { passive: true });

    function enforceStorybookHardStop(curY) {
      if (!sbEl || finState.hasTriggered || finState.isTransitioning) return false;
      var vh = window.innerHeight || 800;
      var sbTop = sbEl.offsetTop;
      var sbRect = sbEl.getBoundingClientRect();

      // Reset hard-stop latch if visitor scrolled well back up above Slide 6
      if (sbRect.top > vh * 0.65) {
        sbVisitedOnScreen = false;
        storybookHoldUntil = 0;
        return false;
      }

      var now = Date.now();
      var fromAbove = prevScrollY < sbTop - 36;
      var recentUserScroll = now - lastInteractiveScrollInputTs < 1400;
      var scrolledAcrossTop = fromAbove && curY >= sbTop - vh * 0.35;

      // Catch first arrival into Slide 6 (or inertial overshoot past Slide 6 top during a wheel/touch flick)
      if (!sbVisitedOnScreen && (scrolledAcrossTop || (sbRect.top <= vh * 0.38 && sbRect.bottom >= vh * 0.35))) {
        sbVisitedOnScreen = true;
        storybookHoldUntil = now + 950;
        // If wheel/touch momentum pushed past the top of Slide 6 into Slide 7's edge, snap hard back onto Slide 6
        if (recentUserScroll && sbRect.top < -8 && now - lastSnapClampTs > 600) {
          lastSnapClampTs = now;
          window.scrollTo({ top: sbTop, behavior: "smooth" });
        }
        return true;
      }

      if (now < storybookHoldUntil && recentUserScroll && sbRect.top < -12 && now - lastSnapClampTs > 600) {
        lastSnapClampTs = now;
        window.scrollTo({ top: sbTop, behavior: "smooth" });
        return true;
      }

      return false;
    }

    function clearTimers() {
      for (var i = 0; i < finState.timers.length; i++) {
        window.clearTimeout(finState.timers[i]);
      }
      finState.timers = [];
      if (finState.rocketRafId) {
        window.cancelAnimationFrame(finState.rocketRafId);
        finState.rocketRafId = 0;
      }
    }

    function later(fn, ms) {
      var id = window.setTimeout(fn, ms);
      finState.timers.push(id);
      return id;
    }

    function getRecipient() {
      return String(state.recipient || "NISHALLUUUU").trim() || "NISHALLUUUU";
    }

    function syncTitles() {
      var recipient = getRecipient().toUpperCase();
      if (finaleHeroNameEl) {
        finaleHeroNameEl.innerHTML = "";
        for (var i = 0; i < recipient.length; i++) {
          var sp = document.createElement("span");
          sp.className = "fin-name-char";
          sp.style.setProperty("--char-i", String(i));
          sp.textContent = recipient.charAt(i) === " " ? "\u00A0" : recipient.charAt(i);
          finaleHeroNameEl.appendChild(sp);
        }
      }
    }

    function populateFinaleStars() {
      if (!finaleStarfieldEl) return;
      finaleStarfieldEl.innerHTML = "";
      for (var i = 0; i < 48; i++) {
        var star = document.createElement("span");
        star.className = "sb-star";
        star.style.left = (Math.random() * 100).toFixed(2) + "%";
        star.style.top = (Math.random() * 100).toFixed(2) + "%";
        var size = (1.5 + Math.random() * 2.2).toFixed(1) + "px";
        star.style.width = size;
        star.style.height = size;
        star.style.setProperty("--sb-twinkle", (3.0 + Math.random() * 4.0).toFixed(2) + "s");
        star.style.setProperty("--sb-delay", (Math.random() * 3.5).toFixed(2) + "s");
        finaleStarfieldEl.appendChild(star);
      }
    }

    // Collects photos & muted videos from Slides 1, 2, 3, and 6 ONLY (strictly excluding Slide 4 Friends & Slide 5 Private Screening)
    function buildSoloShowcaseLists() {
      var m = state.memories || DEFAULT_MEMORIES;
      var photos = [
        { image: "media/hero/banner.webp", mediaType: "image", rotate: 0, caption: "Golden Hour" }
      ];
      var videos = [];
      var sections = ["script", "letters", "storybook"];

      for (var s = 0; s < sections.length; s++) {
        var arr = Array.isArray(m[sections[s]]) ? m[sections[s]] : [];
        for (var i = 0; i < arr.length; i++) {
          var entry = arr[i];
          if (!entry || !entry.image) continue;
          var obj = {
            image: entry.image,
            mediaType: entry.mediaType === "video" ? "video" : "image",
            clipStart: entry.clipStart,
            clipDuration: entry.clipDuration,
            rotate: entry.rotate || 0,
            silent: true,
            caption: entry.caption || "Birthday Memory"
          };
          if (obj.mediaType === "video") {
            videos.push(obj);
          } else {
            photos.push(obj);
          }
        }
      }

      // Build interleaved sequences with <= 3 total hardware video decoders across both opposite-scrolling lanes
      var topHalf = [];
      var botHalf = [];
      var vCount = 0;
      for (var idx = 0; idx < Math.max(8, Math.ceil(photos.length * 0.6)); idx++) {
        var phA = photos[idx % photos.length];
        var phB = photos[(idx + 5) % photos.length];
        topHalf.push(phA);
        botHalf.push(phB);

        if (idx % 3 === 1 && videos.length) {
          var vd = videos[vCount % videos.length];
          if (vCount < 2) {
            topHalf.push(vd);
            vCount++;
          } else if (vCount < 3) {
            botHalf.push(vd);
            vCount++;
          }
        }
      }

      return { topHalf: topHalf, botHalf: botHalf };
    }

    function createMarqueeTile(item, allowVideo) {
      var tile = document.createElement("div");
      tile.className = "sb-mem-tile";
      if (allowVideo && item.mediaType === "video") {
        tile.classList.toggle("is-rotated-tile", Number(item.rotate) === -90);
        var v = createLoopingVideoEl(item);
        v.muted = true;
        v.defaultMuted = true;
        v.volume = 0;
        tile.appendChild(v);
        if (finState.isSlideVisible && finState.hasBlasted && !prefersReducedMotion()) {
          v.play().catch(function () { });
        }
      } else {
        var src = item.mediaType === "video" ? "media/storybook/book-page1.jpg" : item.image;
        var img = document.createElement("img");
        img.src = src;
        img.alt = "";
        img.loading = "eager";
        img.decoding = "async";
        tile.appendChild(img);
      }
      return tile;
    }

    function renderMarqueeTrack(trackEl, halfItems, allowVideosInClone) {
      if (!trackEl || !halfItems.length) return;
      trackEl.innerHTML = "";
      // Render Pass 1 (with live muted videos) + Pass 2 (photo loop mirror so CSS -50% wrap is seamless & decoder-light)
      for (var p = 0; p < 2; p++) {
        for (var i = 0; i < halfItems.length; i++) {
          trackEl.appendChild(createMarqueeTile(halfItems[i], p === 0 || allowVideosInClone));
        }
      }
    }

    function syncBackdropPlayback() {
      if (!backdropEl || backdropEl.hidden) return;
      var vids = backdropEl.querySelectorAll("video");
      var shouldRun = finState.hasBlasted && finState.isSlideVisible && !prefersReducedMotion();
      for (var i = 0; i < vids.length; i++) {
        if (shouldRun) {
          vids[i].play().catch(function () { });
        } else {
          vids[i].pause();
        }
      }
    }

    function startMemoryBackdrop() {
      if (!backdropEl) return;
      var lanes = buildSoloShowcaseLists();
      renderMarqueeTrack(trackTopEl, lanes.topHalf, false);
      renderMarqueeTrack(trackBottomEl, lanes.botHalf, false);
      backdropEl.hidden = false;
      void backdropEl.offsetWidth;
      backdropEl.classList.add("is-active");
      syncBackdropPlayback();
    }

    function stopMemoryBackdrop() {
      if (!backdropEl) return;
      backdropEl.classList.remove("is-active");
      var vids = backdropEl.querySelectorAll("video");
      for (var v = 0; v < vids.length; v++) {
        vids[v].pause();
        vids[v].removeAttribute("src");
      }
      if (trackTopEl) trackTopEl.innerHTML = "";
      if (trackBottomEl) trackBottomEl.innerHTML = "";
      backdropEl.hidden = true;
    }

    function igniteSlide7Blast() {
      var recipient = getRecipient();
      finState.isTransitioning = false;
      finState.hasBlasted = true;
      finState.isSlideVisible = true;
      slide7El.classList.add("is-celebrated");
      document.documentElement.setAttribute("data-stage", "celebrated");
      syncTitles();

      if (finaleBannerEl) {
        finaleBannerEl.hidden = false;
        void finaleBannerEl.offsetWidth;
        finaleBannerEl.classList.add("is-shown");
      }

      startMemoryBackdrop();

      if (window.__wishStorybookFinale && typeof window.__wishStorybookFinale.triggerBigBlast === "function") {
        window.__wishStorybookFinale.triggerBigBlast(recipient);
      }

      if (window.WishEffects) {
        if (typeof window.WishEffects.launchCelebration === "function") {
          window.WishEffects.launchCelebration();
        }
        if (!prefersReducedMotion() && typeof window.WishEffects.spawnConfettiBurst === "function") {
          window.setTimeout(function () {
            var w = window.innerWidth;
            var h = window.innerHeight;
            window.WishEffects.spawnConfettiBurst(w * 0.22, h * 0.56, 48);
            window.WishEffects.spawnConfettiBurst(w * 0.78, h * 0.56, 48);
          }, 420);
        }
      }

      resumeSiteBgmAfterBlast();
    }

    function runBlackoutRocketAndReveal(onFirstBoom) {
      if (!rocketCanvas || !blackoutEl) {
        if (typeof onFirstBoom === "function") onFirstBoom();
        return;
      }
      var rctx = rocketCanvas.getContext("2d");
      if (!rctx) {
        if (typeof onFirstBoom === "function") onFirstBoom();
        return;
      }

      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = window.innerWidth || 1280;
      var h = window.innerHeight || 720;
      rocketCanvas.width = Math.floor(w * dpr);
      rocketCanvas.height = Math.floor(h * dpr);
      rctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var cx = w * 0.5;
      var apexY = h * 0.42;
      var startY = h + 18;
      var CLIMB_MS = 620;
      var FLASH_MS = 520;
      var tailSparks = [];
      var burstRays = [];
      var boomFired = false;

      for (var b = 0; b < 54; b++) {
        var ang = (b / 54) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        var spd = 220 + Math.random() * 680;
        burstRays.push({
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 2 + Math.random() * 2.5,
          color: b % 4 === 0 ? "#ffffff" : (b % 3 === 0 ? "#ffeaa6" : "#ffd88a")
        });
      }

      if (window.WishAudio && typeof window.WishAudio.playRocketAscent === "function") {
        window.WishAudio.playRocketAscent();
      }

      var animStart = performance.now();

      function tickRocket(now) {
        var elapsed = now - animStart;
        rctx.clearRect(0, 0, w, h);

        if (elapsed < CLIMB_MS) {
          // 1. Single golden firework rocket climbing upward across pitch-black darkness
          var cp = elapsed / CLIMB_MS;
          var easeClimb = 1 - Math.pow(1 - cp, 2.2);
          var curY = startY + (apexY - startY) * easeClimb;
          var curX = cx + Math.sin(cp * 12) * 5;

          tailSparks.push({
            x: curX + (Math.random() - 0.5) * 4,
            y: curY + 6,
            vx: (Math.random() - 0.5) * 45,
            vy: 60 + Math.random() * 90,
            life: 1
          });

          for (var ts = tailSparks.length - 1; ts >= 0; ts--) {
            var sp = tailSparks[ts];
            sp.x += sp.vx * 0.016;
            sp.y += sp.vy * 0.016;
            sp.life -= 0.055;
            if (sp.life <= 0) {
              tailSparks.splice(ts, 1);
              continue;
            }
            rctx.globalAlpha = sp.life;
            rctx.fillStyle = sp.life > 0.55 ? "#fff6d8" : "#ffba4c";
            rctx.beginPath();
            rctx.arc(sp.x, sp.y, 1.5 + sp.life * 2.0, 0, Math.PI * 2);
            rctx.fill();
          }

          rctx.globalAlpha = 1;
          var headGlow = rctx.createRadialGradient(curX, curY, 1, curX, curY, 26);
          headGlow.addColorStop(0, "rgba(255, 255, 248, 1)");
          headGlow.addColorStop(0.35, "rgba(255, 216, 130, 0.92)");
          headGlow.addColorStop(1, "rgba(255, 165, 62, 0)");
          rctx.fillStyle = headGlow;
          rctx.beginPath();
          rctx.arc(curX, curY, 26, 0, Math.PI * 2);
          rctx.fill();

          finState.rocketRafId = window.requestAnimationFrame(tickRocket);
          return;
        }

        // 2. First Firework Detonation: Sound BOOM + Radial Light Illuminates Slide 7 + Song Unmutes!
        if (!boomFired) {
          boomFired = true;
          blackoutEl.classList.remove("is-blackout");
          blackoutEl.classList.add("is-illuminating");
          if (window.WishAudio && typeof window.WishAudio.playFireworkBlast === "function") {
            window.WishAudio.playFireworkBlast();
          }
          if (typeof onFirstBoom === "function") {
            onFirstBoom();
          }
        }

        var flashElapsed = elapsed - CLIMB_MS;
        var fp = Math.min(1, flashElapsed / FLASH_MS);
        var expandEase = 1 - Math.pow(1 - fp, 2.6);
        var maxDist = Math.hypot(w, h) * 0.95;
        var holeRadius = Math.max(12, maxDist * expandEase);

        // Draw black darkness overlay punched cleanly open from (cx, apexY) by the expanding golden firework light
        rctx.save();
        rctx.fillStyle = "#000000";
        rctx.fillRect(0, 0, w, h);

        rctx.globalCompositeOperation = "destination-out";
        var punch = rctx.createRadialGradient(cx, apexY, holeRadius * 0.25, cx, apexY, holeRadius);
        punch.addColorStop(0, "rgba(0, 0, 0, 1)");
        punch.addColorStop(0.68, "rgba(0, 0, 0, 0.88)");
        punch.addColorStop(1, "rgba(0, 0, 0, 0)");
        rctx.fillStyle = punch;
        rctx.beginPath();
        rctx.arc(cx, apexY, holeRadius, 0, Math.PI * 2);
        rctx.fill();
        rctx.restore();

        // Warm golden illumination bloom & flying first-blast sparks on the expanding light edge
        var flashAlpha = Math.max(0, 1 - fp * 1.12);
        if (flashAlpha > 0.01) {
          var corona = rctx.createRadialGradient(cx, apexY, holeRadius * 0.12, cx, apexY, holeRadius * 1.15);
          corona.addColorStop(0, "rgba(255, 248, 224, " + (flashAlpha * 0.65).toFixed(2) + ")");
          corona.addColorStop(0.45, "rgba(255, 206, 110, " + (flashAlpha * 0.42).toFixed(2) + ")");
          corona.addColorStop(1, "rgba(255, 160, 52, 0)");
          rctx.fillStyle = corona;
          rctx.beginPath();
          rctx.arc(cx, apexY, holeRadius * 1.15, 0, Math.PI * 2);
          rctx.fill();

          var dtSec = flashElapsed * 0.001;
          for (var r = 0; r < burstRays.length; r++) {
            var ray = burstRays[r];
            var rx = cx + ray.vx * dtSec;
            var ry = apexY + ray.vy * dtSec + 90 * dtSec * dtSec;
            rctx.globalAlpha = flashAlpha;
            rctx.fillStyle = ray.color;
            rctx.beginPath();
            rctx.arc(rx, ry, ray.r, 0, Math.PI * 2);
            rctx.fill();
          }
          rctx.globalAlpha = 1;
        }

        if (fp < 1) {
          finState.rocketRafId = window.requestAnimationFrame(tickRocket);
        } else {
          rctx.clearRect(0, 0, w, h);
          blackoutEl.hidden = true;
          blackoutEl.classList.remove("is-illuminating", "is-releasing");
          document.documentElement.classList.remove("is-finale-transitioning");
          finState.rocketRafId = 0;
        }
      }

      finState.rocketRafId = window.requestAnimationFrame(tickRocket);
    }

    function triggerSequence() {
      if (finState.hasTriggered || finState.isTransitioning) return;
      finState.hasTriggered = true;
      finState.isTransitioning = true;
      clearTimers();
      syncTitles();

      if (!blackoutEl || prefersReducedMotion()) {
        fadeOutSiteBgmForBlackout();
        if (typeof slide7El.scrollIntoView === "function") {
          slide7El.scrollIntoView({ behavior: "instant", block: "start" });
        }
        later(igniteSlide7Blast, prefersReducedMotion() ? 250 : 1200);
        return;
      }

      document.documentElement.classList.add("is-finale-transitioning");
      blackoutEl.hidden = false;
      blackoutEl.classList.remove("is-blackout", "is-illuminating", "is-releasing");
      if (rocketCanvas) {
        var cctx = rocketCanvas.getContext("2d");
        if (cctx) cctx.clearRect(0, 0, rocketCanvas.width, rocketCanvas.height);
      }
      void blackoutEl.offsetWidth;

      // Phase 1: Soft fade to deep black (0.62s) + smooth BGM fade-out
      blackoutEl.classList.add("is-blackout");
      fadeOutSiteBgmForBlackout();

      // Phase 2: Position Slide 7 silently underneath dark screen & launch rising rocket in pitch darkness
      later(function () {
        document.documentElement.setAttribute("data-stage", "celebrated");
        if (typeof slide7El.scrollIntoView === "function") {
          slide7El.scrollIntoView({ behavior: "instant", block: "start" });
        }
      }, 640);

      later(function () {
        runBlackoutRocketAndReveal(igniteSlide7Blast);
      }, 820);
    }

    function resetFinale() {
      clearTimers();
      finState.hasTriggered = false;
      finState.isTransitioning = false;
      finState.hasBlasted = false;
      sbVisitedOnScreen = false;
      storybookHoldUntil = 0;
      if (settleCheckTimer) {
        window.clearTimeout(settleCheckTimer);
        settleCheckTimer = 0;
      }
      slide7El.classList.remove("is-celebrated");
      document.documentElement.classList.remove("is-finale-transitioning");
      document.documentElement.setAttribute("data-stage", "lit");
      if (rocketCanvas) {
        var cctx = rocketCanvas.getContext("2d");
        if (cctx) cctx.clearRect(0, 0, rocketCanvas.width, rocketCanvas.height);
      }
      if (blackoutEl) {
        blackoutEl.hidden = true;
        blackoutEl.classList.remove("is-blackout", "is-illuminating", "is-releasing");
      }
      stopMemoryBackdrop();
      if (finaleBannerEl) {
        finaleBannerEl.classList.remove("is-shown");
        finaleBannerEl.hidden = true;
      }
      if (window.__wishStorybookFinale && typeof window.__wishStorybookFinale.resetFinale === "function") {
        window.__wishStorybookFinale.resetFinale();
      }
      state.blackoutSilenceActive = false;
      if (state.blackoutAudioFadeRaf) {
        window.cancelAnimationFrame(state.blackoutAudioFadeRaf);
        state.blackoutAudioFadeRaf = 0;
      }
      if (siteBgmAudioEl) {
        siteBgmAudioEl.muted = false;
      }
    }

    function checkShouldTrigger() {
      if (finState.hasTriggered || finState.isTransitioning) return;
      if (document.documentElement.classList.contains("is-hero-veiled")) {
        return;
      }
      var curY = window.scrollY || 0;
      var blockedByHardStop = enforceStorybookHardStop(curY);
      prevScrollY = curY;
      if (blockedByHardStop || Date.now() < storybookHoldUntil) {
        return;
      }
      var rect = slide7El.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      // Require Slide 7 to fill >= 58% of the viewport so peeking at the bottom edge of Slide 6 never misfires
      if (rect.top <= vh * 0.42 && rect.bottom >= vh * 0.52 && curY > 180) {
        triggerSequence();
      }
    }

    function scheduleSettledTriggerCheck() {
      if (finState.hasTriggered || finState.isTransitioning) return;
      var curY = window.scrollY || 0;
      var blockedByHardStop = enforceStorybookHardStop(curY);
      prevScrollY = curY;
      if (blockedByHardStop || Date.now() < storybookHoldUntil) {
        return;
      }
      if (settleCheckTimer) {
        window.clearTimeout(settleCheckTimer);
      }
      settleCheckTimer = window.setTimeout(function () {
        settleCheckTimer = 0;
        checkShouldTrigger();
      }, 140);
    }

    if ("IntersectionObserver" in window) {
      var obs7 = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].target === slide7El) {
              finState.isSlideVisible = entries[i].isIntersecting;
              syncBackdropPlayback();
              if (entries[i].isIntersecting && entries[i].intersectionRatio >= 0.58) {
                checkShouldTrigger();
              }
            }
          }
        },
        { threshold: [0.15, 0.58, 0.85] }
      );
      obs7.observe(slide7El);
    }

    window.addEventListener("scroll", scheduleSettledTriggerCheck, { passive: true });
    populateFinaleStars();
    syncTitles();

    window.WishFinaleSlide = {
      trigger: triggerSequence,
      checkTrigger: checkShouldTrigger,
      reset: resetFinale,
      refresh: syncTitles,
      getState: function () {
        return {
          hasTriggered: finState.hasTriggered,
          isTransitioning: finState.isTransitioning,
          hasBlasted: finState.hasBlasted,
          isSlideVisible: finState.isSlideVisible
        };
      }
    };
  })();

  function bindEvents() {
    var thumbBtns = document.querySelectorAll("[data-script-goto]");
    for (var tb = 0; tb < thumbBtns.length; tb++) {
      thumbBtns[tb].addEventListener("click", function (e) {
        var idx = Number(e.currentTarget.getAttribute("data-script-goto"));
        if (state.scrollToScriptMoment) {
          state.scrollToScriptMoment(idx);
        } else {
          setActiveScriptMoment(idx);
        }
      });
    }

    var scriptCards = document.querySelectorAll("[data-script-index]");
    for (var sc = 0; sc < scriptCards.length; sc++) {
      scriptCards[sc].addEventListener("click", function (e) {
        var cardIdx = Number(e.currentTarget.getAttribute("data-script-index"));
        if (cardIdx !== state.activeScriptMoment) {
          if (state.scrollToScriptMoment) {
            state.scrollToScriptMoment(cardIdx);
          } else {
            setActiveScriptMoment(cardIdx);
          }
        }
      });
    }

    if (scriptPhotoStageEl) {
      scriptPhotoStageEl.addEventListener("pointermove", function (e) {
        if (!scriptPhotoDeckEl) return;
        var rect = scriptPhotoStageEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var nx = (e.clientX - rect.left) / rect.width - 0.5;
        var ny = (e.clientY - rect.top) / rect.height - 0.5;
        scriptPhotoDeckEl.style.transform =
          "rotateY(" + (nx * 6).toFixed(2) + "deg) rotateX(" + (-ny * 5).toFixed(2) + "deg)";
      }, { passive: true });

      scriptPhotoStageEl.addEventListener("pointerleave", function () {
        if (scriptPhotoDeckEl) {
          scriptPhotoDeckEl.style.transform = "";
        }
      });
    }

    var activeFamilyLbIndex = 0;

    function openFamilyLightbox(idx) {
      var list = (state.memories && state.memories.letters) || DEFAULT_MEMORIES.letters;
      if (!list || !list.length || !familyLightboxEl || !familyLbImgEl) return;
      activeFamilyLbIndex = ((Number(idx) % list.length) + list.length) % list.length;
      var item = list[activeFamilyLbIndex];
      if (!item || !item.image) return;
      familyLbImgEl.src = item.image;
      familyLbImgEl.alt = item.caption || "Family memory";
      if (familyLbCaptionEl) {
        familyLbCaptionEl.textContent = item.caption || "";
      }
      familyLightboxEl.hidden = false;
    }

    function closeFamilyLightbox() {
      if (familyLightboxEl) {
        familyLightboxEl.hidden = true;
      }
    }

    var familyTriggers = document.querySelectorAll("[data-family-lightbox]");
    for (var ft = 0; ft < familyTriggers.length; ft++) {
      familyTriggers[ft].addEventListener("click", function (e) {
        openFamilyLightbox(e.currentTarget.getAttribute("data-family-lightbox"));
      });
      familyTriggers[ft].addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFamilyLightbox(e.currentTarget.getAttribute("data-family-lightbox"));
        }
      });
    }

    if (familyLbCloseBtn) familyLbCloseBtn.addEventListener("click", closeFamilyLightbox);
    if (familyLightboxBackdropEl) familyLightboxBackdropEl.addEventListener("click", closeFamilyLightbox);
    if (familyLbPrevBtn) {
      familyLbPrevBtn.addEventListener("click", function () {
        openFamilyLightbox(activeFamilyLbIndex - 1);
      });
    }
    if (familyLbNextBtn) {
      familyLbNextBtn.addEventListener("click", function () {
        openFamilyLightbox(activeFamilyLbIndex + 1);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!familyLightboxEl || familyLightboxEl.hidden) return;
      if (e.key === "Escape") closeFamilyLightbox();
      else if (e.key === "ArrowLeft") openFamilyLightbox(activeFamilyLbIndex - 1);
      else if (e.key === "ArrowRight") openFamilyLightbox(activeFamilyLbIndex + 1);
    });

    function toggleFriendsSound(forceUnlock) {
      state.friendSoundUnlocked = forceUnlock ? true : !state.friendSoundUnlocked;
      state.friendNeedsGesture = false;
      var activeVid = friendVideoMap[state.activeFriendIndex];
      if (activeVid) {
        activeVid.muted = !state.friendSoundUnlocked;
        if (state.friendSoundUnlocked && !state.friendUserPaused) {
          if (activeVid.ended) activeVid.currentTime = 0;
          activeVid.play().catch(function () {
            activeVid.muted = true;
            state.friendNeedsGesture = true;
            syncFriendsAudioUI();
          });
        }
      }
      syncFriendsAudioUI();
    }

    if (friendsSoundBtn) {
      friendsSoundBtn.addEventListener("click", function () {
        toggleFriendsSound(false);
      });
    }

    if (friendsPauseBtn) {
      friendsPauseBtn.addEventListener("click", function () {
        var activeVid = friendVideoMap[state.activeFriendIndex];
        if (!activeVid) return;
        if (activeVid.ended && state.activeFriendIndex === getFriendCount() - 1) {
          state.friendUserPaused = false;
          setActiveFriendIndex(0, true);
          return;
        }
        if (activeVid.paused) {
          state.friendUserPaused = false;
          playFriendVideoWithAudio(activeVid, false);
        } else {
          state.friendUserPaused = true;
          activeVid.pause();
        }
        syncFriendsAudioUI();
      });
    }

    var friendQueueBtns = document.querySelectorAll("[data-friend-goto]");
    for (var fq = 0; fq < friendQueueBtns.length; fq++) {
      friendQueueBtns[fq].addEventListener("click", function (e) {
        var idx = Number(e.currentTarget.getAttribute("data-friend-goto"));
        state.friendSoundUnlocked = true;
        state.friendUserPaused = false;
        setActiveFriendIndex(idx, true);
      });
    }

    var friendCards = document.querySelectorAll("[data-friend-card]");
    for (var fc = 0; fc < friendCards.length; fc++) {
      friendCards[fc].addEventListener("click", function (e) {
        var idx = Number(e.currentTarget.getAttribute("data-friend-card"));
        if (idx !== state.activeFriendIndex) {
          state.friendSoundUnlocked = true;
          state.friendUserPaused = false;
          setActiveFriendIndex(idx, true);
        } else if (state.friendNeedsGesture || !state.friendSoundUnlocked) {
          toggleFriendsSound(true);
        } else if (friendsPauseBtn) {
          friendsPauseBtn.click();
        }
      });
    }

    if (friendsReelDeckEl) {
      var friendSwipeX = null;
      friendsReelDeckEl.addEventListener("pointerdown", function (e) {
        friendSwipeX = e.clientX;
      }, { passive: true });
      friendsReelDeckEl.addEventListener("pointerup", function (e) {
        if (friendSwipeX === null) return;
        var dx = e.clientX - friendSwipeX;
        friendSwipeX = null;
        if (Math.abs(dx) > 45) {
          state.friendSoundUnlocked = true;
          state.friendUserPaused = false;
          setActiveFriendIndex(state.activeFriendIndex + (dx < 0 ? 1 : -1), true);
        }
      }, { passive: true });
    }

    if (goldenSlideAudioEl) {
      goldenSlideAudioEl.addEventListener("timeupdate", function () {
        if (!activeGoldenTrackBounds.bounded) return;
        var bStart = activeGoldenTrackBounds.start || 0;
        var bEnd = bStart + (activeGoldenTrackBounds.duration || 120);
        if (goldenSlideAudioEl.currentTime >= bEnd || goldenSlideAudioEl.currentTime < bStart - 0.35) {
          goldenSlideAudioEl.currentTime = bStart;
        }
      });
      goldenSlideAudioEl.addEventListener("play", function () {
        updateGoldenMusicUI(true);
      });
      goldenSlideAudioEl.addEventListener("pause", function () {
        updateGoldenMusicUI(false);
      });
      goldenSlideAudioEl.addEventListener("canplay", function () {
        if (state.isOnGoldenSlide && goldenSlideAudioEl.paused && !state.goldenMusicPausedByUser && window.WishAudio.isSoundEnabled()) {
          startGoldenMusicIfAllowed();
        }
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
        if (!window.WishAudio.isSoundEnabled()) {
          window.WishAudio.setSoundEnabled(true);
        }
        syncGoldenMusicSource();
        goldenSlideAudioEl.muted = false;
        goldenSlideAudioEl.volume = 1;
        goldenSlideAudioEl.play().then(function () {
          updateGoldenMusicUI(true);
        }).catch(function () { });
      });
    }

    if (welcomeScrollCueEl) {
      welcomeScrollCueEl.addEventListener("click", function () {
        if (siteBgmAudioEl && siteBgmAudioEl.paused && window.WishAudio.isSoundEnabled()) {
          tryStartSiteBgm();
        }
      });
    }

    // Link website-wide DILRUBA_DILNASHEEN music directly to the NISHALLUUUU text loading starting point
    if (siteBgmAudioEl) {
      document.addEventListener("play", syncSiteBgmDucking, true);
      document.addEventListener("playing", syncSiteBgmDucking, true);
      document.addEventListener("loadeddata", syncSiteBgmDucking, true);
      document.addEventListener("pause", syncSiteBgmDucking, true);
      document.addEventListener("ended", syncSiteBgmDucking, true);
      document.addEventListener("volumechange", syncSiteBgmDucking, true);

      window.addEventListener("wishwell:chime-start", function (ev) {
        var dur = (ev && ev.detail && Number(ev.detail.durationMs)) || 4100;
        state.melodyDuckUntil = Math.max(state.melodyDuckUntil || 0, Date.now() + dur);
        syncSiteBgmDucking();
        if (state.melodyDuckTimer) {
          window.clearTimeout(state.melodyDuckTimer);
        }
        state.melodyDuckTimer = window.setTimeout(function () {
          state.melodyDuckTimer = 0;
          syncSiteBgmDucking();
        }, dur + 80);
      });

      var heroAnimAudioFired = false;
      if (slowmoHeroTitleEl) {
        slowmoHeroTitleEl.addEventListener("animationstart", function () {
          if (heroAnimAudioFired || (window.WishHeroMist && window.WishHeroMist.isActive())) return;
          heroAnimAudioFired = true;
          tryStartSiteBgm();
        });
      }

      var lastBgmScrollAttempt = 0;
      function tryStartSiteBgmOnScroll() {
        if (window.WishHeroMist && window.WishHeroMist.isActive()) return;
        if (!siteBgmAudioEl.paused && !siteBgmAudioEl.muted) {
          window.removeEventListener("scroll", tryStartSiteBgmOnScroll);
          window.removeEventListener("wheel", tryStartSiteBgmOnScroll);
          return;
        }
        var now = Date.now();
        if (now - lastBgmScrollAttempt < 240) return;
        lastBgmScrollAttempt = now;
        if (window.WishAudio.isSoundEnabled()) {
          tryStartSiteBgm();
        }
      }

      siteBgmAudioEl.addEventListener("canplay", function () { tryStartSiteBgm(false); });
      siteBgmAudioEl.addEventListener("loadeddata", function () { tryStartSiteBgm(false); });
      siteBgmAudioEl.addEventListener("playing", syncSiteBgmDucking);
      window.addEventListener("load", function () { tryStartSiteBgm(false); });
      window.addEventListener("pageshow", function () { tryStartSiteBgm(false); });
      window.addEventListener("scroll", tryStartSiteBgmOnScroll, { passive: true });
      window.addEventListener("wheel", tryStartSiteBgmOnScroll, { passive: true });

      tryStartSiteBgm(false);
    }
  }

  /* Initialization */
  function init() {
    hydrateFromConfig();
    window.WishEffects.populateStars(ambientStarsEl, 64);
    applyThemeAndPersonalization();
    renderMemories();
    if (window.WishGoldenReel) {
      window.WishGoldenReel.init();
    }
    if (window.WishStorybook) {
      window.WishStorybook.init({
        getMemories: function () {
          return (state.memories && state.memories.storybook) || DEFAULT_MEMORIES.storybook;
        },
        getRecipient: function () {
          return state.recipient;
        }
      });
    }
    setActiveScriptMoment(0);
    setActiveFriendIndex(0, false);
    initScrollChoreography();
    bindEvents();

    if (window.WishHeroMist && window.WishHeroMist.isActive()) {
      window.WishHeroMist.configure({
        onUnlockAudio: function () {
          window.WishAudio.setSoundEnabled(true);
          tryStartSiteBgm(true);
        },
        onMidReveal: function () {
          renderSlowMoTitle(true);
        },
        onComplete: function () {
          syncSiteBgmDucking();
        }
      });
    } else {
      renderSlowMoTitle(true);
    }
  }

  init();
})();
