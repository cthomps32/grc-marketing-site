/**
 * Solutions hero: Assemble (W-0098). Sixty-four scattered points, the problem, pull together into a
 * 4 x 4 x 4 lattice, the solution, hold, then drift apart again, in a 10 second loop while the whole
 * shape turns slowly. A few points are ochre. Loops while on screen, no pause button (W-0166,
 * W-0192: an existing loop stays as drawn); the still under reduced motion is the solved lattice.
 * Ported from the canvas Solutions artboard's hero script. No glow (ban 17).
 */
import type { Scene, SceneFactory } from "../types";

type Color = readonly [number, number, number];
type Point3 = readonly [number, number, number];

const COLORS = {
  ochre: [185, 128, 71],
  paper: [251, 241, 238],
  pink: [196, 171, 187],
} as const satisfies Record<string, Color>;

const SEED = 37;
/** Points along each edge of the lattice, and the space between them in world units. */
const SIDE = 4;
const STEP = 0.5;
/** Seconds for one loop: scattered, pulling together, solved, drifting apart. */
const PERIOD = 10;
const START_YAW = 0.55;
/** Radians a second the shape turns (one turn in about 40 seconds). */
const YAW_SPEED = 0.16;
const PITCH = -0.38;
const DISTANCE = 7;
/** The lattice's unit as a share of the box's shorter side. */
const SCALE = 0.3;
/** Share of points drawn in ochre. */
const OCHRE_SHARE = 0.12;
/** About 30 frames a second is plenty for the drift. */
const FRAME_SECONDS = 1 / 30;
const TURN = Math.PI * 2;

const rgba = (color: Color, alpha: number) =>
  `rgba(${color.join(",")},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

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

/**
 * How far into the solution the loop is, 0 scattered to 1 solved: hold the problem, ease into the
 * solution, hold it, ease back.
 */
function progress(seconds: number): number {
  const share = (seconds % PERIOD) / PERIOD;
  if (share < 0.22) return 0;
  if (share < 0.5) return ease((share - 0.22) / 0.28);
  if (share < 0.8) return 1;
  return 1 - ease((share - 0.8) / 0.2);
}

interface LatticePoint {
  /** Where the point sits in the solved lattice. */
  solved: Point3;
  /** Where it starts, scattered in a loose ball. */
  scattered: Point3;
  /** Its place on the grid, to find its neighbors. */
  cell: Point3;
  ochre: boolean;
}

/** The lattice's points, each with a random scattered start, the same every load. */
function buildPoints(): LatticePoint[] {
  const random = seeded(SEED);
  const middle = (SIDE - 1) / 2;
  const points: LatticePoint[] = [];
  for (let i = 0; i < SIDE; i += 1) {
    for (let j = 0; j < SIDE; j += 1) {
      for (let k = 0; k < SIDE; k += 1) {
        // The canvas draws the random numbers in this order; keep it so the picture matches.
        const theta = random() * TURN;
        const phi = Math.acos(2 * random() - 1);
        const reach = 1 + random() * 0.9;
        points.push({
          solved: [(i - middle) * STEP, (j - middle) * STEP, (k - middle) * STEP],
          scattered: [
            reach * Math.sin(phi) * Math.cos(theta),
            reach * Math.cos(phi) * 0.8,
            reach * Math.sin(phi) * Math.sin(theta),
          ],
          cell: [i, j, k],
          ochre: random() < OCHRE_SHARE,
        });
      }
    }
  }
  return points;
}

/** Pairs of points one grid step apart, joined by a line once the lattice forms. */
function neighborPairs(points: readonly LatticePoint[]): [number, number][] {
  const pairs: [number, number][] = [];
  for (const [i, a] of points.entries()) {
    for (const [j, b] of points.entries()) {
      if (j <= i) continue;
      const apart = a.cell.reduce(
        (sum, value, axis) => sum + Math.abs(value - (b.cell[axis] ?? 0)),
        0,
      );
      if (apart === 1) pairs.push([i, j]);
    }
  }
  return pairs;
}

export const createScene: SceneFactory = (context): Scene => {
  const points = buildPoints();
  const pairs = neighborPairs(points);
  let width = 0;
  let height = 0;
  let seconds = 0;
  let sinceDraw = 0;
  let still = false;

  /** Draws the shape `solved` of the way from scattered to the lattice, turned to `yaw`. */
  const draw = () => {
    if (width === 0) return;
    context.clearRect(0, 0, width, height);
    const solved = still ? 1 : progress(seconds);
    const yaw = START_YAW + (still ? 0 : seconds * YAW_SPEED);
    const cosYaw = Math.cos(yaw);
    const sinYaw = Math.sin(yaw);
    const cosPitch = Math.cos(PITCH);
    const sinPitch = Math.sin(PITCH);
    const unit = Math.min(width, height) * SCALE;
    // World point to screen: turn around the vertical axis, tilt, then divide by depth.
    const screen = points.map(({ solved: to, scattered: from }) => {
      const [px, py, pz] = from.map(
        (value, axis) => value + ((to[axis] ?? 0) - value) * solved,
      ) as [number, number, number];
      const x = px * cosYaw - pz * sinYaw;
      let z = px * sinYaw + pz * cosYaw;
      const y = py * cosPitch - z * sinPitch;
      z = py * sinPitch + z * cosPitch;
      const s = DISTANCE / (DISTANCE + z);
      return { x: width / 2 + x * s * unit, y: height / 2 - y * s * unit, s };
    });
    context.strokeStyle = rgba(COLORS.pink, 0.4 * solved);
    context.lineWidth = 1;
    for (const [i, j] of pairs) {
      const a = screen[i];
      const b = screen[j];
      if (!a || !b) continue;
      context.beginPath();
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.stroke();
    }
    for (const [index, point] of points.entries()) {
      const at = screen[index];
      if (!at) continue;
      context.fillStyle = rgba(point.ochre ? COLORS.ochre : COLORS.paper, 0.95);
      context.beginPath();
      context.arc(at.x, at.y, (point.ochre ? 3.6 : 2.6) * at.s, 0, TURN);
      context.fill();
    }
  };

  return {
    resize: (newWidth, newHeight) => {
      width = newWidth;
      height = newHeight;
      draw();
    },
    frame: (step) => {
      still = false;
      seconds += step;
      sinceDraw += step;
      if (sinceDraw < FRAME_SECONDS) return;
      sinceDraw = 0;
      draw();
    },
    drawFinalFrame: () => {
      still = true;
      draw();
    },
    pointer: () => {
      // No hover effect on the canvas's Assemble.
    },
  };
};
