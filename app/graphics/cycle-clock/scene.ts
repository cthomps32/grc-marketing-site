/**
 * How We Build Rulesets hero: the business cycle clock (W-0056, W-0057). Ten cycles sit around a
 * flat dial, each a small cluster of points with its name outside the ring, and an ochre hand
 * sweeps past them, lighting each cluster as it passes (one turn in about 29 seconds). Loops while
 * on screen, no pause button (W-0166); the still under reduced motion has the hand at twelve.
 * Ported from the canvas HowWeMap artboard's CLOCK script. Labels are 13px, not the canvas's 12px,
 * to keep the build's 13px minimum (W-0160).
 */
import type { Scene, SceneFactory } from "../types";

type Color = readonly [number, number, number];

const COLORS = {
  ochre: [185, 128, 71],
  paper: [251, 241, 238],
  pink: [196, 171, 187],
} as const satisfies Record<string, Color>;

/**
 * Ten of the most recognizable cycles from the ruleset tracker's Business Cycles tab (W-0057).
 * Access Administration is the IT cycle, drawn in ochre, since access is what we sell.
 */
const CYCLES: readonly { name: string; it: boolean }[] = [
  { name: "Order to Cash", it: false },
  { name: "Procure to Pay", it: false },
  { name: "Record to Report", it: false },
  { name: "Hire to Retire", it: false },
  { name: "Expense to Reimburse", it: false },
  { name: "Treasury and Cash", it: false },
  { name: "Acquire to Retire", it: false },
  { name: "Inventory to Fulfill", it: false },
  { name: "Lead to Quote", it: false },
  { name: "IT: Access Administration", it: true },
];
const SEED = 53;
const POINTS_PER_CLUSTER = 22;
const CLUSTER_SPREAD = 9;
/** Radians a second: one full turn takes about 29 seconds. */
const HAND_SPEED = 0.22;
/** How far past a cluster, in radians, its glow lasts after the hand passes. */
const GLOW = 1.2;
const DIAL_SHARE = 0.3;
const LABEL_GAP = 26;
const LABEL_WRAP = 18;
const LINE_HEIGHT = 16;
const FONT = '500 13px "Host Grotesk Variable", system-ui, sans-serif';
/** About 30 frames a second is plenty for a slow sweep. */
const FRAME_SECONDS = 1 / 30;
const TURN = Math.PI * 2;
const TWELVE = -Math.PI / 2;

const rgba = (color: Color, alpha: number) => `rgba(${color.join(",")},${alpha.toFixed(3)})`;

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

/** Long names wrap onto two lines so every label stays short. */
function wrap(name: string): string[] {
  if (name.length <= LABEL_WRAP) return [name];
  const words = name.split(" ");
  let first = "";
  while (words.length > 0 && `${first} ${words[0] ?? ""}`.trim().length <= LABEL_WRAP) {
    first = `${first} ${words.shift() ?? ""}`.trim();
  }
  return [first, words.join(" ")];
}

interface Label {
  lines: string[];
  x: number;
  y: number;
  width: number;
  height: number;
  align: CanvasTextAlign;
}

