/**
 * Pricing hero: Gem. A faceted gem drawn in thin lines (a ten-sided table, an ochre girdle, and a
 * point below) turns a little less than a quarter turn and then holds, so it needs no pause button
 * (hero 5 second rule, W-0146; WCAG 2.2.2). The still under reduced motion is that final frame.
 * Ported from the canvas Pricing artboard's GEM scene, which spun without end; here it stops.
 * No glow (ban 17).
 */
import type { Scene, SceneFactory } from "../types";

type Color = readonly [number, number, number];
type Point3 = readonly [number, number, number];

const COLORS = {
  ochre: [185, 128, 71],
  paper: [251, 241, 238],
  pink: [196, 171, 187],
} as const satisfies Record<string, Color>;

/** Seconds the gem turns before it holds: under the hero's 5 second limit (W-0146). */
const DURATION = 4.6;
/** The canvas camera: starting turn, tilt, depth, and how fast it turns (radians a second). */
const YAW = 0.3;
const PITCH = -0.3;
const DISTANCE = 8;
const SPIN = 0.25;
/** The gem's size against the box, and the box shape it was drawn for. */
const SCALE = 0.32;
const ASPECT = 1.1;
/** Facets around the table and girdle, and the sizes from the canvas. */
const SIDES = 10;
const TABLE_RADIUS = 0.55;
const TABLE_HEIGHT = 0.45;
const GIRDLE_RADIUS = 1.05;
const POINT: Point3 = [0, -1.25, 0];
/** About 30 frames a second is plenty for a slow turn. */
const FRAME_SECONDS = 1 / 30;
const TURN = Math.PI * 2;

const rgba = (color: Color, alpha: number) => `rgba(${color.join(",")},${alpha.toFixed(3)})`;

/** The table's corners, and the girdle's, set half a facet round from them. */
function buildGem(): { table: Point3[]; girdle: Point3[] } {
  const table: Point3[] = [];
  const girdle: Point3[] = [];
  for (let k = 0; k < SIDES; k++) {
    const angle = (k / SIDES) * TURN;
    table.push([Math.cos(angle) * TABLE_RADIUS, TABLE_HEIGHT, Math.sin(angle) * TABLE_RADIUS]);
    const offset = angle + Math.PI / SIDES;
    girdle.push([Math.cos(offset) * GIRDLE_RADIUS, 0, Math.sin(offset) * GIRDLE_RADIUS]);
  }
  return { table, girdle };
}

export const createScene: SceneFactory = (context): Scene => {
  const { table, girdle } = buildGem();
  let width = 0;
  let height = 0;
  let seconds = 0;
  let sinceDraw = 0;

  /** A world point on screen: turn around the upright axis, tilt, then shrink with depth. */
  const project = ([x, y, z]: Point3): { x: number; y: number; scale: number } => {
    const yaw = YAW + SPIN * seconds;
    const turnedX = x * Math.cos(yaw) - z * Math.sin(yaw);
    const turnedZ = x * Math.sin(yaw) + z * Math.cos(yaw);
    const tiltedY = y * Math.cos(PITCH) - turnedZ * Math.sin(PITCH);
    const depth = y * Math.sin(PITCH) + turnedZ * Math.cos(PITCH);
    const scale = DISTANCE / (DISTANCE + depth);
    const unit = Math.min(height, width / ASPECT) * SCALE;
    return {
      x: width / 2 + turnedX * scale * unit,
      y: height / 2 - tiltedY * scale * unit,
      scale,
    };
  };

  const path = (points: readonly Point3[], closed: boolean) => {
    context.beginPath();
    for (const [index, point] of points.entries()) {
      const { x, y } = project(point);
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    if (closed) context.closePath();
    context.stroke();
  };

  const dot = (point: Point3, radius: number, color: Color) => {
    const { x, y, scale } = project(point);
    context.fillStyle = rgba(color, 1);
    context.beginPath();
    context.arc(x, y, Math.max(0.6, radius * scale), 0, TURN);
    context.fill();
  };

  const draw = () => {
    if (width === 0) return;
    context.clearRect(0, 0, width, height);
    // Facets: table to girdle, and girdle down to the point.
    context.lineWidth = 1;
    context.strokeStyle = rgba(COLORS.pink, 0.45);
    for (const [k, corner] of table.entries()) {
      // Both lists hold SIDES points, so these lookups always land.
      const next = table[(k + 1) % SIDES] ?? corner;
      const edge = girdle[k] ?? corner;
      path([corner, edge, next], false);
      path([edge, POINT], false);
    }
    context.lineWidth = 1.3;
    context.strokeStyle = rgba(COLORS.paper, 0.85);
    path(table, true);
    context.strokeStyle = rgba(COLORS.ochre, 0.9);
    path(girdle, true);
    for (const point of girdle) dot(point, 2, COLORS.ochre);
    dot(POINT, 2.4, COLORS.paper);
  };

  return {
    resize: (newWidth, newHeight) => {
      width = newWidth;
      height = newHeight;
      draw();
    },
    frame: (step) => {
      // Turned once: after the final frame, nothing changes, so nothing is drawn.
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
      // No hover effect on the canvas's Gem.
    },
  };
};
