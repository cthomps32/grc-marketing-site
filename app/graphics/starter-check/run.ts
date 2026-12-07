/**
 * Step 2, Run 20 Key Risks: a tick per risk fills in as each one runs, the tag counts them, and the
 * counts of users holding Critical and High risk access run up. Made-up counts (SEC-007); red is
 * used only for the Critical ranking (brand rules).
 */
import { COLORS, type Color, FONTS, easeOut, rgba, tag, tagWidth } from "../kit";
import { PAD, type Step, contentY, statusTag } from "./step";
import { stage } from "./timeline";

/** Each risk's made-up result: C Critical, H High, or a dash for neither. */
const RESULTS = "C-H-CH--H-C--H-HH---";
const TICK_WIDTH = 6;
const TICK_HEIGHT = 18;
const TICK_GAP = 4;
const COUNTS: readonly (readonly [label: string, color: Color, users: number])[] = [
  ["Critical", COLORS.red, 35],
  ["High", COLORS.orange, 72],
];

const tickColor = (result: string | undefined): Color =>
  result === "C" ? COLORS.red : result === "H" ? COLORS.orange : COLORS.pink;

export const run: Step = {
  title: "Run 20 Key Risks",
  draw: (context, card, progress, fade) => {
    context.save();
    const y = contentY(card);
    let x = card.x + PAD;
    let ran = 0;
    for (let index = 0; index < RESULTS.length; index += 1) {
      const checked = stage(
        progress,
        (index / RESULTS.length) * 0.7,
        ((index + 1) / RESULTS.length) * 0.7,
      );
      context.beginPath();
      context.roundRect(x, y - TICK_HEIGHT / 2, TICK_WIDTH, TICK_HEIGHT, 2);
      context.fillStyle = rgba(COLORS.pink, 0.1);
      context.fill();
      if (checked > 0) {
        const result = RESULTS[index];
        context.fillStyle = rgba(tickColor(result), (result === "-" ? 0.45 : 0.9) * checked * fade);
        context.fill();
      }
      if (checked === 1) ran += 1;
      x += TICK_WIDTH + TICK_GAP;
    }
    x += 16 - TICK_GAP;
    COUNTS.forEach(([label, color, users], row) => {
      const shown = stage(progress, 0.25 + row * 0.1, 0.45 + row * 0.1) * fade;
      if (shown > 0) {
        tag(context, x, y, label, color, shown);
        const count = Math.round(users * easeOut(stage(progress, 0.3 + row * 0.1, 0.9)));
        context.font = FONTS.body;
        context.textAlign = "left";
        context.textBaseline = "middle";
        context.fillStyle = rgba(COLORS.paper, 0.9 * shown);
        context.fillText(`${String(count)} users`, x + tagWidth(context, label) + 6, y + 0.5);
      }
      context.font = FONTS.body;
      x += tagWidth(context, label) + 6 + context.measureText(`${String(users)} users`).width + 16;
    });
    statusTag(context, card, `${String(ran)} of 20`, COLORS.pink, Math.min(1, progress * 6) * fade);
    context.restore();
  },
};
