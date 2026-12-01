// Home hero (key and lock) as approved on the canvas, 2026-11-29 (W-0141); phone still frame added 2026-12-01 (W-0144).
// Copied from the canvas Home artboard (Main.dc.html). It also holds the canvas's nav and Problems row logic.
// Spec: docs/home-hero.md. Port it into the React build; don't ship this file as is.


// Hero: scattered access data (users, roles, entitlements) gathers into a
// wireframe key and padlock; risks calm as they settle; the key turns, the
// shackle closes, the key dissolves, and the lock settles centred with three
// lines beside it. Hover the lock once settled for a scan. 2D canvas with a
// 3D projection, no library. Reduced motion shows the final frame.

class Component extends DCLogic {
  // Phone menu (phone v1): below 900px the nav sits behind a menu button; a dropdown
  // opens in place of the list, with a back button. Hover never opens menus on phones.
  toggleNav = () => this.setState({ navOpen: !this.state.navOpen, menu: null });
  backNav = () => this.setState({ menu: null });

  renderVals() {
    const v = this.pageVals();
    const s = this.state || {};
    if (s.navOpen) Object.keys(v).forEach((k) => { if (k.startsWith('hover_')) v[k] = () => {}; });
    return {
      ...v,
      toggleNav: this.toggleNav,
      backNav: this.backNav,
      navExp: s.navOpen ? 'true' : 'false',
      navCls: 'hdr' + (s.navOpen ? ' nav-open' : '') + (s.menu ? ' menu-open' : ''),
    };
  }

  state = { paused: false, reduced: false, words: 0, signed: [true, false, false, false, false, false, false], menu: null };

  // Nav dropdowns (W-0109): one menu open at a time. Click, Enter, or Space toggles a tab (a real button);
  // hover opens on desktop; Escape, moving the pointer off the header, or tabbing out of it closes.
  menuKeys = ['product', 'solutions', 'erp', 'resources', 'pricing', 'who'];

  toggleMenu(key) {
    this.setState({ menu: this.state.menu === key ? null : key });
  }

  closeMenu = () => {
    if (this.state.menu) this.setState({ menu: null });
  };

  menuKey = (e) => {
    if (e.key === 'Escape') this.closeMenu();
  };

  menuBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) this.closeMenu();
  };

  // Problems summary (W-0104): sign a row the first time it is hovered or focused, and keep it signed.
  sign(i) {
    if (this.state.signed[i]) return;
    const signed = this.state.signed.slice();
    signed[i] = true;
    this.setState({ signed });
  }

  pageVals() {
    const { paused, reduced, words } = this.state;
    const cls = (i) => (words > i ? 'word on' : 'word');
    const rowVals = {};
    this.state.signed.forEach((on, i) => {
      rowVals[`row${i + 1}`] = on ? 'cs-row cs-on' : 'cs-row';
      rowVals[`sign${i + 1}`] = () => this.sign(i);
    });
    const navVals = { closeMenu: this.closeMenu, menuKey: this.menuKey, menuBlur: this.menuBlur };
    this.menuKeys.forEach((key) => {
      const on = this.state.menu === key;
      navVals[`${key}Open`] = on;
      navVals[`${key}Exp`] = on ? 'true' : 'false';
      navVals[`open_${key}`] = () => this.toggleMenu(key);
      navVals[`hover_${key}`] = () => this.setState({ menu: key });
    });
    return {
      ...rowVals,
      ...navVals,
      w1: cls(0),
      w2: cls(1),
      w3: cls(2),
      setCanvas: this.setCanvas,
      setHero: this.setHero,
      togglePause: this.togglePause,
      replay: this.replay,
      showControls: !reduced,
      paused,
      playing: !paused,
      pauseLabel: paused ? 'Play the animation' : 'Pause the animation',
      pauseText: paused ? 'Play' : 'Pause',
    };
  }

  colors = {
    user: [251, 241, 238],
    role: [185, 128, 71],
    perm: [196, 171, 187],
    risk: [218, 84, 49],
    line: [196, 171, 187],
    secure: [214, 160, 102],
  };

  // Seconds on the intro timeline.
  beats = {
    gatherStart: 0.3, gatherEnd: 3.1,
    insertStart: 3.1, insertEnd: 4.5,
    turnStart: 4.5, turnEnd: 5.2,
    swingStart: 5.0, swingEnd: 5.8,
    dropStart: 5.8, dropEnd: 6.25,
    pulseStart: 6.2, pulseEnd: 7.6,
    keyOutStart: 7.1, keyOutEnd: 8.3,
    centerStart: 7.5, centerEnd: 9.3,
    words: [8.7, 9.1, 9.5],
    idleStart: 9.6,
  };

  lock = { x: 0.95, y: -0.12, hx: 0.17, hy: 0.36, hz: 0.46, holeY: 0.06 };
  shackle = { R: 0.29, L: 0.24, lift: 0.22, swing: 1.9 };
  key = { startX: -0.9, insert: 0.3 };

  setCanvas = (el) => { this.canvas = el; };
  setHero = (el) => { this.hero = el; };

  togglePause = () => {
    const paused = !this.state.paused;
    this.setState({ paused });
    if (paused) this.stop();
    else this.syncLoop();
  };

  replay = () => {
    this.t = 0;
    this.setState({ paused: false, words: 0 });
    if (this.inView && !document.hidden) this.play();
    if (this.ctx) this.draw();
  };


  componentDidMount() {
    // Phones (760px and under) get the finished lock as a still frame, like reduced motion.
    this.phone = window.matchMedia('(max-width: 760px)').matches;
    this.reduced = this.phone || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.reduced) this.setState({ reduced: true, words: 3 });
    this.t = this.reduced ? 99 : 0;
    this.mouse = { x: 0, y: 0, tx: 0, ty: 0, px: -999, py: -999, in: false };
    this.hover = 0;
    this.build(this.rng(41));
    this.unmounted = false;
    this.bootTimer = setTimeout(() => this.boot(), 120);
  }

  componentWillUnmount() {
    this.unmounted = true;
    clearTimeout(this.bootTimer);
    this.stop();
    if (this.resizeObs) this.resizeObs.disconnect();
    if (this.viewObs) this.viewObs.disconnect();
    if (this.hero) {
      this.hero.removeEventListener('pointermove', this.onPointer);
      this.hero.removeEventListener('pointerleave', this.onLeave);
    }
    document.removeEventListener('visibilitychange', this.onVisibility);
  }

  boot() {
    if (!this.canvas || this.unmounted) return;
    this.ctx = this.canvas.getContext('2d');
    this.resizeObs = new ResizeObserver(() => this.resize());
    this.resizeObs.observe(this.canvas);
    this.resize();
    if (this.reduced) return;
    this.onPointer = (e) => {
      const r = this.hero.getBoundingClientRect();
      this.mouse.tx = (e.clientX - r.left) / r.width - 0.5;
      this.mouse.ty = (e.clientY - r.top) / r.height - 0.5;
      // Pixel position in canvas space, for the hover on the lock.
      this.mouse.px = ((e.clientX - r.left) / r.width) * this.w;
      this.mouse.py = ((e.clientY - r.top) / r.height) * this.h;
      this.mouse.in = true;
    };
    this.onLeave = () => {
      this.mouse.in = false;
      this.mouse.tx = 0;
      this.mouse.ty = 0;
    };
    if (this.hero) {
      this.hero.addEventListener('pointermove', this.onPointer);
      this.hero.addEventListener('pointerleave', this.onLeave);
    }
    this.viewObs = new IntersectionObserver(([entry]) => {
      this.inView = entry.isIntersecting;
      this.syncLoop();
    });
    this.viewObs.observe(this.canvas);
    this.onVisibility = () => this.syncLoop();
    document.addEventListener('visibilitychange', this.onVisibility);
  }

  syncLoop() {
    if (this.inView && !document.hidden && !this.state.paused) this.play();
    else this.stop();
  }

  play() {
    if (this.rafId || this.reduced || !this.ctx) return;
    this.last = performance.now();
    const tick = (now) => {
      const dt = Math.min(now - this.last, 50);
      // Full frame rate for the intro, about 30 fps once it idles.
      if (this.t < this.beats.idleStart || this.mouse.in || dt >= 33) {
        this.t += (dt / 1000) * (this.props.speed ?? 1);
        this.last = now;
        this.syncWords();
        this.draw();
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  // Fade the three lines in, one at a time, as the lock settles.
  syncWords() {
    const shown = this.beats.words.filter((at) => this.t >= at).length;
    if (shown !== this.state.words) this.setState({ words: shown });
  }

  stop() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { clientWidth: w, clientHeight: h } = this.canvas;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.w = w;
    this.h = h;
    this.draw();
  }

  // ---------- geometry ----------

  rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Resample a polyline to points about `step` apart.
  resample(pts, closed, step = 0.042) {
    const src = closed ? pts.concat([pts[0]]) : pts;
    const out = [src[0]];
    let carry = 0;
    for (let i = 1; i < src.length; i++) {
      const a = src[i - 1], b = src[i];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      let d = step - carry;
      while (d <= len) {
        const f = d / len;
        out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]);
        d += step;
      }
      carry = len - (d - step);
    }
    if (closed) out.pop();
    else out.push(src[src.length - 1]);
    return out;
  }

  // Rounded rectangle in the y-z plane at depth x.
  roundRect(x, hy, hz, r) {
    const pts = [];
    const corners = [[hy - r, hz - r, 0], [hy - r, -hz + r, Math.PI / 2], [-hy + r, -hz + r, Math.PI], [-hy + r, hz - r, Math.PI * 1.5]];
    corners.forEach(([cy, cz, a0]) => {
      for (let k = 0; k <= 6; k++) {
        const a = a0 + (k / 6) * (Math.PI / 2);
        pts.push([x, cy + Math.sin(a) * r, cz + Math.cos(a) * r]);
      }
    });
    return pts;
  }

  circleYZ(x, cy, cz, r, n = 24) {
    return Array.from({ length: n }, (_, k) => {
      const a = (k / n) * Math.PI * 2;
      return [x, cy + Math.sin(a) * r, cz + Math.cos(a) * r];
    });
  }

  circleXY(cx, cy, z, r, n = 28) {
    return Array.from({ length: n }, (_, k) => {
      const a = (k / n) * Math.PI * 2;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z];
    });
  }

  build(rand) {
    this.nodes = [];
    this.edges = [];
    const L = this.lock, S = this.shackle;

    // Add a curve to a part: its points, plus edges between neighbours.
    const curve = (part, pts, closed, step) => {
      const res = this.resample(pts, closed, step);
      const ids = res.map((p) => {
        this.nodes.push({ part, local: p });
        return this.nodes.length - 1;
      });
      for (let i = 1; i < ids.length; i++) this.edges.push([ids[i - 1], ids[i]]);
      if (closed && ids.length > 2) this.edges.push([ids[ids.length - 1], ids[0]]);
      return ids;
    };
    // Rungs between two parallel curves of the same length.
    const rungs = (a, b, every) => {
      for (let i = 0; i < Math.min(a.length, b.length); i += every) this.edges.push([a[i], b[i]]);
    };

    // Lock body, in lock space (face normal points to -x, toward the key).
    const front = curve('body', this.roundRect(-L.hx, L.hy, L.hz, 0.09), true);
    curve('body', this.roundRect(-L.hx - 0.001, L.hy - 0.07, L.hz - 0.07, 0.06), true, 0.05);
    const mid = curve('body', this.roundRect(0, L.hy, L.hz, 0.09), true, 0.06);
    const back = curve('body', this.roundRect(L.hx, L.hy, L.hz, 0.09), true);
    rungs(front, back, 9);
    rungs(front, mid, 9);
    // Keyhole on the face.
    curve('body', this.circleYZ(-L.hx - 0.003, L.holeY, 0, 0.065, 20), true, 0.03);
    curve('body', [[-L.hx - 0.003, L.holeY - 0.04, -0.03], [-L.hx - 0.003, L.holeY - 0.2, -0.03], [-L.hx - 0.003, L.holeY - 0.2, 0.03], [-L.hx - 0.003, L.holeY - 0.04, 0.03]], false, 0.03);

    // Shackle: a U tube above the body, four parallel strands.
    const strand = (dx, dr) => {
      const R = S.R + dr, base = L.hy - 0.02, top = L.hy + S.L;
      const pts = [[dx, base, -R], [dx, top, -R]];
      for (let k = 1; k < 16; k++) {
        const a = Math.PI - (k / 16) * Math.PI;
        pts.push([dx, top + Math.sin(a) * R, Math.cos(a) * R]);
      }
      pts.push([dx, top, R], [dx, base, R]);
      return curve('shackle', pts, false, 0.045);
    };
    const s1 = strand(-0.045, 0), s2 = strand(0.045, 0), s3 = strand(0, 0.045), s4 = strand(0, -0.045);
    rungs(s1, s3, 3); rungs(s3, s2, 3); rungs(s2, s4, 3); rungs(s4, s1, 3);

    // Key, in key space: tip at x = 0, bow toward -x, teeth hang toward -y.
    const zs = [0.028, -0.028];
    const shaft = [];
    [0.035, -0.035].forEach((y) => zs.forEach((z) => shaft.push(curve('key', [[-0.78, y, z], [0, y, z]], false))));
    rungs(shaft[0], shaft[1], 4); rungs(shaft[2], shaft[3], 4); rungs(shaft[0], shaft[2], 6);
    const bitProfile = [[-0.03, -0.035], [-0.03, -0.12], [-0.09, -0.12], [-0.09, -0.085], [-0.14, -0.085], [-0.14, -0.14], [-0.21, -0.14], [-0.21, -0.1], [-0.27, -0.1], [-0.27, -0.035]];
    const bits = zs.map((z) => curve('key', bitProfile.map(([x, y]) => [x, y, z]), false, 0.03));
    rungs(bits[0], bits[1], 2);
    const bowOuter = zs.map((z) => curve('key', this.circleXY(-0.98, 0, z, 0.2), true));
    const bowInner = zs.map((z) => curve('key', this.circleXY(-0.98, 0, z, 0.085, 16), true, 0.035));
    rungs(bowOuter[0], bowOuter[1], 3);
    rungs(bowInner[0], bowInner[1], 2);

    // Every shape point starts somewhere out in the scene, as one kind of
    // access data. About one in ten starts as a flagged risk.
    this.nodes.forEach((n) => {
      const r = rand();
      n.kind = r < 0.45 ? 'user' : r < 0.75 ? 'role' : 'perm';
      n.risk = rand() < 0.1;
      n.start = [(rand() * 2 - 1) * 3.4, (rand() * 2 - 1) * 1.1 + 0.2, (rand() * 2 - 1) * 1.9 - 0.3];
      n.swirl = [(rand() * 2 - 1) * 0.7, (rand() * 2 - 1) * 0.5, (rand() * 2 - 1) * 0.7];
      n.delay = rand() * 0.9;
      n.size = 0.8 + rand() * 0.9;
    });

    // Background dust that never joins the shape.
    this.dust = Array.from({ length: 150 }, () => ({
      p: [(rand() * 2 - 1) * 4.2, (rand() * 2 - 1) * 1.8 + 0.3, (rand() * 2 - 1) * 2.2 - 0.6],
      ph: rand() * Math.PI * 2,
      kind: rand() < 0.5 ? 'perm' : 'user',
    }));

    // Small lights that travel along edges once the lock is secure.
    this.lockEdges = this.edges.map((e, i) => i).filter((i) => this.nodes[this.edges[i][0]].part !== 'key');
    this.sparks = Array.from({ length: 14 }, () => ({ e: this.lockEdges[Math.floor(rand() * this.lockEdges.length)], f: rand(), v: 0.6 + rand() * 0.8 }));
    this.sparkRand = rand;
  }

  // ---------- timeline ----------

  clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  phase(a, b) { return this.clamp((this.t - a) / (b - a)); }
  easeInOut(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  easeOut(x) { return 1 - Math.pow(1 - x, 3); }
  // Ease out with a small bounce at the end, for the shackle drop.
  easeBack(x) { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }

  pose() {
    const B = this.beats;
    const insert = this.easeInOut(this.phase(B.insertStart, B.insertEnd));
    const turn = this.easeInOut(this.phase(B.turnStart, B.turnEnd));
    const swing = this.easeInOut(this.phase(B.swingStart, B.swingEnd));
    const drop = this.easeBack(this.phase(B.dropStart, B.dropEnd));
    return { insert, turn, swing, drop };
  }

  // Where a node's shape point sits in world space for the current pose.
  target(n, pose) {
    const L = this.lock, S = this.shackle;
    let [x, y, z] = n.local;
    if (n.part === 'key') {
      // Turn about the shaft, then slide toward the keyhole.
      const a = -pose.turn * Math.PI / 2;
      const c = Math.cos(a), s = Math.sin(a);
      const y2 = y * c - z * s, z2 = y * s + z * c;
      const faceX = L.x - L.hx;
      const tipX = faceX + this.key.startX + (-this.key.startX + this.key.insert) * pose.insert;
      return [tipX + x, L.y + L.holeY + y2, z2];
    }
    if (n.part === 'shackle') {
      // Open: lifted, and swung about the long leg (z = -R).
      const lift = S.lift * (1 - pose.drop);
      const a = S.swing * (1 - pose.swing);
      const c = Math.cos(a), s = Math.sin(a);
      const zr = z + S.R;
      const x2 = x * c - zr * s, z2 = x * s + zr * c - S.R;
      return [L.x + x2, L.y + y + lift, z2];
    }
    return [L.x + x, L.y + y, z];
  }

  // ---------- drawing ----------

  rgba(c, a) { return `rgba(${c[0]},${c[1]},${c[2]},${a})`; }
  mix(a, b, f) { return [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * f)); }

  camera() {
    const B = this.beats;
    const idle = this.t > B.idleStart ? this.t - B.idleStart : 0;
    // Once secure, glide the lock to the centre and turn its face to the viewer.
    const c = this.easeInOut(this.phase(B.centerStart, B.centerEnd));
    const tilt = this.props.tilt ?? 1;
    const m = this.mouse;
    m.x += (m.tx - m.x) * 0.06;
    m.y += (m.ty - m.y) * 0.06;
    // Ease the yaw in from a flatter start so the scene opens up as it gathers.
    const open = this.easeOut(this.phase(0, 4));
    const yaw = 0.42 + 0.33 * open + 0.5 * c + Math.sin(idle * 0.45) * 0.07 + m.x * 0.32 * tilt;
    const pitch = -0.16 + 0.04 * c + m.y * 0.16 * tilt + Math.sin(idle * 0.3) * 0.02;
    return {
      cy: Math.cos(yaw), sy: Math.sin(yaw), cp: Math.cos(pitch), sp: Math.sin(pitch),
      fx: 0.12 + (this.lock.x - 0.12) * c,
      zoom: 1 + 0.08 * c,
      top: this.phone ? 0.59 : 0.813 - 0.018 * c,
    };
  }

  project(p, cam) {
    // Centre the composition, then yaw about y and pitch about x.
    const x0 = p[0] - cam.fx, y0 = p[1], z0 = p[2];
    const x1 = x0 * cam.cy + z0 * cam.sy;
    const z1 = -x0 * cam.sy + z0 * cam.cy;
    const y1 = y0 * cam.cp - z1 * cam.sp;
    const z2 = y0 * cam.sp + z1 * cam.cp;
    const dist = 3.3;
    const depth = dist - z2;
    const k = (this.scale * cam.zoom * dist) / Math.max(depth, 0.4);
    return { x: this.w * 0.5 + x1 * k, y: this.h * cam.top - y1 * k, k: k / this.scale, depth };
  }

  draw() {
    const ctx = this.ctx;
    if (!ctx || !this.w) return;
    const B = this.beats, t = this.t;
    this.scale = this.phone ? 200 : Math.min(this.w / 1440, 1) * 280;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.globalCompositeOperation = 'lighter';
    const cam = this.camera();
    const pose = this.pose();
    const pulse = this.phase(B.pulseStart, B.pulseEnd);
    const secure = this.easeOut(this.phase(B.dropEnd - 0.1, B.pulseEnd));
    const fadeIn = this.easeOut(this.phase(0, 0.8));
    const keyOut = this.easeInOut(this.phase(B.keyOutStart, B.keyOutEnd));
    const L = this.lock;
    const faceX = L.x - L.hx;

    // Hover: only once the lock has settled, and only near the lock itself.
    const lockC = this.project([L.x, L.y + 0.15, 0], cam);
    const m = this.mouse;
    const near = Math.hypot(m.px - lockC.x, m.py - lockC.y) < 210 * lockC.k * (this.scale / 280);
    const hoverOn = t >= B.idleStart && m.in && near ? 1 : 0;
    this.hover += (hoverOn - this.hover) * 0.08;
    const hv = this.hover;

    // Dust drifts slowly in the background.
    this.dust.forEach((d) => {
      const p = [d.p[0] + Math.sin(t * 0.15 + d.ph) * 0.08, d.p[1] + Math.cos(t * 0.12 + d.ph) * 0.06, d.p[2]];
      const s = this.project(p, cam);
      const a = 0.18 * fadeIn * (0.6 + 0.4 * Math.sin(t * 0.8 + d.ph));
      ctx.fillStyle = this.rgba(this.colors[d.kind], a);
      ctx.beginPath();
      ctx.arc(s.x, s.y, 1.1 * s.k, 0, Math.PI * 2);
      ctx.fill();
    });

    // Soft glow behind the lock once it is secure; stronger on hover.
    if (secure > 0) {
      const r = (330 + 60 * hv) * lockC.k * (this.scale / 280);
      const g = ctx.createRadialGradient(lockC.x, lockC.y, 0, lockC.x, lockC.y, r);
      g.addColorStop(0, this.rgba(this.colors.secure, (0.16 + 0.12 * hv) * secure));
      g.addColorStop(1, this.rgba(this.colors.secure, 0));
      ctx.fillStyle = g;
      ctx.fillRect(lockC.x - r, lockC.y - r, r * 2, r * 2);
    }

    // The hover scan: a band that sweeps down the lock, top to bottom.
    const topS = this.project([L.x, L.y + L.hy + this.shackle.L + this.shackle.R + 0.05, 0], cam);
    const botS = this.project([L.x, L.y - L.hy - 0.05, 0], cam);
    const scanY = topS.y + (botS.y - topS.y) * ((t * 0.7) % 1);

    // Place every node: from its start point, along a curved path, into the shape.
    const span = B.gatherEnd - B.gatherStart - 0.9;
    this.nodes.forEach((n) => {
      const g = this.easeInOut(this.clamp((t - B.gatherStart - n.delay) / span));
      const tg = this.target(n, pose);
      const bend = Math.sin(Math.PI * g);
      const p = [0, 1, 2].map((i) => n.start[i] + (tg[i] - n.start[i]) * g + n.swirl[i] * bend);
      // The key breaks apart into dust once its job is done.
      let vis = 1;
      if (n.part === 'key') {
        // Points inside the lock body stay dim while the rest fade out.
        const inside = p[0] > faceX + 0.01 ? 0.25 : 1;
        if (keyOut > 0) for (let i = 0; i < 3; i++) p[i] += n.swirl[i] * 1.6 * keyOut;
        vis = (1 - keyOut) * inside;
      }
      n.vis = vis;
      n.s = this.project(p, cam);
      n.g = g;
      n.lift = 0;
      if (hv > 0.01 && n.part !== 'key') {
        // Push away from the cursor, and light up in the scan band.
        const dx = n.s.x - m.px, dy = n.s.y - m.py;
        const d = Math.hypot(dx, dy);
        if (d < 120 && d > 0.01) {
          const f = Math.pow(1 - d / 120, 2) * 22 * hv;
          n.s = { x: n.s.x + (dx / d) * f, y: n.s.y + (dy / d) * f, k: n.s.k };
        }
        n.lift = hv * Math.max(0, 1 - Math.abs(n.s.y - scanY) / 16);
      }
      // A flagged risk calms to its own colour once it settles.
      const calm = n.risk ? this.clamp((t - B.gatherStart - n.delay - span + 0.15) / 0.6) : 1;
      const base = this.colors[n.kind];
      let col = n.risk ? this.mix(this.colors.risk, base, calm) : base;
      if (secure > 0 && n.kind !== 'user') col = this.mix(col, this.colors.secure, (0.35 + 0.25 * hv) * secure);
      n.col = col;
      n.riskGlow = n.risk ? 1 - calm : 0;
    });

    // Connections. Long lines are faint; they firm up as the shape forms.
    const buckets = [[], [], [], []];
    this.edges.forEach(([a, b]) => {
      const A = this.nodes[a], Bn = this.nodes[b];
      const vis = Math.min(A.vis, Bn.vis);
      if (vis < 0.03) return;
      const len = Math.hypot(A.s.x - Bn.s.x, A.s.y - Bn.s.y);
      if (len > 420) return;
      const i = len > 220 ? 0 : len > 90 ? 1 : vis < 1 ? 2 : 3;
      buckets[i].push(A.s, Bn.s);
    });
    const form = this.easeInOut(this.phase(B.gatherStart + 0.8, B.gatherEnd + 0.3));
    const lineCol = this.mix(this.colors.line, this.colors.secure, 0.5 * secure);
    const flash = pulse > 0 && pulse < 1 ? Math.sin(Math.PI * pulse) * 0.35 : 0;
    const alphas = [0.035 * fadeIn, 0.07 * fadeIn, 0.1 * form * (1 - keyOut * 0.6), (0.08 + 0.3 * form) * (1 + flash + 0.45 * hv)];
    ctx.lineWidth = 1;
    buckets.forEach((segs, i) => {
      if (!segs.length || alphas[i] <= 0) return;
      ctx.strokeStyle = this.rgba(lineCol, Math.min(alphas[i], 0.8));
      ctx.beginPath();
      for (let k = 0; k < segs.length; k += 2) {
        ctx.moveTo(segs[k].x, segs[k].y);
        ctx.lineTo(segs[k + 1].x, segs[k + 1].y);
      }
      ctx.stroke();
    });

    // The scan line itself, across the lock's width.
    if (hv > 0.01) {
      const half = 190 * lockC.k * (this.scale / 280);
      const gl = ctx.createLinearGradient(lockC.x - half, 0, lockC.x + half, 0);
      gl.addColorStop(0, this.rgba(this.colors.secure, 0));
      gl.addColorStop(0.5, this.rgba(this.colors.secure, 0.45 * hv));
      gl.addColorStop(1, this.rgba(this.colors.secure, 0));
      ctx.fillStyle = gl;
      ctx.fillRect(lockC.x - half, scanY - 0.75, half * 2, 1.5);
    }

    // Points, with a halo on risks, a lift during the pulse, and the scan.
    this.nodes.forEach((n) => {
      if (n.vis < 0.03) return;
      const r = n.size * 1.25 * n.s.k * (1 + flash * 0.5 + n.lift * 0.8);
      const a = Math.min(1, (0.55 + 0.35 * n.g) * fadeIn * n.vis * (1 + flash + n.lift + 0.2 * hv));
      if (n.riskGlow > 0) {
        ctx.fillStyle = this.rgba(this.colors.risk, 0.22 * n.riskGlow * fadeIn);
        ctx.beginPath();
        ctx.arc(n.s.x, n.s.y, r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = this.rgba(n.lift > 0.3 ? this.colors.user : n.col, a);
      ctx.beginPath();
      ctx.arc(n.s.x, n.s.y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // The secure pulse: a ring that spreads from the keyhole.
    if (pulse > 0 && pulse < 1) {
      const c = this.project([faceX, L.y + L.holeY, 0], cam);
      const e = this.easeOut(pulse);
      ctx.strokeStyle = this.rgba(this.colors.secure, 0.5 * (1 - e));
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, 30 + e * 420, 18 + e * 250, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1;
    }

    // Idle: small lights run along the lock's wireframe, faster on hover.
    if (secure > 0.5) {
      const dt = 1 / 45;
      this.sparks.forEach((sp) => {
        sp.f += sp.v * dt * (1.5 + 2 * hv);
        if (sp.f >= 1) {
          sp.f = 0;
          sp.e = this.lockEdges[Math.floor(this.sparkRand() * this.lockEdges.length)];
        }
        const [a, b] = this.edges[sp.e];
        if (this.nodes[a].vis < 1 || this.nodes[b].vis < 1) return;
        const A = this.nodes[a].s, Bn = this.nodes[b].s;
        const x = A.x + (Bn.x - A.x) * sp.f, y = A.y + (Bn.y - A.y) * sp.f;
        ctx.fillStyle = this.rgba(this.colors.user, 0.7 * secure * Math.sin(Math.PI * sp.f));
        ctx.beginPath();
        ctx.arc(x, y, 2.2 * A.k, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.globalCompositeOperation = 'source-over';
  }
}
