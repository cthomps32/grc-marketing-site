/**
 * The findings landscape's made-up owners (SEC-007): open findings, how many are Critical, and
 * where each hill sits. Shared by the scene and the page's text alternative, so they can't drift;
 * its own file, so the page can read it without loading the scene's code.
 */
export const OWNERS = [
  { name: "Assistant Controller", open: 12, critical: 3, at: [-0.95, 0.15] },
  { name: "AP Manager", open: 8, critical: 2, at: [0.85, -0.3] },
  { name: "IT Manager", open: 5, critical: 4, at: [0.05, 0.75] },
  { name: "Payroll Lead", open: 3, critical: 0, at: [-1.5, -0.75] },
  { name: "Treasury Analyst", open: 2, critical: 1, at: [1.55, 0.7] },
] as const;

/** The landscape in words, for screen readers (docs/graphics.md section 4). */
export const LANDSCAPE_DESCRIPTION =
  "Graphic: open findings by owner at a made-up company. " +
  OWNERS.map(
    (owner) => `${owner.name} ${String(owner.open)} open, ${String(owner.critical)} Critical`,
  ).join("; ") +
  ".";
