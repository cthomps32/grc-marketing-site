/**
 * Product hero: the constellation (W-0051). Users on an outer shell, roles in the middle, and
 * permissions in the core, joined by faint lines, turning slowly (one turn in about 2 minutes).
 * It sits right of the copy and dims behind it. Same seed every load, so the still under reduced
 * motion is always the same picture. Loops while on screen, no pause button (W-0166).
 * Ported from the canvas Product artboard's hero script.
 */
import type { Scene, SceneFactory } from "../types";

type Color = readonly [number, number, number];
type Kind = "user" | "role" | "perm";
type Point3 = readonly [number, number, number];

const COLORS: Record<Kind | "line", Color> = {
  user: [251, 241, 238],
  role: [185, 128, 71],
  perm: [196, 171, 187],
  line: [196, 171, 187],
};
const COUNTS: Record<Kind, number> = { user: 380, role: 44, perm: 130 };
const RADIUS: Record<Kind, number> = { user: 1, role: 0.62, perm: 0.34 };
const TURN_OFFSET: Record<Kind, number> = { user: 0, role: 1, perm: 2 };
const SIZE: Record<Kind, number> = { user: 1.5, role: 3, perm: 2 };
const ALPHA: Record<Kind, number> = { user: 0.7, role: 0.95, perm: 0.75 };
const SEED = 7;
const START_ANGLE = 0.6;
/** Radians a second: one full turn takes about 2 minutes. */
const SPEED = 0.045;
const PITCH = 0.32;
const DISTANCE = 3.2;
const FOCAL = 3.2;
const REACH = 1.1;
const LINE_ALPHA = 0.11;
/** About 30 frames a second is plenty for a slow drift. */
const FRAME_SECONDS = 1 / 30;

const rgba = (color: Color, alpha: number) => `rgba(${color.join(",")},${alpha.toFixed(3)})`;
const smooth = (from: number, to: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return k * k * (3 - 2 * k);
};

/** Seeded random numbers (mulberry32), so the picture is the same every load. */
function seeded(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let k = state;
    k = Math.imul(k ^ (k >>> 15), k | 1);
    k ^= k + Math.imul(k ^ (k >>> 7), k | 61);
    return ((k ^ (k >>> 14)) >>> 0) / 4294967296;
  };
}

interface Graph {
  nodes: { kind: Kind; at: Point3 }[];
  edges: [number, number][];
}

/** Places each layer's points evenly on its sphere, then joins roles to permissions and users to roles. */
function buildGraph(): Graph {
  const random = seeded(SEED);
  const nodes: Graph["nodes"] = [];
  const add = (kind: Kind, index: number): number => {
    const count = COUNTS[kind];
    const y = 1 - (2 * (index + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    const turn = index * 2.39996323 + TURN_OFFSET[kind];
    const r = RADIUS[kind] * (1 + (random() - 0.5) * 0.06);
    nodes.push({ kind, at: [Math.cos(turn) * ring * r, y * r, Math.sin(turn) * ring * r] });
    return nodes.length - 1;
  };
  const ids = (kind: Kind) => Array.from({ length: COUNTS[kind] }, (_, index) => add(kind, index));
  const users = ids("user");
  const roles = ids("role");
  const perms = ids("perm");
  const pick = (list: number[]) => list[Math.floor(random() * list.length)] ?? 0;
  const edges: Graph["edges"] = [];
  for (const role of roles) {
    const own = 4 + Math.floor(random() * 5);
    for (let k = 0; k < own; k += 1) edges.push([role, pick(perms)]);
  }
  for (const user of users) {
    edges.push([user, pick(roles)]);
    if (random() < 0.3) edges.push([user, pick(roles)]);
  }
  return { nodes, edges };
}

interface Projected {
  x: number;
  y: number;
  s: number;
  /** 1 nearest the viewer, 0 at the back. */
  near: number;
}

export const createScene: SceneFactory = (context): Scene => {
  const graph = buildGraph();
  let width = 0;
  let height = 0;
  let angle = START_ANGLE;
  let sinceDraw = 0;

  /** World point to screen point: turn, tilt, then divide by depth so far points shrink. */
  const project = ([px, py, pz]: Point3): Projected => {
    const cosYaw = Math.cos(angle);
    const sinYaw = Math.sin(angle);
    const x = px * cosYaw - pz * sinYaw;
    let z = px * sinYaw + pz * cosYaw;
    const y = py * Math.cos(PITCH) - z * Math.sin(PITCH);
    z = py * Math.sin(PITCH) + z * Math.cos(PITCH);
    const depth = DISTANCE + z;
    const s = FOCAL / depth;
    const scale = height * 0.4;
    const near = Math.min(1, Math.max(0, (DISTANCE + REACH - depth) / (2 * REACH)));
    return { x: width * 0.74 + x * s * scale, y: height * 0.52 - y * s * scale, s, near };
  };

  /** 1 is full strength; low is dimmed behind the copy column on the left. */
  const mask = (point: Projected) => 0.1 + 0.9 * smooth(width * 0.47, width * 0.6, point.x);

  /** A faint equator ring for each layer, so the ball reads as 3D. */
  const drawRings = () => {
    context.lineWidth = 1;
    for (const radius of [1, 0.62, 0.34]) {
      for (let k = 0; k < 96; k += 1) {
        const from = (k / 96) * Math.PI * 2;
        const to = ((k + 1) / 96) * Math.PI * 2;
        const a = project([Math.cos(from) * radius, 0, Math.sin(from) * radius]);
        const b = project([Math.cos(to) * radius, 0, Math.sin(to) * radius]);
        context.strokeStyle = rgba(
          COLORS.line,
          (0.08 + 0.22 * a.near) * Math.min(mask(a), mask(b)),
        );
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
    }
  };

  const draw = () => {
    if (width === 0) return;
    context.clearRect(0, 0, width, height);
    const points = graph.nodes.map((node) => project(node.at));
    drawRings();
    // Lines first, faint, fading with distance and near the copy.
    context.lineWidth = 0.7;
    for (const [from, to] of graph.edges) {
      const a = points[from];
      const b = points[to];
      if (!a || !b) continue;
      const fade = 0.25 + 0.75 * ((a.near + b.near) / 2);
      context.strokeStyle = rgba(COLORS.line, LINE_ALPHA * fade * Math.min(mask(a), mask(b)));
      context.beginPath();
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.stroke();
    }
    // Then points, far ones first so near ones sit on top.
    const order = points
      .map((_, index) => index)
      .sort((i, j) => (points[i]?.s ?? 0) - (points[j]?.s ?? 0));
    for (const index of order) {
      const point = points[index];
      const node = graph.nodes[index];
      if (!point || !node) continue;
      const fade = 0.25 + 0.75 * point.near;
      context.fillStyle = rgba(COLORS[node.kind], ALPHA[node.kind] * fade * mask(point));
      context.beginPath();
      context.arc(point.x, point.y, Math.max(SIZE[node.kind] * point.s, 0.6), 0, Math.PI * 2);
      context.fill();
    }
  };

  return {
    resize: (newWidth, newHeight) => {
      width = newWidth;
      height = newHeight;
      draw();
    },
    frame: (seconds) => {
      angle += SPEED * seconds;
      sinceDraw += seconds;
      if (sinceDraw < FRAME_SECONDS) return;
      sinceDraw = 0;
      draw();
    },
    drawFinalFrame: () => {
      angle = START_ANGLE;
      draw();
    },
    pointer: () => {
      // No hover effect on the canvas's constellation.
    },
  };
};
