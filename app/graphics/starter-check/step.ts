/**
 * The shape of one Starter Pack check step, and the pieces the steps share: where a step's content
 * line sits, the status tag at the right end of its title line, and the file chip the Upload and
 * Delete steps draw. Made-up file names only (SEC-007).
 */
import { COLORS, type Color, FONTS, type Rect, rgba, tag, tagWidth } from "../kit";
import { TITLE_Y } from "./layout";

/** Inside each step card: the space at its edges, and the band its title sits in. */
export const PAD = 14;
const TITLE_BAND = 30;

/** One step: its Title Case title, and how it draws inside its card at a point in its play. */
export interface Step {
  title: string;
  /**
   * Draws the step's status tag and content inside `card` (the scene draws the frame and title).
   * `progress` runs 0 to 1 over this step's play; `fade` is 1 while shown.
   * Postcondition: leaves the context's settings as it found them.
   */
  draw: (context: CanvasRenderingContext2D, card: Rect, progress: number, fade: number) => void;
}

/** The y of the middle of a card's content line, below its title band. */
export const contentY = (card: Rect): number => card.y + (TITLE_BAND + card.height) / 2;

/** Draws a status tag ending at the card's right padding, centered on its title line. */
export function statusTag(
  context: CanvasRenderingContext2D,
  card: Rect,
  label: string,
  color: Color,
  alpha: number,
): void {
  if (alpha <= 0) return;
  const x = card.x + card.width - PAD - tagWidth(context, label);
  tag(context, x, card.y + TITLE_Y, label, color, alpha);
}

const ICON = 10;

/** The width of a file chip named `name`. Postcondition: leaves the body font set. */
export function fileChipWidth(context: CanvasRenderingContext2D, name: string): number {
  context.font = FONTS.body;
  return context.measureText(name).width + ICON + 26;
}

/**
 * A file chip, its left edge at `x` and centered on `y`: an outlined box with a small file icon and
 * the file name. `struck` (0 to 1) draws a line through the name and dims the chip, for deletion.
 * Returns the chip's width.
 */
export function fileChip(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  name: string,
  alpha: number,
  struck = 0,
): number {
  const width = fileChipWidth(context, name);
  const dim = alpha * (1 - 0.5 * struck);
  context.lineWidth = 1;
  context.beginPath();
  context.roundRect(x, y - 13, width, 26, 6);
  context.fillStyle = rgba(COLORS.pink, 0.08 * dim);
  context.fill();
  context.strokeStyle = rgba(COLORS.pink, 0.45 * dim);
  context.stroke();
  // The file icon: a page with a folded corner.
  const iconX = x + 9;
  const fold = 3;
  context.beginPath();
  context.moveTo(iconX, y - 6);
  context.lineTo(iconX + ICON - fold, y - 6);
  context.lineTo(iconX + ICON, y - 6 + fold);
  context.lineTo(iconX + ICON, y + 6);
  context.lineTo(iconX, y + 6);
  context.closePath();
  context.strokeStyle = rgba(COLORS.paper, 0.7 * dim);
  context.stroke();
  const textX = iconX + ICON + 7;
  context.font = FONTS.body;
  context.textAlign = "left";
  context.textBaseline = "middle";
  context.fillStyle = rgba(COLORS.paper, 0.9 * dim);
  context.fillText(name, textX, y + 0.5);
  if (struck > 0) {
    const textWidth = context.measureText(name).width;
    context.strokeStyle = rgba(COLORS.paper, 0.85 * alpha);
    context.beginPath();
    context.moveTo(iconX - 2, y + 0.5);
    context.lineTo(iconX - 2 + (textX - iconX + textWidth + 4) * struck, y + 0.5);
    context.stroke();
  }
  return width;
}

/** The two made-up report files the lead exports and uploads (Upload and Delete steps). */
export const REPORT_FILES = ["user_roles.csv", "role_entitlements.csv"] as const;
