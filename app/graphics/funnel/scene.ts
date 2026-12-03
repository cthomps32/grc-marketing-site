/**
 * ERP Systems hero: the funnel (W-0055, W-0063, W-0064). The eight systems we map sit down both
 * sides, each named, and each line curves into one point in the middle labeled "One method, one
 * report". Every system is drawn alike, with no stages: the point is that we cover them all
 * (W-0063). Crisp points of light with short fading trails travel inward, three to a line; no blur
 * or glow (ban 17). Loops while on screen, no pause button (W-0166, W-0192); under reduced motion
 * it draws one still. Ported from the canvas ErpSystems artboard's hero script.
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
 * Every system the canvas names, alternating left and right so a new one only adds a line. The
 * copy note keeps all eight until graphics resume (erp-systems.md, W-0063's launch check).
 */
const SYSTEMS = [
  "NetSuite",
  "SAP Concur",
  "Fusion Cloud",
  "Business Central",
  "Sage Intacct",
  "Salesforce",
  "Workday",
  "Coupa",
];
const HUB_LABEL = "One method, one report";
const FONT = '500 14px "Host Grotesk Variable", system-ui, sans-serif';
const SEED = 47;
/** Room for the names at each side, and the space above and below the first and last line. */
const LABEL_WIDTH = 128;
const EDGE = 34;
const LIGHTS_PER_LINE = 3;
/** Share of a line each light travels a second. */
const LIGHT_SPEED = 0.12;
/** Trail dots behind each light, and the share of the line between them. */
const TRAIL = 6;
const TRAIL_STEP = 0.012;
/** About 30 frames a second, as the canvas helper drew. */
const FRAME_SECONDS = 1 / 30;
const TURN = Math.PI * 2;
/** The night card under the hub label: night at 0.94, so no line shows through the words. */
const CARD_FILL = "rgba(26,8,32,0.94)";

const rgba = (color: Color, alpha: number) =>
  `rgba(${color.join(",")},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;

/** Seeded random numbers (mulberry32), so the lights start in the same place every load. */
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

/** A point `u` of the way along a cubic Bezier curve. */
function bezier([p0, p1, p2, p3]: readonly [Point, Point, Point, Point], u: number): Point {
  const v = 1 - u;
  const at = (axis: 0 | 1) =>
    v * v * v * p0[axis] +
    3 * v * v * u * p1[axis] +
    3 * v * u * u * p2[axis] +
    u * u * u * p3[axis];
  return [at(0), at(1)];
}

interface FunnelLine {
  name: string;
  /** -1 for the left side, 1 for the right. */
  side: -1 | 1;
  curve: [Point, Point, Point, Point];
  /** Where along the line this system's first light starts. */
  phase: number;
}

/** Each system's line from its name to the hub, for a box `width` by `height`. */
function layout(width: number, height: number, phases: readonly number[]): FunnelLine[] {
  const hub: Point = [width / 2, height / 2];
  const bottom = height - EDGE;
  return SYSTEMS.map((name, index) => {
    const side = index % 2 === 0 ? -1 : 1;
    const row = Math.floor(index / 2);
    const rows = Math.ceil((SYSTEMS.length - (side < 0 ? 0 : 1)) / 2);
    const y = EDGE + ((bottom - EDGE) * (row + 0.5)) / rows;
    const x = side < 0 ? LABEL_WIDTH + 10 : width - LABEL_WIDTH - 10;
    return {
      name,
      side,
      curve: [[x, y], [x - side * width * 0.2, y], [hub[0] + side * 46, hub[1]], hub],
      phase: phases[index] ?? 0,
    };
  });
}

export const createScene: SceneFactory = (context): Scene => {
  const random = seeded(SEED);
  const phases = SYSTEMS.map(() => random());
  let width = 0;
  let height = 0;
  let seconds = 0;
  let sinceDraw = 0;
  let lines: FunnelLine[] = [];

  const drawLine = (line: FunnelLine) => {
    const [start, c1, c2, end] = line.curve;
    context.font = FONT;
    context.textAlign = line.side < 0 ? "right" : "left";
    context.fillStyle = rgba(COLORS.paper, 0.95);
    context.fillText(line.name, line.side < 0 ? LABEL_WIDTH : width - LABEL_WIDTH, start[1] + 5);
    context.lineWidth = 1.3;
    context.strokeStyle = rgba(COLORS.pink, 0.6);
    context.beginPath();
    context.moveTo(start[0], start[1]);
    context.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], end[0], end[1]);
    context.stroke();
    context.fillStyle = rgba(COLORS.pink, 0.9);
    context.beginPath();
    context.arc(start[0], start[1], 2.5, 0, TURN);
    context.fill();
    // Each light, then its trail, heading inward; lights fade in over the line's first sixth.
    for (let light = 0; light < LIGHTS_PER_LINE; light += 1) {
      const u = (line.phase + light / LIGHTS_PER_LINE + seconds * LIGHT_SPEED) % 1;
      for (let dot = TRAIL; dot >= 0; dot -= 1) {
        const [x, y] = bezier(line.curve, Math.max(0, u - dot * TRAIL_STEP));
        const strength = dot === 0 ? 1 : 0.5 * (1 - dot / (TRAIL + 1));
        context.fillStyle = rgba(COLORS.paper, strength * Math.min(1, u * 6));
        context.beginPath();
        context.arc(x, y, dot === 0 ? 2.4 : 1.6, 0, TURN);
        context.fill();
      }
    }
  };

  /** The hub, and its label on a small night card below it, so no line runs through the words. */
  const drawHub = () => {
    const [x, y] = [width / 2, height / 2];
    context.strokeStyle = rgba(COLORS.ochre, 0.9);
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(x, y, 11, 0, TURN);
    context.stroke();
    context.fillStyle = rgba(COLORS.ochre, 1);
    context.beginPath();
    context.arc(x, y, 4.5, 0, TURN);
    context.fill();
    context.font = FONT;
    const textWidth = context.measureText(HUB_LABEL).width;
    const cardTop = y + 24;
    context.fillStyle = CARD_FILL;
    context.strokeStyle = rgba(COLORS.pink, 0.35);
    context.lineWidth = 1;
    context.beginPath();
    context.roundRect(x - textWidth / 2 - 12, cardTop, textWidth + 24, 30, 8);
    context.fill();
    context.stroke();
    context.textAlign = "center";
    context.fillStyle = rgba(COLORS.paper, 1);
    context.fillText(HUB_LABEL, x, cardTop + 20);
  };

  const draw = () => {
    if (width === 0) return;
    context.clearRect(0, 0, width, height);
    lines.forEach(drawLine);
    drawHub();
  };

  return {
    resize: (newWidth, newHeight) => {
      width = newWidth;
      height = newHeight;
      lines = layout(width, height, phases);
      draw();
    },
    frame: (step) => {
      seconds += step;
      sinceDraw += step;
      if (sinceDraw < FRAME_SECONDS) return;
      sinceDraw = 0;
      draw();
    },
    drawFinalFrame: () => {
      // The canvas's still is its first frame: lights where they start.
      seconds = 0;
      draw();
    },
    pointer: () => {
      // No hover effect on the canvas's funnel.
    },
  };
};
