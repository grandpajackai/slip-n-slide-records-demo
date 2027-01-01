/*
 * El Arco — La Tienda de Discos Perspective Vinyl Crate
 * matrix3d homography seated directly in the filmed wooden crate,
 * dark wood bin liners, front wooden crate lip occlusion, and mid-lift handoff.
 */
(function (global) {
  const BASE = 320;

  function smootherstep(t) {
    t = Math.max(0, Math.min(1, t));
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  function solveHomography(src, dst) {
    const a = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = src[i];
      const [u, v] = dst[i];
      a.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u]);
      a.push([0, 0, 0, x, y, 1, -v * x, -v * y, v]);
    }
    for (let col = 0; col < 8; col++) {
      let pivot = col;
      for (let row = col + 1; row < 8; row++) {
        if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
      }
      const tmp = a[col]; a[col] = a[pivot]; a[pivot] = tmp;
      const div = a[col][col] || 1e-8;
      for (let k = col; k < 9; k++) a[col][k] /= div;
      for (let row = 0; row < 8; row++) {
        if (row === col) continue;
        const f = a[row][col];
        for (let k = col; k < 9; k++) a[row][k] -= f * a[col][k];
      }
    }
    return [a[0][8], a[1][8], a[2][8], a[3][8], a[4][8], a[5][8], a[6][8], a[7][8], 1];
  }

  function quadMatrix(quad, w, h) {
    const dst = quad.map(([x, y]) => [x * w, y * h]);
    const src = [[0, 0], [BASE, 0], [BASE, BASE], [0, BASE]];
    const m = solveHomography(src, dst);
    return `matrix3d(${m[0]},${m[3]},0,${m[6]},${m[1]},${m[4]},0,${m[7]},0,0,1,0,${m[2]},${m[5]},0,${m[8]})`;
  }

  function lerpQuad(a, b, t) {
    return a.map((p, i) => [p[0] + (b[i][0] - p[0]) * t, p[1] + (b[i][1] - p[1]) * t]);
  }

  function frontQuad(layerW, layerH, mobile) {
    const size = Math.min(layerW * (mobile ? 0.60 : 0.33), layerH * 0.58, 400);
    const x = (layerW - size) / 2;
    const y = layerH * 0.12;
    return [
      [x / layerW, y / layerH],
      [(x + size) / layerW, y / layerH],
      [(x + size) / layerW, (y + size) / layerH],
      [x / layerW, (y + size) / layerH]
    ];
  }

  function AnuelCrate() {
    this.layer = null;
    this.root = null;
    this.albums = [];
    this.slots = [];
    this.lip = [];
    this.wellPoly = [];
    this.offset = 2;
    this.visible = 5;
    this.mobile = false;
    this.lifted = null;
    this.views = [];
    this.plateSrc = "";
    this.raf = 0;
    this.running = false;
  }

  AnuelCrate.prototype._clipPoly = function (el, pts) {
    if (!el || !pts || !pts.length) return;
    el.style.clipPath = "polygon(" + pts.map(([x, y]) => (x * 100).toFixed(2) + "% " + (y * 100).toFixed(2) + "%").join(", ") + ")";
  };

  AnuelCrate.prototype.mount = function (layer, opts) {
    this.unmount();
    this.layer = layer;
    this.mobile = !!(opts && opts.mobile);
    this.slots = (opts && opts.slots) || [];
    this.visible = this.slots.length;
    this.lip = (opts && opts.lip) || [];
    this.wellPoly = (opts && opts.well) || [];
    this.albums = (opts && opts.albums) || [];
    this.plateSrc = (opts && opts.plateSrc) || "";
    // Place index 0 (Real Hasta La Muerte II) in the frontmost slot by default
    this.offset = (this.albums.length - ((this.visible - 1) % Math.max(1, this.albums.length))) % Math.max(1, this.albums.length);
    this.lifted = null;

    this.root = document.createElement("div");
    this.root.className = "shop-crate";
    layer.appendChild(this.root);

    this.well = document.createElement("div");
    this.well.className = "shop-well";
    this.root.appendChild(this.well);
    this._clipPoly(this.well, this.wellPoly);

    this.edge = document.createElement("img");
    this.edge.className = "shop-edge";
    this.edge.alt = "";
    this.edge.src = this.plateSrc;
    this._clipPoly(this.edge, this.lip);

    this.renderSlots();
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.tick();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  };

  AnuelCrate.prototype.unmount = function () {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    if (this.root && this.root.parentNode) this.root.parentNode.removeChild(this.root);
    this.root = null;
    this.views = [];
    this.lifted = null;
  };

  AnuelCrate.prototype.renderSlots = function () {
    if (!this.root) return;
    this.root.querySelectorAll(".shop-bin, .shop-sleeve").forEach((n) => n.remove());
    if (this.edge.parentNode) this.edge.parentNode.removeChild(this.edge);
    const w = this.layer.clientWidth || 1;
    const h = this.layer.clientHeight || 1;
    this.views = [];

    for (let i = 0; i < this.visible; i++) {
      const album = this.albums[(this.offset + i) % this.albums.length];
      const slot = this.slots[i];
      const bin = document.createElement("div");
      bin.className = "shop-bin";
      bin.style.width = BASE + "px";
      bin.style.height = BASE + "px";
      bin.style.zIndex = String(4 + i);
      bin.style.transform = quadMatrix(slot.quad, w, h);
      this.root.appendChild(bin);

      const sleeve = document.createElement("div");
      sleeve.className = "shop-sleeve";
      sleeve.dataset.slot = String(i);
      sleeve.style.width = BASE + "px";
      sleeve.style.height = BASE + "px";
      sleeve.style.zIndex = String(6 + i);
      sleeve.innerHTML = `<img src="${album.cover}" alt="${album.title}" />`;
      sleeve.style.transform = quadMatrix(slot.quad, w, h);
      this.root.appendChild(sleeve);

      this.views.push({ i, album, slot, bin, sleeve, lift: 0, target: 0 });
    }
    this.root.appendChild(this.edge);
  };

  AnuelCrate.prototype.currentQuad = function (view) {
    const w = this.layer.clientWidth || 1;
    const h = this.layer.clientHeight || 1;
    const t = smootherstep(view.lift);
    const u = smootherstep(Math.max(0, (view.lift - 0.14) / 0.86));
    const rise = lerpQuad(view.slot.quad, frontQuad(w, h, this.mobile), t);
    return lerpQuad(rise, frontQuad(w, h, this.mobile), u * 0.35);
  };

  AnuelCrate.prototype.tick = function () {
    const w = this.layer.clientWidth || 1;
    const h = this.layer.clientHeight || 1;
    for (const view of this.views) {
      view.lift += (view.target - view.lift) * 0.11;
      if (Math.abs(view.target - view.lift) < 0.002) view.lift = view.target;
      const quad = this.currentQuad(view);
      view.sleeve.style.transform = quadMatrix(quad, w, h);
      view.sleeve.classList.toggle("is-lifted", view.lift > 0.06 && view.lift < 0.96);
      view.sleeve.classList.toggle("is-open", view.lift >= 0.96);
      view.sleeve.style.zIndex = view.lift > 0.05 ? "40" : String(6 + view.i);
    }
  };

  AnuelCrate.prototype.resize = function () {
    if (!this.root) return;
    const w = this.layer.clientWidth || 1;
    const h = this.layer.clientHeight || 1;
    for (const view of this.views) {
      view.bin.style.transform = quadMatrix(view.slot.quad, w, h);
      view.sleeve.style.transform = quadMatrix(this.currentQuad(view), w, h);
    }
  };

  AnuelCrate.prototype.lift = function (slotIdx) {
    const view = this.views.find((v) => v.i === slotIdx);
    if (!view) return null;
    // Mid-lift handoff: smoothly return previous record while lifting the next
    if (this.lifted && this.lifted !== view) {
      this.lifted.target = 0;
    }
    if (this.lifted === view && view.target === 1) {
      view.target = 0;
      this.lifted = null;
      return null;
    }
    view.target = 1;
    this.lifted = view;
    return view.album;
  };

  AnuelCrate.prototype.returnLifted = function () {
    if (this.lifted) {
      this.lifted.target = 0;
      this.lifted = null;
    }
  };

  AnuelCrate.prototype.browse = function (dir) {
    if (!this.albums.length) return;
    if (this.lifted) this.returnLifted();
    const n = this.albums.length;
    this.offset = (this.offset + dir + n * 4) % n;
    this.renderSlots();
  };

  AnuelCrate.prototype.liftAlbumByIndex = function (albumIdx) {
    if (!this.albums.length) return null;
    const n = this.albums.length;
    const target = ((albumIdx % n) + n) % n;
    let view = this.views.find((v) => this.albums[(this.offset + v.i) % n] === this.albums[target]);
    if (!view) {
      // Rotate crate so target sits in the frontmost slot
      this.offset = (target - (this.visible - 1) + n * 4) % n;
      this.renderSlots();
      view = this.views[this.views.length - 1];
    }
    if (!view) return null;
    if (this.lifted && this.lifted !== view) this.lifted.target = 0;
    view.target = 1;
    this.lifted = view;
    return view.album;
  };

  AnuelCrate.prototype.stepAlbum = function (dir) {
    if (!this.albums.length) return null;
    const n = this.albums.length;
    const curIdx = this.lifted ? this.albums.indexOf(this.lifted.album) : 0;
    const nextIdx = (curIdx + dir + n) % n;
    return this.liftAlbumByIndex(nextIdx);
  };

  global.AnuelCrate = AnuelCrate;
})(window);
