/**
 * Step 1, Upload Reports: the lead's two exported report files slide in, then the tag says they
 * are only read. Countersign never connects to or changes the ERP here, so no ERP is drawn.
 */
import { COLORS, easeOut } from "../kit";
import { PAD, REPORT_FILES, type Step, contentY, fileChip, fileChipWidth, statusTag } from "./step";
import { stage } from "./timeline";

/** How far each chip slides in from the left. */
const SLIDE = 14;

export const upload: Step = {
  title: "Upload Reports",
  draw: (context, card, progress, fade) => {
    context.save();
    const y = contentY(card);
    let x = card.x + PAD;
    REPORT_FILES.forEach((name, index) => {
      const shown = easeOut(stage(progress, index * 0.25, 0.45 + index * 0.25));
      if (shown > 0) fileChip(context, x - SLIDE * (1 - shown), y, name, shown * fade);
      x += fileChipWidth(context, name) + 10;
    });
    statusTag(context, card, "Read Only", COLORS.pink, stage(progress, 0.7, 0.95) * fade);
    context.restore();
  },
};
