/**
 * The small Countersign seal drawn inside canvas graphics (W-0289): an ochre ring, a fainter outer
 * ring, and a check stroke, in lines only, with no words and no glow (ban 17). It echoes the
 * report's tamper-evident seal. Used by the ERP Systems funnel's hub.
 * Precondition: the context is already scaled for the screen.
 * Postcondition: draws nothing at alpha 0; leaves lineCap and lineJoin set to round.
 */
const OCHRE = "185,128,71";

export function drawSeal(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  alpha: number,
): void {
  if (alpha <= 0) return;
  const ochre = (strength: number) => `rgba(${OCHRE},${(strength * alpha).toFixed(3)})`;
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
  context.arc(x, y, radius * 1.45, 0, Math.PI * 2);
  context.stroke();
  // The check, sized to sit inside the inner ring.
  context.lineWidth = 1.8;
  context.strokeStyle = ochre(1);
  context.beginPath();
  context.moveTo(x - radius * 0.45, y + radius * 0.02);
  context.lineTo(x - radius * 0.1, y + radius * 0.36);
  context.lineTo(x + radius * 0.48, y - radius * 0.34);
  context.stroke();
}
