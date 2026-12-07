/**
 * Report for Auditors (W-0291): a report's summary lines fill in and count up, then the Countersign
 * seal (seal.ts, W-0289) stamps it, ready to share. Made-up counts (SEC-007). It says "ready to
 * share", never that an auditor accepts it: that is always the auditor's call (copy lessons).
 */
import { drawSeal, sealOuterRadius } from "../seal";
import { COLORS, FONTS, type Panel, easeOut, rgba, tag } from "./kit";
import { stage } from "./timeline";

const LINES: readonly (readonly [string, number])[] = [
  ["Users Reviewed", 412],
  ["Conflicts Found", 9],
  ["Controls Mapped", 14],
  ["Access Removed", 6],
];
const HEADER = 22;
const FOOTER = 44;
const SEAL_RADIUS = 12;

export const report: Panel = {
  title: "Report for Auditors",
  draw: (context, area, progress, fade) => {
    const rowHeight = (area.height - HEADER - FOOTER) / LINES.length;
    context.save();
    context.textBaseline = "middle";
    context.font = FONTS.small;
    context.textAlign = "left";
    context.fillStyle = rgba(COLORS.pink, 0.75);
    context.fillText("Access Risk Report, Q4", area.x, area.y + 8);
    LINES.forEach(([label, total], row) => {
      const y = area.y + HEADER + rowHeight * (row + 0.5);
      const shown = stage(progress, 0.03 + row * 0.08, 0.13 + row * 0.08) * fade;
      context.strokeStyle = rgba(COLORS.pink, 0.12);
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(area.x, y + rowHeight / 2);
      context.lineTo(area.x + area.width, y + rowHeight / 2);
      context.stroke();
      if (shown === 0) return;
      context.font = FONTS.body;
      context.textAlign = "left";
      context.fillStyle = rgba(COLORS.paper, 0.9 * shown);
      context.fillText(label, area.x, y);
      // Each count runs up to its total as the line fills in.
      const count = Math.round(
        total * easeOut(stage(progress, 0.05 + row * 0.08, 0.4 + row * 0.08)),
      );
      context.textAlign = "right";
      context.fillText(String(count), area.x + area.width, y);
    });
    const stamp = stage(progress, 0.62, 0.74);
    const outer = sealOuterRadius(SEAL_RADIUS);
    const footerY = area.y + area.height - FOOTER / 2;
    drawSeal(
      context,
      area.x + area.width - outer,
      footerY,
      SEAL_RADIUS * (1 + 0.35 * (1 - stamp)),
      stamp * fade,
    );
    const ready = stage(progress, 0.76, 0.88) * fade;
    if (ready > 0) tag(context, area.x, footerY, "Ready to Share", COLORS.ochre, ready);
    context.restore();
  },
};
