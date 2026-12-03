/**
 * Home hero: key and lock (W-0141, docs/home-hero.md), ported from the approved canvas script
 * (docs/reference/home-hero-key-lock.js). Scattered access data (users, roles, entitlements)
 * gathers into a wireframe key and padlock; risks calm as they settle; the key turns, the shackle
 * closes, the key dissolves, and the lock settles centered. Plain 2D canvas with a hand-written 3D
 * projection, no library.
 *
 * Build changes from the canvas (Connor, 2026-12-01, W-0146): the intro runs about 5 seconds and
 * then holds still, so the idle sway and the running lights are gone; the cursor tilt and the
 * hover scan stay, since the visitor starts them.
 */
import type { Scene, SceneFactory, ScenePointer } from "../types";

type Color = readonly [number, number, number];
type Point3 = [number, number, number];
type Kind = "user" | "role" | "perm";
type Part = "body" | "shackle" | "key";

interface Projected {
  x: number;
  y: number;
  /** Scale at this depth, relative to the scene scale. */
  k: number;
}

interface Node {
  part: Part;
  local: Point3;
  kind: Kind;
  risk: boolean;
  start: Point3;
  swirl: Point3;
  delay: number;
  size: number;
  // Set each frame:
  vis: number;
  s: Projected;
  g: number;
  lift: number;
  col: Color;
  riskGlow: number;
}

interface Dust {
  p: Point3;
  ph: number;
  kind: Kind;
}

interface Pose {
  insert: number;
  turn: number;
  swing: number;
  drop: number;
}

interface Camera {
  cy: number;
  sy: number;
  cp: number;
  sp: number;
  fx: number;
  zoom: number;
  top: number;
}

const COLORS = {
  user: [251, 241, 238],
  role: [185, 128, 71],
  perm: [196, 171, 187],
  risk: [218, 84, 49],
  line: [196, 171, 187],
  secure: [214, 160, 102],
} satisfies Record<string, Color>;

/** Seconds on the canvas timeline (docs/home-hero.md). */
const BEATS = {
  gatherStart: 0.3,
  gatherEnd: 3.1,
  insertStart: 3.1,
  insertEnd: 4.5,
  turnStart: 4.5,
  turnEnd: 5.2,
  swingStart: 5.0,
  swingEnd: 5.8,
  dropStart: 5.8,
  dropEnd: 6.25,
  pulseStart: 6.2,
  pulseEnd: 7.6,
  keyOutStart: 7.1,
  keyOutEnd: 8.3,
  centerStart: 7.5,
  centerEnd: 9.3,
  words: [8.7, 9.1, 9.5],
  idleStart: 9.6,
};

/** The canvas timeline runs 9.6 seconds; the build plays it in about 5 (W-0146). */
const SPEED = BEATS.idleStart / 5;

const LOCK = { x: 0.95, y: -0.12, hx: 0.17, hy: 0.36, hz: 0.46, holeY: 0.06 };
const SHACKLE = { R: 0.29, L: 0.24, lift: 0.22, swing: 1.9 };
const KEY = { startX: -0.9, insert: 0.3 };

const clamp = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
/** Ease out with a small bounce at the end, for the shackle drop. */
const easeBack = (x: number) => 1 + 2.9 * Math.pow(x - 1, 3) + 1.9 * Math.pow(x - 1, 2);
const rgba = (color: Color, alpha: number) => `rgba(${color.join(",")},${String(alpha)})`;
const mix = (a: Color, b: Color, f: number): Color => [
  Math.round(a[0] + (b[0] - a[0]) * f),
  Math.round(a[1] + (b[1] - a[1]) * f),
  Math.round(a[2] + (b[2] - a[2]) * f),
];

/** Reads an index that the loop bounds guarantee; throws if that guarantee is ever broken. */
function at<T>(items: readonly T[], index: number): T {
  const item = items[index];
  if (item === undefined) throw new Error(`No item at ${String(index)}`);
  return item;
}

