/**
 * Find the Conflict (W-0291): a small role and entitlement table. Dots fill in where a role holds
 * an entitlement, then the Buyer's Create Vendor and Approve Payment are ringed as a conflict pair,
 * then Approve Payment is marked in orange as the one to remove. Generic entitlements only, since
 * Solutions is not about one system (copy lessons, W-0136).
 */
import { COLORS, FONTS, type Panel, easeOut, rgba, tag } from "../kit";
import { stage } from "./timeline";

/** Column headers, two lines each so four fit across the panel. */
const ENTITLEMENTS = [
  ["Create", "Vendor"],
  ["Approve", "Payment"],
  ["Post", "Journal"],
  ["Edit", "Payroll"],
] as const;
/** Each role and whether it holds each entitlement, left to right. */
const ROLES: readonly (readonly [string, readonly boolean[]])[] = [
  ["AP Clerk", [false, false, true, false]],
  ["Buyer", [true, true, false, false]],
  ["Controller", [false, true, true, false]],
  ["Payroll Admin", [false, false, false, true]],
];
/** The conflict: the Buyer row, Create Vendor and Approve Payment; Approve Payment is removed. */
const CONFLICT_ROW = 1;
const CONFLICT_COLUMNS = [0, 1];
const REMOVE_COLUMN = 1;
const LABEL_WIDTH = 82;
const HEADER = 30;
const TAG_ROOM = 30;

export const pivot: Panel = {
  title: "Find the Conflict",
  draw: (context, area, progress, fade) => {
    const columnWidth = (area.width - LABEL_WIDTH) / ENTITLEMENTS.length;
    const rowHeight = (area.height - HEADER - TAG_ROOM) / ROLES.length;
    const cellX = (column: number) => area.x + LABEL_WIDTH + columnWidth * (column + 0.5);
    const cellY = (row: number) => area.y + HEADER + rowHeight * (row + 0.5);
    context.save();
    context.font = FONTS.small;
    context.textBaseline = "alphabetic";
    context.textAlign = "center";
    context.fillStyle = rgba(COLORS.pink, 0.85);
    ENTITLEMENTS.forEach(([top, bottom], column) => {
      context.fillText(top, cellX(column), area.y + 11);
      context.fillText(bottom, cellX(column), area.y + 24);
    });
    context.textAlign = "left";
    context.font = FONTS.body;
    ROLES.forEach(([role, holds], row) => {
      context.fillStyle = rgba(COLORS.paper, 0.9);
      context.fillText(role, area.x, cellY(row) + 4);
      context.strokeStyle = rgba(COLORS.pink, 0.12);
      context.beginPath();
      context.moveTo(area.x, cellY(row) + rowHeight / 2);
      context.lineTo(area.x + area.width, cellY(row) + rowHeight / 2);
      context.stroke();
      holds.forEach((held, column) => {
        // Cells pop in one after another across the first part of the loop.
        const cell = row * ENTITLEMENTS.length + column;
        const shown = easeOut(stage(progress, 0.02 + cell * 0.025, 0.1 + cell * 0.025));
        if (!held || shown === 0) return;
        context.fillStyle = rgba(COLORS.pink, 0.85 * fade);
        context.beginPath();
        context.arc(cellX(column), cellY(row), 4 * shown, 0, Math.PI * 2);
        context.fill();
      });
    });
    // The conflict pair, ringed in ochre and joined.
    const ring = stage(progress, 0.5, 0.62) * fade;
    if (ring > 0) {
      context.strokeStyle = rgba(COLORS.ochre, ring);
      context.lineWidth = 1.5;
      const [first, second] = CONFLICT_COLUMNS.map(cellX);
      context.beginPath();
      context.roundRect(
        (first ?? 0) - 12,
        cellY(CONFLICT_ROW) - 11,
        (second ?? 0) - (first ?? 0) + 24,
        22,
        11,
      );
      context.stroke();
    }
    // The entitlement to remove: an orange ring, and a tag saying what to do.
    const remove = stage(progress, 0.7, 0.82) * fade;
    if (remove > 0) {
      context.strokeStyle = rgba(COLORS.orange, remove);
      context.lineWidth = 1.8;
      context.beginPath();
      context.arc(cellX(REMOVE_COLUMN), cellY(CONFLICT_ROW), 8, 0, Math.PI * 2);
      context.stroke();
      const tagY = area.y + area.height - TAG_ROOM / 2 + 2;
      tag(context, area.x, tagY, "Remove Approve Payment from Buyer", COLORS.orange, remove);
    }
    context.restore();
  },
};
