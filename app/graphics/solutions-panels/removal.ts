/**
 * Remove Access (W-0291): one made-up user's entitlements, each with an on and off switch. One
 * switch slides off and its entitlement is struck through, then the tag says the removal is
 * confirmed. Countersign reads ERP data and never changes access: the customer removes it in their
 * ERP and the next run confirms it (Connor's call after the critic review; proof inventory).
 */
import { COLORS, FONTS, type Panel, easeOut, rgba, tag } from "../kit";
import { stage } from "./timeline";

const USER = "T. Alvarez, Accounts Payable";
const ENTITLEMENTS = ["Approve Payment", "Create Vendor", "Record AP Invoices", "View Reports"];
/** The entitlement whose switch goes off. */
const REMOVED = 1;
const HEADER = 30;
const TAG_ROOM = 30;
const SWITCH_WIDTH = 28;
const SWITCH_HEIGHT = 14;

export const removal: Panel = {
  title: "Remove Access",
  draw: (context, area, progress, fade) => {
    const rowHeight = (area.height - HEADER - TAG_ROOM) / ENTITLEMENTS.length;
    context.save();
    context.textAlign = "left";
    context.textBaseline = "middle";
    context.font = FONTS.body;
    context.fillStyle = rgba(COLORS.paper, 0.9);
    context.fillText(USER, area.x, area.y + 8);
    context.font = FONTS.small;
    context.fillStyle = rgba(COLORS.pink, 0.75);
    context.fillText("Entitlements", area.x, area.y + 24);
    const off = easeOut(stage(progress, 0.35, 0.55));
    const strike = stage(progress, 0.55, 0.7);
    ENTITLEMENTS.forEach((name, row) => {
      const y = area.y + HEADER + rowHeight * (row + 0.5);
      const shown = stage(progress, 0.02 + row * 0.06, 0.14 + row * 0.06) * fade;
      if (shown === 0) return;
      const removed = row === REMOVED;
      context.font = FONTS.body;
      context.fillStyle = rgba(COLORS.paper, (removed ? 0.9 - 0.4 * strike : 0.9) * shown);
      context.fillText(name, area.x, y);
      if (removed && strike > 0) {
        context.strokeStyle = rgba(COLORS.orange, 0.9 * shown);
        context.lineWidth = 1.4;
        context.beginPath();
        context.moveTo(area.x - 2, y);
        context.lineTo(area.x - 2 + (context.measureText(name).width + 4) * strike, y);
        context.stroke();
      }
      // The switch: ochre and knob right while on; outlined and knob left once off.
      const on = removed ? 1 - off : 1;
      const left = area.x + area.width - SWITCH_WIDTH;
      context.beginPath();
      context.roundRect(
        left,
        y - SWITCH_HEIGHT / 2,
        SWITCH_WIDTH,
        SWITCH_HEIGHT,
        SWITCH_HEIGHT / 2,
      );
      context.fillStyle = rgba(COLORS.ochre, 0.85 * on * shown);
      context.fill();
      context.strokeStyle = rgba(COLORS.pink, 0.5 * (1 - on) * shown);
      context.lineWidth = 1;
      context.stroke();
      const knobX = left + SWITCH_HEIGHT / 2 + (SWITCH_WIDTH - SWITCH_HEIGHT) * on;
      context.fillStyle = rgba(COLORS.paper, 0.95 * shown);
      context.beginPath();
      context.arc(knobX, y, SWITCH_HEIGHT / 2 - 2.5, 0, Math.PI * 2);
      context.fill();
    });
    const done = stage(progress, 0.78, 0.9) * fade;
    if (done > 0) {
      tag(
        context,
        area.x,
        area.y + area.height - TAG_ROOM / 2 + 2,
        "Removal Confirmed",
        COLORS.ochre,
        done,
      );
    }
    context.restore();
  },
};