/** A seeded random number source, so the scene is the same on every visit. */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Resamples a polyline to points about `step` apart. */
function resample(points: readonly Point3[], closed: boolean, step = 0.042): Point3[] {
  const source = closed ? [...points, at(points, 0)] : points;
  const first = at(source, 0);
  const out: Point3[] = [first];
  let carry = 0;
  for (let i = 1; i < source.length; i += 1) {
    const a = at(source, i - 1);
    const b = at(source, i);
    const length = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    let d = step - carry;
    while (d <= length) {
      const f = d / length;
      out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]);
      d += step;
    }
    carry = length - (d - step);
  }
  if (closed) out.pop();
  else out.push(at(source, source.length - 1));
  return out;
}

/** A rounded rectangle in the y-z plane at depth x. */
function roundRect(x: number, hy: number, hz: number, r: number): Point3[] {
  const corners: [number, number, number][] = [
    [hy - r, hz - r, 0],
    [hy - r, -hz + r, Math.PI / 2],
    [-hy + r, -hz + r, Math.PI],
    [-hy + r, hz - r, Math.PI * 1.5],
  ];
  return corners.flatMap(([cy, cz, a0]) =>
    Array.from({ length: 7 }, (_, k): Point3 => {
      const a = a0 + (k / 6) * (Math.PI / 2);
      return [x, cy + Math.sin(a) * r, cz + Math.cos(a) * r];
    }),
  );
}

function circleYZ(x: number, cy: number, cz: number, r: number, n = 24): Point3[] {
  return Array.from({ length: n }, (_, k): Point3 => {
    const a = (k / n) * Math.PI * 2;
    return [x, cy + Math.sin(a) * r, cz + Math.cos(a) * r];
  });
}

function circleXY(cx: number, cy: number, z: number, r: number, n = 28): Point3[] {
  return Array.from({ length: n }, (_, k): Point3 => {
    const a = (k / n) * Math.PI * 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z];
  });
}

