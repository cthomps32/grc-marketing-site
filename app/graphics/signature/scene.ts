/**
 * Who We Are hero: Signature (W-0160). Three cursive-like strokes, one per person on the team,
 * draw themselves in one after another and meet at an ochre point, then a shared ochre line runs
 * out to the word Countersign. Plays once (3.4 seconds) and then holds for good, so it needs no
 * pause button (WCAG 2.2.2; W-0192); the still under reduced motion is that final frame. The
 * strokes are made-up loops, never anyone's real signature. Ported from the canvas WhoWeAre
 * artboard's hero script. No glow (ban 17).
 */
import type { Scene, SceneFactory } from "../types";

type Color = readonly [number, number, number];
type Point = readonly [number, number];

const COLORS = {
  ochre: [185, 128, 71],
  paper: [251, 241, 238],
  pink: [196, 171, 187],
} as const satisfies Record<string, Color>;

/**
 * The names drawn above each stroke, in the order of who-we-are.md's team. Kept here, not read from
 * the copy file: the canvas is decorative (aria-hidden), and the page's hidden line names them.
 */
const NAMES = ["Connor Thompson", "Daniel Holthus", "Jorgen Mandl"] as const;
const WORDMARK = "Countersign";
const SEED = 67;
/** Seconds from the first stroke to the finished frame, as on the canvas. */
const DURATION = 3.4;
/** Seconds each stroke takes to draw, and the wait before the next one starts. */
const STROKE_SECONDS = 1.9;
const STROKE_DELAY = 0.45;
/** When the shared line starts, and how long it takes to reach the wordmark. */
const LINE_START = 2.6;
const LINE_SECONDS = 0.6;
/** Points along each stroke's loops, then along its tail into the meeting point. */
const LOOP_POINTS = 160;
const TAIL_POINTS = 40;
const FONT_NAME = '500 12px "Host Grotesk", system-ui, sans-serif';
const FONT_WORDMARK = '500 13px "Host Grotesk", system-ui, sans-serif';
/** About 30 frames a second is plenty for a pen stroke. */
const FRAME_SECONDS = 1 / 30;
const TURN = Math.PI * 2;

const rgba = (color: Color, alpha: number) =>
  `rgba(${color.join(",")},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

/** Seeded random numbers (mulberry32), so the strokes are the same every load. */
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

/** One stroke's shape: how many loops, how big, how much it rises and falls, and its slant. */
interface Stroke {
  loops: number;
  radius: number;
  amplitude: number;
  tilt: number;
  delay: number;
}

/** Each person's stroke, the same every load. The canvas draws the numbers in this order. */
function buildStrokes(): Stroke[] {
  const random = seeded(SEED);
  return NAMES.map((_, index) => ({
    loops: 5 + Math.floor(random() * 4),
    radius: 0.32 + random() * 0.18,
    amplitude: 0.18 + random() * 0.14,
    tilt: (random() - 0.5) * 0.3,
    delay: index * STROKE_DELAY,
  }));
}

/**
 * A stroke's points in CSS pixels: loops that shrink as they run from startX to endX, then a smooth
 * tail into the meeting point.
 */
function strokePath(stroke: Stroke, start: Point, endX: number, meet: Point): Point[] {
  const [startX, startY] = start;
  const length = endX - startX;
  const points: Point[] = [];
  for (let i = 0; i <= LOOP_POINTS; i += 1) {
    const share = i / LOOP_POINTS;
    const angle = share * stroke.loops * TURN;
    const shrink = 1 - share * 0.6;
    const loopX = Math.cos(angle) * stroke.radius * 18 * shrink;
    const loopY = Math.sin(angle) * stroke.radius * 22 * shrink;
    points.push([
      startX + share * length - loopX * 0.5,
      startY +
        Math.sin(share * Math.PI * 1.6) * stroke.amplitude * 40 +
        loopY +
        stroke.tilt * share * 40,
    ]);
  }
  const [lastX, lastY] = points[points.length - 1] ?? start;
  for (let i = 1; i <= TAIL_POINTS; i += 1) {
    const share = i / TAIL_POINTS;
    const eased = share * share * (3 - 2 * share);
    points.push([lastX + (meet[0] - lastX) * share, lastY + (meet[1] - lastY) * eased]);
  }
  return points;
}

export const createScene: SceneFactory = (context): Scene => {
  const strokes = buildStrokes();
  let width = 0;
  let height = 0;
  let seconds = 0;
  let sinceDraw = 0;

  const draw = () => {
    if (width === 0) return;
    context.clearRect(0, 0, width, height);
    const meet: Point = [width * 0.74, height * 0.6];
    const startX = width * 0.08 + 8;
    const endX = width * 0.52;
    context.lineCap = "round";
    context.lineJoin = "round";
    for (const [index, stroke] of strokes.entries()) {
      const startY = height * (0.24 + index * 0.18);
      // The name, small, above where its stroke starts: shown from the first frame.
      context.textAlign = "left";
      context.font = FONT_NAME;
      context.fillStyle = rgba(COLORS.pink, 0.9);
      context.fillText(NAMES[index] ?? "", startX - 8, startY - 26);
      const points = strokePath(stroke, [startX, startY], endX, meet);
      const drawn = Math.floor(
        clamp01((seconds - stroke.delay) / STROKE_SECONDS) * (points.length - 1),
      );
      if (drawn < 1) continue;
      context.strokeStyle = rgba(COLORS.paper, 0.9);
      context.lineWidth = 1.6;
      context.beginPath();
      for (const [k, [x, y]] of points.slice(0, drawn + 1).entries()) {
        if (k === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
    }
    // The shared line all three meet on, running out to the wordmark.
    const line = clamp01((seconds - LINE_START) / LINE_SECONDS);
    const lineEnd = width - 24;
    context.strokeStyle = rgba(COLORS.ochre, 0.9);
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(meet[0], meet[1]);
    context.lineTo(meet[0] + (lineEnd - meet[0]) * line, meet[1]);
    context.stroke();
    context.fillStyle = rgba(COLORS.ochre, 1);
    context.beginPath();
    context.arc(meet[0], meet[1], 4, 0, TURN);
    context.fill();
    if (line > 0.5) {
      context.textAlign = "right";
      context.font = FONT_WORDMARK;
      context.fillStyle = rgba(COLORS.paper, line);
      context.fillText(WORDMARK, lineEnd, meet[1] - 12);
    }
  };

  return {
    resize: (newWidth, newHeight) => {
      width = newWidth;
      height = newHeight;
      draw();
    },
    frame: (step) => {
      // Played once: after the finished frame, nothing changes, so nothing is drawn.
      if (seconds >= DURATION) return;
      seconds = Math.min(DURATION, seconds + step);
      sinceDraw += step;
      if (sinceDraw < FRAME_SECONDS && seconds < DURATION) return;
      sinceDraw = 0;
      draw();
    },
    drawFinalFrame: () => {
      seconds = DURATION;
      draw();
    },
    pointer: () => {
      // No hover effect on the canvas's Signature.
    },
  };
};
