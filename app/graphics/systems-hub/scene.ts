/**
 * Home "Built for Every ERP": the systems hub (Connor, 2026-12-03, W-0188). Systems sit around a
 * central hub as small rings of points, in the key and lock's dotted wireframe style. Ready
 * systems are lit, with data travelling along their lines to the hub; design partner systems are
 * dim and pulse, and in turn one draws its line in, lights up, holds, and fades back, so the row's
 * "mapped with design partners" story loops. No names: the row stays generic as systems are added.
 * Loops continuously while on screen (W-0166); a still with reduced motion (docs/graphics.md).
 */
import type { Color } from "../kit";
import type { Scene, SceneFactory, ScenePointer } from "../types";

const COLORS = {
  ready: [251, 241, 238],
  role: [185, 128, 71],
  pending: [196, 171, 187],
  line: [196, 171, 187],
  secure: [214, 160, 102],
} satisfies Record<string, Color>;

/** Which systems around the ring are ready (true) or onboarding with design partners (false). */
const READY = [true, true, false, true, true, false, true, false];
/** Seconds for one design partner system to connect, hold, and fade back. */
const CYCLE = 7;
const DOTS_PER_SYSTEM = 14;
const PACKETS_PER_LINE = 2;

// Its own rgba, not kit.ts: this one never rounds alpha, and rounding could change a pixel.
const rgba = (color: Color, alpha: number) => `rgba(${color.join(",")},${String(alpha)})`;
const clamp = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

interface Spot {
  x: number;
  y: number;
}

export const createScene: SceneFactory = (context): Scene => {
  let width = 0;
  let height = 0;
  let t = 0;
  let pointer: ScenePointer | null = null;
  const pendingIndexes = READY.flatMap((ready, index) => (ready ? [] : [index]));

  /** Where each system sits: an ellipse around the hub, starting at the top. */
  const layout = () => {
    const center: Spot = { x: width / 2, y: height / 2 };
    const radiusX = width * 0.38;
    const radiusY = height * 0.36;
    const systems = READY.map((_, index): Spot => {
      const angle = -Math.PI / 2 + (index / READY.length) * Math.PI * 2;
      return {
        x: center.x + Math.cos(angle) * radiusX,
        y: center.y + Math.sin(angle) * radiusY + Math.sin(t * 0.6 + index) * 2,
      };
    });
    return { center, systems, unit: Math.min(width, height) / 300 };
  };

  /** How lit a design partner system is now: 0 dim, 1 connected. */
  const connection = (index: number) => {
    const turn = Math.floor(t / CYCLE) % pendingIndexes.length;
    if (pendingIndexes[turn] !== index) return { line: 0, lit: 0 };
    const local = t % CYCLE;
    const line = easeOut(clamp(local / 1.5));
    const lit = clamp((local - 1.2) / 1) * (1 - clamp((local - 6) / 1));
    return { line: line * (1 - clamp((local - 6) / 1)), lit };
  };

  const ring = (
    spot: Spot,
    radius: number,
    dots: number,
    color: Color,
    alpha: number,
    size: number,
  ) => {
    context.fillStyle = rgba(color, alpha);
    for (let k = 0; k < dots; k += 1) {
      const angle = (k / dots) * Math.PI * 2 + t * 0.15;
      context.beginPath();
      context.arc(
        spot.x + Math.cos(angle) * radius,
        spot.y + Math.sin(angle) * radius,
        size,
        0,
        Math.PI * 2,
      );
      context.fill();
    }
  };

  const draw = () => {
    if (width === 0) return;
    const { center, systems, unit } = layout();
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";

    // The hub's glow.
    const glow = context.createRadialGradient(center.x, center.y, 0, center.x, center.y, 90 * unit);
    glow.addColorStop(0, rgba(COLORS.secure, 0.22));
    glow.addColorStop(1, rgba(COLORS.secure, 0));
    context.fillStyle = glow;
    context.fillRect(center.x - 90 * unit, center.y - 90 * unit, 180 * unit, 180 * unit);

    systems.forEach((spot, index) => {
      const ready = READY[index] ?? false;
      const { line, lit } = ready ? { line: 1, lit: 1 } : connection(index);
      const near =
        pointer !== null && Math.hypot(pointer.x - spot.x, pointer.y - spot.y) < 40 * unit;
      const boost = near ? 0.25 : 0;

      // The line to the hub: solid when ready, drawing in while a partner system connects.
      if (line > 0) {
        context.strokeStyle = rgba(COLORS.line, (0.22 + boost) * (ready ? 1 : 0.6 + 0.4 * lit));
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(spot.x, spot.y);
        context.lineTo(spot.x + (center.x - spot.x) * line, spot.y + (center.y - spot.y) * line);
        context.stroke();
      }
      if (!ready && line < 1) {
        // A faint dashed line where a partner system will connect.
        context.setLineDash([2, 6]);
        context.strokeStyle = rgba(COLORS.line, 0.12);
        context.beginPath();
        context.moveTo(spot.x, spot.y);
        context.lineTo(center.x, center.y);
        context.stroke();
        context.setLineDash([]);
      }

      // Data travelling to the hub along lit lines.
      if (lit > 0.5) {
        for (let k = 0; k < PACKETS_PER_LINE; k += 1) {
          const f = (t * 0.35 + k / PACKETS_PER_LINE + index * 0.13) % 1;
          context.fillStyle = rgba(COLORS.ready, 0.75 * Math.sin(Math.PI * f) * lit);
          context.beginPath();
          context.arc(
            spot.x + (center.x - spot.x) * f,
            spot.y + (center.y - spot.y) * f,
            1.8 * unit,
            0,
            Math.PI * 2,
          );
          context.fill();
        }
      }

      // The system itself: lit when ready or connected, a dim pulse while waiting.
      const pulse = 0.5 + 0.5 * Math.sin(t * 2 + index);
      const alpha = ready ? 0.85 : 0.25 + 0.15 * pulse + 0.6 * lit;
      const color = ready || lit > 0.5 ? COLORS.ready : COLORS.pending;
      ring(spot, 13 * unit, DOTS_PER_SYSTEM, color, Math.min(1, alpha + boost), 1.5 * unit);
      ring(spot, 6 * unit, 6, COLORS.role, Math.min(1, alpha * 0.8 + boost), 1.2 * unit);
    });

    // The hub: two ochre rings.
    ring(center, 30 * unit, 28, COLORS.secure, 0.9, 1.7 * unit);
    ring(center, 16 * unit, 14, COLORS.ready, 0.8, 1.4 * unit);

    context.globalCompositeOperation = "source-over";
  };

  return {
    resize: (newWidth, newHeight) => {
      width = newWidth;
      height = newHeight;
      draw();
    },
    frame: (seconds) => {
      t += seconds;
      draw();
    },
    drawFinalFrame: () => {
      // A moment where one partner system is connected, so the still tells the whole story.
      t = 3;
      draw();
    },
    pointer: (point) => {
      pointer = point;
    },
  };
};
