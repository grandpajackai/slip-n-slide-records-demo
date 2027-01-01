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
    activeHotspot: null
  };

  function isMobile() {
    return window.innerWidth <= 760;
  }

  function isPortraitPhone() {
    return window.innerWidth <= 760 && window.innerHeight > window.innerWidth;
  }

  function layoutFrame() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const aspect = 16 / 9;
    let fw, fh;
    if (isPortraitPhone() && state.scene === "vinyl-shop") {
      // Vinyl room on portrait phones: fit the full crate to the screen width.
      fw = vw;
      fh = vw / aspect;
      state.fitPhone = true;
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
    document.documentElement.classList.toggle("is-fit-phone", isPortraitPhone() && state.scene === "vinyl-shop");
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
  }

  function centerPlateX(normX) {
    const fw = frame.clientWidth || window.innerWidth;
    const desired = (0.5 - normX) * fw;
    state.panX = Math.max(-state.maxPanX, Math.min(state.maxPanX, desired));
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
    vid.className = "plate-video";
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

  /* Mobile portrait: keep station labels inside the screen and clear of the caption */
  function layoutMobileLabels() {
    const spots = [...worldLayer.querySelectorAll(".sns-hotspot")];
    spots.forEach((b) => {
      b.classList.remove("label-above", "label-left", "label-right", "label-hidden");
      const lab = b.querySelector(".pin-label");
      if (lab) { lab.style.transform = ""; }
    });
    if (!isPortraitPhone() || !spots.length) return;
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
    centerPlateX(h.x);
    setCaption(h.eyebrow, h.title, h.note, h.links);
  }

  function renderHotspots(sc) {
    worldLayer.innerHTML = "";
    (sc.hotspots || []).forEach((h) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.id = h.id;
      btn.className = "sns-hotspot" + (h.kind === "lead" ? " is-lead" : h.kind === "door" ? " is-door" : "");
      btn.style.left = (h.x * 100).toFixed(2) + "%";
      btn.style.top = (h.y * 100).toFixed(2) + "%";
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
  function go(sceneId) {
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
      backBtn.onclick = () => go(sc.backTo);
    } else {
      backBtn.hidden = true;
    }
    viewAllBtn.hidden = sc.mode !== "boutique";

    // Reset pan to center (portrait phones pan toward the room's subject)
    state.panX = 0;
    state.panY = 0;
    state.zoom = 1;
    layoutFrame();

    // Update plate & ambient breathe
    plate.classList.toggle("is-ambient-breathe", !!sc.ambientBreathe);
    plate.src = sc.plate;
    const backdrop = document.getElementById("scene-backdrop");
    if (backdrop) backdrop.style.backgroundImage = 'url("' + sc.plate + '")';

    // Swap living video with zero black frame
    swapVideo(sc.video || null, token);

    if (isPortraitPhone() && state.scene !== "vinyl-shop" && typeof sc.mobileFocus === "number") {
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

    if (ptr.mode === "pan" && state.maxPanX > 0) {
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
  roomsBtn.addEventListener("click", () => {
    buildDirectory();
    roomDialog.hidden = false;
  });
  monogramBtn.addEventListener("click", () => {
    buildDirectory();
    roomDialog.hidden = false;
  });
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

  window.addEventListener("resize", layoutFrame);
  window.addEventListener("hashchange", () => {
    const id = window.location.hash.replace(/^#/, "");
    if (id && DATA.scenes[id] && id !== state.scene) go(id);
  });

  /* -------------------- Boot -------------------- */
  buildDrawer();
  buildDirectory();
  layoutFrame();
  const initial = window.location.hash.replace(/^#/, "");
  go(DATA.scenes[initial] ? initial : "ocean-drive");
})();
