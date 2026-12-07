/**
 * Solutions hero: the Solutions panels (W-0291, replaced the Findings Report, W-0290). One card in
 * four panels, each a separate job Countersign helps with: finding a conflict in a role and
 * entitlement table, removing a user's access, writing a mitigating control, and building a report
 * for senior management. All four play together, then hold finished for 10 seconds before looping
 * (timeline.ts), like the other heroes with no pause button (W-0166, W-0192); the still under
 * reduced motion is every panel finished. Made-up data only (SEC-007). No glow (ban 17).
 */
import type { Scene, SceneFactory } from "../types";
import { COLORS, FONTS, type Panel, rgba } from "../kit";
import { panelRects } from "./layout";
import { control } from "./control";
import { pivot } from "./pivot";
import { removal } from "./removal";
import { report } from "./report";
import { PERIOD, STILL, progressAt } from "./timeline";

/** The panels, top left, top right, bottom left, bottom right. */
const PANELS: readonly Panel[] = [pivot, removal, control, report];
/** Inside each panel: the space at its edges, and the band its title sits in. */
const PAD = 14;
const TITLE_BAND = 30;
/**
 * The box width the panels are laid out for (the hero at 1280 to 1440 wide). Narrower boxes draw
 * the same layout scaled down, so headers and tags never crowd or clip just above 900px.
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
    const { progress, fade } = progressAt(seconds);
    const scale = Math.min(1, width / DESIGN_WIDTH);
    context.save();
    context.scale(scale, scale);
    panelRects(width / scale, height / scale).forEach((rect, index) => {
      // The frame and title stay put; only each panel's content plays, holds, and fades.
      context.fillStyle = rgba(COLORS.night, 0.9);
      context.strokeStyle = rgba(COLORS.pink, 0.35);
      context.lineWidth = 1;
      context.beginPath();
      context.roundRect(rect.x, rect.y, rect.width, rect.height, 10);
      context.fill();
      context.stroke();
      const panel = PANELS[index];
      if (!panel) return;
      context.font = FONTS.title;
      context.textAlign = "left";
      context.textBaseline = "alphabetic";
      context.fillStyle = rgba(COLORS.paper, 0.95);
      context.fillText(panel.title, rect.x + PAD, rect.y + PAD + 10);
      const area = {
        x: rect.x + PAD,
        y: rect.y + TITLE_BAND + 6,
        width: rect.width - PAD * 2,
        height: rect.height - TITLE_BAND - 6 - PAD,
      };
      context.save();
      context.beginPath();
      context.rect(area.x, area.y, area.width, area.height);
      context.clip();
      panel.draw(context, area, progress, fade);
      context.restore();
    });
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
      // No hover effect on the Solutions panels.
    },
  };
};
