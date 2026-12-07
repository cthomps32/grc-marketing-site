/**
 * Write the Control (W-0291): a mitigating control typed out in real words, wrapped inside its
 * field, then its reviewer and frequency appear and it is saved. Made-up control (SEC-007); no rule
 * or control IDs in visible copy (copy lessons, W-0136).
 */
import { COLORS, FONTS, type Panel, rgba, tag, tagWidth } from "../kit";
import { typedText, wrapLines } from "./text";
import { stage } from "./timeline";

const CONTROL =
  "The Controller reviews every journal over $50,000 posted by Payroll Admin each month and " +
  "signs off on exceptions.";
const DETAILS = ["Reviewer: Controller", "Frequency: Monthly"];
const LABEL = 18;
const FIELD_PAD = 9;
const LINE_HEIGHT = 16;
const SAVED = "Control Saved";

export const control: Panel = {
  title: "Write the Control",
  draw: (context, area, progress, fade) => {
    context.save();
    context.textAlign = "left";
    context.textBaseline = "alphabetic";
    context.font = FONTS.small;
    context.fillStyle = rgba(COLORS.pink, 0.75);
    context.fillText("Mitigating control", area.x, area.y + 10);
    // Wrap the whole control first, so lines never reflow while it types.
    context.font = FONTS.body;
    const lines = wrapLines(
      CONTROL,
      area.width - FIELD_PAD * 2,
      (line) => context.measureText(line).width,
    );
    const fieldHeight = lines.length * LINE_HEIGHT + FIELD_PAD * 2;
    const fieldY = area.y + LABEL;
    context.strokeStyle = rgba(COLORS.pink, 0.4);
    context.lineWidth = 1;
    context.beginPath();
    context.roundRect(area.x, fieldY, area.width, fieldHeight, 6);
    context.stroke();
    let left = typedText(CONTROL, stage(progress, 0.04, 0.7)).length;
    context.fillStyle = rgba(COLORS.paper, 0.92 * fade);
    let caret = { x: area.x + FIELD_PAD, y: fieldY + FIELD_PAD + 12 };
    lines.forEach((line, index) => {
      if (left <= 0) return;
      const shown = line.slice(0, left);
      const y = fieldY + FIELD_PAD + 12 + index * LINE_HEIGHT;
      context.fillText(shown, area.x + FIELD_PAD, y);
      caret = { x: area.x + FIELD_PAD + context.measureText(shown).width + 1, y };
      left -= line.length + 1;
    });
    // The caret shows while typing, then goes once the control is written.
    if (progress < 0.72) {
      context.fillStyle = rgba(COLORS.ochre, fade);
      context.fillRect(caret.x, caret.y - 10, 1.5, 13);
    }
    const details = stage(progress, 0.74, 0.84) * fade;
    context.font = FONTS.small;
    context.fillStyle = rgba(COLORS.pink, 0.85 * details);
    DETAILS.forEach((detail, index) => {
      context.fillText(detail, area.x, fieldY + fieldHeight + 18 + index * 15);
    });
    // Saved: a tag at the right end of the reviewer line, inside the content area so it is never
    // clipped, and clear of the details on short windows.
    const saved = stage(progress, 0.86, 0.96) * fade;
    if (saved > 0) {
      const width = tagWidth(context, SAVED);
      const tagY = fieldY + fieldHeight + 15;
      tag(context, area.x + area.width - width, tagY, SAVED, COLORS.ochre, saved);
    }
    context.restore();
  },
};