/** Builds the wireframe: lock body, shackle, and key as points with edges between them. */
function buildShape(random: () => number) {
  const nodes: Node[] = [];
  const edges: [number, number][] = [];
  const blank: Projected = { x: 0, y: 0, k: 1 };

  const curve = (part: Part, points: readonly Point3[], closed: boolean, step?: number) => {
    const ids = resample(points, closed, step).map((local) => {
      nodes.push({
        part,
        local,
        kind: "user",
        risk: false,
        start: [0, 0, 0],
        swirl: [0, 0, 0],
        delay: 0,
        size: 1,
        vis: 1,
        s: blank,
        g: 0,
        lift: 0,
        col: COLORS.user,
        riskGlow: 0,
      });
      return nodes.length - 1;
    });
    for (let i = 1; i < ids.length; i += 1) edges.push([at(ids, i - 1), at(ids, i)]);
    if (closed && ids.length > 2) edges.push([at(ids, ids.length - 1), at(ids, 0)]);
    return ids;
  };
  const rungs = (a: number[], b: number[], every: number) => {
    for (let i = 0; i < Math.min(a.length, b.length); i += every) {
      edges.push([at(a, i), at(b, i)]);
    }
  };

  // Lock body, in lock space (the face points to -x, toward the key).
  const front = curve("body", roundRect(-LOCK.hx, LOCK.hy, LOCK.hz, 0.09), true);
  curve("body", roundRect(-LOCK.hx - 0.001, LOCK.hy - 0.07, LOCK.hz - 0.07, 0.06), true, 0.05);
  const middle = curve("body", roundRect(0, LOCK.hy, LOCK.hz, 0.09), true, 0.06);
  const back = curve("body", roundRect(LOCK.hx, LOCK.hy, LOCK.hz, 0.09), true);
  rungs(front, back, 9);
  rungs(front, middle, 9);
  // The keyhole on the face.
  const faceX = -LOCK.hx - 0.003;
  curve("body", circleYZ(faceX, LOCK.holeY, 0, 0.065, 20), true, 0.03);
  curve(
    "body",
    [
      [faceX, LOCK.holeY - 0.04, -0.03],
      [faceX, LOCK.holeY - 0.2, -0.03],
      [faceX, LOCK.holeY - 0.2, 0.03],
      [faceX, LOCK.holeY - 0.04, 0.03],
    ],
    false,
    0.03,
  );

  // Shackle: a U tube above the body, four parallel strands.
  const strand = (dx: number, dr: number) => {
    const r = SHACKLE.R + dr;
    const base = LOCK.hy - 0.02;
    const top = LOCK.hy + SHACKLE.L;
    const points: Point3[] = [
      [dx, base, -r],
      [dx, top, -r],
    ];
    for (let k = 1; k < 16; k += 1) {
      const a = Math.PI - (k / 16) * Math.PI;
      points.push([dx, top + Math.sin(a) * r, Math.cos(a) * r]);
    }
    points.push([dx, top, r], [dx, base, r]);
    return curve("shackle", points, false, 0.045);
  };
  const s1 = strand(-0.045, 0);
  const s2 = strand(0.045, 0);
  const s3 = strand(0, 0.045);
  const s4 = strand(0, -0.045);
  rungs(s1, s3, 3);
  rungs(s3, s2, 3);
  rungs(s2, s4, 3);
  rungs(s4, s1, 3);

  // Key, in key space: tip at x = 0, bow toward -x, teeth hanging toward -y.
  const zs = [0.028, -0.028];
  const shaft = [0.035, -0.035].flatMap((y) =>
    zs.map((z) =>
      curve(
        "key",
        [
          [-0.78, y, z],
          [0, y, z],
        ],
        false,
      ),
    ),
  );
  const [shaftA = [], shaftB = [], shaftC = [], shaftD = []] = shaft;
  rungs(shaftA, shaftB, 4);
  rungs(shaftC, shaftD, 4);
  rungs(shaftA, shaftC, 6);
  const bitProfile = [
    [-0.03, -0.035],
    [-0.03, -0.12],
    [-0.09, -0.12],
    [-0.09, -0.085],
    [-0.14, -0.085],
    [-0.14, -0.14],
    [-0.21, -0.14],
    [-0.21, -0.1],
    [-0.27, -0.1],
    [-0.27, -0.035],
  ] as const;
  const [bitA = [], bitB = []] = zs.map((z) =>
    curve(
      "key",
      bitProfile.map(([x, y]): Point3 => [x, y, z]),
      false,
      0.03,
    ),
  );
  rungs(bitA, bitB, 2);
  const [outerA = [], outerB = []] = zs.map((z) => curve("key", circleXY(-0.98, 0, z, 0.2), true));
  const [innerA = [], innerB = []] = zs.map((z) =>
    curve("key", circleXY(-0.98, 0, z, 0.085, 16), true, 0.035),
  );
  rungs(outerA, outerB, 3);
  rungs(innerA, innerB, 2);

  // Every point starts somewhere out in the scene as one kind of access data; about one in ten
  // starts as a flagged risk.
  for (const node of nodes) {
    const r = random();
    node.kind = r < 0.45 ? "user" : r < 0.75 ? "role" : "perm";
    node.risk = random() < 0.1;
    node.start = [
      (random() * 2 - 1) * 3.4,
      (random() * 2 - 1) * 1.1 + 0.2,
      (random() * 2 - 1) * 1.9 - 0.3,
    ];
    node.swirl = [(random() * 2 - 1) * 0.7, (random() * 2 - 1) * 0.5, (random() * 2 - 1) * 0.7];
    node.delay = random() * 0.9;
    node.size = 0.8 + random() * 0.9;
  }

  // Background dust that never joins the shape.
  const dust: Dust[] = Array.from({ length: 150 }, () => ({
    p: [(random() * 2 - 1) * 4.2, (random() * 2 - 1) * 1.8 + 0.3, (random() * 2 - 1) * 2.2 - 0.6],
    ph: random() * Math.PI * 2,
    kind: random() < 0.5 ? "perm" : "user",
  }));

  return { nodes, edges, dust };
}

