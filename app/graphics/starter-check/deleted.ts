/**
 * Step 4, Delete Reports and Results: the two report files and the results are struck through, the
 * Countersign seal (seal.ts) stamps it, and the tag says when: within 60 days of the upload, as the
 * Your Data note says (Connor's call on the wording). Made-up file names (SEC-007).
 */
import { drawSeal, sealOuterRadius } from "../seal";
import { COLORS } from "../kit";
import { PAD, REPORT_FILES, type Step, contentY, fileChip, statusTag } from "./step";
import { stage } from "./timeline";

const FILES = [...REPORT_FILES, "results.pdf"];
const SEAL_RADIUS = 9;

export const deleted: Step = {
  title: "Delete Reports and Results",
  draw: (context, card, progress, fade) => {
    context.save();
    const y = contentY(card);
    const shown = stage(progress, 0, 0.1) * fade;
    let x = card.x + PAD;
    FILES.forEach((name, index) => {
      const struck = stage(progress, 0.15 + index * 0.13, 0.3 + index * 0.13);
      x += fileChip(context, x, y, name, shown, struck) + 10;
    });
    const stamp = stage(progress, 0.6, 0.75);
    drawSeal(
      context,
      x + sealOuterRadius(SEAL_RADIUS) - 2,
      y,
      SEAL_RADIUS * (1 + 0.35 * (1 - stamp)),
      stamp * fade,
    );
    statusTag(
      context,
      card,
      "Deleted Within 60 Days",
      COLORS.ochre,
      stage(progress, 0.75, 0.95) * fade,
    );
    context.restore();
  },
};
