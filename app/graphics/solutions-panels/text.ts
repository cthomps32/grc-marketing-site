/**
 * Text helpers for the Solutions panels (W-0291): typing a line out over time, and wrapping words
 * to a width. Both are pure; wrapping takes a measure function so tests need no real canvas.
 */
import { clamp } from "../kit";

/** The start of `text` once `progress` (0 to 1) of it has been typed, whole characters only. */
export function typedText(text: string, progress: number): string {
  const shown = Math.round(text.length * clamp(progress));
  return text.slice(0, shown);
}

/**
 * Splits `text` into lines no wider than `maxWidth`, breaking only at spaces. A single word wider
 * than `maxWidth` gets a line of its own rather than being cut.
 * Precondition: `measure` returns a width in the same units as `maxWidth`.
 */
export function wrapLines(
  text: string,
  maxWidth: number,
  measure: (line: string) => number,
): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ").filter(Boolean)) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && measure(candidate) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}
