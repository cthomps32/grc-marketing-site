# Design Tokens

**Purpose:** the exact values the site is built from: colors, fonts, type scale, spacing and radius. Phase 3 designs and the Phase 4 code both read from here, so the mockups and the build can't drift apart. Color roles and contrast checks are in `docs/PLAN.md` section 5; this file holds the values.

**Status:** first version, 2026-11-25 (W-0032). **Updated 2026-12-01 from a canvas audit (W-0158):** the canvas wins on visual values (W-0157), so every color, size, radius, and space the approved canvas uses is listed below, with its role. Where the canvas and an older line here disagreed, the canvas value is now the token. Type and spacing come from the Taste skill's software defaults (`start.mjs css --page software --type host --radius soft`), with our palette swapped in and every font self-hosted.

---

## Fonts (W-0028, W-0032)

| Role | Font | License | How we load it |
|---|---|---|---|
| Headlines and body | Host Grotesk (variable, weights 400 to 600 used) | SIL Open Font License 1.1 | `@fontsource-variable/host-grotesk`, self-hosted |
| Permission names, rule IDs, figures in tables | JetBrains Mono (400, 500) | SIL Open Font License 1.1 | `@fontsource-variable/jetbrains-mono`, self-hosted |

- Host Grotesk is uniwidth: a button keeps its size when its weight changes on hover.
- Headlines at weight 500 with tight tracking (-3.5%, -4% at hero size); text at 400, buttons and labels at 500; 600 only for small section labels, table heads, and `strong` (canvas audit). Never 700 or 800. Headings, nav, footer links, every button, and every text link in Title Case (W-0034, W-0042, W-0083, W-0091); body text, form labels, and hints in sentence case.
- At most four font files. Never a Google Fonts link (WEB-014).
- [CONFIRM in Phase 4] Host Grotesk's tabular figures; if it has none, number columns use JetBrains Mono.

**Dark accents for text on paper (CLAUDE.md brand):** ochre `#8A5A2B` (`--p-ochre-ink`: row numbers, the countersign stroke, and small labels such as layout C's question labels and table headings; 4.9:1 on the `--p-hover` tint, AA for text) and orange `#B03E1C` (`--p-orange-ink`: the strike line on Home's problem rows). Added at the Home port, 2026-12-02.

## Type scale (desktop 1440 / phone 390)

| Token | Size | Line height | Use |
|---|---|---|---|
| `--t-h1` | 72 / 38 px | 1.04 | One per page, the hero |
| `--t-h2` | 48 / 30 px | 1.1 | Section headings |
| `--t-h3` | 24 px (28 on wide) | 1.2 | Card titles, plan names |
| `--t-stat` | 38 / 28 px | 1.1 | The ruleset counts |
| `--t-lead` | 18 px (20 on wide) | 1.5 | Hero sub-line, section leads |
| `--t-body` | 16 px | 1.55 | Body text |
| `--t-small` | 14 px | 1.5 | Notes, table cells |
| `--t-label` | 13 px, weight 500 | 1.4 | Labels, badges |

Nothing under 13 px; lines at most 62 characters. **Badges (Connor, 2026-12-01, W-0160):** the canvas draws the small "After Launch" and status badges and the SoD role labels at 12 px; the build uses 13 px, keeping this rule.

### Sizes in Use on the Canvas (W-0158)

The scale above is the base; the approved canvas uses these sizes per role. The build reads these.

| Role | Desktop size (px) | Where |
|---|---|---|
| Hero h1 | 72 | Home |
| Hero h1, large | 76 | Audit Firms, Release Notes, Audit Trail, Security and IAM (builder layouts with a short headline) |
| Hero h1, page | 64 | ERP pages, Pricing, Problems, Product, Integrations, Security, the 404, article pages (`.h1`) |
| Hero h1, short page | 56 | Demo, Contact, Starter Pack, ERP Systems, How We Build Rulesets, Resources, Solutions, legal pages |
| Hero h1, Solutions hero options | 52 | the three Solutions hero boards |
| Section h2 | 52, 46, 40, 32 (30 and 28 in builder layouts) | 52 on closing sections, 46 on Home's sections (`--t-46`), 40 and 32 inside pages |
| Card and row h3 | 32, 30, 26, 24, 20 | plan names, Home's problem rows (30, `--t-30`), cards; ERP Systems' flip tile names (20, `--t-20`, added at the ERP Systems port) |
| Big numbers | 48, 44, 36 | stats and the self-check score |
| Lead and sub-lines | 21, 19 (17 in builder layouts) | hero sub-lines, section leads; 21 on the editorial layout's hero (`--t-21`, added at the Audit Trail port) |
| Nav menu links | 22 (link), 15 to 17 (tabs, back link) | the dropdown menus |
| Body | 16, 17, 15 | text, table cells (15), form labels (15) |
| Small | 14, 13 | hints (14), captions, eyebrows, table heads, code (13) |

