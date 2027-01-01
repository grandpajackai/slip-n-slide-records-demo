/*
 * El Arco — La Boutique RHLM WebGL2 Cloth Simulation on Wooden Hangers
 * Upgraded for buttery kinetic inertia, smooth trackpad/mouse/touch glide,
 * gaussian sleeve lag, neighbor separation, and pull-to-inspect + twist.
 */
(function (global) {
  const REST_YAW = -0.66;
  const DT = 1 / 120;
  const COLS = 8;
  const ROWS = 12;
  const INSPECT_TWIST = 0.64;

  const VERT = `#version 300 es
    in vec2 a_uv;
    in vec3 a_pos;
    uniform vec2 u_res;
    out vec2 v_uv;
    out float v_shade;
    void main() {
      vec2 clip = vec2((a_pos.x / u_res.x) * 2.0 - 1.0, 1.0 - (a_pos.y / u_res.y) * 2.0);
      gl_Position = vec4(clip, clamp(a_pos.z * 0.001, -0.95, 0.95), 1.0);
      v_uv = a_uv;
      v_shade = 1.06 - 0.20 * a_uv.x;
    }
  `;

  const FRAG = `#version 300 es
    precision mediump float;
    in vec2 v_uv;
    in float v_shade;
    uniform sampler2D u_tex;
    uniform float u_opacity;
    uniform float u_dark;
    out vec4 outColor;
    void main() {
      vec4 c = texture(u_tex, v_uv);
      if (c.a < 0.06) discard;
      c.rgb *= v_shade * u_dark;
      // Warm travertine boutique bounce light
      c.rgb = mix(c.rgb, c.rgb * vec3(1.07, 0.99, 0.89), 0.32);
      outColor = vec4(c.rgb, c.a * u_opacity);
    }
  `;

  function compile(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(sh) || "shader error");
    }
    return sh;
  }

  function makeProgram(gl) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(p) || "program link error");
    }
    return p;
  }

  function gauss(row, sigma) {
    const t = row / Math.max(1, ROWS - 1);
    return Math.exp(-(t * t) / (2 * sigma * sigma));
  }

  function createMesh() {
    const pts = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const u = c / (COLS - 1);
        const v = r / (ROWS - 1);
        pts.push({ u, v, x: u - 0.5, y: v, z: 0, px: u - 0.5, py: v, pz: 0 });
      }
    }
    return pts;
  }

  function idx(r, c) { return r * COLS + c; }

  function AnuelWardrobe() {
    this.canvas = null;
    this.inspectCanvas = null;
    this.gl = null;
    this.igl = null;
    this.ctx2d = null;
    this.ictx2d = null;
    this.fallback2d = false;
    this.program = null;
    this.iprogram = null;
    this.items = [];
    this.rail = [[0.295, 0.432], [0.755, 0.432]];
    this.running = false;
    this.acc = 0;
    this.last = 0;
    this.opacity = 1;
    this.opacityTarget = 1;
    this.inspecting = null;
    this.sliding = null;
    this.insertOpen = false;
    this.marker = null;
    this.raf = 0;
    this.mobile = false;
    this._hitCanvases = new WeakMap();
  }

  AnuelWardrobe.prototype.mount = function (canvas, inspectCanvas, opts) {
    this.canvas = canvas;
    this.inspectCanvas = inspectCanvas;
    this.marker = opts && opts.marker;
    this.mobile = !!(opts && opts.mobile);
    if (opts && opts.rail) this.rail = opts.rail;
    canvas.hidden = false;
    inspectCanvas.hidden = false;
    this.opacity = 1;
    this.opacityTarget = 1;

    const glOpts = { alpha: true, premultipliedAlpha: false, antialias: true, preserveDrawingBuffer: false };
    try {
      this.gl = canvas.getContext("webgl2", glOpts);
      this.igl = inspectCanvas.getContext("webgl2", glOpts);
      if (this.gl && this.igl) {
        this.program = makeProgram(this.gl);
        this.iprogram = makeProgram(this.igl);
        this._setupGL(this.gl, this.program);
        this._setupGL(this.igl, this.iprogram);
        this.fallback2d = false;
      } else {
        throw new Error("no webgl2");
      }
    } catch (_) {
      this.fallback2d = true;
      this.ctx2d = canvas.getContext("2d");
      this.ictx2d = inspectCanvas.getContext("2d");
    }
    this.resize();
  };

  AnuelWardrobe.prototype.unmount = function () {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.inspecting = null;
    this.sliding = null;
    if (this.marker) this.marker.hidden = true;
    if (this.canvas) {
      this.canvas.classList.remove("is-ready", "is-defocused");
      this.canvas.hidden = true;
    }
    if (this.inspectCanvas) {
      this.inspectCanvas.classList.remove("is-ready");
      this.inspectCanvas.hidden = true;
    }
  };

  AnuelWardrobe.prototype._setupGL = function (gl, program) {
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const uv = [];
    const indices = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        uv.push(c / (COLS - 1), r / (ROWS - 1));
      }
    }
    for (let r = 0; r < ROWS - 1; r++) {
      for (let c = 0; c < COLS - 1; c++) {
        const a = idx(r, c);
        const b = idx(r, c + 1);
        const d = idx(r + 1, c);
        const e = idx(r + 1, c + 1);
        indices.push(a, d, b, b, d, e);
      }
    }
    const uvBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    const posBuf = gl.createBuffer();
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
    program._uvBuf = uvBuf;
    program._posBuf = posBuf;
    program._ibo = ibo;
    program._count = indices.length;
    program._locUv = gl.getAttribLocation(program, "a_uv");
    program._locPos = gl.getAttribLocation(program, "a_pos");
    program._uRes = gl.getUniformLocation(program, "u_res");
    program._uTex = gl.getUniformLocation(program, "u_tex");
    program._uOpacity = gl.getUniformLocation(program, "u_opacity");
    program._uDark = gl.getUniformLocation(program, "u_dark");
  };

  AnuelWardrobe.prototype.resize = function () {
    if (!this.canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, this.canvas.clientWidth || this.canvas.parentElement.clientWidth);
    const h = Math.max(1, this.canvas.clientHeight || this.canvas.parentElement.clientHeight);
    const nw = Math.round(w * dpr);
    const nh = Math.round(h * dpr);
    [this.canvas, this.inspectCanvas].forEach((c) => {
      if (c.width !== nw || c.height !== nh) {
        c.width = nw;
        c.height = nh;
      }
    });
    if (this.gl) this.gl.viewport(0, 0, nw, nh);
    if (this.igl) this.igl.viewport(0, 0, nw, nh);
  };

  AnuelWardrobe.prototype.railPoint = function (t) {
    const pts = this.rail;
    const x = pts[0][0] + (pts[pts.length - 1][0] - pts[0][0]) * t;
    const y = pts[0][1] + (pts[pts.length - 1][1] - pts[0][1]) * t;
    return { x, y };
  };

  AnuelWardrobe.prototype.restSlot = function (index, count) {
    const n = count == null ? this.items.length : count;
    if (n <= 1) return 0.5;
    // Keep the original 8-piece rack's hook spacing so fewer pieces still hang packed and overlapping.
    const step = Math.min(0.88 / (n - 1), 0.88 / 7);
    return 0.5 + (index - (n - 1) / 2) * step;
  };

  AnuelWardrobe.prototype._upload = function (gl, img) {
    if (!gl || !img) return null;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    return tex;
  };

  AnuelWardrobe.prototype.load = function (garments) {
    this.items = garments.map((g, i) => {
      const t = this.restSlot(i, garments.length);
      return {
        item: g.item,
        image: g.image,
        texture: null,
        inspectTexture: null,
        mesh: createMesh(),
        slot: t,
        slotTarget: t,
        slotVel: 0,
        yaw: REST_YAW,
        yawTarget: REST_YAW,
        inspect: 0,
        inspectTarget: 0,
        lift: 0,
        carry: 0,
        twist: 0,
        twistTarget: 0,
        hookLag: 0
      };
    });
    if (!this.fallback2d && this.gl) {
      this.items.forEach((g) => {
        if (!g.image) return;
        g.texture = this._upload(this.gl, g.image);
        g.inspectTexture = this._upload(this.igl, g.image);
      });
    }
    this.running = true;
    this.opacity = 1;
    this.last = performance.now();
    this.acc = 0;
    this.draw();
    if (!this.raf) this._loop();
  };

  AnuelWardrobe.prototype._loop = function () {
    if (!this.running) return;
    const now = performance.now();
    const elapsed = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.acc += elapsed;
    while (this.acc >= DT) {
      this._step(DT);
      this.acc -= DT;
    }
    this.opacity += (this.opacityTarget - this.opacity) * 0.16;
    if (Math.abs(this.opacityTarget - this.opacity) < 0.008) this.opacity = this.opacityTarget;
    this.draw();
    this.raf = requestAnimationFrame(() => this._loop());
  };

  AnuelWardrobe.prototype._step = function (dt) {
    const n = this.items.length;
    const restGap = n > 1 ? 0.88 / (n - 1) : 0.1;
    const minGap = restGap * (this.mobile ? 0.72 : 0.68);

    this.items.forEach((g, i) => {
      const sliding = this.sliding === i;
      if (!sliding) {
        // Silky spring-damper with preserved kinetic velocity from flicks
        const spring = (g.slotTarget - g.slot) * 26;
        g.slotVel += spring * dt;
        g.slotVel *= Math.pow(0.055, dt);
        g.slot += g.slotVel * dt;
        if (Math.abs(g.slotVel) < 0.002 && Math.abs(g.slotTarget - g.slot) < 0.001) {
          g.slotVel = 0;
          g.slot = g.slotTarget;
        }
      }
      g.inspect += (g.inspectTarget - g.inspect) * Math.min(1, dt * 10);
      g.yaw += (g.yawTarget - g.yaw) * Math.min(1, dt * 8.5);
      g.twist += (g.twistTarget - g.twist) * Math.min(1, dt * 12);
      g.lift += ((sliding || g.carry > 0 ? 1 : 0) - g.lift) * Math.min(1, dt * 11);
      if (g.carry > 0) g.carry = Math.max(0, g.carry - dt * 1.9);
    });

    // Neighbor separation so sliding one garment smoothly parts its neighbors.
    // Only while a piece is held: once released, every garment springs to its
    // committed slot (the carried piece is lifted), so a rearranged piece can
    // pass its neighbours instead of jamming against them short of its hook.
    const order = this.items.map((g, i) => ({ g, i })).sort((a, b) => a.g.slot - b.g.slot);
    for (let i = 0; this.sliding != null && i < order.length - 1; i++) {
      const left = order[i];
      const right = order[i + 1];
      if (left.g.inspect > 0.35 || right.g.inspect > 0.35) continue;
      const gap = right.g.slot - left.g.slot;
      const need = minGap * (this.insertOpen ? 1.32 : 1);
      if (gap < need) {
        const push = (need - gap) * 0.48;
        if (this.sliding !== left.i) {
          left.g.slot -= push;
          left.g.slotVel -= push * 6;
        }
        if (this.sliding !== right.i) {
          right.g.slot += push;
          right.g.slotVel += push * 6;
        }
      }
    }

    const nowMs = performance.now();
    this.items.forEach((g) => {
      g.slot = Math.max(0.03, Math.min(0.97, g.slot));
      const hook = this.railPoint(g.slot);
      const dx = hook.x - (g._hx == null ? hook.x : g._hx);
      g._hx = hook.x;
      g.hookLag += (dx - g.hookLag) * 0.22;

      g.mesh.forEach((p) => {
        const pin = p.v < 0.02;
        const lag = gauss(p.v * (ROWS - 1), 0.44);
        const sleeve = p.u < 0.20 || p.u > 0.80 ? 1.32 : 1.0;
        const restX = p.u - 0.5;
        const restY = p.v;
        if (pin) {
          p.x = restX; p.y = restY; p.z = 0;
          p.px = p.x; p.py = p.y;
          return;
        }
        const vx = (p.x - p.px) * 0.91;
        const vy = (p.y - p.py) * 0.91;
        p.px = p.x; p.py = p.y;
        p.x += vx;
        p.y += vy + 1.5 * dt * dt * 60;
        const follow = 0.20 + lag * 0.52;
        p.x += (restX - g.hookLag * sleeve * (1 - lag) * 11 - p.x) * follow;
        p.y += (restY - p.y) * (0.24 + lag * 0.2);
        const ambient = Math.sin(p.v * 5.2 + nowMs * 0.0011 + g.slot * 9) * 0.003 * (1 - lag);
        p.x += ambient;
        p.z = Math.sin(p.u * Math.PI) * 0.038 * (1 - g.inspect);
      });
      this._constrain(g.mesh);
    });
  };

  AnuelWardrobe.prototype._constrain = function (mesh) {
    for (let k = 0; k < 2; k++) {
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const p = mesh[idx(r, c)];
          if (c < COLS - 1) this._spring(p, mesh[idx(r, c + 1)], 1 / (COLS - 1));
          if (r < ROWS - 1) this._spring(p, mesh[idx(r + 1, c)], 1 / (ROWS - 1));
        }
      }
    }
  };

  AnuelWardrobe.prototype._spring = function (a, b, rest) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 1e-6;
    const diff = ((dist - rest) / dist) * 0.45;
    const ox = dx * diff;
    const oy = dy * diff;
    if (a.v >= 0.02) { a.x += ox; a.y += oy; }
    if (b.v >= 0.02) { b.x -= ox; b.y -= oy; }
  };

  AnuelWardrobe.prototype.layoutOf = function (g, inspecting) {
    const w = this.canvas.clientWidth || 1;
    const h = this.canvas.clientHeight || 1;
    const hook = this.railPoint(g.slot);
    const depth = 0.86 + g.slot * 0.16;
    const drop = (this.mobile ? 0.44 : 0.46) * depth;
    const img = g.image;
    const aspect = img ? (img.naturalWidth || img.width) / Math.max(1, img.naturalHeight || img.height) : 0.70;
    let gh = h * drop;
    let gw = gh * aspect * 0.82;
    let cx = hook.x * w;
    let cy = hook.y * h - gh * 0.022;
    let yaw = g.yaw + g.twist;

    if (inspecting || g.inspect > 0.01) {
      const t = inspecting ? Math.max(g.inspect, 0.001) : g.inspect;
      const ih = h * (this.mobile ? 0.60 : 0.70);
      const iw = ih * aspect;
      const ix = w * (this.mobile ? 0.50 : 0.54);
      const iy = h * 0.14;
      cx = cx + (ix - cx) * t;
      cy = cy + (iy - cy) * t;
      gw = gw + (iw - gw) * t;
      gh = gh + (ih - gh) * t;
      yaw = yaw * (1 - t) + g.twist * t;
    }
    const lift = g.lift * h * 0.016 + g.carry * h * 0.026;
    return { w, h, cx, cy: cy - lift, gw, gh, yaw, hook };
  };

  AnuelWardrobe.prototype.project = function (g, p, lay) {
    const lx = p.x * lay.gw;
    const ly = p.y * lay.gh;
    const cos = Math.cos(lay.yaw);
    const sin = Math.sin(lay.yaw);
    const packed = Math.abs(lay.yaw) > 0.25 && g.inspect < 0.2 ? 0.76 : 1;
    const x = lx * cos * packed;
    const z = lx * sin;
    const persp = 1 / (1 + z * 0.0012);
    const railDrop = lx * sin * 0.14;
    return { x: lay.cx + x * persp, y: lay.cy + ly * persp + railDrop, z };
  };

  AnuelWardrobe.prototype.draw = function () {
    if (!this.canvas) return;
    const inspecting = this.inspecting;
    if (this.fallback2d) {
      this._draw2d();
    } else {
      const gl = this.gl;
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      this.items
        .map((g, i) => ({ g, i }))
        .sort((a, b) => a.g.slot - b.g.slot)
        .forEach(({ g, i }) => {
          if (inspecting === i) return;
          this._drawGarmentGL(gl, this.program, g, false, inspecting != null);
        });

      const igl = this.igl;
      igl.viewport(0, 0, this.inspectCanvas.width, this.inspectCanvas.height);
      igl.clearColor(0, 0, 0, 0);
      igl.clear(gl.COLOR_BUFFER_BIT);
      if (inspecting != null && this.items[inspecting]) {
        this._drawGarmentGL(igl, this.iprogram, this.items[inspecting], true, false);
      }
    }
    this.canvas.classList.toggle("is-defocused", inspecting != null);
    this.canvas.classList.toggle("is-ready", this.opacity > 0.02);
    this.inspectCanvas.classList.toggle("is-ready", inspecting != null && this.opacity > 0.02);
  };

  AnuelWardrobe.prototype._drawGarmentGL = function (gl, program, g, inspecting, dimRack) {
    if (!g.image) return;
    const tex = inspecting ? g.inspectTexture : g.texture;
    if (!tex) return;
    const lay = this.layoutOf(g, inspecting);
    const pos = [];
    for (let i = 0; i < g.mesh.length; i++) {
      const q = this.project(g, g.mesh[i], lay);
      pos.push(q.x, q.y, q.z);
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, program._uvBuf);
    gl.enableVertexAttribArray(program._locUv);
    gl.vertexAttribPointer(program._locUv, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, program._posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(program._locPos);
    gl.vertexAttribPointer(program._locPos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, program._ibo);
    gl.uniform2f(program._uRes, lay.w, lay.h);
    gl.uniform1f(program._uOpacity, this.opacity);
    gl.uniform1f(program._uDark, dimRack ? 0.68 : 1.0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(program._uTex, 0);
    gl.drawElements(gl.TRIANGLES, program._count, gl.UNSIGNED_SHORT, 0);
  };

  AnuelWardrobe.prototype._draw2d = function () {
    const dpr = this.canvas.width / Math.max(1, this.canvas.clientWidth);
    const drawSet = (ctx, onlyInspect) => {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.scale(dpr, dpr);
      ctx.globalAlpha = this.opacity;
      this.items
        .map((g, i) => ({ g, i }))
        .sort((a, b) => a.g.slot - b.g.slot)
        .forEach(({ g, i }) => {
          if (onlyInspect && this.inspecting !== i) return;
          if (!onlyInspect && this.inspecting === i) return;
          if (!g.image) return;
          const lay = this.layoutOf(g, onlyInspect);
          ctx.save();
          ctx.translate(lay.cx, lay.cy);
          ctx.scale(Math.max(0.28, Math.cos(lay.yaw)), 1);
          ctx.drawImage(g.image, -lay.gw / 2, 0, lay.gw, lay.gh);
          ctx.restore();
        });
      ctx.restore();
    };
    drawSet(this.ctx2d, false);
    drawSet(this.ictx2d, true);
  };

  AnuelWardrobe.prototype.hitTest = function (px, py) {
    // Check front-to-back (higher slot = further right/front)
    const order = this.items.map((g, i) => ({ g, i })).sort((a, b) => b.g.slot - a.g.slot);
    for (const { g, i } of order) {
      if (this.inspecting === i) continue;
      const lay = this.layoutOf(g, false);
      const halfW = lay.gw * Math.max(0.34, Math.abs(Math.cos(lay.yaw))) * 0.55;
      if (px >= lay.cx - halfW && px <= lay.cx + halfW && py >= lay.cy - 18 && py <= lay.cy + lay.gh) {
        return i;
      }
    }
    return -1;
  };

  AnuelWardrobe.prototype.startSlide = function (index) {
    if (index < 0 || index >= this.items.length) return;
    this.sliding = index;
    this.insertOpen = true;
    this.items[index].slotVel = 0;
  };

  AnuelWardrobe.prototype.moveSlide = function (index, normX, velNormX) {
    const g = this.items[index];
    if (!g) return;
    const x0 = this.rail[0][0];
    const x1 = this.rail[this.rail.length - 1][0];
    const t = Math.max(0.04, Math.min(0.96, (normX - x0) / Math.max(0.01, x1 - x0)));
    g.slot = t;
    g.slotTarget = t;
    g.slotVel = velNormX || 0;
    if (this.marker) {
      const pt = this.railPoint(t);
      this.marker.hidden = false;
      this.marker.style.left = (pt.x * 100).toFixed(2) + "%";
      this.marker.style.top = (pt.y * 100).toFixed(2) + "%";
    }
  };

  AnuelWardrobe.prototype.endSlide = function (index, releaseVel) {
    const g = this.items[index];
    if (g) {
      // Carry kinetic inertia smoothly to projected landing slot
      const projected = Math.max(0.05, Math.min(0.95, g.slot + (releaseVel || 0) * 0.14));
      g.slotTarget = projected;
      g.slotVel = (releaseVel || 0) * 0.65;
      g.carry = 0.85;
    }
    this.sliding = null;
    this.insertOpen = false;
    if (this.marker) this.marker.hidden = true;
    // Rebalance clean slot order so rack stays evenly spaced & never bunches
    const sorted = this.items.map((item, i) => ({ item, i })).sort((a, b) => a.item.slotTarget - b.item.slotTarget);
    sorted.forEach((entry, rank) => {
      entry.item.slotTarget = this.restSlot(rank, sorted.length);
    });
  };

  AnuelWardrobe.prototype.nudgeAll = function (deltaSlot) {
    // Desktop trackpad/wheel (and empty-rail drag): glide the whole rail as one
    // piece and keep it where it lands, clamped so the end garments stay on the rail.
    if (!this.items.length || !deltaSlot) return;
    let d = deltaSlot;
    const targets = this.items.map((g) => g.slotTarget);
    const lo = Math.min.apply(null, targets);
    const hi = Math.max.apply(null, targets);
    if (lo + d < 0.04) d = Math.min(0, 0.04 - lo);
    if (hi + d > 0.96) d = Math.max(0, 0.96 - hi);
    this.items.forEach((g) => {
      g.slotTarget += d;
      g.slotVel += d * 1.6;
    });
  };

  AnuelWardrobe.prototype.inspect = function (index) {
    if (index == null || index < 0 || index >= this.items.length) {
      this.closeInspect();
      return null;
    }
    this.items.forEach((g, i) => {
      g.inspectTarget = i === index ? 1 : 0;
      g.yawTarget = i === index ? 0 : REST_YAW;
      g.twistTarget = 0;
    });
    this.inspecting = index;
    return this.items[index].item;
  };

  AnuelWardrobe.prototype.setTwist = function (rad) {
    if (this.inspecting == null) return;
    const g = this.items[this.inspecting];
    if (g) g.twistTarget = Math.max(-INSPECT_TWIST, Math.min(INSPECT_TWIST, rad));
  };

  AnuelWardrobe.prototype.closeInspect = function () {
    if (this.inspecting != null && this.items[this.inspecting]) {
      this.items[this.inspecting].carry = 0.75;
    }
    this.items.forEach((g) => {
      g.inspectTarget = 0;
      g.yawTarget = REST_YAW;
      g.twistTarget = 0;
    });
    this.inspecting = null;
  };

  global.AnuelWardrobe = AnuelWardrobe;
})(window);