export const createScene: SceneFactory = (context): Scene => {
  const random = seeded(SEED);
  const clusters = CYCLES.map((cycle, index) => ({
    ...cycle,
    angle: TWELVE + (index / CYCLES.length) * TURN,
    points: Array.from(
      { length: POINTS_PER_CLUSTER },
      () => [(random() - 0.5) * 2, (random() - 0.5) * 2] as const,
    ),
  }));
  let width = 0;
  let height = 0;
  let centerX = 0;
  let centerY = 0;
  let radius = 0;
  let labels: Label[] = [];
  let seconds = 0;
  let sinceDraw = 0;

  /** Places the labels around the dial once per size, then nudges them apart so none touch. */
  const layout = () => {
    centerX = width / 2;
    centerY = height / 2;
    context.font = FONT;
    // The canvas's share of the box, made smaller in a narrow box so the widest label still fits
    // beside the dial instead of being pushed onto its cluster (the box is 450px wide at 901px).
    const widest = Math.max(
      ...clusters.flatMap(({ name }) => wrap(name).map((line) => context.measureText(line).width)),
    );
    radius = Math.min(Math.min(width, height) * DIAL_SHARE, width / 2 - LABEL_GAP - widest - 12);
    const reach = radius + LABEL_GAP;
    labels = clusters.map(({ name, angle }) => {
      const lines = wrap(name);
      const labelWidth = Math.max(...lines.map((line) => context.measureText(line).width)) + 6;
      const labelHeight = lines.length * LINE_HEIGHT;
      const anchorX = centerX + Math.cos(angle) * reach;
      const anchorY = centerY + Math.sin(angle) * reach;
      const side = Math.cos(angle);
      const align: CanvasTextAlign = side > 0.25 ? "left" : side < -0.25 ? "right" : "center";
      const x =
        align === "left"
          ? anchorX
          : align === "right"
            ? anchorX - labelWidth
            : anchorX - labelWidth / 2;
      return {
        lines,
        x,
        y: anchorY - labelHeight / 2,
        width: labelWidth,
        height: labelHeight,
        align,
      };
    });
    for (let pass = 0; pass < 60; pass += 1) {
      let moved = false;
      for (const [i, a] of labels.entries()) {
        for (const b of labels.slice(i + 1)) {
          const overlapY = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) + 3;
          const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) + 4;
          if (overlapX > 0 && overlapY > 0) {
            // Push the upper label up and the lower one down.
            const move = a.y < b.y ? overlapY / 2 : -overlapY / 2;
            a.y -= move;
            b.y += move;
            moved = true;
          }
        }
      }
      // Keep every label inside the box on each pass, so the next pass can fix any new overlap.
      for (const label of labels) {
        label.x = Math.max(2, Math.min(width - label.width - 2, label.x));
        label.y = Math.max(2, Math.min(height - label.height - 2, label.y));
      }
      if (!moved) break;
    }
  };

  const draw = () => {
    if (width === 0) return;
    context.clearRect(0, 0, width, height);
    const hand = TWELVE + seconds * HAND_SPEED;
    // The dial: one fine ring.
    context.lineWidth = 1;
    context.strokeStyle = rgba(COLORS.pink, 0.3);
    context.beginPath();
    context.arc(centerX, centerY, radius, 0, TURN);
    context.stroke();
    context.font = FONT;
    for (const [index, cluster] of clusters.entries()) {
      // How close the hand is: 1 right under the cluster, fading after it passes.
      const gap = (((hand - cluster.angle) % TURN) + TURN) % TURN;
      const lit = Math.max(0, 1 - gap / GLOW);
      const x = centerX + Math.cos(cluster.angle) * radius;
      const y = centerY + Math.sin(cluster.angle) * radius;
      context.strokeStyle = rgba(COLORS.pink, 0.15);
      context.beginPath();
      context.moveTo(centerX, centerY);
      context.lineTo(x, y);
      context.stroke();
      const base = cluster.it ? COLORS.ochre : COLORS.pink;
      context.fillStyle = rgba(lit > 0.05 ? COLORS.paper : base, 0.55 + 0.45 * lit);
      for (const [u, v] of cluster.points) {
        context.beginPath();
        context.arc(x + u * CLUSTER_SPREAD, y + v * CLUSTER_SPREAD, 1.5 + lit * 0.8, 0, TURN);
        context.fill();
      }
      const label = labels[index];
      if (!label) continue;
      context.textAlign = label.align;
      context.fillStyle = rgba(COLORS.paper, 0.72 + 0.28 * lit);
      const textX =
        label.align === "left"
          ? label.x + 3
          : label.align === "right"
            ? label.x + label.width - 3
            : label.x + label.width / 2;
      for (const [line, text] of label.lines.entries()) {
        context.fillText(text, textX, label.y + 13 + line * LINE_HEIGHT);
      }
    }
    // The hand and the hub.
    context.strokeStyle = rgba(COLORS.ochre, 0.9);
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(centerX, centerY);
    context.lineTo(
      centerX + Math.cos(hand) * (radius - 14),
      centerY + Math.sin(hand) * (radius - 14),
    );
    context.stroke();
    context.fillStyle = rgba(COLORS.ochre, 1);
    context.beginPath();
    context.arc(centerX, centerY, 5, 0, TURN);
    context.fill();
    context.strokeStyle = rgba(COLORS.ochre, 0.6);
    context.lineWidth = 1;
    context.beginPath();
    context.arc(centerX, centerY, 11, 0, TURN);
    context.stroke();
  };

  return {
    resize: (newWidth, newHeight) => {
      width = newWidth;
      height = newHeight;
      layout();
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
      seconds = 0;
      draw();
    },
    pointer: () => {
      // No hover effect on the canvas's clock.
    },
  };
};