Line heights in use: 1.04 to 1.12 for hero and section headings, 1.25 for buttons (20px on 16px, `.btn` and `.sbtn`), 1.15 to 1.3 for card headings (1.18 on layout C's large questions, `--leading-118`), 1.45 for UI text and labels, 1.5 to 1.65 for body and leads. Letter spacing: -0.04em to -0.035em on hero headings, -0.03em on the editorial pulled line (`--tracking-pull`), -0.025em to -0.01em on smaller headings (-0.015em on the Problems row headings, `--tracking-row`), normal on text.

## Spacing (4 px base)

`--s-1` 4, `--s-2` 8, `--s-3` 12, `--s-4` 16, `--s-5` 24, `--s-6` 32, `--s-7` 48, `--s-8` 64, `--s-9` 96, `--s-10` 128 px. Only these values; never an in-between number (ban 8).

**Also in use on the canvas (W-0158), so also tokens:** 2 (tight label gaps), 6, 10 (button and input padding, with 12), 14 (input padding, card gaps), 20 (phone side padding, `docs/mobile.md`), 22 (button side padding), 28 (card padding, with 32), 56 and 80 (section gaps), 104, 112, and 120 (section top and bottom padding, with 96 and 128); 26, 30, and 40 (Home's hero lines, problem rows, and section gaps, added at the Home port); 18 and 88 (the editorial layout's margin fact inset and hero bottom padding, added at the Audit Trail port); 36 (the Problems rows, top and bottom, added at the Problems port). Content width: 1200 px; text columns 620 to 960 px; Home's hero headline 900 px, sub-line 640 px, and section intros 760 px (in the build `--width-hero`, `--width-lead`, and `--width-intro`); the editorial layout's hero headline 1000 px and sub-line 720 px (`--width-hero-wide`, `--width-sub-wide`). In the build every spacing token is named by its pixel value (`--space-2` up to `--space-128`), replacing the `--s-1` to `--s-10` index names, so a value reads at a glance; no other values.

**Tap targets (sizes, not spacing):** 44 px for the phone menu button and the nav tabs, 52 px for each phone menu row (`docs/mobile.md`), 56 px for each topic tab in layout D (added at the IT Audit port), 48 px for form inputs and the submit button (`.sbtn`, added at the Request a System port); in the build `--tap-44`, `--tap-48`, `--tap-52`, and `--tap-56`. **Form card:** 560 px wide at most (`--width-form`, added at the Request a System port).

**Layout D, topic explorer (added at the IT Audit port, canvas TeamItAudit):** the tab list and panel split 4fr to 8fr (`grid-cols-topic`), and the panel keeps a 300 px minimum height (`--panel-300`) so the close doesn't jump when a shorter topic is picked.

**Articles list (added at the Articles port, canvas ResourcesArticles):** each article row puts a 200 px label column beside its title and summary (`grid-cols-article`), and the topics sit 72 px apart (`--space-72`, a new spacing value).

**Self-Check (added at the Self-Check port, canvas SelfCheck):** the questions are 18 px (`--t-18`) and the live score 96 px (`--t-96`). The Yes, No, and Not Sure toggles take `--p-field-border` (7.6:1) where the canvas drew `#9C8290` (3.1:1), per the control rule above; a picked toggle fills plum with paper text.

**ERP Systems flip tiles (added at the ERP Systems port, canvas ErpSystems, W-0090):** each tile is 300 px tall, 240 px at 760 px and under (`--tile-300`, `--tile-240`), seen through 900 px of perspective (`--perspective-900`); the turn takes 600 ms (`--turn-600`) on the canvas's ease-out curve, `cubic-bezier(0.2, 0.7, 0.2, 1)` (`--ease-turn`), the same curve as Home's problem rows. The back is night with an `--p-inv-border` edge; its ochre name line is 5.7:1 on night.

**Team rows (added at the Who We Are port, canvas WhoWeAre):** each person's row puts the 160 px photo column beside the name and title (4fr) and the background (6fr) (`grid-cols-team`); the photo is 160 px square (`--photo-160`) with the 20 px radius (`--r-lg`).

**Plan ladder (added at the Pricing port, canvas Pricing):** each plan row puts a 240 px column (`--plan-name`) holding the name (28 px, `text-h3-wide`) and its price line (15 px, muted) beside what the plan adds (17 px), in full-width rows ruled on top (`grid-cols-plan`). The canvas's third column, the consulting hours, is left out: the hours are in each plan's copy and the comparison table.

## Radius (soft)

`--r-sm` 8, `--r-md` 12, `--r-lg` 20, `--r-btn` 8 px.

**From the canvas (W-0158):** `--r-btn` 8 for the main button (`.btn`) and inputs; `--r-btn-lg` 12 for form submit and outline buttons (`.sbtn`, `.obtn`) and tabs; `--r-card` 16 for light cards (`.frag`); `--r-lg` 20 for dark cards and the form card; `--r-badge` 6; `--r-focus` 4 for focus rings on text links; `--r-pill` 999 for chips. Two button radii (8 and 12) are what the approved canvas shows; keep them unless Connor asks to unify.

## Colors as CSS (Plum Dusk, W-0029)

```css
:root {
  /* light (paper) sections */
  --p-bg: #FBF1EE;        /* paper */
  --p-surface: #F3E3DF;   /* cards and table stripes on paper */
  --p-ink: #1A0820;       /* night: body text */
  --p-heading: #541740;   /* plum: headings */
  --p-muted: #6B4A5C;     /* secondary text: 6.9:1 on paper, 6.1:1 on surface */
  --p-action: #A63B5B;    /* raspberry: Book a Demo only */
  --p-action-ink: #FFFFFF;
  --p-link: #541740;      /* links are plum and underlined */
  --p-error: #A8312F;     /* red dark: error text */
  /* dark (night) sections: hero and close (W-0031) */
  --p-inv-bg: #1A0820;
  --p-inv-surface: #2B1033;
  --p-inv-ink: #FBF1EE;
  --p-inv-muted: #C4ABBB; /* 9.0:1 on night */
  --p-inv-accent: #B98047;/* ochre rule lines and labels */
  --p-inv-action: #A63B5B;
  --p-inv-action-ink: #FFFFFF;
  /* added from the canvas audit (W-0158) */
  --p-card: #FFFFFF;          /* cards and form fields on paper; white text on raspberry; also the one white band, Home's How It Works (W-0254) */
  --p-ink-soft: #3D2433;      /* body text on legal pages: 12.6:1 on paper */
  --p-border: #D9C2BF;        /* row and table dividers on paper (decorative, 1.5:1) */
  --p-border-soft: #EADAD6;   /* table cell dividers */
  --p-border-card: #E3CDCA;   /* light card borders */
  --p-field-border: #6B4A5C;  /* input borders: 7.6:1 on white, meets 1.4.11 */
  --p-hover: #F7E8E4;         /* hover fill on paper (tabs, rows) */
  --p-action-hover: #8E2F4D;  /* raspberry hover: white text 7.9:1 */
  --p-inv-border: #4A2550;    /* dividers on night (decorative) */
  --p-inv-hover: #3A1645;     /* menu item hover on night: paper text 13.7:1 */
  --p-inv-accent-soft: #E8C9A6; /* selected tab number on night: 12.1:1 */
  --shadow-card: 0 1px 2px rgba(26, 8, 32, 0.06);
  --focus-on-paper: 2px solid #1A0820; /* also #541740 on some links */
  --focus-on-night: 2px solid #FBF1EE;
  /* ranking badges: text color and background (split, W-0158) */
  --rank-critical-ink: #FFFFFF;  --rank-critical-bg: #C64042;
  --rank-high-ink: #1A0820;      --rank-high-bg: #DA5431;
  --rank-medium-ink: #1A0820;    --rank-medium-bg: #B98047;
  --rank-low-ink: #FFFFFF;       --rank-low-bg: #541740;
  /* the one allowed gradient, dark sections only */
  --p-inv-gradient: linear-gradient(180deg, #1A0820 0%, #2B1033 60%, #541740 100%);
}
```

The `--rank-*` pairs are now split into `-ink` and `-bg` variables (W-0158). Borders at 1.5:1 (`--p-border`, `--p-inv-border`) are decorative dividers only; anything a user must see to use a control (input edges, focus) uses `--p-field-border` or a focus token.

**Layout D's picked tab:** paper text and the `--p-inv-accent-soft` number (`#E8C9A6`, 8.5:1) on plum (`#541740`), measured at the IT Audit port.

**Rules learned from the contrast checks:** on any dark section (night, night surface or the gradient) a raspberry button carries a 1 px paper ring (`box-shadow: 0 0 0 1px #FBF1EE`), since raspberry alone falls to 2.2:1 against the gradient's plum end; orange text on the night surface is large text only (4.3:1); small ochre labels stay off the gradient's lower half (4.0:1 on plum), so hero labels use `--p-inv-muted`.

## Wordmark

"Countersign" set in Host Grotesk 500, sentence case, tracking -2%, in plum on paper and paper on night. No symbol until the name is final (WEB-002). [TBD] the final name.
