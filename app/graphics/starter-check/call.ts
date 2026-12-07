/**
 * Step 3, Walk Through the Results: the 30-minute call. Five dots stand for the 5 key SoD conflicts
 * walked through, then one conflict shows with the made-up user and role behind it. Generic
 * entitlements only, since the page isn't about one system (copy lessons). It never says anyone
 * accepts the results.
 */
import { COLORS, FONTS, rgba } from "../kit";
import { PAD, type Step, contentY, statusTag } from "./step";
import { stage } from "./timeline";

const CONFLICTS = 5;
const DOT_RADIUS = 3.5;
const DOT_GAP = 6;
const CONFLICT = "Create Vendor + Approve Payment";
const BEHIND = "R. Okafor, AP Clerk";

export const call: Step = {
  title: "Walk Through the Results",
  draw: (context, card, progress, fade) => {
    context.save();
    const y = contentY(card);
    let x = card.x + PAD + DOT_RADIUS;
    for (let index = 0; index < CONFLICTS; index += 1) {
      const lit = stage(progress, 0.1 + index * 0.1, 0.2 + index * 0.1);
      context.beginPath();
      context.arc(x, y, DOT_RADIUS, 0, Math.PI * 2);
      context.lineWidth = 1;
      context.strokeStyle = rgba(COLORS.ochre, 0.5);
      context.stroke();
      if (lit > 0) {
        context.fillStyle = rgba(COLORS.ochre, 0.9 * lit * fade);
        context.fill();
      }
      x += DOT_RADIUS * 2 + DOT_GAP;
    }
    x += 14 - DOT_GAP - DOT_RADIUS;
    context.font = FONTS.body;
    context.textAlign = "left";
    context.textBaseline = "middle";
    const conflict = stage(progress, 0.15, 0.4) * fade;
    context.fillStyle = rgba(COLORS.paper, 0.9 * conflict);
    context.fillText(CONFLICT, x, y + 0.5);
    x += context.measureText(CONFLICT).width + 14;
    context.fillStyle = rgba(COLORS.pink, 0.85 * stage(progress, 0.35, 0.6) * fade);
    context.fillText(BEHIND, x, y + 0.5);
    statusTag(context, card, "30 Min", COLORS.pink, stage(progress, 0, 0.2) * fade);
    context.restore();
  },
};
