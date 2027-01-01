/*
 * Slip-N-Slide Records — "Home of the Hits" Cinematic 3D Label World Engine
 * Zero-black-frame living video transitions (desktop & mobile),
 * WebGL2 wooden-hanger clothing rack, 3D perspective vinyl crate with mid-lift handoff,
 * horizontal drag-to-pan on mobile portrait, and unboxed lower-left editorial captions.
 */
(function () {
  const DATA = window.SNS_DATA;

  const stage = document.getElementById("stage");
  const frame = document.getElementById("frame");
  const plate = document.getElementById("plate");
  const worldLayer = document.getElementById("world-layer");
  const wardrobeCanvas = document.getElementById("wardrobe-canvas");
  const wardrobeInspect = document.getElementById("wardrobe-inspect");
  const hookMarker = document.getElementById("hook-marker");

  const backBtn = document.getElementById("back-btn");
  const roomsBtn = document.getElementById("rooms-btn");
  const viewAllBtn = document.getElementById("view-all-btn");
  const monogramBtn = document.getElementById("monogram-btn");
  const soundBtn = document.getElementById("sound-btn");
  const lobbyPicker = document.getElementById("lobby-picker");
  const hintEl = document.getElementById("hint");

  const capEl = document.getElementById("caption");
  const capEyebrow = document.getElementById("cap-eyebrow");
  const capTitle = document.getElementById("cap-title");
  const capNote = document.getElementById("cap-note");
  const capLinks = document.getElementById("cap-links");

  const drawer = document.getElementById("collection-drawer");
  const drawerGrid = document.getElementById("drawer-grid");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");

  const roomDialog = document.getElementById("room-dialog");
  const roomDialogList = document.getElementById("room-dialog-list");
  const closeDialogBtn = document.getElementById("close-dialog-btn");
  const cameraEl = document.getElementById("camera");
  const replayIntroBtn = document.getElementById("replay-intro-btn");
  const introOverlay = document.getElementById("intro-overlay");
  const introVideo = document.getElementById("intro-video");
  const skipIntroBtn = document.getElementById("skip-intro-btn");
  const introCaption = document.getElementById("intro-caption");
  const introEyebrow = document.getElementById("intro-eyebrow");
  const introTitle = document.getElementById("intro-title");
  const introNote = document.getElementById("intro-note");
  const introProgressBar = document.getElementById("intro-progress-bar");
  const transitionLayer = document.getElementById("transition-layer");
  const skipTransBtn = document.getElementById("skip-trans-btn");

  const miamiSwitch = document.getElementById("miami-switch");
  const miamiMapStage = document.getElementById("miami-map-stage");
  const miamiPin = document.getElementById("miami-pin");
  const miamiHudArea = document.getElementById("miami-hud-area");
  const miamiHudName = document.getElementById("miami-hud-name");
  const miamiHudCoords = document.getElementById("miami-hud-coords");
  const celebrateCanvas = document.getElementById("celebrate-canvas");
  const tabApparel = document.getElementById("tab-apparel");
  const tabHats = document.getElementById("tab-hats");

  // Only Ocean Drive -> HQ Lobby uses a filmed entrance video (Ted opens from inside).
  // Every Lobby door uses a true spatial Steadicam focal zoom into its real physical doorway (no spawning doors).
  // Every solo artist transition uses the GTA V-style Miami-Dade aerial switch.
  const TRANSITIONS = {
    "ocean-drive->lobby": "assets/video/trans-enter-hq.mp4?v=31"
  };

  const INTRO_BEATS = [
    {
      start: 0,
      eyebrow: "OCEAN DRIVE · MIAMI BEACH · EST. 1994",
      title: "Slip-N-Slide Records",
      note: "From 1994 trunks on the Turnpike to Ocean Drive — welcome to the Home of the Hits."
    },
    {
      start: 5.2,
      eyebrow: "FOUNDER TED LUCAS",
      title: "Step Into Headquarters",
      note: "Ted arrives at Slip-N-Slide HQ and welcomes you inside three decades of Miami music."
    }
  ];

  /* -------------------- Vinyl 30-Second Preview Audio (Deezer JSONP) -------------------- */
  let vinylAudio = null;
  let vinylAudioPlaying = false;
  const previewCache = {};

  /* -------------------- Optional Warm Miami Dusk Ambient Sound -------------------- */
  let ambientCtx = null;
  let ambientGain = null;
  let ambientEnabled = false;

  function duckAmbient(ducked) {
    if (!ambientCtx || !ambientGain || !ambientEnabled) return;
    const now = ambientCtx.currentTime;
    ambientGain.gain.cancelScheduledValues(now);
    ambientGain.gain.linearRampToValueAtTime(ducked ? 0.004 : 0.032, now + 0.35);
  }

  function startAmbientSound() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ambientCtx) {
        ambientCtx = new AC();
        const master = ambientCtx.createGain();
        master.gain.value = 0.0001;
        const filter = ambientCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 460;
        filter.connect(master);
        master.connect(ambientCtx.destination);
        // Warm Maj9 lounge chord (C3, G3, B3, D4, E4)
        [130.81, 196.0, 246.94, 293.66, 329.63].forEach((freq, i) => {
          const osc = ambientCtx.createOscillator();
          const g = ambientCtx.createGain();
          osc.type = i % 2 === 0 ? "sine" : "triangle";
          osc.frequency.value = freq;
          g.gain.value = i === 0 ? 0.35 : 0.16;
          osc.connect(g);
          g.connect(filter);
          osc.start();
        });
        ambientGain = master;
      }
      if (ambientCtx.state === "suspended") ambientCtx.resume();
      ambientEnabled = true;
      const target = vinylAudioPlaying ? 0.004 : 0.032;
      ambientGain.gain.linearRampToValueAtTime(target, ambientCtx.currentTime + 0.6);
      if (soundBtn) {
        soundBtn.textContent = "Sound: On";
        soundBtn.setAttribute("aria-pressed", "true");
      }
    } catch (e) {}
  }

  function stopAmbientSound() {
    ambientEnabled = false;
    if (ambientCtx && ambientGain) {
      try {
        ambientGain.gain.linearRampToValueAtTime(0.0001, ambientCtx.currentTime + 0.35);
      } catch (e) {}
    }
    if (soundBtn) {
      soundBtn.textContent = "Sound: Off";
      soundBtn.setAttribute("aria-pressed", "false");
    }
  }

  function toggleAmbientSound() {
    if (ambientEnabled) stopAmbientSound();
    else startAmbientSound();
  }
  if (soundBtn) soundBtn.addEventListener("click", toggleAmbientSound);

  function stopVinylAudio() {
    if (vinylAudio) {
      try { vinylAudio.pause(); } catch (e) {}
      vinylAudio = null;
    }
    vinylAudioPlaying = false;
    duckAmbient(false);
  }

  function fetchPreviewUrl(query) {
    if (!query) return Promise.resolve(null);
    if (previewCache[query] !== undefined) return Promise.resolve(previewCache[query]);
    return new Promise((resolve) => {
      const cb = "snsDzCb_" + Math.random().toString(36).slice(2, 9);
      const timer = setTimeout(() => {
        delete window[cb];
        previewCache[query] = null;
        resolve(null);
      }, 4500);
      window[cb] = function (res) {
        clearTimeout(timer);
        delete window[cb];
        const url = res && res.data && res.data[0] && res.data[0].preview ? res.data[0].preview : null;
        previewCache[query] = url;
        resolve(url);
      };
      const s = document.createElement("script");
      s.src = "https://api.deezer.com/search?q=" + encodeURIComponent(query) + "&limit=1&output=jsonp&callback=" + cb;
      s.onerror = () => {
        clearTimeout(timer);
        delete window[cb];
        previewCache[query] = null;
        resolve(null);
      };
      document.head.appendChild(s);
      setTimeout(() => s.remove(), 5000);
    });
  }

  function playAlbumPreview(album, onStateChange) {
    stopVinylAudio();
    fetchPreviewUrl(album.previewQuery).then((url) => {
      if (!url || state.scene !== "vinyl-shop") return;
      const a = new Audio(url);
      a.volume = 0.72;
      vinylAudio = a;
      a.addEventListener("ended", () => {
        vinylAudioPlaying = false;
        if (onStateChange) onStateChange(false);
      });
      const p = a.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          vinylAudioPlaying = true;
          if (onStateChange) onStateChange(true);
        }).catch(() => {
          vinylAudioPlaying = false;
          if (onStateChange) onStateChange(false);
        });
      }
    });
  }

  /* -------------------- Legacy Hall 30M+ Golden Firework & Sparkle Celebration -------------------- */
  function triggerCelebration() {
    if (!celebrateCanvas) return;
    celebrateCanvas.hidden = false;
    const cw = celebrateCanvas.width = frame.clientWidth || 1280;
    const ch = celebrateCanvas.height = frame.clientHeight || 720;
    const ctx = celebrateCanvas.getContext("2d");
    if (!ctx) return;

    const particles = [];
    const bursts = [
      { x: cw * 0.50, y: ch * 0.36, count: 55 },
      { x: cw * 0.36, y: ch * 0.30, count: 35 },
      { x: cw * 0.64, y: ch * 0.30, count: 35 }
    ];
    const palette = ["#f6e1b4", "#e6c28b", "#f08a6c", "#ffffff", "#ffd98a"];
    bursts.forEach((b) => {
      for (let i = 0; i < b.count; i++) {
        const ang = (Math.PI * 2 * i) / b.count + (Math.random() - 0.5) * 0.3;
        const spd = 1.6 + Math.random() * 5.2;
        particles.push({
          x: b.x, y: b.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.2,
          life: 1,
          decay: 0.011 + Math.random() * 0.014,
          r: 1.5 + Math.random() * 2.8,
          col: palette[i % palette.length]
        });
      }
    });

    function tick() {
      ctx.clearRect(0, 0, cw, ch);
      let alive = 0;
      for (const p of particles) {
        if (p.life <= 0) continue;
        alive++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.065;
        p.vx *= 0.985;
        p.life -= p.decay;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (alive > 0 && state.scene === "legacy-hall") {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, cw, ch);
        celebrateCanvas.hidden = true;
      }
    }
    requestAnimationFrame(tick);
  }

  /* -------------------- GTA V-Style Miami-Dade Aerial Switch -------------------- */
  let activeMiamiTimers = [];

  function cancelMiamiSwitch() {
    activeMiamiTimers.forEach((id) => clearTimeout(id));
    activeMiamiTimers = [];
    if (miamiSwitch) {
      miamiSwitch.classList.remove("is-open", "is-hud-out");
      miamiSwitch.hidden = true;
    }
    const bloom = document.getElementById("miami-bloom");
    if (bloom) {
      bloom.classList.remove("is-on", "is-out");
      bloom.hidden = true;
    }
  }

  function playMiamiSwitch(targetSceneId, opts) {
    const pin = DATA.artistMapCoords && DATA.artistMapCoords[targetSceneId];
    if (!pin || !miamiSwitch) {
      playCameraMove(targetSceneId, opts);
      return;
    }
    cancelAllTransitions();
    state.transitioning = true;
    state.prevScene = state.scene;
    state.transitionTarget = targetSceneId;
    stage.classList.add("is-transitioning");
    drawer.hidden = true;
    roomDialog.hidden = true;

    miamiHudArea.textContent = pin.area;
    miamiHudName.textContent = pin.name;
    miamiHudCoords.textContent = pin.coords;
    miamiPin.style.left = (pin.x * 100) + "%";
    miamiPin.style.top = (pin.y * 100) + "%";
    miamiMapStage.style.transformOrigin = (pin.x * 100) + "% " + (pin.y * 100) + "%";
    miamiMapStage.style.transition = "none";
    miamiMapStage.style.transform = "scale(1.0) translate3d(0,0,0)";
    miamiSwitch.classList.remove("is-hud-out");
    miamiSwitch.hidden = false;
    void miamiSwitch.offsetWidth;
    miamiSwitch.classList.add("is-open");

    const t1 = setTimeout(() => {
      miamiMapStage.style.transition = "transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)";
      miamiMapStage.style.transform = "scale(2.15) translate3d(0,0,0)";
      commitScene(targetSceneId, opts);
    }, 280);

    const tHud = setTimeout(() => {
      miamiSwitch.classList.add("is-hud-out");
    }, 900);

    const t2 = setTimeout(() => {
      let bloom = document.getElementById("miami-bloom");
      if (!bloom) {
        bloom = document.createElement("div");
        bloom.id = "miami-bloom";
        bloom.className = "miami-bloom";
        bloom.setAttribute("aria-hidden", "true");
        stage.appendChild(bloom);
      }
      bloom.hidden = false;
      bloom.classList.remove("is-out");
      bloom.classList.remove("is-on");
      void bloom.offsetWidth;
      bloom.classList.add("is-on");
      const tBloom = setTimeout(() => {
        // Map is fully covered by the bloom, so drop it with no translucent face over the city.
        miamiSwitch.classList.remove("is-open");
        miamiSwitch.hidden = true;
        miamiSwitch.classList.remove("is-hud-out");
        bloom.classList.add("is-out");
        const t3 = setTimeout(() => {
          bloom.classList.remove("is-on", "is-out");
          bloom.hidden = true;
          state.transitioning = false;
          state.transitionTarget = null;
          stage.classList.remove("is-transitioning");
        }, 200);
        activeMiamiTimers.push(t3);
      }, 150);
      activeMiamiTimers.push(tBloom);
    }, 1130);

    activeMiamiTimers.push(t1, tHud, t2);
  }

  const state = {
    scene: "ocean-drive",
    activeVideo: null,
    wardrobe: null,
    crate: null,
    merchImages: null,
    panX: 0,
    panY: 0,
    maxPanX: 0,
    zoom: 1,
    navToken: 0,
    hintShown: {},
    activeHotspot: null,
    transitioning: false,
    introActive: false,
    introBeatIdx: -1
  };

  function isMobile() {
    return window.innerWidth <= 760;
  }

  function isPortraitPhone() {
    return window.innerWidth <= 760 && window.innerHeight > window.innerWidth;
  }

  const portraitQuery = window.matchMedia("(max-width: 760px) and (orientation: portrait)");

  function usesMobilePortrait(sc) {
    return !!(sc && sc.mobilePortrait && isPortraitPhone());
  }

  function mediaFor(sc) {
    return usesMobilePortrait(sc) ? sc.mobilePortrait : sc;
  }

  function selectedHotspot(sc) {
    if (!sc || !state.activeHotspot) return null;
    if (sc.mobileTnt && state.activeHotspot === (sc.mobileTnt ? sc.mobileTnt.id : '')) return sc.mobileTnt;
    return (sc.hotspots || []).find((h) => h.id === state.activeHotspot) || null;
  }

  function layoutFrame() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const current = DATA.scenes[state.scene];
    const portraitAsset = usesMobilePortrait(current);
    const aspect = portraitAsset ? 9 / 16 : 16 / 9;
    let fw, fh;
    if (portraitAsset) {
      // Dedicated 9:16 arrival shot covers the phone.
      if (vw / vh >= aspect) {
        fw = vw;
        fh = vw / aspect;
      } else {
        fh = vh;
        fw = vh * aspect;
      }
      // On unusually tall phones, avoid cropping the marquee.
      if (fw > vw / 0.815) {
        fw = vw / 0.815;
        fh = fw / aspect;
      }
      state.fitPhone = fh < vh - 1;
    } else if (isPortraitPhone()) {
      // Other rooms on portrait phones: full-bleed cinematic crop, panned to the room's subject.
      fh = vh;
      fw = vh * aspect;
      state.fitPhone = false;
    } else if (vw / vh >= aspect) {
      fw = vw;
      fh = vw / aspect;
    } else {
      fh = vh;
      fw = vh * aspect;
    }
    frame.style.width = Math.round(fw) + "px";
    frame.style.height = Math.round(fh) + "px";
    document.documentElement.classList.toggle("is-portrait-phone", isPortraitPhone());
    const wideSel = selectedHotspot(DATA.scenes[state.scene]);
    const keepWide = isPortraitPhone() && ((state.scene === "all-artists" && state.activeHotspot === "grp-tnt") || (wideSel && wideSel.mobileWide));
    if (!keepWide) {
      document.documentElement.classList.remove("is-duo-phone");
      state.zoom = 1;
      state.panY = 0;
    }
    // Full-bleed portrait phone framing: zero black caption band, zero letterbox bars
    document.documentElement.classList.remove("is-fit-phone", "is-band-phone");
    if (isPortraitPhone() && fw < vw) {
      fw = vw;
      fh = fw / aspect;
      frame.style.width = Math.round(fw) + "px";
      frame.style.height = Math.round(fh) + "px";
    }
    state.maxPanX = Math.max(0, (fw - vw) / 2);
    state.panX = Math.max(-state.maxPanX, Math.min(state.maxPanX, state.panX));
    applyTransform();
    if (state.wardrobe) state.wardrobe.resize();
    if (state.crate) state.crate.resize();
    requestAnimationFrame(layoutMobileLabels);
  }

  /* Portrait phones: refit the plate above the caption band, keeping the current horizontal focus */
  let bandFocusX = null;
  function relayoutBand() {
    const before = frame.clientWidth || 1;
    const focus = 0.5 - state.panX / before;
    layoutFrame();
    const sc = DATA.scenes[state.scene];
    const selected = sc ? selectedHotspot(sc) : null;
    if (state.mobilePortrait && sc && sc.mobilePortrait) centerPlateX(sc.mobilePortrait.focus);
    else if (selected && typeof selected.mobileFocus === "number") focusMobileHotspot(selected);
    else centerPlateX(focus);
    updateEdgeHints();
  }

  /* Edge chevrons: show when a hotspot sits off-screen to the left or right */
  function updateEdgeHints() {
    const L = document.getElementById("edge-left");
    const R = document.getElementById("edge-right");
    if (!L || !R) return;
    let left = false, right = false;
    if (isPortraitPhone() && !document.getElementById("stage").classList.contains("is-transitioning")) {
      worldLayer.querySelectorAll(".sns-hotspot").forEach((el) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        if (cx < 40) left = true;
        if (cx > window.innerWidth - 40) right = true;
      });
    }
    L.hidden = !left;
    R.hidden = !right;
  }

  function panToNearestHidden(dir) {
    const vw = window.innerWidth;
    const fw = frame.clientWidth || 1;
    let best = null;
    worldLayer.querySelectorAll(".sns-hotspot").forEach((el) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const hidden = dir < 0 ? cx < 40 : cx > vw - 40;
      if (!hidden) return;
      const d = dir < 0 ? -cx : cx - vw;
      if (!best || d < best.d) best = { d, el };
    });
    if (!best) return;
    const fr = frame.getBoundingClientRect();
    const r = best.el.getBoundingClientRect();
    let normX = (r.left + r.width / 2 - fr.left) / fr.width;
    // If the nearest hidden hotspot sits close to the edge, look past it so the next one comes into view too.
    const cx0 = r.left + r.width / 2;
    if (cx0 > -vw * 0.25 && cx0 < vw * 1.25) {
      let far = null;
      worldLayer.querySelectorAll(".sns-hotspot").forEach((el) => {
        if (el === best.el) return;
        const q = el.getBoundingClientRect();
        const qx = q.left + q.width / 2;
        const beyond = dir < 0 ? qx < cx0 - 8 : qx > cx0 + 8;
        if (!beyond) return;
        const d = Math.abs(qx - cx0);
        if (!far || d < far.d) far = { d, q };
      });
      if (far) {
        const n2 = (far.q.left + far.q.width / 2 - fr.left) / fr.width;
        const mid = (normX + n2) / 2;
        const half = (vw / 2) / fr.width;
        if (Math.abs(normX - n2) / 2 < half - 40 / fr.width) normX = mid;
      }
    }
    centerPlateX(normX);
    setTimeout(updateEdgeHints, 720);
  }

  let edgeTimer = 0;
  function applyTransform() {
    // Any pan or zoom can move hotspots on or off screen, so refresh the edge chevrons once it settles.
    clearTimeout(edgeTimer);
    edgeTimer = setTimeout(updateEdgeHints, 760);
    frame.style.setProperty("--pan-x", state.panX.toFixed(1) + "px");
    frame.style.setProperty("--pan-y", state.panY.toFixed(1) + "px");
    frame.style.setProperty("--zoom", String(state.zoom));
    if (!isPortraitPhone() && state.scene === "all-artists") {
      requestAnimationFrame(layoutMobileLabels);
    }
  }

  function centerPlateX(normX) {
    const fw = frame.clientWidth || window.innerWidth;
    const desired = (0.5 - normX) * fw;
    state.panX = Math.max(-state.maxPanX, Math.min(state.maxPanX, desired));
    applyTransform();
  }

  function focusMobileHotspot(h) {
    const duo = isPortraitPhone() && state.scene === "all-artists" && h.id === "grp-tnt";
    const wide = isPortraitPhone() && h.mobileWide ? h.mobileWide : null;
    document.documentElement.classList.toggle("is-duo-phone", duo || !!wide);
    state.zoom = 1;
    state.panY = 0;
    if (wide) {
      // Pull back so the artist stays in frame together with the selected detail.
      const fw = frame.clientWidth;
      const s = wide.scale;
      state.zoom = s;
      state.panX = s * fw * (0.5 - wide.focus);
      // Center the pulled-back plate in the space above the caption band.
      const fh = frame.clientHeight;
      const capTop = capEl && capEl.offsetHeight ? capEl.getBoundingClientRect().top : window.innerHeight;
      state.panY = Math.max(0, (capTop - s * fh) / 2);
      applyTransform();
      return;
    }
    if (!duo) {
      centerPlateX(h.mobileFocus);
      return;
    }
    // Widen the view so both Trina and Trick Daddy are fully visible.
    const vw = window.innerWidth, vh = window.innerHeight;
    const fw = frame.clientWidth, fh = frame.clientHeight;
    const span = 0.365;
    const s = Math.min(1, vw / (fw * span));
    state.zoom = Number(s.toFixed(5));
    const start = 0;
    state.panX = -vw / 2 + s * 0.5 * fw - s * start * fw;
    // Align the widened scene to the top; the caption covers the lower edge.
    state.panY = s * 0.5 * fh - vh / 2;
    applyTransform();
  }

  /* -------------------- Unboxed Editorial Caption -------------------- */
  let captionRafId = 0;
  function setCaption(eyebrow, title, note, links) {
    if (captionRafId) {
      cancelAnimationFrame(captionRafId);
      captionRafId = 0;
    }
    capEl.classList.remove("is-visible");
    capEyebrow.textContent = eyebrow || "";
    capTitle.textContent = title || "";
    capNote.textContent = note || "";
    capLinks.innerHTML = "";
    (links || []).forEach((lk) => {
      if (lk.url) {
        const a = document.createElement("a");
        a.href = lk.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = lk.label;
        capLinks.appendChild(a);
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = lk.label;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (lk.go) go(lk.go);
          else if (lk.focus) focusHotspotById(lk.focus);
          else if (lk.onClick) lk.onClick();
        });
        capLinks.appendChild(btn);
      }
    });
    captionRafId = requestAnimationFrame(() => {
      captionRafId = 0;
      capEl.classList.add("is-visible");
      if (isPortraitPhone()) relayoutBand();
      setTimeout(() => { layoutMobileLabels(); updateEdgeHints(); }, 80);
    });
  }

  function showHint(key, text) {
    if (!text || state.hintShown[key]) {
      hintEl.classList.remove("is-visible");
      return;
    }
    state.hintShown[key] = true;
    hintEl.textContent = text;
    hintEl.classList.add("is-visible");
  }

  function hideHint() {
    hintEl.classList.remove("is-visible");
  }

  /* -------------------- Zero-Black-Frame Living Video -------------------- */
  function swapVideo(src, token) {
    // Always remove the previous scene's video immediately so the newly swapped, preloaded
    // destination plate is visible on the exact same frame as room overlays/banners (zero stale-room flash).
    const outgoing = state.activeVideo;
    if (outgoing) {
      outgoing.pause();
      outgoing.remove();
      state.activeVideo = null;
    }
    if (!src) return;
    const vid = document.createElement("video");
    const scNow = DATA.scenes[state.scene];
    const useDrift = scNow && scNow.mode !== "boutique" && scNow.mode !== "crate";
    vid.className = useDrift ? "plate-video is-living-drift" : "plate-video";
    vid.src = src;
    vid.muted = true;
    vid.loop = true;
    vid.autoplay = true;
    vid.playsInline = true;
    vid.setAttribute("playsinline", "");
    vid.setAttribute("muted", "");
    vid.preload = "auto";
    vid.style.opacity = "0";
    frame.insertBefore(vid, wardrobeCanvas);

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      if (token !== state.navToken) {
        vid.pause();
        vid.remove();
        return;
      }
      vid.style.opacity = "1";
      state.activeVideo = vid;
      if (outgoing && outgoing !== vid) {
        requestAnimationFrame(() => {
          outgoing.pause();
          outgoing.remove();
        });
      }
    };

    const p = vid.play();
    if (p && typeof p.catch === "function") p.catch(() => {});

    if (typeof vid.requestVideoFrameCallback === "function") {
      vid.requestVideoFrameCallback(reveal);
    } else {
      vid.addEventListener("playing", () => requestAnimationFrame(reveal), { once: true });
    }
    // Safety fallback if video already ready or throttled
    setTimeout(() => {
      if (!revealed && vid.readyState >= 2) reveal();
    }, 900);
  }

  /* -------------------- Merch Images Preload -------------------- */
  function loadMerchImages() {
    if (state.merchImages) return Promise.resolve(state.merchImages);
    return Promise.all(
      DATA.merch.map(
        (item) =>
          new Promise((resolve) => {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.onload = () => resolve({ item, image: img });
            img.onerror = () => resolve({ item, image: null });
            img.src = item.img;
          })
      )
    ).then((loaded) => {
      state.merchImages = loaded;
      return loaded;
    });
  }

  let drawerTab = "apparel";
  function buildDrawer() {
    drawerGrid.innerHTML = "";
    const list = drawerTab === "hats" ? (DATA.hats || []) : (DATA.merch || []);
    if (tabApparel) tabApparel.classList.toggle("is-active", drawerTab === "apparel");
    if (tabHats) tabHats.classList.toggle("is-active", drawerTab === "hats");
    list.forEach((item, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "drawer-card";
      card.innerHTML =
        '<img src="' + item.img + '" alt="' + item.title + '" loading="lazy" />' +
        "<strong>" + item.title + "</strong>" +
        "<span>" + item.price + "</span>";
      card.addEventListener("click", () => {
        drawer.hidden = true;
        if (drawerTab === "hats") {
          setCaption(
            "OFFICIAL HEADWEAR · " + item.price,
            item.title,
            item.note,
            [
              { label: "Shop on slipnsliderecords.com →", url: item.url },
              { label: "Back to Apparel Rack", onClick: () => { drawerTab = "apparel"; buildDrawer(); drawer.hidden = false; } }
            ]
          );
        } else if (state.wardrobe) {
          state.wardrobe.inspect(index);
          setMerchCaption(item);
        }
      });
      drawerGrid.appendChild(card);
    });
  }
  if (tabApparel) tabApparel.addEventListener("click", () => { drawerTab = "apparel"; buildDrawer(); });
  if (tabHats) tabHats.addEventListener("click", () => { drawerTab = "hats"; buildDrawer(); });

  function setMerchCaption(item) {
    setCaption(
      "SLIP-N-SLIDE BOUTIQUE · " + item.price,
      item.title,
      item.note,
      [
        { label: "Shop Official Store →", url: item.url },
        {
          label: "Return to Rack",
          onClick: () => {
            if (state.wardrobe) state.wardrobe.closeInspect();
            const sc = DATA.scenes["merch-boutique"];
            setCaption(sc.eyebrow, sc.title, sc.note, sc.links);
          }
        }
      ]
    );
  }

  function setAlbumCaption(album) {
    const renderCap = (isPlaying) => {
      setCaption(
        "GREATEST HITS VINYL · " + album.year,
        album.title,
        album.artist + " — " + album.note,
        [
          {
            label: isPlaying ? "Pause 30s Preview" : "Play 30s Preview ♪",
            onClick: () => {
              if (vinylAudio && !vinylAudio.paused) {
                vinylAudio.pause();
                vinylAudioPlaying = false;
                renderCap(false);
              } else if (vinylAudio) {
                vinylAudio.play().then(() => { vinylAudioPlaying = true; renderCap(true); }).catch(() => {});
              } else {
                playAlbumPreview(album, renderCap);
              }
            }
          },
          { label: "Listen on Spotify →", url: album.url },
          {
            label: "Next Record",
            onClick: () => {
              if (state.crate) {
                const next = state.crate.stepAlbum(1);
                if (next) setAlbumCaption(next);
              }
            }
          },
          {
            label: "Return to Shelf",
            onClick: () => {
              stopVinylAudio();
              if (state.crate) state.crate.returnLifted();
              const sc = DATA.scenes["vinyl-shop"];
              setCaption(sc.eyebrow, sc.title, sc.note, sc.links);
            }
          }
        ]
      );
    };
    renderCap(false);
    playAlbumPreview(album, renderCap);
  }

  /* Keep desktop labels inside the viewport at the camera's destination position */
  function layoutDesktopEdgeLabels(spots) {
    if (state.scene !== "all-artists") return;
    const vw = window.innerWidth;
    const fw = frame.clientWidth;
    const finalLeft = vw / 2 - fw / 2 + state.panX;
    const currentLeft = frame.getBoundingClientRect().left;
    const delta = finalLeft - currentLeft;
    spots.forEach((b) => {
      const lab = b.querySelector(".pin-label");
      if (!lab) return;
      const x = finalLeft + parseFloat(b.style.left) / 100 * fw;
      if (x < 8 || x > vw - 8) {
        b.classList.add("label-hidden");
        return;
      }
      const r = lab.getBoundingClientRect();
      const left = r.left + delta, right = r.right + delta;
      let shift = 0;
      if (left < 8) shift = 8 - left;
      else if (right > vw - 8) shift = vw - 8 - right;
      lab.style.transform = shift ? "translateX(" + shift.toFixed(1) + "px)" : "";
    });
  }

  /* Mobile portrait: keep station labels inside the screen and clear of the caption */
  function layoutMobileLabels() {
    const spots = [...worldLayer.querySelectorAll(".sns-hotspot")];
    spots.forEach((b) => {
      b.classList.remove("label-above", "label-left", "label-right", "label-hidden");
      const lab = b.querySelector(".pin-label");
      if (lab) { lab.style.transform = ""; }
    });
    if (!spots.length) return;
    if (!isPortraitPhone()) {
      layoutDesktopEdgeLabels(spots);
      return;
    }
    if (state.scene !== "vinyl-shop") {
      spots.forEach((b) => b.classList.add("label-hidden"));
      return;
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cap = capEl.getBoundingClientRect();
    const placed = [];
    const overlaps = (a, b) => a.left < b.right - 2 && a.right > b.left + 2 && a.top < b.bottom - 2 && a.bottom > b.top + 2;
    const captionZone = { left: 0, right: vw, top: cap.top - 6, bottom: vh };
    for (const b of spots) {
      const lab = b.querySelector(".pin-label");
      if (!lab) continue;
      const tries = ["", "label-above", "label-left", "label-right"];
      let ok = false;
      for (const cls of tries) {
        b.classList.remove("label-above", "label-left", "label-right");
        if (cls) b.classList.add(cls);
        let r = lab.getBoundingClientRect();
        let shift = 0;
        if (r.left < 6) shift = 6 - r.left;
        else if (r.right > vw - 6) shift = vw - 6 - r.right;
        lab.style.transform = shift ? "translateX(" + shift.toFixed(1) + "px)" : "";
        r = lab.getBoundingClientRect();
        const inView = r.left >= 4 && r.right <= vw - 4 && r.top >= 4;
        if (inView && !overlaps(r, captionZone) && !placed.some((p) => overlaps(r, p))) {
          placed.push(r);
          ok = true;
          break;
        }
      }
      if (!ok) {
        b.classList.remove("label-above", "label-left", "label-right");
        lab.style.transform = "";
        b.classList.add("label-hidden");
      }
    }
  }

  /* -------------------- Hotspots & Stations -------------------- */
  function focusHotspotById(id) {
    const sc = DATA.scenes[state.scene];
    if (!sc || !sc.hotspots) return;
    const h = sc.hotspots.find((item) => item.id === id);
    if (!h) return;
    activateHotspot(h);
  }

  function activateHotspot(h) {
    hideHint();
    if (h.go) {
      go(h.go);
      return;
    }
    state.activeHotspot = h.id;
    worldLayer.querySelectorAll(".sns-hotspot").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.id === h.id);
    });
    const sc = DATA.scenes[state.scene];
    if (usesMobilePortrait(sc)) {
      centerPlateX(sc.mobilePortrait.focus);
    } else if (isPortraitPhone() && typeof h.mobileFocus === "number") {
      focusMobileHotspot(h);
    } else {
      centerPlateX(h.x);
    }
    updateArtistPicker();
    // Preserve scene cross-room navigation links when inspecting a detail hotspot
    const mergedLinks = [];
    const seenGo = new Set();
    (h.links || []).forEach((lnk) => {
      mergedLinks.push(lnk);
      if (lnk.go) seenGo.add(lnk.go);
    });
    (sc.links || []).forEach((lnk) => {
      if (lnk.go && !seenGo.has(lnk.go) && lnk.go !== state.scene) {
        mergedLinks.push(lnk);
        seenGo.add(lnk.go);
      }
    });
    setCaption(h.eyebrow, h.title, h.note, mergedLinks);
  }

  /* Mobile-only artist index: every current artist is reachable without hunting offscreen pins */
  const artistPicker = document.getElementById("artist-picker");

  function updateArtistPicker() {
    artistPicker.querySelectorAll("button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.id === state.activeHotspot));
    });
  }

  function buildArtistPicker() {
    const sc = DATA.scenes["all-artists"];
    const artists = [...sc.hotspots, ...(sc.mobileTnt ? [sc.mobileTnt] : [])].sort((a, b) => a.x - b.x);
    artistPicker.innerHTML = "";
    artists.forEach((h) => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.id = h.id;
      b.textContent = h.picker;
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        if (state.scene === "all-artists") activateHotspot(h);
      });
      artistPicker.appendChild(b);
    });
  }

  function buildLobbyPicker() {
    if (!lobbyPicker) return;
    const sc = DATA.scenes["lobby"];
    if (!sc || !sc.hotspots) return;
    lobbyPicker.innerHTML = "";
    sc.hotspots.forEach((h) => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.go = h.go || "";
      b.textContent = h.short || h.label;
      b.addEventListener("click", () => {
        if (h.go) go(h.go);
      });
      lobbyPicker.appendChild(b);
    });
  }

  function renderHotspots(sc) {
    worldLayer.innerHTML = "";
    (sc.hotspots || []).forEach((h) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.id = h.id;
      btn.className = "sns-hotspot" + (h.kind === "lead" ? " is-lead" : h.kind === "door" ? " is-door" : "");
      const portrait = isPortraitPhone();
      btn.style.left = ((portrait && typeof h.mx === "number" ? h.mx : h.x) * 100).toFixed(2) + "%";
      btn.style.top = ((portrait && typeof h.my === "number" ? h.my : h.y) * 100).toFixed(2) + "%";
      const mobileLabel = isPortraitPhone() && h.short ? h.short : h.label;
      btn.innerHTML = '<span class="pin-dot"></span><span class="pin-label">' + mobileLabel + "</span>";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        activateHotspot(h);
      });
      worldLayer.appendChild(btn);
    });
  }

  /* -------------------- Room Directory Dialog -------------------- */
  function buildDirectory() {
    roomDialogList.innerHTML = "";
    DATA.directoryGroups.forEach((grp) => {
      const sec = document.createElement("div");
      sec.className = "room-group";
      sec.innerHTML = '<p class="room-group-title">' + grp.title + "</p>";
      const grid = document.createElement("div");
      grid.className = "room-group-grid";
      grp.rooms.forEach((r) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "room-nav-item" + (state.scene === r.id ? " is-current" : "");
        b.innerHTML = "<strong>" + r.name + "</strong><span>" + r.sub + "</span>";
        b.addEventListener("click", () => {
          roomDialog.hidden = true;
          go(r.id);
        });
        grid.appendChild(b);
      });
      sec.appendChild(grid);
      roomDialogList.appendChild(sec);
    });
  }

  /* -------------------- Scene Navigation (Race-Free & Cancelable) -------------------- */
  let activeTransCleanup = null;
  let activeCameraTimer = null;

  function cancelAllTransitions() {
    if (activeCameraTimer) {
      clearTimeout(activeCameraTimer);
      activeCameraTimer = null;
    }
    clearDoorSnapshot();
    cameraEl.style.transition = "none";
    cameraEl.style.transformOrigin = "50% 50%";
    cameraEl.style.transform = "scale(1)";
    cameraEl.classList.remove("is-dolly-in");
    void cameraEl.offsetWidth;
    cameraEl.style.transition = "";

    cancelMiamiSwitch();

    if (typeof activeTransCleanup === "function") {
      const fn = activeTransCleanup;
      activeTransCleanup = null;
      fn(true);
    }

    state.transitioning = false;
    state.transitionTarget = null;
    stage.classList.remove("is-transitioning");
  }

  function finishTransitionNow() {
    if (typeof activeTransCleanup === "function") {
      const fn = activeTransCleanup;
      activeTransCleanup = null;
      fn(false);
    }
  }

  function playFilmedTransition(srcUrl, targetSceneId, opts) {
    cancelAllTransitions();
    state.prevScene = state.scene;
    state.transitioning = true;
    state.transitionTarget = targetSceneId;
    stage.classList.add("is-transitioning");
    drawer.hidden = true;
    roomDialog.hidden = true;

    const vid = document.createElement("video");
    vid.className = "transition-video";
    vid.src = srcUrl;
    vid.muted = true;
    vid.autoplay = true;
    vid.playsInline = true;
    vid.setAttribute("playsinline", "");
    vid.setAttribute("muted", "");
    vid.preload = "auto";

    transitionLayer.querySelectorAll("video").forEach((v) => v.remove());
    transitionLayer.insertBefore(vid, skipTransBtn);
    transitionLayer.classList.remove("is-fading");
    transitionLayer.hidden = false;

    let revealed = false;
    let committed = false;
    let closed = false;
    let swapTimer = null;
    let revealFallback = null;
    let fadeTimer = null;

    const commitDest = () => {
      if (committed || closed) return;
      committed = true;
      commitScene(targetSceneId, opts);
    };

    const closeLayer = (aborted) => {
      if (closed) return;
      closed = true;
      clearTimeout(safetyTimer);
      clearTimeout(swapTimer);
      clearTimeout(revealFallback);
      clearTimeout(fadeTimer);
      if (activeTransCleanup === closeLayer) activeTransCleanup = null;
      if (!aborted && !committed) {
        committed = true;
        commitScene(targetSceneId, opts);
      }
      if (aborted) {
        state.transitioning = false;
        state.transitionTarget = null;
        stage.classList.remove("is-transitioning");
        transitionLayer.hidden = true;
        transitionLayer.classList.remove("is-fading");
        vid.pause();
        vid.remove();
      } else {
        // Keep the lobby caption hidden until the filmed HQ clip has fully faded out,
        // so the caption never appears while Ted is still visible at the edge.
        transitionLayer.classList.add("is-fading");
        fadeTimer = setTimeout(() => {
          transitionLayer.hidden = true;
          transitionLayer.classList.remove("is-fading");
          vid.pause();
          vid.remove();
          state.transitioning = false;
          state.transitionTarget = null;
          stage.classList.remove("is-transitioning");
        }, 400);
      }
    };

    activeTransCleanup = closeLayer;

    const reveal = () => {
      if (revealed || closed) return;
      revealed = true;
      vid.classList.add("is-ready");
      // Swap underlying destination room silently behind the playing transition video
      swapTimer = setTimeout(commitDest, 220);
    };

    const p = vid.play();
    if (p && typeof p.catch === "function") p.catch(() => closeLayer(false));

    if (typeof vid.requestVideoFrameCallback === "function") {
      vid.requestVideoFrameCallback(reveal);
    } else {
      vid.addEventListener("playing", () => requestAnimationFrame(reveal), { once: true });
    }
    revealFallback = setTimeout(() => {
      if (!revealed && !closed && vid.readyState >= 2) reveal();
    }, 600);

    vid.addEventListener("ended", () => closeLayer(false), { once: true });
    vid.addEventListener("error", () => closeLayer(false), { once: true });
    const safetyTimer = setTimeout(() => closeLayer(false), 8200);
  }

  let doorSnapshot = null;
  let doorSnapshotTimers = [];

  function clearDoorSnapshot() {
    doorSnapshotTimers.forEach((id) => clearTimeout(id));
    doorSnapshotTimers = [];
    if (doorSnapshot) {
      doorSnapshot.remove();
      doorSnapshot = null;
    }
  }

  function captureDoorSnapshot() {
    const canvas = document.createElement("canvas");
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#120e0a";
    ctx.fillRect(0, 0, w, h);
    const vid = state.activeVideo;
    const media = (vid && vid.readyState >= 2) ? vid : plate;
    const rect = media.getBoundingClientRect();
    try {
      ctx.drawImage(media, rect.left, rect.top, rect.width, rect.height);
    } catch (err) {
      return null;
    }
    // Reject an empty capture so we never cover the room with a blank plate.
    const sample = ctx.getImageData(Math.floor(w / 2), Math.floor(h / 2), 1, 1).data;
    if (sample[0] + sample[1] + sample[2] < 12) {
      try {
        const pr = plate.getBoundingClientRect();
        ctx.drawImage(plate, pr.left, pr.top, pr.width, pr.height);
      } catch (err) {
        return null;
      }
    }
    canvas.className = "door-snapshot";
    canvas.setAttribute("aria-hidden", "true");
    stage.appendChild(canvas);
    return canvas;
  }

  function destinationPainted(targetSceneId) {
    if (!plate.complete || !plate.naturalWidth) return false;
    if (targetSceneId === "merch-boutique") {
      if (!wardrobeCanvas || wardrobeCanvas.hidden) return false;
      if (!wardrobeCanvas.classList.contains("is-ready")) return false;
    }
    return true;
  }

  function playCameraMove(targetSceneId, opts) {
    cancelAllTransitions();
    state.prevScene = state.scene;
    state.transitioning = true;
    state.transitionTarget = targetSceneId;
    stage.classList.add("is-transitioning");

    const curSc = DATA.scenes[state.scene];
    const activeHs = curSc && curSc.hotspots
      ? curSc.hotspots.find((h) => h.id === state.activeHotspot || h.go === targetSceneId)
      : null;
    const fx = activeHs ? Math.round(activeHs.x * 100) : 50;
    const fy = activeHs ? Math.round(activeHs.y * 100) : 50;
    const isBack = !!(opts && opts.back);

    const fromLobby = !isBack && state.scene === "lobby";

    if (fromLobby) {
      const snap = captureDoorSnapshot();
      if (snap) {
        doorSnapshot = snap;
        snap.style.transformOrigin = fx + "% " + fy + "%";
        snap.style.transform = "scale(1)";
        snap.style.opacity = "1";
        // Swap the destination underneath the frozen lobby frame, then push and crossfade.
        commitScene(targetSceneId, opts);
        cameraEl.style.transition = "none";
        cameraEl.style.transformOrigin = "50% 50%";
        cameraEl.style.transform = "scale(1)";
        cameraEl.style.opacity = "1";
        cameraEl.classList.remove("is-dolly-in");
        requestAnimationFrame(() => {
          if (doorSnapshot !== snap) return;
          snap.style.transition = "transform 0.48s cubic-bezier(0.22, 1, 0.36, 1)";
          snap.style.transform = "scale(1.16)";
        });
        const started = performance.now();
        const finishDoor = () => {
          if (doorSnapshot !== snap) return;
          const waited = performance.now() - started;
          if (!destinationPainted(targetSceneId) && waited < 1600) {
            doorSnapshotTimers.push(setTimeout(finishDoor, 40));
            return;
          }
          const reveal = () => {
            if (doorSnapshot !== snap) return;
            snap.style.transition = "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease";
            snap.style.opacity = "0";
            doorSnapshotTimers.push(setTimeout(() => {
              if (doorSnapshot === snap) {
                snap.remove();
                doorSnapshot = null;
              }
              state.transitioning = false;
              state.transitionTarget = null;
              stage.classList.remove("is-transitioning");
            }, 240));
          };
          requestAnimationFrame(() => requestAnimationFrame(reveal));
        };
        doorSnapshotTimers.push(setTimeout(finishDoor, 480));
        return;
      }
    }

    cameraEl.style.transformOrigin = fx + "% " + fy + "%";
    cameraEl.classList.add("is-dolly-in");
    cameraEl.style.transform = isBack ? "scale(1.02)" : (fromLobby ? "scale(1.26)" : "scale(1.12)");
    cameraEl.style.opacity = isBack ? "0.90" : (fromLobby ? "0.86" : "0.92");

    activeCameraTimer = setTimeout(() => {
      activeCameraTimer = null;
      commitScene(targetSceneId, opts);
      cameraEl.style.transition = "none";
      cameraEl.style.transformOrigin = "50% 50%";
      cameraEl.style.transform = isBack ? "scale(1.04)" : "scale(1.02)";
      cameraEl.style.opacity = "1";
      void cameraEl.offsetWidth;
      cameraEl.style.transition = "";
      cameraEl.classList.remove("is-dolly-in");
      cameraEl.style.transform = "scale(1)";
      state.transitioning = false;
      state.transitionTarget = null;
      stage.classList.remove("is-transitioning");
    }, fromLobby ? 460 : 280);
  }

  function go(sceneId, opts) {
    const sc = DATA.scenes[sceneId];
    if (!sc) return;

    // Double-click guard: if already transitioning to this exact scene, finish immediately
    if (state.transitioning && state.transitionTarget === sceneId) {
      cancelAllTransitions();
      if (state.scene !== sceneId) commitScene(sceneId, opts);
      return;
    }

    const instant = !!(opts && opts.instant);
    if (state.transitioning) {
      cancelAllTransitions();
    }

    if (!instant && state.scene && state.scene !== sceneId) {
      const key = state.scene + "->" + sceneId;
      if (TRANSITIONS[key]) {
        playFilmedTransition(TRANSITIONS[key], sceneId, opts);
        return;
      }
      if (sceneId.startsWith("artist-") && (state.scene === "all-artists" || state.scene.startsWith("artist-"))) {
        playMiamiSwitch(sceneId, opts);
        return;
      }
      playCameraMove(sceneId, opts);
      return;
    }
    commitScene(sceneId, opts);
  }

  function commitScene(sceneId, opts) {
    const sc = DATA.scenes[sceneId];
    if (!sc) return;

    stopVinylAudio();
    if (celebrateCanvas) celebrateCanvas.hidden = true;
    const token = ++state.navToken;
    state.scene = sceneId;
    state.activeHotspot = null;
    stage.dataset.scene = sceneId;
    drawer.hidden = true;
    roomDialog.hidden = true;

    // Clean up previous interactive mechanics
    if (state.wardrobe) {
      state.wardrobe.unmount();
      state.wardrobe = null;
    }
    if (state.crate) {
      state.crate.unmount();
      state.crate = null;
    }
    worldLayer.innerHTML = "";

    // Update top chrome
    if (sc.backTo) {
      backBtn.hidden = false;
      backBtn.textContent = sc.backLabel || "← Back";
      backBtn.onclick = () => {
        if (state.transitioning && state.prevScene && state.prevScene !== state.transitionTarget) {
          const returnTo = state.prevScene;
          cancelAllTransitions();
          if (state.scene !== returnTo) commitScene(returnTo, { back: true });
          return;
        }
        go(sc.backTo, { back: true });
      };
    } else {
      backBtn.hidden = true;
    }
    viewAllBtn.hidden = sc.mode !== "boutique";
    if (replayIntroBtn) replayIntroBtn.hidden = sceneId !== "ocean-drive";

    // Reset pan to center (portrait phones pan toward the room's subject)
    state.panX = 0;
    state.panY = 0;
    state.zoom = 1;
    layoutFrame();

    // Update plate & ambient breathe
    const media = mediaFor(sc);
    state.mobilePortrait = usesMobilePortrait(sc);
    artistPicker.hidden = sceneId !== "all-artists";
    if (lobbyPicker) lobbyPicker.hidden = sceneId !== "lobby";
    updateArtistPicker();
    plate.classList.toggle("is-ambient-breathe", !!sc.ambientBreathe);
    plate.classList.toggle("is-living-still", !!sc.livingStill);
    plate.classList.remove("is-one-way-push");
    if (sc.oneWayPush) {
      void plate.offsetWidth;
      plate.classList.add("is-one-way-push");
    }
    const livingShimmer = document.getElementById("living-shimmer");
    if (livingShimmer) livingShimmer.hidden = !sc.livingStill;
    plate.src = media.plate;
    const backdrop = document.getElementById("scene-backdrop");
    if (backdrop) backdrop.style.backgroundImage = 'url("' + media.plate + '")';

    // Swap living video with zero black frame
    swapVideo(media.video || null, token);

    if (state.mobilePortrait) {
      centerPlateX(sc.mobilePortrait.focus);
    } else if (isPortraitPhone() && typeof sc.mobileFocus === "number") {
      centerPlateX(sc.mobileFocus);
    }

    // Mount room-specific interactive mechanics
    if (sc.mode === "boutique") {
      const w = new window.AnuelWardrobe();
      w.mount(wardrobeCanvas, wardrobeInspect, {
        marker: hookMarker,
        mobile: isMobile(),
        rail: DATA.boutiqueRail
      });
      state.wardrobe = w;
      if (state.merchImages) {
        w.load(state.merchImages);
      } else {
        loadMerchImages().then((loaded) => {
          if (token === state.navToken && state.wardrobe === w) {
            w.load(loaded);
          }
        });
      }
    } else if (sc.mode === "crate") {
      const crate = new window.AnuelCrate();
      const mobile = isMobile();
      crate.mount(worldLayer, {
        mobile,
        albums: DATA.albums,
        plateSrc: sc.plate
      });
      state.crate = crate;
      worldLayer.querySelectorAll(".vinyl-sleeve-card").forEach((btn) => {
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          if (crateDragged) {
            crateDragged = false;
            return;
          }
          const idx = Number(btn.dataset.slot);
          const lifted = crate.liftSlot(idx);
          if (lifted) {
            setAlbumCaption(lifted);
          } else {
            stopVinylAudio();
            const vsc = DATA.scenes["vinyl-shop"];
            setCaption(vsc.eyebrow, vsc.title, vsc.note, vsc.links);
          }
        });
      });
    } else {
      renderHotspots(sc);
      if (sceneId === "legacy-hall" && DATA.legacyBanners) {
        DATA.legacyBanners.forEach((b) => {
          const el = document.createElement("div");
          el.className = "legacy-banner";
          el.style.left = (b.x * 100) + "%";
          el.style.top = (b.y * 100) + "%";
          el.innerHTML = '<img src="' + b.img + '" alt="' + b.name + '" /><strong>' + b.name + '</strong><span>' + b.sub + '</span>';
          worldLayer.appendChild(el);
        });
      }
    }

    setCaption(sc.eyebrow, sc.title, sc.note, sc.links);
    showHint(sceneId, sc.hint);
    buildDirectory();

    // Update URL hash cleanly for direct deep linking / QA
    if (opts && opts.isInitial) {
      history.replaceState({ scene: sceneId }, "", "#" + sceneId);
    } else if (!(opts && opts.fromHistory) && window.location.hash !== "#" + sceneId) {
      history.pushState({ scene: sceneId }, "", "#" + sceneId);
    }
  }

  /* -------------------- Unified Pointer Gestures -------------------- */
  let ptr = null;
  let crateDragged = false;

  frame.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, .drawer, .room-dialog") && !e.target.closest(".shop-sleeve")) return;
    const rect = frame.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Boutique wardrobe hit test
    if (state.wardrobe) {
      const hitIdx = state.wardrobe.hitTest(x, y);
      ptr = {
        mode: state.wardrobe.inspecting !== null ? "twist" : hitIdx >= 0 ? "wardrobe" : "pan",
        hitIdx,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastT: performance.now(),
        startPanX: state.panX,
        intent: null
      };
      return;
    }

    // Vinyl crate hit test
    if (state.crate) {
      const sleeveEl = e.target.closest(".shop-sleeve");
      crateDragged = false;
      ptr = {
        mode: "crate",
        slotIdx: sleeveEl ? Number(sleeveEl.dataset.slot) : -1,
        startX: e.clientX,
        startY: e.clientY,
        startPanX: state.panX,
        acted: false
      };
      return;
    }

    // Default horizontal pan on mobile portrait
    ptr = {
      mode: "pan",
      startX: e.clientX,
      startY: e.clientY,
      startPanX: state.panX
    };
  });

  window.addEventListener("pointermove", (e) => {
    if (!ptr) return;
    const dx = e.clientX - ptr.startX;
    const dy = e.clientY - ptr.startY;
    const rect = frame.getBoundingClientRect();

    if (ptr.mode === "twist" && state.wardrobe) {
      state.wardrobe.setTwist(Math.max(-0.64, Math.min(0.64, dx / 180)));
      return;
    }

    if (ptr.mode === "wardrobe" && state.wardrobe) {
      if (!ptr.intent && (Math.abs(dx) > 14 || Math.abs(dy) > 16)) {
        if (Math.abs(dx) > Math.abs(dy) * 1.2) {
          ptr.intent = "slide";
          state.wardrobe.startSlide(ptr.hitIdx);
          hideHint();
        } else if (dy > 16) {
          ptr.intent = "inspect";
          state.wardrobe.inspect(ptr.hitIdx);
          setMerchCaption(DATA.merch[ptr.hitIdx]);
          hideHint();
        }
      }
      if (ptr.intent === "slide") {
        const now = performance.now();
        const dt = Math.max(8, now - ptr.lastT) / 1000;
        const normX = (e.clientX - rect.left) / Math.max(1, rect.width);
        const velNormX = ((e.clientX - ptr.lastX) / Math.max(1, rect.width)) / dt;
        state.wardrobe.moveSlide(ptr.hitIdx, normX, velNormX);
        ptr.lastX = e.clientX;
        ptr.lastT = now;
      }
      return;
    }

    if (ptr.mode === "crate" && state.crate && !ptr.acted) {
      if (dy < -34 && ptr.slotIdx >= 0) {
        ptr.acted = true;
        hideHint();
        const alb = state.crate.lift(ptr.slotIdx);
        if (alb) setAlbumCaption(alb);
      } else if (Math.abs(dx) > 36) {
        ptr.acted = true;
        crateDragged = true;
        hideHint();
        state.crate.browse(dx < 0 ? 1 : -1);
      }
      return;
    }

    if (ptr.mode === "pan" && state.maxPanX > 0 && state.zoom === 1) {
      state.panX = Math.max(-state.maxPanX, Math.min(state.maxPanX, ptr.startPanX + dx));
      applyTransform();
    }
  });

  window.addEventListener("pointerup", (e) => {
    if (!ptr) return;
    const dx = e.clientX - ptr.startX;
    const dy = e.clientY - ptr.startY;
    const dist = Math.hypot(dx, dy);

    if (ptr.mode === "twist" && state.wardrobe) {
      if (dy < -28 || dist < 10) {
        state.wardrobe.closeInspect();
        const sc = DATA.scenes["merch-boutique"];
        setCaption(sc.eyebrow, sc.title, sc.note, sc.links);
      } else {
        state.wardrobe.setTwist(0);
      }
    } else if (ptr.mode === "wardrobe" && state.wardrobe) {
      if (ptr.intent === "slide") {
        state.wardrobe.endSlide(ptr.hitIdx, 0);
      } else if (!ptr.intent && dist < 12) {
        hideHint();
        state.wardrobe.inspect(ptr.hitIdx);
        setMerchCaption(DATA.merch[ptr.hitIdx]);
      }
    } else if (ptr.mode === "crate" && state.crate && !ptr.acted && dist < 12) {
      if (ptr.slotIdx >= 0) {
        hideHint();
        const alb = state.crate.lift(ptr.slotIdx);
        if (alb) setAlbumCaption(alb);
      } else if (state.crate.lifted) {
        state.crate.returnLifted();
        const sc = DATA.scenes["vinyl-shop"];
        setCaption(sc.eyebrow, sc.title, sc.note, sc.links);
      }
    }

    ptr = null;
  });

  /* -------------------- Chrome Controls -------------------- */
  viewAllBtn.addEventListener("click", () => {
    drawer.hidden = false;
  });
  closeDrawerBtn.addEventListener("click", () => {
    drawer.hidden = true;
  });
  function openDirectory() {
    buildDirectory();
    roomDialog.hidden = false;
    roomDialog.scrollTop = 0;
    roomDialog.querySelector(".room-dialog-inner").scrollTop = 0;
    roomDialogList.scrollTop = 0;
  }
  roomsBtn.addEventListener("click", openDirectory);
  monogramBtn.addEventListener("click", openDirectory);
  closeDialogBtn.addEventListener("click", () => {
    roomDialog.hidden = true;
  });
  roomDialog.addEventListener("click", (e) => {
    if (e.target === roomDialog) roomDialog.hidden = true;
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      drawer.hidden = true;
      roomDialog.hidden = true;
      if (state.wardrobe && state.wardrobe.inspecting !== null) {
        state.wardrobe.closeInspect();
        const sc = DATA.scenes["merch-boutique"];
        setCaption(sc.eyebrow, sc.title, sc.note, sc.links);
      }
      if (state.crate && state.crate.lifted) {
        state.crate.returnLifted();
        const sc = DATA.scenes["vinyl-shop"];
        setCaption(sc.eyebrow, sc.title, sc.note, sc.links);
      }
    }
  });

  (function bindEdgeHints() {
    const L = document.getElementById("edge-left");
    const R = document.getElementById("edge-right");
    if (L) L.addEventListener("click", (e) => { e.stopPropagation(); panToNearestHidden(-1); });
    if (R) R.addEventListener("click", (e) => { e.stopPropagation(); panToNearestHidden(1); });
    let panTick = 0;
    frame.addEventListener("pointermove", () => { if (!panTick) panTick = setTimeout(() => { panTick = 0; updateEdgeHints(); }, 120); });
    frame.addEventListener("pointerup", () => setTimeout(updateEdgeHints, 80));
  })();

  let lastPortrait = isPortraitPhone();
  function handleViewportChange() {
    const sc = DATA.scenes[state.scene];
    const portraitNow = isPortraitPhone();
    const mediaChanged = usesMobilePortrait(sc) !== !!state.mobilePortrait;
    const orientationChanged = portraitNow !== lastPortrait;
    lastPortrait = portraitNow;
    const selected = selectedHotspot(sc);
    if (mediaChanged) {
      // Orientation changed on Ocean Drive: switch between landscape and portrait media.
      go(state.scene);
      return;
    }
    if (orientationChanged && sc && !state.wardrobe && !state.crate) {
      renderHotspots(sc);
      worldLayer.querySelectorAll(".sns-hotspot").forEach((el) => {
        el.classList.toggle("is-active", el.dataset.id === state.activeHotspot);
      });
    }
    layoutFrame();
    if (usesMobilePortrait(sc)) {
      centerPlateX(sc.mobilePortrait.focus);
    } else if (isPortraitPhone() && selected && typeof selected.mobileFocus === "number") {
      focusMobileHotspot(selected);
    } else if (isPortraitPhone() && state.scene !== "vinyl-shop" && (orientationChanged || selected === null) && typeof sc.mobileFocus === "number") {
      // Preserve a manually dragged position during ordinary mobile browser resizes
      // unless the device switched into portrait.
      if (orientationChanged) centerPlateX(sc.mobileFocus);
    } else if (isPortraitPhone() && selected) {
      centerPlateX(selected.x);
    }
  }
  window.addEventListener("resize", handleViewportChange);
  if (portraitQuery.addEventListener) portraitQuery.addEventListener("change", handleViewportChange);
  window.addEventListener("popstate", (e) => {
    const id = (e.state && e.state.scene) || window.location.hash.replace(/^#/, "") || "ocean-drive";
    if (DATA.scenes[id] && id !== state.scene) {
      go(id, { instant: true, fromHistory: true, back: true });
    }
  });
  window.addEventListener("hashchange", () => {
    const id = window.location.hash.replace(/^#/, "");
    if (id && DATA.scenes[id] && id !== state.scene) {
      go(id, { instant: true, fromHistory: true });
    }
  });

  /* -------------------- Cinematic Intro Film -------------------- */
  function setIntroBeat(idx) {
    if (idx === state.introBeatIdx || !INTRO_BEATS[idx]) return;
    state.introBeatIdx = idx;
    const beat = INTRO_BEATS[idx];
    introCaption.classList.add("is-switching");
    setTimeout(() => {
      introEyebrow.textContent = beat.eyebrow;
      introTitle.textContent = beat.title;
      introNote.textContent = beat.note;
      introCaption.classList.remove("is-switching");
    }, 180);
  }

  function finishIntro() {
    if (!state.introActive) return;
    state.introActive = false;
    introOverlay.classList.add("is-fading");
    setTimeout(() => {
      introOverlay.hidden = true;
      introOverlay.classList.remove("is-fading");
      stage.classList.remove("is-intro-active");
      introVideo.pause();
      introVideo.removeAttribute("src");
      introVideo.load();
    }, 560);
  }

  function playIntro() {
    state.introActive = true;
    state.introBeatIdx = -1;
    stage.classList.add("is-intro-active");
    introProgressBar.style.width = "0%";
    introOverlay.classList.remove("is-fading");
    introOverlay.hidden = false;
    introVideo.classList.remove("is-ready");
    const mobIntro = isPortraitPhone();
    introVideo.poster = mobIntro ? "assets/plates/ocean-drive-mobile.jpg" : "assets/plates/ocean-drive.jpg";
    introVideo.src = mobIntro ? "assets/video/intro-arrival-mobile.mp4?v=31" : "assets/video/intro-arrival.mp4?v=31";
    introVideo.currentTime = 0;

    // Set beat 0 immediately so there's zero blank screen
    introEyebrow.textContent = INTRO_BEATS[0].eyebrow;
    introTitle.textContent = INTRO_BEATS[0].title;
    introNote.textContent = INTRO_BEATS[0].note;
    state.introBeatIdx = 0;

    const revealIntro = () => introVideo.classList.add("is-ready");
    if (typeof introVideo.requestVideoFrameCallback === "function") {
      introVideo.requestVideoFrameCallback(revealIntro);
    } else {
      introVideo.addEventListener("playing", () => requestAnimationFrame(revealIntro), { once: true });
    }
    setTimeout(revealIntro, 500);

    const p = introVideo.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        // Autoplay blocked fallback: reveal first frame and let user tap anywhere to finish
        revealIntro();
      });
    }
  }

  introVideo.addEventListener("timeupdate", () => {
    if (!state.introActive) return;
    const t = introVideo.currentTime || 0;
    const dur = introVideo.duration || 8.04;
    introProgressBar.style.width = Math.min(100, (t / dur) * 100) + "%";
    let beatIdx = 0;
    for (let i = 0; i < INTRO_BEATS.length; i++) {
      if (t >= INTRO_BEATS[i].start) beatIdx = i;
    }
    setIntroBeat(beatIdx);
  });
  introVideo.addEventListener("ended", finishIntro);
  skipIntroBtn.addEventListener("click", finishIntro);
  skipTransBtn.addEventListener("click", finishTransitionNow);
  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", () => {
      if (state.scene !== "ocean-drive") commitScene("ocean-drive");
      playIntro();
    });
  }

  /* -------------------- Boot -------------------- */
  buildDrawer();
  buildDirectory();
  loadMerchImages();
  // Preload and retain all room plates + legacy banners so transitions swap on the exact same frame with zero flash
  window.__snsPreloadedPlates = [];
  Object.values(DATA.scenes).forEach((sc) => {
    if (sc && sc.plate) { const im = new Image(); im.src = sc.plate; window.__snsPreloadedPlates.push(im); }
    if (sc && sc.mobilePortrait && sc.mobilePortrait.plate) { const im = new Image(); im.src = sc.mobilePortrait.plate; window.__snsPreloadedPlates.push(im); }
  });
  if (Array.isArray(DATA.legacyBanners)) {
    DATA.legacyBanners.forEach((b) => { if (b && b.img) { const im = new Image(); im.src = b.img; window.__snsPreloadedPlates.push(im); } });
  }
  buildArtistPicker();
  buildLobbyPicker();
  layoutFrame();
  const initial = window.location.hash.replace(/^#/, "");
  if (initial && DATA.scenes[initial]) {
    go(initial, { instant: true, isInitial: true });
  } else {
    go("ocean-drive", { instant: true, isInitial: true });
    playIntro();
  }
})();
