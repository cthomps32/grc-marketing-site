/**
 * Resources hero: an open book drawn in fine lines, one page turning every 5.5 seconds. The page
 * blocks under each side give it thickness; each page carries faint text lines. Same seed every
 * load, so the still under reduced motion is always the same picture. Loops while on screen, no
 * pause button (W-0166, W-0212). Ported from the canvas Resources artboard's hero script.
 */
import type { Scene, SceneFactory } from "../types";

type Color = readonly [number, number, number];
type Point3 = readonly [number, number, number];

const PAPER: Color = [251, 241, 238];
const PINK: Color = [196, 171, 187];
const OCHRE: Color = [185, 128, 71];
const SEED = 59;
const YAW = 0.12;
const PITCH = -0.75;
const DISTANCE = 9;
const CENTER_X = 0.5;
const CENTER_Y = 0.6;
const SCALE = 0.21;
const ASPECT = 1.25;
const PAGE_WIDTH = 1.7;
const PAGE_HEIGHT = 2.3;
/** How far each resting side lifts off flat, in radians. */
const OPEN = 0.1;
/** A page starts turning every CYCLE seconds and takes TURN seconds to cross. */
const CYCLE = 5.5;
const TURN = 4;
const TEXT_LINES = 11;
/** About 30 frames a second, as the canvas's helper drew. */
const FRAME_SECONDS = 1 / 30;
/** The still: the turning page midway, so the picture reads as a book being read. */
const STILL_SECONDS = TURN / 2;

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

/** Each page's faint text lines: [height on the page, start, end], all from 0 to 1. */
function buildTextLines(): (readonly [number, number, number])[] {
  const random = seeded(SEED);
  return Array.from({ length: TEXT_LINES }, (_, index) => [
    0.14 + index * 0.07,
    0.12,
    0.62 + random() * 0.26,
  ]);
}

/** A point on a page turned to `angle` around the spine (the z axis); the page bows as it turns. */
function pagePoint(angle: number, across: number, down: number): Point3 {
  const reach = across * PAGE_WIDTH;
  const bow = Math.sin(Math.PI * across) * 0.28 * Math.sin(angle);
  return [
    Math.cos(angle) * reach - Math.sin(angle) * bow * 0.3,
    Math.sin(angle) * reach + bow,
    (down - 0.5) * PAGE_HEIGHT,
  ];
}

export const createScene: SceneFactory = (context): Scene => {
  const textLines = buildTextLines();
  let width = 0;
  let height = 0;
  let time = 0;
  let sinceDraw = 0;

  /** World point to screen point: turn around the vertical axis, tilt, then divide by depth. */
  const project = ([px, py, pz]: Point3) => {
    const cosYaw = Math.cos(YAW);
    const sinYaw = Math.sin(YAW);
    const x = px * cosYaw - pz * sinYaw;
    let z = px * sinYaw + pz * cosYaw;
    const y = py * Math.cos(PITCH) - z * Math.sin(PITCH);
    z = py * Math.sin(PITCH) + z * Math.cos(PITCH);
    const s = DISTANCE / (DISTANCE + z);
    const unit = Math.min(height, width / ASPECT) * SCALE;
    return { x: width * CENTER_X + x * s * unit, y: height * CENTER_Y - y * s * unit };
  };

  const strokeThrough = (points: readonly Point3[]) => {
    context.beginPath();
    points.forEach((point, index) => {
      const { x, y } = project(point);
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.stroke();
  };

  /** One page's outline at `angle`, and its text lines when asked. */
  const drawPage = (angle: number, alpha: number, withText: boolean) => {
    const top = Array.from({ length: 25 }, (_, k) => pagePoint(angle, k / 24, 0));
    const bottom = Array.from({ length: 25 }, (_, k) => pagePoint(angle, 1 - k / 24, 1));
    context.strokeStyle = rgba(PAPER, alpha);
    strokeThrough([...top, ...bottom, pagePoint(angle, 0, 0)]);
    if (!withText) return;
    context.strokeStyle = rgba(PINK, alpha * 0.45);
    for (const [down, from, to] of textLines) {
      strokeThrough(
        Array.from({ length: 9 }, (_, k) => pagePoint(angle, from + ((to - from) * k) / 8, down)),
      );
    }
  };

  const draw = () => {
    if (width === 0) return;
    context.clearRect(0, 0, width, height);
    context.lineWidth = 1;
    for (let k = 5; k >= 1; k -= 1) {
      drawPage(OPEN - k * 0.012, 0.18, false);
      drawPage(Math.PI - OPEN + k * 0.012, 0.18, false);
    }
    drawPage(OPEN, 0.75, true);
    drawPage(Math.PI - OPEN, 0.75, true);
    const progress = (time % CYCLE) / TURN;
    if (progress < 1) {
      const eased = progress * progress * (3 - 2 * progress);
      drawPage(OPEN + eased * (Math.PI - 2 * OPEN), 0.95, true);
    }
    context.strokeStyle = rgba(OCHRE, 0.8);
    context.lineWidth = 1.5;
    strokeThrough([
      [0, 0, -1.15],
      [0, 0, 1.15],
    ]);
  };

  return {
    resize: (newWidth, newHeight) => {
      width = newWidth;
      height = newHeight;
      draw();
    },
    frame: (seconds) => {
      time += seconds;
      sinceDraw += seconds;
      if (sinceDraw < FRAME_SECONDS) return;
      sinceDraw = 0;
      draw();
    },
    drawFinalFrame: () => {
      time = STILL_SECONDS;
      draw();
    },
    pointer: () => {
      // No hover effect on the canvas's book.
    },
  };
};
