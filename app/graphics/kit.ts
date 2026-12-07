/**
 * Shared pieces for the canvas graphics. Every graphic may use the color type, `rgba`, `clamp`,
 * the easing, and the seeded random numbers. The rest is for the panel graphics, the Solutions
 * panels (W-0291) and the Starter Pack check: the palette, the fonts, the rectangle type, the shape
 * each panel module exports, and the tag.
 * Red is kept for the Critical ranking only (brand rules); "remove" is marked in orange.
 */

export type Color = readonly [number, number, number];

export const COLORS = {
  night: [26, 8, 32],
  paper: [251, 241, 238],
  pink: [196, 171, 187],
  ochre: [185, 128, 71],
  orange: [218, 84, 49],
  /** For the Critical ranking only (brand rules). */
  red: [198, 64, 66],
} as const satisfies Record<string, Color>;

export const rgba = (color: Color, alpha: number): string =>
  `rgba(${color.join(",")},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;

const FAMILY = '"Host Grotesk Variable", system-ui, sans-serif';
/** Panel titles, body text, and small labels such as table headers and tags. */
export const FONTS = {
  title: `600 13px ${FAMILY}`,
  body: `400 12px ${FAMILY}`,
  small: `500 10.5px ${FAMILY}`,
} as const;

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** One panel: its Title Case title, and how it draws its content area at a point in the loop. */
export interface Panel {
  title: string;
  /**
   * Draws inside `area`. `progress` runs 0 to 1 over the loop's play time; `fade` is 1 while shown.
   * Postcondition: leaves the context's settings as it found them.
   */
  draw: (context: CanvasRenderingContext2D, area: Rect, progress: number, fade: number) => void;
}

/** Keeps `value` between 0 and 1. */
export const clamp = (value: number): number => Math.min(1, Math.max(0, value));

/** Eases a 0 to 1 step out, so movements settle instead of stopping hard. */
export const easeOut = (step: number): number => 1 - (1 - step) ** 3;

/**
 * Seeded random numbers (mulberry32): the same seed gives the same numbers in the same order, so
 * a graphic looks the same on every load. Returns a function that gives the next number, 0 to 1.
 */
export function seeded(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let k = state;
    k = Math.imul(k ^ (k >>> 15), k | 1);
    k ^= k + Math.imul(k ^ (k >>> 7), k | 61);
    return ((k ^ (k >>> 14)) >>> 0) / 4294967296;
  };
}

/** The width of a tag with `label`. Postcondition: leaves the small font set. */
export function tagWidth(context: CanvasRenderingContext2D, label: string): number {
  context.font = FONTS.small;
  return context.measureText(label).width + 14;
}

/**
 * A small rounded tag with a label, its left edge at `x` and centered on `y`, outlined in `color`
 * with the label in that color. Returns the tag's width. Postcondition: changes fill, stroke, font,
 * and text settings, which every caller sets again before its own drawing.
 */
export function tag(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  label: string,
  color: Color,
  alpha: number,
): number {
  const width = tagWidth(context, label);
  context.beginPath();
  context.roundRect(x, y - 9, width, 18, 9);
  context.fillStyle = rgba(color, 0.16 * alpha);
  context.fill();
  context.strokeStyle = rgba(color, 0.9 * alpha);
  context.lineWidth = 1;
  context.stroke();
  context.fillStyle = rgba(color, alpha);
  context.textAlign = "left";
  context.textBaseline = "middle";
  context.fillText(label, x + 7, y + 0.5);
  return width;
}
