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

  const TRANSITIONS = {
    "ocean-drive->lobby": "assets/video/trans-enter-hq.mp4",
    "ocean-drive->origin-story": "assets/video/trans-trunk-to-origin.mp4",
    "lobby->origin-story": "assets/video/trans-lobby-to-origin.mp4",
    "lobby->all-artists": "assets/video/trans-lobby-to-session.mp4",
    "lobby->legacy-hall": "assets/video/trans-lobby-to-legacy.mp4",
    "lobby->merch-boutique": "assets/video/trans-lobby-to-merch.mp4",
    "lobby->vinyl-shop": "assets/video/trans-lobby-to-vinyl.mp4",
    "lobby->label-services": "assets/video/trans-lobby-to-services.mp4",
    "all-artists->lobby": "assets/video/trans-session-to-lobby.mp4",
    "all-artists->artist-trick": "assets/video/trans-session-to-trick.mp4",
    "all-artists->artist-trina": "assets/video/trans-session-to-trina.mp4",
    "all-artists->artist-tnt": "assets/video/trans-session-to-tnt.mp4",
    "all-artists->artist-tyte": "assets/video/trans-session-to-tyte.mp4",
    "all-artists->artist-mike": "assets/video/trans-session-to-mike.mp4",
    "all-artists->artist-teenear": "assets/video/trans-session-to-teenear.mp4",
    "all-artists->artist-sebastian": "assets/video/trans-session-to-sebastian.mp4",
    "all-artists->artist-babiij": "assets/video/trans-session-to-babiij.mp4"
  };

  const INTRO_BEATS = [
    {
      start: 0.0,
      eyebrow: "LIBERTY CITY · SUNTOWN RECORDS",
      title: "The Seed Was Planted",
      note: "Ted Lucas's father wired a local studio called Suntown Records. Inside, Ted met Derek “Hollywood” Harris — Trick Daddy's brother — who sparked his love for music."
    },
    {
      start: 5.55,
      eyebrow: "COLLEGE PRACTICE · THE LIGHTBULB",
      title: "Walking Away From the NFL",
      note: "Realizing the NFL odds were slim, Ted learned Luther Campbell owned his own label. “So you tell me a Black guy can own a record company too? That's when the light bulb clicked.”"
    },
    {
      start: 12.10,
      eyebrow: "THE PROMISE · LIBERTY CITY",
      title: "Keeping Word to Hollywood",
      note: "After Hollywood was tragically killed, Ted honored his promise to look after his younger brother. While Trick Daddy wrote “Based on a True Story” in prison, Ted built a label waiting for his release."
    },
    {
      start: 18.65,
      eyebrow: "EST. 1994 · SLIP-N-SLIDE RECORDS",
      title: "“Slide to the Top”",
      note: "In 1994, Ted Lucas founded Slip-N-Slide Records in Miami, betting everything on the raw, unfiltered sound of Liberty City and the 305."
    },
    {
      start: 23.20,
      eyebrow: "HOMESTEAD FLEA MARKET TO ORLANDO",
      title: "Every Record From the Trunk",
      note: "Week after week up the Florida Turnpike, Ted packed his sedan trunk with Slip-N-Slide CDs, selling hand to hand from Homestead to Orlando until Florida caught fire."
    },
    {
      start: 28.75,
      eyebrow: "1998 · LIBERTY CITY'S DIAMOND PRINCESS",
      title: "Trina Signs. “Game Over.”",
      note: "Trick Daddy brought in Trina for one breakout verse on “Nann.” The moment Ted heard her in the booth, he signed her — and Miami hip-hop changed forever."
    },
    {
      start: 35.30,
      eyebrow: "30 MILLION+ RECORDS SOLD",
      title: "Billboard #1 Indie & Key to the City",
      note: "From multi-platinum classics to Billboard's #1 Independent Record Label and the Key to the City of Miami, Slip-N-Slide proved independent ownership could rule the world."
    },
    {
      start: 39.85,
      eyebrow: "OCEAN DRIVE · MIAMI BEACH",
      title: "Home of the Hits",
      note: "Thirty years later, the doors are open. Welcome to Slip-N-Slide Records HQ."
    }
  ];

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
    if (sc.mobileTnt && state.activeHotspot === sc.mobileTnt.id) return sc.mobileTnt;
    return (sc.hotspots || []).find((h) => h.id === state.activeHotspot) || null;
  }

  function layoutFrame() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const current = DATA.scenes[state.scene];
    const portraitAsset = usesMobilePortrait(current);
    const aspect = portraitAsset ? 9 / 16 : 16 / 9;
    let fw, fh;
    if (isPortraitPhone() && state.scene === "vinyl-shop") {
      // Vinyl room on portrait phones: fit the full crate to the screen width.
      fw = vw;
      fh = vw / aspect;
      state.fitPhone = true;
    } else if (portraitAsset) {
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
    if (!isPortraitPhone() || state.scene !== "all-artists" || state.activeHotspot !== "grp-tnt") {
      document.documentElement.classList.remove("is-duo-phone");
      state.zoom = 1;
      state.panY = 0;
    }
    document.documentElement.classList.toggle("is-fit-phone", isPortraitPhone() && (state.scene === "vinyl-shop" || (portraitAsset && !!state.fitPhone)));
    state.maxPanX = Math.max(0, (fw - vw) / 2);
    state.panX = Math.max(-state.maxPanX, Math.min(state.maxPanX, state.panX));
    applyTransform();
    if (state.wardrobe) state.wardrobe.resize();
    if (state.crate) state.crate.resize();
    requestAnimationFrame(layoutMobileLabels);
  }

  function applyTransform() {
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
    document.documentElement.classList.toggle("is-duo-phone", duo);
    state.zoom = 1;
    state.panY = 0;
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
  function setCaption(eyebrow, title, note, links) {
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
        btn.addEventListener("click", () => {
          if (lk.go) go(lk.go);
          else if (lk.focus) focusHotspotById(lk.focus);
          else if (lk.onClick) lk.onClick();
        });
        capLinks.appendChild(btn);
      }
    });
    requestAnimationFrame(() => { capEl.classList.add("is-visible"); setTimeout(layoutMobileLabels, 80); });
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
    const outgoing = state.activeVideo;
    if (!src) {
      if (outgoing) {
        outgoing.pause();
        outgoing.remove();
        state.activeVideo = null;
      }
      return;
    }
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

  function buildDrawer() {
    drawerGrid.innerHTML = "";
    DATA.merch.forEach((item, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "drawer-card";
      card.innerHTML =
        '<img src="' + item.img + '" alt="' + item.title + '" loading="lazy" />' +
        "<strong>" + item.title + "</strong>" +
        "<span>" + item.price + "</span>";
      card.addEventListener("click", () => {
        drawer.hidden = true;
        if (state.wardrobe) {
          state.wardrobe.inspect(index);
          setMerchCaption(item);
        }
      });
      drawerGrid.appendChild(card);
    });
  }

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
    setCaption(
      "GREATEST HITS VINYL · " + album.year,
      album.title,
      album.artist + " — " + album.note,
      [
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
          label: "Return to Crate",
          onClick: () => {
            if (state.crate) state.crate.returnLifted();
            const sc = DATA.scenes["vinyl-shop"];
            setCaption(sc.eyebrow, sc.title, sc.note, sc.links);
          }
        }
      ]
    );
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
    setCaption(h.eyebrow, h.title, h.note, h.links);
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
    const artists = [...sc.hotspots, sc.mobileTnt].sort((a, b) => a.x - b.x);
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

  /* -------------------- Scene Navigation -------------------- */
  let activeTransCleanup = null;

  function finishTransitionNow() {
    if (typeof activeTransCleanup === "function") {
      const fn = activeTransCleanup;
      activeTransCleanup = null;
      fn();
    }
  }

  function playFilmedTransition(srcUrl, targetSceneId) {
    finishTransitionNow();
    state.transitioning = true;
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

    const commitDest = () => {
      if (committed) return;
      committed = true;
      commitScene(targetSceneId);
    };

    const closeLayer = () => {
      if (closed) return;
      closed = true;
      clearTimeout(safetyTimer);
      commitDest();
      transitionLayer.classList.add("is-fading");
      state.transitioning = false;
      stage.classList.remove("is-transitioning");
      setTimeout(() => {
        transitionLayer.hidden = true;
        transitionLayer.classList.remove("is-fading");
        vid.pause();
        vid.remove();
      }, 400);
    };

    activeTransCleanup = closeLayer;

    const reveal = () => {
      if (revealed || closed) return;
      revealed = true;
      vid.classList.add("is-ready");
      // Swap underlying destination room silently behind the playing transition video
      setTimeout(commitDest, 220);
    };

    const p = vid.play();
    if (p && typeof p.catch === "function") p.catch(() => closeLayer());

    if (typeof vid.requestVideoFrameCallback === "function") {
      vid.requestVideoFrameCallback(reveal);
    } else {
      vid.addEventListener("playing", () => requestAnimationFrame(reveal), { once: true });
    }
    setTimeout(() => {
      if (!revealed && vid.readyState >= 2) reveal();
    }, 600);

    vid.addEventListener("ended", closeLayer, { once: true });
    vid.addEventListener("error", closeLayer, { once: true });
    const safetyTimer = setTimeout(closeLayer, 6500);
  }

  function playCameraMove(targetSceneId, opts) {
    if (state.transitioning) {
      commitScene(targetSceneId);
      return;
    }
    state.transitioning = true;
    stage.classList.add("is-transitioning");

    // Focal point from active hotspot if moving deeper (e.g. 305 Session -> artist room)
    const curSc = DATA.scenes[state.scene];
    const activeHs = curSc && curSc.hotspots
      ? curSc.hotspots.find((h) => h.id === state.activeHotspot || h.go === targetSceneId)
      : null;
    const fx = activeHs ? Math.round(activeHs.x * 100) : 50;
    const fy = activeHs ? Math.round(activeHs.y * 100) : 50;
    const isBack = !!(opts && opts.back);

    cameraEl.style.transformOrigin = fx + "% " + fy + "%";
    cameraEl.classList.add("is-dolly-in");
    cameraEl.style.transform = isBack ? "scale(0.955)" : "scale(1.14)";

    setTimeout(() => {
      commitScene(targetSceneId);
      cameraEl.style.transition = "none";
      cameraEl.style.transformOrigin = "50% 50%";
      cameraEl.style.transform = isBack ? "scale(1.06)" : "scale(0.965)";
      // Force reflow then settle smoothly into destination framing
      void cameraEl.offsetWidth;
      cameraEl.style.transition = "";
      cameraEl.classList.remove("is-dolly-in");
      cameraEl.style.transform = "scale(1)";
      state.transitioning = false;
      stage.classList.remove("is-transitioning");
    }, 340);
  }

  function go(sceneId, opts) {
    const sc = DATA.scenes[sceneId];
    if (!sc) return;

    const instant = !!(opts && opts.instant);
    if (!instant && state.scene && state.scene !== sceneId) {
      const key = state.scene + "->" + sceneId;
      if (TRANSITIONS[key]) {
        playFilmedTransition(TRANSITIONS[key], sceneId);
        return;
      }
      playCameraMove(sceneId, opts);
      return;
    }
    commitScene(sceneId);
  }

  function commitScene(sceneId) {
    const sc = DATA.scenes[sceneId];
    if (!sc) return;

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
      backBtn.onclick = () => go(sc.backTo, { back: true });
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
    updateArtistPicker();
    plate.classList.toggle("is-ambient-breathe", !!sc.ambientBreathe);
    plate.src = media.plate;
    const backdrop = document.getElementById("scene-backdrop");
    if (backdrop) backdrop.style.backgroundImage = 'url("' + media.plate + '")';

    // Swap living video with zero black frame
    swapVideo(media.video || null, token);

    if (state.mobilePortrait) {
      centerPlateX(sc.mobilePortrait.focus);
    } else if (isPortraitPhone() && state.scene !== "vinyl-shop" && typeof sc.mobileFocus === "number") {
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
      loadMerchImages().then((loaded) => {
        if (token === state.navToken && state.wardrobe === w) {
          w.load(loaded);
        }
      });
    } else if (sc.mode === "crate") {
      const crate = new window.AnuelCrate();
      const mobile = isMobile();
      crate.mount(worldLayer, {
        mobile,
        albums: DATA.albums,
        slots: mobile ? DATA.crateGeometry.slotsMobile : DATA.crateGeometry.slotsDesktop,
        well: DATA.crateGeometry.well,
        lip: DATA.crateGeometry.lip,
        plateSrc: sc.plate
      });
      state.crate = crate;
    } else {
      renderHotspots(sc);
    }

    setCaption(sc.eyebrow, sc.title, sc.note, sc.links);
    showHint(sceneId, sc.hint);
    buildDirectory();

    // Update URL hash cleanly for direct deep linking / QA
    if (window.location.hash !== "#" + sceneId) {
      history.replaceState(null, "", "#" + sceneId);
    }
  }

  /* -------------------- Unified Pointer Gestures -------------------- */
  let ptr = null;

  frame.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, .drawer, .room-dialog")) return;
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
  window.addEventListener("hashchange", () => {
    const id = window.location.hash.replace(/^#/, "");
    if (id && DATA.scenes[id] && id !== state.scene) go(id, { instant: true });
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
      introVideo.pause();
      introVideo.removeAttribute("src");
      introVideo.load();
    }, 560);
  }

  function playIntro() {
    state.introActive = true;
    state.introBeatIdx = -1;
    introProgressBar.style.width = "0%";
    introOverlay.classList.remove("is-fading");
    introOverlay.hidden = false;
    introVideo.classList.remove("is-ready");
    introVideo.src = "assets/video/intro-film.mp4";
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
    const dur = introVideo.duration || 45.88;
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
  buildArtistPicker();
  layoutFrame();
  const initial = window.location.hash.replace(/^#/, "");
  if (initial && DATA.scenes[initial]) {
    go(initial, { instant: true });
  } else {
    go("ocean-drive", { instant: true });
    playIntro();
  }
})();
