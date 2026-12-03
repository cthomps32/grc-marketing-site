/**
 * Product "Reports Management Can Act On": the findings landscape (W-0053, W-0097). A plum wireframe
 * terrain, one hill per made-up owner (SEC-007), as tall as their open findings, each peak labeled
 * on a small white card with its open and Critical counts. Still until the pointer is over it,
 * then the camera sways gently (as on the canvas); no motion with reduced motion.
 * Ported from the canvas Product artboard's LAND scene.
 */
import type { Scene, SceneFactory, ScenePointer } from "../types";
import { OWNERS } from "./owners";

type Color = readonly [number, number, number];

const PLUM: Color = [84, 23, 64];
const OCHRE_INK: Color = [138, 90, 43];
const BORDER = "rgba(217,194,191,1)";

const CAMERA = { yaw: -0.3, pitch: -0.42, dist: 9, cx: 0.5, cy: 0.74, scale: 0.24, aspect: 1.25 };
const SWAY = 0.12;
const FONT_NAME = '500 13px "Host Grotesk Variable", system-ui, sans-serif';
const FONT_STAT = '400 12px "JetBrains Mono Variable", ui-monospace, monospace';
const CARD_HEIGHT = 42;
const CARD_GAP = 10;

const rgba = (color: Color, alpha: number) => `rgba(${color.join(",")},${alpha.toFixed(3)})`;

/** Each owner is one smooth hill; its height follows their open findings. */
function heightAt(x: number, z: number): number {
  return OWNERS.reduce((sum, owner) => {
    const dx = x - owner.at[0];
    const dz = z - owner.at[1];
    return sum + (owner.open / 12) * 1.15 * Math.exp(-(dx * dx + dz * dz) / 0.11);
  }, 0);
}

interface Card {
  name: string;
  stat: string;
  peak: { x: number; y: number };
  x: number;
  y: number;
  width: number;
}

export const createScene: SceneFactory = (context): Scene => {
  let width = 0;
  let height = 0;
  let t = 0;
  let hovering = false;

  /** World point to screen point: turn, tilt, then divide by depth so far points shrink. */
  const project = (x: number, y: number, z: number) => {
    const yaw = CAMERA.yaw + Math.sin(t * 0.4) * SWAY;
    const cosYaw = Math.cos(yaw);
    const sinYaw = Math.sin(yaw);
    const cosPitch = Math.cos(CAMERA.pitch);
    const sinPitch = Math.sin(CAMERA.pitch);
    const unit = Math.min(height, width / CAMERA.aspect) * CAMERA.scale;
    const rx = x * cosYaw - z * sinYaw;
    let rz = x * sinYaw + z * cosYaw;
    const ry = y * cosPitch - rz * sinPitch;
    rz = y * sinPitch + rz * cosPitch;
    const s = CAMERA.dist / (CAMERA.dist + rz);
    return { x: width * CAMERA.cx + rx * s * unit, y: height * CAMERA.cy - ry * s * unit };
  };

  /** Rows only, back to front, stronger toward the viewer (like the Home terrain). */
  const drawTerrain = () => {
    const halfWidth = 2.1;
    const halfDepth = 1.35;
    const columns = 70;
    const rows = 30;
    context.lineWidth = 1;
    for (let row = 0; row <= rows; row += 1) {
      const z = -halfDepth + (2 * halfDepth * row) / rows;
      context.strokeStyle = rgba(PLUM, 0.12 + 0.38 * (row / rows));
      context.beginPath();
      for (let column = 0; column <= columns; column += 1) {
        const x = -halfWidth + (2 * halfWidth * column) / columns;
        const point = project(x, heightAt(x, z), z);
        if (column === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      }
      context.stroke();
    }
  };

  /**
   * Each card sits just above its own peak. Where two would touch, the higher one moves up until
   * there's a 10px gap, so cards never overlap and leaders stay short. The mono line's width uses
   * a fixed character width, so cards are right even before the web font loads.
   */
  const placeCards = (): Card[] => {
    context.font = FONT_NAME;
    const cards = OWNERS.map((owner): Card => {
      const peak = project(owner.at[0], heightAt(owner.at[0], owner.at[1]), owner.at[1]);
      const stat = `${String(owner.open)} open, ${String(owner.critical)} Critical`;
      const cardWidth = Math.ceil(
        Math.max(context.measureText(owner.name).width * 1.08, stat.length * 7.4) + 24,
      );
      return {
        name: owner.name,
        stat,
        peak,
        width: cardWidth,
        x: Math.min(Math.max(6, peak.x - cardWidth / 2), width - cardWidth - 6),
        y: peak.y - 24 - CARD_HEIGHT,
      };
    }).sort((a, b) => b.peak.y - a.peak.y);
    for (let pass = 0; pass < 60; pass += 1) {
      let moved = false;
      for (const a of cards) {
        for (const b of cards) {
          if (a === b) continue;
          const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) + CARD_GAP;
          const overlapY =
            Math.min(a.y + CARD_HEIGHT, b.y + CARD_HEIGHT) - Math.max(a.y, b.y) + CARD_GAP;
          // Only the card that's already higher moves, and only upward.
          if (overlapX > 0 && overlapY > 0 && b.y <= a.y) {
            b.y = a.y - CARD_HEIGHT - CARD_GAP;
            moved = true;
          }
        }
      }
      if (!moved) break;
    }
    const top = Math.min(...cards.map((card) => card.y));
    if (top < 6) for (const card of cards) card.y += 6 - top;
    return cards;
  };

  const drawCard = (card: Card) => {
    context.fillStyle = rgba(OCHRE_INK, 1);
    context.beginPath();
    context.arc(card.peak.x, card.peak.y, 3.2, 0, Math.PI * 2);
    context.fill();
    const leaderX = Math.min(Math.max(card.peak.x, card.x + 10), card.x + card.width - 10);
    context.strokeStyle = rgba(OCHRE_INK, 0.55);
    context.beginPath();
    context.moveTo(leaderX, card.y + CARD_HEIGHT);
    context.lineTo(card.peak.x, card.peak.y - 4);
    context.stroke();
    context.fillStyle = "rgba(255,255,255,0.97)";
    context.strokeStyle = BORDER;
    context.beginPath();
    context.roundRect(card.x, card.y, card.width, CARD_HEIGHT, 6);
    context.fill();
    context.stroke();
    context.textAlign = "center";
    context.font = FONT_NAME;
    context.fillStyle = rgba(PLUM, 1);
    context.fillText(card.name, card.x + card.width / 2, card.y + 18);
    context.font = FONT_STAT;
    context.fillStyle = rgba(PLUM, 0.85);
    context.fillText(card.stat, card.x + card.width / 2, card.y + 34);
  };

  const draw = () => {
    if (width === 0) return;
    context.clearRect(0, 0, width, height);
    drawTerrain();
    placeCards().forEach(drawCard);
  };

  // Redraw once the web fonts are in, so the card text matches the page.
  void document.fonts.ready.then(draw);

  return {
    resize: (newWidth, newHeight) => {
      width = newWidth;
      height = newHeight;
      draw();
    },
    frame: (seconds) => {
      // Still until hovered: time moves, and the frame redraws, only under the pointer.
      if (!hovering) return;
      t += seconds;
      draw();
    },
    drawFinalFrame: () => {
      t = 0;
      draw();
    },
    pointer: (point: ScenePointer | null) => {
      hovering = point !== null;
    },
  };
};
