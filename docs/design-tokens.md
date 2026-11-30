# Design Tokens

**Purpose:** the exact values the site is built from: colors, fonts, type scale, spacing and radius. Phase 3 designs and the Phase 4 code both read from here, so the mockups and the build can't drift apart. Color roles and contrast checks are in `docs/PLAN.md` section 5; this file holds the values.

**Status:** first version, 2026-11-25 (W-0032). Type and spacing come from the Taste skill's software defaults (`start.mjs css --page software --type host --radius soft`), with our palette swapped in and every font self-hosted.

---

## Fonts (W-0028, W-0032)

| Role | Font | License | How we load it |
|---|---|---|---|
| Headlines and body | Host Grotesk (variable, weights 400 to 600 used) | SIL Open Font License 1.1 | `@fontsource-variable/host-grotesk`, self-hosted |
| Permission names, rule IDs, figures in tables | JetBrains Mono (400, 500) | SIL Open Font License 1.1 | `@fontsource-variable/jetbrains-mono`, self-hosted |

- Host Grotesk is uniwidth: a button keeps its size when its weight changes on hover.
- Headlines at weight 500 with tight tracking (-3.5%, -4% at hero size); text at 400, buttons and labels at 500. Never 700 or 800. Headings, nav, footer links, every button, and every text link in Title Case (W-0034, W-0042, W-0083, W-0091); body text, form labels, and hints in sentence case.
- At most four font files. Never a Google Fonts link (WEB-014).
- [CONFIRM in Phase 4] Host Grotesk's tabular figures; if it has none, number columns use JetBrains Mono.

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

Nothing under 13 px; lines at most 62 characters.

## Spacing (4 px base)

`--s-1` 4, `--s-2` 8, `--s-3` 12, `--s-4` 16, `--s-5` 24, `--s-6` 32, `--s-7` 48, `--s-8` 64, `--s-9` 96, `--s-10` 128 px. Only these values; never an in-between number (ban 8).

## Radius (soft)

`--r-sm` 8, `--r-md` 12, `--r-lg` 20, `--r-btn` 8 px.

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
  /* ranking badges: text color / background */
  --rank-critical: #FFFFFF / #C64042;
  --rank-high: #1A0820 / #DA5431;
  --rank-medium: #1A0820 / #B98047;
  --rank-low: #FFFFFF / #541740;
  /* the one allowed gradient, dark sections only */
  --p-inv-gradient: linear-gradient(180deg, #1A0820 0%, #2B1033 60%, #541740 100%);
}
```

The `--rank-*` lines are notes (text / background), not valid CSS; Phase 4 splits each into two variables.

**Rules learned from the contrast checks:** on any dark section (night, night surface or the gradient) a raspberry button carries a 1 px paper ring (`box-shadow: 0 0 0 1px #FBF1EE`), since raspberry alone falls to 2.2:1 against the gradient's plum end; orange text on the night surface is large text only (4.3:1); small ochre labels stay off the gradient's lower half (4.0:1 on plum), so hero labels use `--p-inv-muted`.

## Wordmark

"Countersign" set in Host Grotesk 500, sentence case, tracking -2%, in plum on paper and paper on night. No symbol until the name is final (WEB-002). [TBD] the final name.
