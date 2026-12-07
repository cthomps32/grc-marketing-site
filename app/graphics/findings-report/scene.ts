/**
 * Solutions hero: the Findings Report (W-0290, replaced Assemble). A stylized findings report
 * fills in row by row: each row's bars grow, then its risk ranking chip appears, and once every row
 * is in, the Countersign seal stamps it complete. It holds, fades, and loops (timeline.ts), like
 * the other heroes (W-0166, W-0192); the still under reduced motion is the sealed report. Wordless:
 * bars stand in for text, since the job rows below explain the page. Chips differ in width as well
 * as color, so color is never the only cue, and red marks Critical only. No glow (ban 17).
 */
import { drawSeal, sealOuterRadius } from "../seal";
import type { Scene, SceneFactory } from "../types";
import { PERIOD, ROWS, STILL, revealAt } from "./timeline";

type Color = readonly [number, number, number];

const COLORS = {
  night: [26, 8, 32],
  pink: [196, 171, 187],
  ochre: [185, 128, 71],
  orange: [218, 84, 49],
  red: [198, 64, 66],
} as const satisfies Record<string, Color>;

type Ranking = "critical" | "high" | "medium" | "low";

/** Each ranking's chip: its color, its width (wider is more severe), and filled or outlined. */
const CHIPS: Readonly<Record<Ranking, { color: Color; width: number; filled: boolean }>> = {
  critical: { color: COLORS.red, width: 58, filled: true },
  high: { color: COLORS.orange, width: 50, filled: true },
  medium: { color: COLORS.ochre, width: 42, filled: true },
  low: { color: COLORS.pink, width: 34, filled: false },
};

/** The rows' rankings, top to bottom, and each row's two bar widths as a share of the text room. */
const FINDINGS: readonly { ranking: Ranking; first: number; second: number }[] = [
  { ranking: "critical", first: 0.62, second: 0.3 },
  { ranking: "high", first: 0.5, second: 0.38 },
  { ranking: "critical", first: 0.7, second: 0.22 },
  { ranking: "medium", first: 0.44, second: 0.34 },
  { ranking: "high", first: 0.58, second: 0.26 },
  { ranking: "low", first: 0.4, second: 0.32 },
  { ranking: "medium", first: 0.54, second: 0.2 },
];
/** The card's largest size, and the share of the box it may take. */
const CARD_WIDTH = 460;
const CARD_HEIGHT = 360;
const CARD_SHARE = 0.86;
const PAD = 26;
const BAR_HEIGHT = 7;
const CHIP_HEIGHT = 14;
const SEAL_RADIUS = 13;
/** About 30 frames a second is plenty for the fill. */
const FRAME_SECONDS = 1 / 30;

const rgba = (color: Color, alpha: number) =>
  `rgba(${color.join(",")},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;

export const createScene: SceneFactory = (context): Scene => {
  let width = 0;
  let height = 0;
  let seconds = 0;
  let sinceDraw = 0;

  const bar = (x: number, y: number, length: number, h: number, color: string) => {
    if (length <= 0) return;
    context.fillStyle = color;
    context.beginPath();
    context.roundRect(x, y, length, h, h / 2);
    context.fill();
  };

  const draw = () => {
    if (width === 0) return;
    context.clearRect(0, 0, width, height);
    const cardWidth = Math.min(CARD_WIDTH, width * CARD_SHARE);
    const cardHeight = Math.min(CARD_HEIGHT, height * CARD_SHARE);
    const left = (width - cardWidth) / 2;
    const top = (height - cardHeight) / 2;
    const { rows, seal, fade } = revealAt(seconds);
    // The card and its header stay put; only the findings and the seal come and go.
    context.fillStyle = rgba(COLORS.night, 0.9);
    context.strokeStyle = rgba(COLORS.pink, 0.35);
    context.lineWidth = 1;
    context.beginPath();
    context.roundRect(left, top, cardWidth, cardHeight, 12);
    context.fill();
    context.stroke();
    const inner = cardWidth - PAD * 2;
    bar(left + PAD, top + PAD, 10, 10, rgba(COLORS.ochre, 0.9));
    bar(left + PAD + 18, top + PAD + 1, inner * 0.38, 8, rgba(COLORS.pink, 0.7));
    const headerRule = top + PAD + 26;
    context.strokeStyle = rgba(COLORS.pink, 0.2);
    context.beginPath();
    context.moveTo(left + PAD, headerRule);
    context.lineTo(left + cardWidth - PAD, headerRule);
    context.stroke();
    const footer = top + cardHeight - PAD - sealOuterRadius(SEAL_RADIUS) * 2 - 6;
    const rowGap = (footer - headerRule - 8) / ROWS;
    const textRoom = inner - 12 - CHIPS.critical.width - 16;
    FINDINGS.forEach((finding, index) => {
      const shown = rows[index] ?? { bars: 0, chip: 0 };
      const y = headerRule + 8 + rowGap * (index + 0.5);
      const grow = 1 - (1 - shown.bars) ** 3;
      if (shown.bars > 0) bar(left + PAD, y - 5, 3, 10, rgba(COLORS.ochre, 0.9 * fade));
      bar(
        left + PAD + 12,
        y - BAR_HEIGHT / 2,
        textRoom * finding.first * grow,
        BAR_HEIGHT,
        rgba(COLORS.pink, 0.75 * fade),
      );
      const secondStart = left + PAD + 12 + textRoom * finding.first + 8;
      bar(
        secondStart,
        y - BAR_HEIGHT / 2,
        textRoom * finding.second * grow,
        BAR_HEIGHT,
        rgba(COLORS.pink, 0.35 * fade),
      );
      if (shown.chip <= 0) return;
      const chip = CHIPS[finding.ranking];
      const chipLeft = left + cardWidth - PAD - chip.width;
      context.beginPath();
      context.roundRect(chipLeft, y - CHIP_HEIGHT / 2, chip.width, CHIP_HEIGHT, CHIP_HEIGHT / 2);
      if (chip.filled) {
        context.fillStyle = rgba(chip.color, shown.chip * fade);
        context.fill();
      } else {
        context.strokeStyle = rgba(chip.color, 0.9 * shown.chip * fade);
        context.lineWidth = 1.2;
        context.stroke();
      }
    });
    // The footer: a faint line, and the seal stamping in, settling from a little larger.
    const sealX = left + cardWidth - PAD - sealOuterRadius(SEAL_RADIUS);
    const sealY = top + cardHeight - PAD - sealOuterRadius(SEAL_RADIUS);
    bar(left + PAD, sealY - 3, inner * 0.3 * seal, 6, rgba(COLORS.pink, 0.3 * fade));
    drawSeal(context, sealX, sealY, SEAL_RADIUS * (1 + 0.35 * (1 - seal)), seal * fade);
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
      // No hover effect on the Findings Report.
    },
  };
};
