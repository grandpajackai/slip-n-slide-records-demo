/*
 * Slip-N-Slide Records — Horizontal Side-by-Side Vinyl Shelf & Lift Inspect
 * Smooth horizontal browse (drag, wheel, or tap), warm room lighting,
 * wooden crate depth, and crisp lift-to-center inspect with mid-lift handoff.
 */
(function (global) {
  function AnuelCrate() {
    this.layer = null;
    this.root = null;
    this.track = null;
    this.albums = [];
    this.offset = 0;
    this.mobile = false;
    this.lifted = null;
    this.cards = [];
  }

  AnuelCrate.prototype.mount = function (layer, opts) {
    this.unmount();
    this.layer = layer;
    this.mobile = !!(opts && opts.mobile);
    this.albums = (opts && opts.albums) || [];
    this.offset = 0;
    this.lifted = null;

    this.root = document.createElement("div");
    this.root.className = "vinyl-shelf-root";

    this.track = document.createElement("div");
    this.track.className = "vinyl-shelf-track";
    this.root.appendChild(this.track);

    this.cards = this.albums.map((album, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vinyl-sleeve-card shop-sleeve";
      btn.dataset.slot = String(idx);
      btn.setAttribute("aria-label", album.title + " by " + album.artist);
      btn.innerHTML =
        '<span class="vinyl-disc" aria-hidden="true"></span>' +
        '<img src="' + album.cover + '" alt="' + album.title + '" draggable="false" />' +
        '<span class="vinyl-spine-label">' + album.year + " · " + album.artist.split(" (")[0] + "</span>";
      this.track.appendChild(btn);
      return btn;
    });

    // Subtle left/right browse arrows for desktop precision
    const prev = document.createElement("button");
    prev.type = "button";
    prev.className = "vinyl-nav-btn vinyl-nav-prev";
    prev.textContent = "‹";
    prev.setAttribute("aria-label", "Previous records");
    prev.addEventListener("click", (e) => { e.stopPropagation(); this.step(-1); });

    const next = document.createElement("button");
    next.type = "button";
    next.className = "vinyl-nav-btn vinyl-nav-next";
    next.textContent = "›";
    next.setAttribute("aria-label", "Next records");
    next.addEventListener("click", (e) => { e.stopPropagation(); this.step(1); });

    this.root.appendChild(prev);
    this.root.appendChild(next);
    this.root.addEventListener("wheel", (e) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(dx) < 8) return;
      e.preventDefault();
      this.step(dx > 0 ? 1 : -1);
    }, { passive: false });
    layer.appendChild(this.root);
    this.render();
  };

  AnuelCrate.prototype.unmount = function () {
    if (this.root) this.root.remove();
    this.root = null;
    this.track = null;
    this.cards = [];
    this.lifted = null;
  };

  AnuelCrate.prototype.render = function () {
    const n = this.albums.length;
    if (!n || !this.cards.length) return;
    const spread = this.mobile ? 128 : 168;
    this.cards.forEach((card, idx) => {
      // Shortest signed circular distance from current center offset
      let rel = idx - this.offset;
      while (rel > n / 2) rel -= n;
      while (rel < -n / 2) rel += n;

      const isLifted = this.lifted === idx;
      card.classList.toggle("is-lifted", isLifted);
      card.classList.toggle("is-dimmed", this.lifted !== null && !isLifted);

      if (isLifted) {
        card.style.transform = "translate3d(-50%, -62%, 120px) scale(1.22) rotateY(0deg)";
        card.style.zIndex = "40";
        card.style.opacity = "1";
      } else {
        const abs = Math.abs(rel);
        const x = rel * spread;
        const z = -abs * 48;
        const rotY = Math.max(-28, Math.min(28, rel * -11));
        const sc = Math.max(0.76, 1 - abs * 0.08);
        card.style.transform =
          "translate3d(calc(-50% + " + x.toFixed(1) + "px), -34%, " + z.toFixed(1) + "px) scale(" + sc.toFixed(3) + ") rotateY(" + rotY.toFixed(1) + "deg)";
        card.style.zIndex = String(20 - Math.round(abs * 3));
        card.style.opacity = abs > (this.mobile ? 1.8 : 2.8) ? "0" : String(Math.max(0.45, 1 - abs * 0.16));
      }
    });
  };

  AnuelCrate.prototype.browse = function (dir) {
    this.step(dir);
  };

  AnuelCrate.prototype.lift = function (slotIdx) {
    return this.liftSlot(slotIdx);
  };

  AnuelCrate.prototype.step = function (dir) {
    const n = this.albums.length;
    if (!n) return;
    this.offset = (this.offset + dir + n) % n;
    if (this.lifted !== null) this.lifted = this.offset;
    this.render();
  };

  AnuelCrate.prototype.liftSlot = function (slotIdx) {
    if (slotIdx < 0 || slotIdx >= this.albums.length) return null;
    if (this.lifted === slotIdx) {
      this.returnLifted();
      return null;
    }
    this.offset = slotIdx;
    this.lifted = slotIdx;
    this.render();
    return this.albums[slotIdx];
  };

  AnuelCrate.prototype.stepAlbum = function (dir) {
    const n = this.albums.length;
    if (!n) return null;
    const base = this.lifted !== null ? this.lifted : this.offset;
    const nextIdx = (base + dir + n) % n;
    this.offset = nextIdx;
    this.lifted = nextIdx;
    this.render();
    return this.albums[nextIdx];
  };

  AnuelCrate.prototype.returnLifted = function () {
    this.lifted = null;
    this.render();
  };

  AnuelCrate.prototype.resize = function () {
    this.render();
  };

  global.AnuelCrate = AnuelCrate;
})(window);