/** Where a node's shape point sits in world space for the current pose. */
function target(node: Node, pose: Pose): Point3 {
  const [x, y, z] = node.local;
  if (node.part === "key") {
    // Turn about the shaft, then slide toward the keyhole.
    const a = (-pose.turn * Math.PI) / 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const faceX = LOCK.x - LOCK.hx;
    const tipX = faceX + KEY.startX + (-KEY.startX + KEY.insert) * pose.insert;
    return [tipX + x, LOCK.y + LOCK.holeY + (y * c - z * s), y * s + z * c];
  }
  if (node.part === "shackle") {
    // Open: lifted, and swung about the long leg (z = -R).
    const lift = SHACKLE.lift * (1 - pose.drop);
    const a = SHACKLE.swing * (1 - pose.swing);
    const c = Math.cos(a);
    const s = Math.sin(a);
    const zr = z + SHACKLE.R;
    return [LOCK.x + (x * c - zr * s), LOCK.y + y + lift, x * s + zr * c - SHACKLE.R];
  }
  return [LOCK.x + x, LOCK.y + y, z];
}

/**
 * Where the scene sits in its canvas, read from CSS custom properties on the canvas, so the page's
 * CSS sets it per breakpoint (W-0187): the lock's center as fractions of the canvas's width and
 * height, and its size as the smaller of two fractions of the canvas's width and height.
 */
interface Framing {
  centerX: number;
  top: number;
  scaleWidth: number;
  scaleHeight: number;
  /** How far across the scene the points and dust start, as a fraction of the canvas design. */
  spread: number;
}

function readFraming(canvas: HTMLCanvasElement): Framing {
  const style = getComputedStyle(canvas);
  const read = (name: string, fallback: number) => {
    const value = Number.parseFloat(style.getPropertyValue(name));
    return Number.isFinite(value) ? value : fallback;
  };
  return {
    centerX: read("--scene-center-x", 0.5),
    top: read("--scene-top", 0.6),
    scaleWidth: read("--scene-scale-width", 0.2),
    scaleHeight: read("--scene-scale-height", 0.55),
    spread: read("--scene-spread", 1),
  };
}

