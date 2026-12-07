/**
 * The Starter Pack check's numbered rail: a thin line down the left with a dot per step, numbered
 * 1 to 4. Each dot fills ochre as its step starts, and the line fills ochre down to the step that
 * is playing, so the order reads at a glance (Connor's call). The outline stays through the fade.
 */
import { COLORS, FONTS, easeOut, rgba } from "../kit";

const RADIUS = 9;

/**
 * Draws the rail through `dots` (top to bottom), filled to match each step's `steps` progress.
 * Postcondition: leaves the context's settings as it found them.
 */
export function drawRail(
  context: CanvasRenderingContext2D,
  dots: readonly { x: number; y: number }[],
  steps: readonly number[],
  fade: number,
): void {
  const first = dots[0];
  const last = dots[dots.length - 1];
  if (!first || !last) return;
  context.save();
  context.lineWidth = 1.5;
  context.strokeStyle = rgba(COLORS.pink, 0.22);
  context.beginPath();
  context.moveTo(first.x, first.y);
  context.lineTo(last.x, last.y);
  context.stroke();
  // The filled line runs down each gap as the step above it plays.
  context.strokeStyle = rgba(COLORS.ochre, 0.85 * fade);
  dots.slice(0, -1).forEach((dot, index) => {
    const next = dots[index + 1];
    const share = steps[index] ?? 0;
    if (!next || share === 0) return;
    context.beginPath();
    context.moveTo(dot.x, dot.y);
    context.lineTo(dot.x, dot.y + (next.y - dot.y) * share);
    context.stroke();
  });
  context.font = FONTS.small;
  context.textAlign = "center";
  context.textBaseline = "middle";
  dots.forEach((dot, index) => {
    const fill = easeOut(Math.min(1, (steps[index] ?? 0) * 4)) * fade;
    context.beginPath();
    context.arc(dot.x, dot.y, RADIUS, 0, Math.PI * 2);
    context.fillStyle = rgba(COLORS.night, 1);
    context.fill();
    if (fill > 0) {
      context.fillStyle = rgba(COLORS.ochre, fill);
      context.fill();
    }
    context.lineWidth = 1;
    context.strokeStyle = rgba(COLORS.ochre, 0.4 + 0.5 * fill);
    context.stroke();
    // The number turns from pink to night as its dot fills.
    context.fillStyle = fill > 0.5 ? rgba(COLORS.night, 1) : rgba(COLORS.pink, 0.85);
    context.fillText(String(index + 1), dot.x, dot.y + 0.5);
  });
  context.restore();
}
