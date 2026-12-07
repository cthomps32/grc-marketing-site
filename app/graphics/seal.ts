/**
 * The small Countersign seal drawn inside canvas graphics (W-0289): an ochre ring, a fainter outer
 * ring, and a check stroke, in lines only, with no words and no glow (ban 17). It echoes the
 * report's tamper-evident seal. Used by the ERP Systems funnel's hub.
 * Precondition: the context is already scaled for the screen.
 * Postcondition: draws nothing at alpha 0; leaves the context's settings as it found them.
 */
const OCHRE = "185,128,71";
/** The outer ring's radius as a share of the inner ring's. */
const OUTER_RATIO = 1.45;

/** The seal's full radius, to its outer ring, for one drawn at `radius`. */
export const sealOuterRadius = (radius: number): number => radius * OUTER_RATIO;

/** Draws the seal centered on (x, y), its inner ring at `radius`, faded by `alpha` (0 to 1). */
export function drawSeal(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  alpha: number,
): void {
  if (alpha <= 0) return;
  const ochre = (strength: number) => `rgba(${OCHRE},${(strength * alpha).toFixed(3)})`;
  context.save();
  context.lineCap = "round";
  context.lineJoin = "round";
  // Inner ring, then the fainter outer ring.
  context.lineWidth = 1.5;
  context.strokeStyle = ochre(0.9);
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.stroke();
  context.lineWidth = 1;
  context.strokeStyle = ochre(0.5);
  context.beginPath();
  context.arc(x, y, sealOuterRadius(radius), 0, Math.PI * 2);
  context.stroke();
  // The check, sized to sit inside the inner ring.
  context.lineWidth = 1.8;
  context.strokeStyle = ochre(1);
  context.beginPath();
  context.moveTo(x - radius * 0.45, y + radius * 0.02);
  context.lineTo(x - radius * 0.1, y + radius * 0.36);
  context.lineTo(x + radius * 0.48, y - radius * 0.34);
  context.stroke();
  context.restore();
}
