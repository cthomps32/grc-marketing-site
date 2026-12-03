# UX Principles

**Purpose:** the UX laws every page of the marketing site follows (Connor, 2026-11-25, from a "20 UX laws to tell Claude" list he shared). Each law says what it means in plain words and exactly how it shows up on our site. Phase 3 designs and Phase 4 builds check against this file; Phase 5 reviews each page against the checklist at the bottom.

**Status:** first version, 2026-11-25 (W-0030). **Source:** Connor's screenshot of the list. The laws themselves are the well-known set collected at lawsofux.com (Jon Yablonski). Two notes on the list: item 8 was partly hidden and reads as "Minimize target distance" (we treat it as part of Fitts's law); items 16 and 17 both said "Postel's law", so the list has 19 distinct laws.

---

## The laws and how we apply them

| # | Law | In plain words | On our site |
|---|---|---|---|
| 1 | Hick's law | More choices make people slower to decide | Six nav tabs, with dropdown menus grouping the rest (W-0043), and one main action (Book a Demo) on every page; at most two buttons in any hero; the system dropdown lists only real options |
| 2 | Fitts's law | Big, close targets are faster to hit | Book a Demo is a large button in the sticky header, always on screen; buttons and links at least 44 by 44 px on touch screens; the form's submit button sits right under the last field |
| 3 | Jakob's law | People expect our site to work like the sites they already use | Standard B2B layout: logo top left links home, nav across the top, Book a Demo top right, legal links in the footer; no novel navigation |
| 4 | Law of proximity | Things close together look related | A rule's permissions, risk and ranking reason sit together in one card; form labels sit right above their fields; clear space between sections |
| 5 | Miller's law | People hold about seven things in mind at once | Lists of seven or fewer (the rule sample has seven items); long lists chunked under subheadings; the comparison table groups its rows |
| 6 | Doherty threshold | Responses under 0.4 seconds keep people engaged | Pre-rendered static pages; button feedback within 100 ms; the form shows "Sending" at once; Core Web Vitals targets in Phase 5 |
| 7 | Von Restorff effect | The one thing that looks different gets remembered | Raspberry is used only for the main action, so Book a Demo stands out; red only for errors and the Critical ranking (`docs/PLAN.md` section 5) |
| 8 | Minimize target distance | Put the next step where the eye already is | Each section ends with its own action link; the starter pack button sits beside the pack description; the close repeats Book a Demo |
| 9 | Serial position effect | People remember the first and last items best | Nav starts with Product and ends with Book a Demo; each page opens with the category and closes with the main action; Critical findings listed first |
| 10 | Peak-end rule | People judge an experience by its best moment and its end | The rule sample is the home page's peak; the thank you pages and the starter pack email end the journey plainly and promptly |
| 11 | Zeigarnik effect | Unfinished tasks stick in the mind | Forms stay one short step (no multi-step forms); if a form errors, the summary says how many fields are left to fix; nothing typed is ever cleared |
| 12 | Law of Prägnanz | People read complex shapes as the simplest form | Plain shapes and flat color blocks; no busy illustrations; one diagram per idea |
| 13 | Law of similarity | Things that look alike seem to work alike | Every button looks like a button and every link like a link, everywhere; one style per ranking badge; the same card style for every rule |
| 14 | Uniform connectedness | Things joined by a line or a shared box feel related | Side A and Side B of a conflict sit in one connected panel; each pricing plan row is one connected block |
| 15 | Tesler's law | Every system has complexity that someone must carry | We carry it: we map the permissions so the buyer only uploads an export; the site explains the method once on How we map, not on every page |
| 16 | Postel's law | Be liberal in what you accept, strict in what you send | Forms accept any email domain, trim stray spaces and accept any capitalization; what we send back is exact and consistent |
| 18 | Parkinson's law | Work fills the time given to it | Forms ask for four fields only; each page has one job; copy budgets per section (Taste `copy.md`) |
| 19 | Occam's razor | The simplest workable design wins | Cut any section, effect or element that doesn't help a buyer decide; no decoration that the bans (`CLAUDE.md`) don't already rule out |
| 20 | Pareto principle | About 20% of pages do 80% of the work | Most design and testing time goes to Home, Pricing, Book a Demo and How we map |

## Where the laws meet our other rules

- Our bans and WCAG 2.2 AA win if a law seems to point elsewhere (for example, Von Restorff never justifies a glowing button or a color-only signal).
- Motion follows standards 3.18 and Emil's skill: feedback on interaction only, never scroll-triggered reveals.

## Page review checklist (Phase 5)

For each page, answer yes to each line or fix it:

1. One main action, worded "Book a Demo", visible without scrolling and in the sticky header (laws 1, 2, 7)
2. Layout matches common B2B sites: logo left, nav top, legal in the footer (3)
3. Related items grouped and boxed together; lists of seven or fewer (4, 5, 14)
4. Page ready in under 0.4 seconds on a normal connection; every click gets feedback (6)
5. Raspberry used only for the main action; red only for errors and Critical (7)
6. Every section ends with its next step nearby (8)
7. Most important item first, main action last (9)
8. Forms: four fields, liberal input, nothing cleared on error, errors say what's left (11, 16, 18)
9. Buttons, links and badges look the same everywhere (13)
10. Nothing on the page that doesn't help a buyer decide (19)
11. The whole hero, graphic included, is on screen at 100% zoom in a 1280 x 587 window (a 1920 x 1080 laptop at Windows 150% scaling). Build it with the `hero-pt-*`, `hero-pb-*`, `hero-py-*`, `hero-gap-*` and `hero-h-*` utilities in `app/styles/base.css`, which shrink spacing and graphics on short windows and keep the canvas sizes from 947px tall up. Never shrink text to fit: headlines stay at canvas size so browser zoom still enlarges them fully (WCAG 1.4.4). `tests/hero-fit.spec.ts` checks every page (W-0198, Connor)
