# Graphics Build Note: Marketing Website

**Purpose:** which canvas graphics ship, how they move, and how every one of them is built, so Phase 4 can make one shared graphics component. Gap review item 4 (`docs/pre-build-gap-review.md`). The Home hero keeps its own spec (`docs/home-hero.md`); this note covers it only where the shared rules apply.

**Status:** decided, 2026-12-01 (W-0165, W-0166). The canvas wins on how each graphic looks (W-0157); this note decides how it moves in the coded site.

---

## 1. What Ships

| Graphic | Page | Decision | Motion |
|---|---|---|---|
| Key and lock hero | Home | Ships (W-0141) | 5 second intro, then still; hover effects stay (W-0146, unchanged) |
| Constellation | Product | Ships (W-0051, built W-0189) | Loops continuously |
| Funnel | ERP Systems | Ships (W-0055); the hub's engine label became a wordless seal (W-0289) | Loops continuously |
| Book | Resources | Ships (W-0059) | Loops continuously |
| Gem | Pricing | Ships (W-0066) | Loops continuously |
| Solutions Panels | Solutions | Ships (W-0291; four jobs in a two by two card, replaced the Findings Report, W-0290, which replaced Assemble, W-0098) | Plays about 4.5 seconds, holds 10, then loops; all four panels together |
| Starter Check | Starter Pack | Ships (W-0293; built in code, no canvas artboard yet; four steps stacked on a numbered rail: Upload Reports, Run 20 Key Risks, Walk Through the Results, Delete Reports and Results) | Steps play in order over about 5 seconds, hold 10, then loop |
| Second Key | Product, SoD Conflict Reporting (W-0106) | Ships, HTML and CSS (built W-0189) | Plays once when seen (5 seconds), then holds for good; no button, since motion that ends within 5 seconds needs no pause (WCAG 2.2.2) (Connor, 2026-12-03, W-0191, replaces W-0107's button) |
| Findings landscape | Product, Reports Management Can Act On (W-0053) | Ships (built W-0189) | Still until hovered, then a gentle sway, as on the canvas |
| Clock | How We Build Rulesets | Ships as drawn (W-0053) | Loops continuously |
| Signature | Who We Are | Ships as drawn (W-0160) | As on the canvas, same rules |

Connor shipped every graphic offered (2026-12-01). If one is cut later, it becomes a still of its final frame and goes back on the Parked for Later list for the 3D review (Connor's call: still now, revisit later).

## 2. The Motion Rule (W-0166)

- **The Home hero:** 5 second intro, then still (W-0146). Unchanged.
- **Every other graphic loops continuously** while it's on screen (Connor, 2026-12-01). **No pause or play buttons** (W-0146 still holds: the canvas's Pause buttons are left out of the build).
- **Site-wide motion rule (Connor, 2026-12-03, W-0192):** no animation anywhere on the site gets a play, pause, or replay button. New animations aim for about 5 seconds and then hold, so a visitor is more likely to watch the whole thing; a run that ends within 5 seconds also meets WCAG 2.2.2 on its own. The looping graphics above stay as drawn (W-0166).
- **Connor's override, logged:** a loop longer than 5 seconds with no way to pause it doesn't meet WCAG 2.2.2 (Pause, Stop, Hide, Level A). Connor chose this knowingly and overrode, for these graphics only, the `CLAUDE.md` rule "WCAG 2.2 AA on every page", W-0147's "AA is the floor", and `CODING_STANDARDS.md` 3.18. What this means:
  - The accessibility statement can't claim full WCAG 2.2 AA conformance while the loops ship. `pages/accessibility.md` says plainly, under its known gaps, that some graphics loop with no pause button and that reduced motion shows them as stills (Connor, 2026-12-04, W-0225: no counsel sign-off needed for this line).
  - The W-0147 test pass records 2.2.2 as a known fail on these pages, not a new bug.
  - Adding a pause later is small: the shared component (section 4) already has `play()` and `pause()`, so a control can be added without touching each graphic.

## 3. What Still Stops the Motion

None of these is a button, so W-0146 holds:

- **Reduced motion:** if the visitor's system asks for reduced motion (`prefers-reduced-motion: reduce`), no graphic animates. Each one draws its final frame once, as a still. The hero already does this (`docs/home-hero.md`).
- **Off screen or hidden tab:** the loop stops when the graphic scrolls out of view or the tab is hidden, and picks up again when it's back. This saves battery and CPU; it isn't a 2.2.2 fix.
- **Phones:** no graphics at 900px and under. Each graphic and its box are hidden, so the section ends cleanly (`docs/mobile.md`; Home shows the still lock at 760px and under, per its own spec).
- **No flashing:** nothing flashes more than three times a second (WCAG 2.3.1). The loops are slow drift, which stays true as long as the canvas drawings are copied faithfully.

## 4. How Every Graphic Is Built

- **One shared wrapper,** `app/components/Graphic.tsx`: it lazy-loads the graphic's code after first paint and only above 900px, sizes the canvas for the screen's pixel ratio, watches visibility (an IntersectionObserver plus `visibilitychange`), applies the reduced motion rule, and drives each graphic through a small contract (`app/graphics/types.ts`): `resize()`, `frame(seconds)` while it runs, `drawFinalFrame()` for the still, and `pointer()` for hover. Running and stopping live in the wrapper (`app/hooks/useGraphicScene.ts`), so a pause control, if ever added, goes there once. Built 2026-12-03 with the Home hero.
- **One folder per graphic** in `app/graphics/<name>/`, holding the drawing code ported from the canvas reference and its small CSS file (`docs/site-stack.md` section 6). Plain 2D canvas, no library (site-stack 11.5).
- **Text alternatives:** each canvas is `aria-hidden="true"`, and the copy beside it carries the meaning, as on the canvas. A graphic that shows something the copy doesn't say gets a short visually hidden sentence in the copy file `[check per page when it's ported]`.
- **Reserved space:** the box has a fixed size before the code loads, so nothing shifts (CLS, item 5 budget).
- **Hover effects** (hero scan, cursor tilt) stay where the canvas has them. They never hide content and need no hover to understand the page.
- **Performance:** the graphic's code doesn't count toward the page's main JavaScript budget; it has its own cap, set in item 5. Phones never download it.
- **No inline `style`** in markup (CSP, site-stack section 10); canvas sizing lives in the graphic's CSS file.
- **Checks per graphic:** a Playwright screenshot next to its artboard, one with reduced motion on (shows the still), one at 900px and under (hidden), and axe on the page.

## 5. Build Order

Pages without a graphic can go first. The shared wrapper comes before the first graphic page; then the graphics are ported one per commit, starting with the Home hero.
