/**
 * Starter Pack hero: the free access risk check in four steps, stacked top to bottom on a numbered
 * rail (Connor's call): upload the exported reports (read only), run the 20 key risks, walk through
 * the results on a 30-minute call, and delete the reports and results within 60 days. The steps play
 * in order, hold finished for 10 seconds, and loop (timeline.ts), like the other heroes with no
 * pause button (W-0166, W-0292); the still under reduced motion is every step finished. Countersign
 * only reads the exported files, so no ERP connection or access change is drawn. Made-up data only
 * (SEC-007). No glow (ban 17).
 */
import type { Scene, SceneFactory } from "../types";
import { COLORS, FONTS, rgba } from "../kit";
import { call } from "./call";
import { deleted } from "./deleted";
import { stepLayout } from "./layout";
import { drawRail } from "./rail";
import { run } from "./run";
import { PAD, type Step } from "./step";
import { PERIOD, STILL, stepsAt } from "./timeline";
import { upload } from "./upload";

const STEPS: readonly Step[] = [upload, run, call, deleted];
/**
 * The box width the steps are laid out for (the hero at 1280 to 1440 wide). Narrower boxes draw the
 * same layout scaled down, so tags and chips never crowd or clip just above 900px.
 */
const DESIGN_WIDTH = 552;
/** About 30 frames a second is plenty. */
const FRAME_SECONDS = 1 / 30;

export const createScene: SceneFactory = (context): Scene => {
  let width = 0;
  let height = 0;
  let seconds = 0;
  let sinceDraw = 0;

  const draw = () => {
    if (width === 0) return;
    context.clearRect(0, 0, width, height);
    const { steps: progress, fade } = stepsAt(seconds);
    const scale = Math.min(1, width / DESIGN_WIDTH);
    context.save();
    context.scale(scale, scale);
    const { steps, dots } = stepLayout(width / scale, height / scale);
    steps.forEach((card, index) => {
      // The frame and title stay put; only each step's content plays, holds, and fades.
      context.fillStyle = rgba(COLORS.night, 0.9);
      context.strokeStyle = rgba(COLORS.pink, 0.35);
      context.lineWidth = 1;
      context.beginPath();
      context.roundRect(card.x, card.y, card.width, card.height, 10);
      context.fill();
      context.stroke();
      const step = STEPS[index];
      if (!step) return;
      context.font = FONTS.title;
      context.textAlign = "left";
      context.textBaseline = "alphabetic";
      context.fillStyle = rgba(COLORS.paper, 0.95);
      context.fillText(step.title, card.x + PAD, card.y + PAD + 10);
      context.save();
      context.beginPath();
      context.rect(card.x, card.y, card.width, card.height);
      context.clip();
      step.draw(context, card, progress[index] ?? 0, fade);
      context.restore();
    });
    drawRail(context, dots, progress, fade);
    context.restore();
  };

  return {
    resize: (newWidth, newHeight) => {
      width = newWidth;
      height = newHeight;
      draw();
    },
    frame: (step) => {
      // Wrap once a loop is done, so the number never grows without end.
      seconds = (seconds + step) % PERIOD;
      sinceDraw += step;
      if (sinceDraw < FRAME_SECONDS) return;
      sinceDraw = 0;
      draw();
    },
    drawFinalFrame: () => {
      seconds = STILL;
      draw();
    },
    pointer: () => {
      // No hover effect on the Starter Pack check.
    },
  };
};
