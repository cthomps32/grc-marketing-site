# Accessibility Test Protocol: Marketing Website

**Purpose:** how every page is tested for accessibility as it's built, so the W-0147 promise (keyboard, screen reader, contrast, zoom, and reduced motion on every page, not just a scan) is the same pass every time. Gap review item 5 (`docs/pre-build-gap-review.md`). Feeds the accessibility statement (`pages/accessibility.md`, L-025, L-037).

**Status:** decided, 2026-12-01 (W-0167). **Tester:** Connor. **Devices:** NVDA with Chrome on his Windows PC; VoiceOver with Safari on his iPhone for the phone layout. Claude runs the automated checks on every commit.

---

## 1. When Each Check Runs

| When | What | Who |
|---|---|---|
| Every page commit | axe in Playwright (WCAG 2.2 A and AA rules), keyboard tab order test, reduced motion screenshot, 320px reflow screenshot | Claude (automated) |
| When a page is done | The full manual pass below (sections 3 to 6), logged in section 8 | Connor |
| Before launch | The full manual pass on every page again, and VoiceOver with Safari on a Mac if one is available `[TBD: borrow a Mac or skip]` | Connor |
| After launch | The full pass on any new or changed page; all pages once a year, with the statement review | Connor |

A page isn't done until its row in section 8 passes, apart from logged known gaps (section 7).

## 2. Screen Reader and Browser Pairs

| Pair | Covers | Use |
|---|---|---|
| NVDA (latest) + Chrome (latest), Windows | Desktop layout | Main pair, every page |
| VoiceOver + Safari, iOS (latest) | Phone menu (1040px and under) and phone layout (760px and under) | Every page, a quicker pass: headings, menu, forms, links |
| VoiceOver + Safari, macOS | Desktop, second engine | Before launch only, if a Mac is available |

The accessibility statement names the pairs actually used (`pages/accessibility.md` line 27).

## 3. Keyboard Script (Every Page)

Mouse unplugged or untouched. Start with the address bar focused, then press Tab.

1. The first Tab shows **Skip to Main Content**; Enter moves focus to `<main>`.
2. Tab through the whole page: every link, button, and field is reached, in reading order, and nothing hidden gets focus.
3. Focus is always visible (the token focus ring), and never hidden under the sticky header (2.4.11).
4. **Nav:** each tab's button opens its menu with Enter or Space, the arrow keys or Tab move through the menu, Escape closes it and returns focus to its button, and Tab past the last link closes it.
5. **Phone menu** (at 1040px and under, keyboard too): the menu button opens it, focus moves into it, Escape closes it and returns focus.
6. **Forms:** each field's label is right and its hint and error are read (`aria-describedby`); submit with empty fields shows the error summary, which takes focus and links to each field; Enter submits; nothing is lost when an error shows (3.3.7).
7. **Self-Check:** each question is a radio group (arrow keys change the answer), See My Result moves focus to the result heading, and the score is read once.
8. **Hover-only content:** anything that shows on hover also shows on focus, can be dismissed with Escape, and stays while the pointer moves onto it (1.4.13).
9. No keyboard trap anywhere (2.1.2).

## 4. Screen Reader Script (Every Page)

1. Page title is announced and matches `Page | Countersign`.
2. Headings list (NVDA: Insert+F7): one h1, no skipped levels, and every heading says what its section holds.
3. Landmarks: banner, main navigation, main, and footer (contentinfo), each once.
4. Links list: every link makes sense on its own (no "Learn more", ban 9).
5. Images: meaningful images have alt text; decorative ones and every canvas graphic are silent.
6. Tables (ERP, pricing): header cells are read with each data cell; on phones, the card version reads in a sensible order.
7. Forms: run step 6 of the keyboard script with the screen reader on; the sending state, field errors, and server error are announced.
8. Live updates (form status, upload progress, Self-Check score) are announced once, politely, without stealing focus.

## 5. Zoom, Reflow, Text Spacing, and Motion

| Check | How | Pass when |
|---|---|---|
| 200% zoom (1.4.4) | Chrome zoom at 1280px wide | All text and controls readable, nothing cut off |
| 400% zoom and reflow (1.4.10) | Chrome zoom 400% at 1280px (same as 320px wide) | One column, no sideways scrolling except tables, nothing overlaps |
| Text spacing (1.4.12) | A text spacing bookmarklet (line height 1.5, paragraph 2x, letter 0.12, word 0.16) | No text is cut off or overlaps |
| Reduced motion | Windows "Animation effects" off, then reload | Every graphic shows a still; nothing slides or fades |
| Motion on (graphic pages) | Default settings | Graphics loop as built (W-0166); logged as the known 2.2.2 gap, not a fail of the page |
| Orientation (1.3.4) | iPhone, portrait and landscape | Works both ways |

## 6. Contrast and Visual Checks

- Every text and control color pair comes from `docs/design-tokens.md`, where each pair is already measured. Check any pair not in that list with a contrast checker: 4.5:1 for text, 3:1 for large text, icons, focus rings, and field borders (1.4.3, 1.4.11).
- Links in body text are underlined, not shown by color alone (1.4.1).
- Error states use words and an icon, not red alone.

## 7. WCAG 2.2 Checks Added Since 2.1

| Criterion | Level | What to check on this site |
|---|---|---|
| 2.4.11 Focus Not Obscured (Minimum) | AA | Sticky header never covers the focused item (scroll padding, site-stack section 8) |
| 2.5.7 Dragging Movements | AA | Nothing needs dragging; the graphics' hover effects are optional extras |
| 2.5.8 Target Size (Minimum) | AA | Every target at least 24 by 24 px, or spaced so a 24px circle doesn't touch another; footer links and inline links follow the inline exception |
| 3.2.6 Consistent Help | A | The Contact link and Book a Demo sit in the same place on every page |
| 3.3.7 Redundant Entry | A | No form asks twice for the same thing; the upload page shows company and system from our records, not retyped |
| 3.3.8 Accessible Authentication (Minimum) | AA | No login or puzzle anywhere; no CAPTCHA (the honeypot replaces it) |

**Known gaps (logged, not page fails):**

| Criterion | Where | Why | Since |
|---|---|---|---|
| 2.2.2 Pause, Stop, Hide (A) | Every looping graphic page other than Home, Resources' book included (2026-12-04) | Graphics loop continuously with no pause control (Connor, W-0166) | 2026-12-01 |

## 8. Results Table

One row per page per pass, kept in `docs/a11y-results.md` (created with the first page). Columns:

| Date | Page (route) | Tester | Pair | Keyboard | Screen reader | Zoom and reflow | Motion | Contrast | 2.2 checks | axe | Result | Notes and fixes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|

Each check is Pass, Fail (with the fix commit), or Known gap. A Fail blocks the page from being marked done.

## 9. Automated Checks in Detail

- `tests/a11y.spec.ts` loads every route from `app/routes.ts` and runs `@axe-core/playwright` with the `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, and `wcag22aa` tags. Any violation fails the run.
- It also checks: the first focusable item is the skip link, there's exactly one `<main>` and one h1, every input has a label and `autocomplete` where it collects name, email, or company, and pages render with no horizontal scroll at 320px.
- A reduced motion run (`reducedMotion: "reduce"`) screenshots each graphic page and checks the canvas isn't changing between two frames.
- axe finds roughly a third of real issues, which is why the manual pass exists.