export const createScene: SceneFactory = (context, { onEvent }): Scene => {
  const { nodes, edges, dust } = buildShape(seeded(41));
  let width = 0;
  let height = 0;
  let scale = 280;
  let framing = readFraming(context.canvas);
  /** Time on the canvas timeline; it stops at idleStart, so the finished scene holds still. */
  let t = 0;
  /** The hover scan's own clock: it only runs while the pointer is over the lock. */
  let scanClock = 0;
  let hover = 0;
  let wordsShown = 0;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, px: -999, py: -999, inside: false };

  const phase = (a: number, b: number) => clamp((t - a) / (b - a));

  const pose = (): Pose => ({
    insert: easeInOut(phase(BEATS.insertStart, BEATS.insertEnd)),
    turn: easeInOut(phase(BEATS.turnStart, BEATS.turnEnd)),
    swing: easeInOut(phase(BEATS.swingStart, BEATS.swingEnd)),
    drop: easeBack(phase(BEATS.dropStart, BEATS.dropEnd)),
  });

  const camera = (): Camera => {
    // Once secure, the lock glides to the center and turns its face to the viewer.
    const c = easeInOut(phase(BEATS.centerStart, BEATS.centerEnd));
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;
    // The yaw eases in from a flatter start, so the scene opens up as it gathers.
    const open = easeOut(phase(0, 4));
    const yaw = 0.42 + 0.33 * open + 0.5 * c + mouse.x * 0.32;
    const pitch = -0.16 + 0.04 * c + mouse.y * 0.16;
    return {
      cy: Math.cos(yaw),
      sy: Math.sin(yaw),
      cp: Math.cos(pitch),
      sp: Math.sin(pitch),
      fx: 0.12 + (LOCK.x - 0.12) * c,
      zoom: 1 + 0.08 * c,
      top: framing.top,
    };
  };

  const project = (p: Point3, cam: Camera): Projected => {
    // Center the composition, then yaw about y and pitch about x.
    const x0 = p[0] - cam.fx;
    const x1 = x0 * cam.cy + p[2] * cam.sy;
    const z1 = -x0 * cam.sy + p[2] * cam.cy;
    const y1 = p[1] * cam.cp - z1 * cam.sp;
    const z2 = p[1] * cam.sp + z1 * cam.cp;
    const distance = 3.3;
    const k = (scale * cam.zoom * distance) / Math.max(distance - z2, 0.4);
    return { x: width * framing.centerX + x1 * k, y: height * cam.top - y1 * k, k: k / scale };
  };

  const syncWords = () => {
    const shown = BEATS.words.filter((at) => t >= at).length;
    if (shown !== wordsShown) {
      wordsShown = shown;
      onEvent?.("words", shown);
    }
  };

  const draw = () => {
    if (width === 0) return;
    scale = Math.min(width * framing.scaleWidth, height * framing.scaleHeight);
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";
    const cam = camera();
    const currentPose = pose();
    const pulse = phase(BEATS.pulseStart, BEATS.pulseEnd);
    const secure = easeOut(phase(BEATS.dropEnd - 0.1, BEATS.pulseEnd));
    const fadeIn = easeOut(phase(0, 0.8));
    const keyOut = easeInOut(phase(BEATS.keyOutStart, BEATS.keyOutEnd));
    const faceX = LOCK.x - LOCK.hx;
    const sceneScale = scale / 280;

    // Hover: only once the lock has settled, and only near the lock itself.
    const lockCenter = project([LOCK.x, LOCK.y + 0.15, 0], cam);
    const near =
      Math.hypot(mouse.px - lockCenter.x, mouse.py - lockCenter.y) <
      210 * lockCenter.k * sceneScale;
    const hoverOn = t >= BEATS.idleStart && mouse.inside && near ? 1 : 0;
    hover += (hoverOn - hover) * 0.08;

    // Dust, drifting only while the intro runs.
    for (const speck of dust) {
      const s = project(
        [
          LOCK.x + (speck.p[0] - LOCK.x) * framing.spread + Math.sin(t * 0.15 + speck.ph) * 0.08,
          speck.p[1] + Math.cos(t * 0.12 + speck.ph) * 0.06,
          speck.p[2],
        ],
        cam,
      );
      context.fillStyle = rgba(
        COLORS[speck.kind],
        0.18 * fadeIn * (0.6 + 0.4 * Math.sin(t * 0.8 + speck.ph)),
      );
      context.beginPath();
      context.arc(s.x, s.y, 1.1 * s.k, 0, Math.PI * 2);
      context.fill();
    }

    // A soft glow behind the lock once it's secure; stronger on hover.
    if (secure > 0) {
      const r = (330 + 60 * hover) * lockCenter.k * sceneScale;
      const glow = context.createRadialGradient(
        lockCenter.x,
        lockCenter.y,
        0,
        lockCenter.x,
        lockCenter.y,
        r,
      );
      glow.addColorStop(0, rgba(COLORS.secure, (0.16 + 0.12 * hover) * secure));
      glow.addColorStop(1, rgba(COLORS.secure, 0));
      context.fillStyle = glow;
      context.fillRect(lockCenter.x - r, lockCenter.y - r, r * 2, r * 2);
    }

    // The hover scan: a band that sweeps down the lock, top to bottom.
    const scanTop = project([LOCK.x, LOCK.y + LOCK.hy + SHACKLE.L + SHACKLE.R + 0.05, 0], cam);
    const scanBottom = project([LOCK.x, LOCK.y - LOCK.hy - 0.05, 0], cam);
    const scanY = scanTop.y + (scanBottom.y - scanTop.y) * ((scanClock * 0.7) % 1);

    // Place every node: from its start point, along a curved path, into the shape.
    const span = BEATS.gatherEnd - BEATS.gatherStart - 0.9;
    for (const node of nodes) {
      const g = easeInOut(clamp((t - BEATS.gatherStart - node.delay) / span));
      const goal = target(node, currentPose);
      const bend = Math.sin(Math.PI * g);
      const startX = LOCK.x + (node.start[0] - LOCK.x) * framing.spread;
      const p: Point3 = [
        startX + (goal[0] - startX) * g + node.swirl[0] * bend,
        node.start[1] + (goal[1] - node.start[1]) * g + node.swirl[1] * bend,
        node.start[2] + (goal[2] - node.start[2]) * g + node.swirl[2] * bend,
      ];
      // The key breaks apart into dust once its job is done.
      let vis = 1;
      if (node.part === "key") {
        // Points inside the lock body stay dim while the rest fade out.
        const inside = p[0] > faceX + 0.01 ? 0.25 : 1;
        if (keyOut > 0)
          for (let i = 0; i < 3; i += 1) p[i] = (p[i] ?? 0) + (node.swirl[i] ?? 0) * 1.6 * keyOut;
        vis = (1 - keyOut) * inside;
      }
      node.vis = vis;
      node.s = project(p, cam);
      node.g = g;
      node.lift = 0;
      if (hover > 0.01 && node.part !== "key") {
        // Push away from the cursor, and light up in the scan band.
        const dx = node.s.x - mouse.px;
        const dy = node.s.y - mouse.py;
        const d = Math.hypot(dx, dy);
        if (d < 120 && d > 0.01) {
          const f = Math.pow(1 - d / 120, 2) * 22 * hover;
          node.s = { x: node.s.x + (dx / d) * f, y: node.s.y + (dy / d) * f, k: node.s.k };
        }
        node.lift = hover * Math.max(0, 1 - Math.abs(node.s.y - scanY) / 16);
      }
      // A flagged risk calms to its own color once it settles.
      const calm = node.risk ? clamp((t - BEATS.gatherStart - node.delay - span + 0.15) / 0.6) : 1;
      const base = COLORS[node.kind];
      let color = node.risk ? mix(COLORS.risk, base, calm) : base;
      if (secure > 0 && node.kind !== "user")
        color = mix(color, COLORS.secure, (0.35 + 0.25 * hover) * secure);
      node.col = color;
      node.riskGlow = node.risk ? 1 - calm : 0;
    }

    // Connections. Long lines are faint; they firm up as the shape forms.
    const buckets: Projected[][] = [[], [], [], []];
    for (const [a, b] of edges) {
      const nodeA = nodes[a];
      const nodeB = nodes[b];
      if (!nodeA || !nodeB) continue;
      const vis = Math.min(nodeA.vis, nodeB.vis);
      if (vis < 0.03) continue;
      const length = Math.hypot(nodeA.s.x - nodeB.s.x, nodeA.s.y - nodeB.s.y);
      if (length > 420) continue;
      const bucket = length > 220 ? 0 : length > 90 ? 1 : vis < 1 ? 2 : 3;
      buckets[bucket]?.push(nodeA.s, nodeB.s);
    }
    const form = easeInOut(phase(BEATS.gatherStart + 0.8, BEATS.gatherEnd + 0.3));
    const lineColor = mix(COLORS.line, COLORS.secure, 0.5 * secure);
    const flash = pulse > 0 && pulse < 1 ? Math.sin(Math.PI * pulse) * 0.35 : 0;
    const alphas = [
      0.035 * fadeIn,
      0.07 * fadeIn,
      0.1 * form * (1 - keyOut * 0.6),
      (0.08 + 0.3 * form) * (1 + flash + 0.45 * hover),
    ];
    context.lineWidth = 1;
    buckets.forEach((segments, i) => {
      const alpha = alphas[i] ?? 0;
      if (segments.length === 0 || alpha <= 0) return;
      context.strokeStyle = rgba(lineColor, Math.min(alpha, 0.8));
      context.beginPath();
      for (let k = 0; k + 1 < segments.length; k += 2) {
        const from = at(segments, k);
        const to = at(segments, k + 1);
        context.moveTo(from.x, from.y);
        context.lineTo(to.x, to.y);
      }
      context.stroke();
    });

    // The scan line itself, across the lock's width.
    if (hover > 0.01) {
      const half = 190 * lockCenter.k * sceneScale;
      const band = context.createLinearGradient(lockCenter.x - half, 0, lockCenter.x + half, 0);
      band.addColorStop(0, rgba(COLORS.secure, 0));
      band.addColorStop(0.5, rgba(COLORS.secure, 0.45 * hover));
      band.addColorStop(1, rgba(COLORS.secure, 0));
      context.fillStyle = band;
      context.fillRect(lockCenter.x - half, scanY - 0.75, half * 2, 1.5);
    }

    // Points, with a halo on risks, a lift during the pulse, and the scan.
    for (const node of nodes) {
      if (node.vis < 0.03) continue;
      const r = node.size * 1.25 * node.s.k * (1 + flash * 0.5 + node.lift * 0.8);
      const alpha = Math.min(
        1,
        (0.55 + 0.35 * node.g) * fadeIn * node.vis * (1 + flash + node.lift + 0.2 * hover),
      );
      if (node.riskGlow > 0) {
        context.fillStyle = rgba(COLORS.risk, 0.22 * node.riskGlow * fadeIn);
        context.beginPath();
        context.arc(node.s.x, node.s.y, r * 4, 0, Math.PI * 2);
        context.fill();
      }
      context.fillStyle = rgba(node.lift > 0.3 ? COLORS.user : node.col, alpha);
      context.beginPath();
      context.arc(node.s.x, node.s.y, r, 0, Math.PI * 2);
      context.fill();
    }

    // The secure pulse: a ring that spreads from the keyhole.
    if (pulse > 0 && pulse < 1) {
      const center = project([faceX, LOCK.y + LOCK.holeY, 0], cam);
      const e = easeOut(pulse);
      context.strokeStyle = rgba(COLORS.secure, 0.5 * (1 - e));
      context.lineWidth = 2;
      context.beginPath();
      context.ellipse(center.x, center.y, 30 + e * 420, 18 + e * 250, 0, 0, Math.PI * 2);
      context.stroke();
      context.lineWidth = 1;
    }

    context.globalCompositeOperation = "source-over";
  };

  /** After the intro, a frame only needs drawing while the pointer moves, tilts, or scans. */
  const settled = () =>
    t >= BEATS.idleStart &&
    !mouse.inside &&
    hover < 0.002 &&
    Math.abs(mouse.tx - mouse.x) < 0.0005 &&
    Math.abs(mouse.ty - mouse.y) < 0.0005;

  return {
    resize: (newWidth, newHeight) => {
      framing = readFraming(context.canvas);
      width = newWidth;
      height = newHeight;
      draw();
    },
    frame: (seconds) => {
      if (settled()) return;
      t = Math.min(t + seconds * SPEED, BEATS.idleStart);
      if (hover > 0.002 || mouse.inside) scanClock += seconds;
      syncWords();
      draw();
    },
    drawFinalFrame: () => {
      t = BEATS.idleStart;
      syncWords();
      draw();
    },
    pointer: (point: ScenePointer | null) => {
      if (point === null || width === 0) {
        mouse.inside = false;
        mouse.tx = 0;
        mouse.ty = 0;
        return;
      }
      mouse.tx = point.x / width - 0.5;
      mouse.ty = point.y / height - 0.5;
      mouse.px = point.x;
      mouse.py = point.y;
      mouse.inside = true;
    },
  };
};
