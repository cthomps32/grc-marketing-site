# Content Pipeline: Where Each Piece of the Site Comes From

**Purpose:** one answer to "where does this come from?" for every piece of the coded site (words, layout, phone styles, visual values, and shared data), so two versions can't fight. Gap review item 2 (`docs/pre-build-gap-review.md`). Read with `docs/site-stack.md` section 5.

**Status:** 2026-12-01 (W-0157 to W-0159). Decided by Connor: the canvas wins on everything; copy is edited in the markdown copy files after the code exists; tagged claims get an on/off flag each.

---

## 1. Which Source Wins (W-0157)

**The canvas wins on everything:** words, layout, phone styles, and visual values. Where a copy file or a doc disagrees with the canvas, the copy file or doc is changed to match the canvas.

**One exception:** a logged decision made after the canvas was drawn (a W- entry, or a legal fix in `legal_fix_list.py`) beats the canvas. Then the canvas is fixed first, so the rule still holds. Example: the L-010 wording sweep and the Starter Pack's third extra (W-0157) went onto the canvas before the copy files followed it.

**The canvas:** "Countersign site mockups", artifact `c9ce4eaf-7184-465b-a13e-d5aa77434555`. It lives outside the repo, so any change to it is logged in `PROJECT_LOG.md` with the published version.

## 2. Where Each Piece Lives

| Piece | Source of truth | What the build reads | Notes |
|---|---|---|---|
| Page words | Canvas artboard | `docs/messaging/pages/*.md`, synced to the canvas before each page is ported (section 4) | Form words for the starter pack are in `docs/messaging/lead-magnet.md` |
| Article bodies | Canvas article pages | `articles/*/article-*-v3.md` (bodies) plus `docs/messaging/pages/article-*.md` (title, meta, buttons) | The other drafts, carousels, and LinkedIn posts in `articles/` never ship |
| Layout and phone styles | Canvas artboard | Built by hand from the artboard, using `docs/mobile.md` | Classes, not inline styles (`docs/mobile.md` lesson 1) |
| Colors, type, spacing, radius | Canvas, audited into `docs/design-tokens.md` (W-0158) | `app/styles/tokens.css`, a word-for-word copy of the token doc | A new value seen on the canvas goes into the token doc first |
| Graphics | Canvas artboard plus each graphic's build note | `app/graphics/` | Home hero: `docs/home-hero.md`. Others wait on gap review item 4 |
| Ready systems list | W-0100 (NetSuite, SAP Concur, Oracle Fusion Cloud, Microsoft Dynamics 365 Business Central, in that order) | One list, `app/content/systems.ts`, read by every form and page that names systems | A new Ready system is added there once, with a W- entry |
| Claims and their status | The claims register (section 3) | Read at build time | Replaces hunting for tags by hand |
| Page titles and meta | Each copy file's Meta section | Route meta | Format `Page \| Countersign` |

## 3. Tagged Claims: One Flag Each (W-0159)

Every `[LAUNCH CHECK]` claim gets an ID and a status in one register, so a claim can be cut without editing its page.

- **In the copy file:** the claim keeps its sentence, and its tag gains an ID: `[LAUNCH CHECK C-0042]`. Notes about the proof move to the register.
- **The register:** `docs/messaging/claims.md`, one row per claim: ID, page, the claim in a few words, the proof needed, status (open, proven, or cut), and who closes it.
- **What the build does:**
  - **proven:** the tag is stripped and the sentence ships
  - **cut:** the smallest piece holding it is dropped: its sentence in a paragraph, its item in a list, its row in a table, or the whole section for a tag on its own line or in a heading (W-0186)
  - **open:** a development build shows it highlighted; a production build fails
- `[TBD]`, `[CONFIRM]`, and any other square-bracket text (a canvas placeholder like `[domain]`) count as open: highlighted while developing, and a production build fails on them (L-008, W-0186). They're facts to fill in, not claims to prove. Slots a page fills itself, like `[system name]`, are filled by the loader first.
- **Code:** `app/content/claims.server.ts` reads the register; `copyTags.server.ts` applies it; an ID missing from the register fails any build.
- **Setting it up:** a one-time script step numbers the existing tags (213 as of the last sweep) and writes the register. `launch_sweep.py` already finds every tag, so it's extended rather than replaced. This runs at the start of Phase 4, before the first page is ported, so IDs don't shift while pages are being built.

## 4. Porting a Page

Each page in Phase 4 follows the same steps:

1. **Check:** run `docs/messaging/_tools/canvas-sync/canvas_copy_check.py --only <Artboard>.dc.html` against a fresh download of the canvas. It lists text on the artboard that the copy file doesn't have.
2. **Sync:** update the copy file to the canvas words. Formatting hits (a tag inside a sentence, a label split over two lines) need no change. Graphic descriptions that exist only on the canvas (`aria-label` and alt text) get a `Graphic:` line in the copy file.
3. **Build:** build the page from the copy file and the artboard's layout, with the tokens.
4. **Compare:** screenshot the built page at 1440 and 390 wide next to the artboard. Any difference is fixed in the code, not in the canvas, unless Connor changes the design.
5. **Commit:** the copy file sync and the page code go in separate small commits.

## 5. The Python Page Builder

- **Now:** frozen. W-0144 already stopped regenerating canvas pages from it, and a build overwrites copy files, so it would undo hand edits.
- **From Phase 4:** retired. Copy files are edited by hand (section 6). The builder stays in the repo as history until every builder page is coded; then it can be archived, with Connor's OK (no deletes without his approval).
- **The legal fix list** (`docs/messaging/_tools/legal-fixes/legal_fix_list.py`) stays useful: it now carries the L-010 variants (W-0157), and it can be re-run over the copy files after any big paste.

## 6. Editing Copy After Launch

- Copy is edited in the markdown copy files only: `docs/messaging/pages/*.md` and the article files. Never in the TSX.
- Jorgen (marketing lead) can edit a file in GitHub's web editor, which opens a pull request. The checks run, and merging rebuilds the site.
- Rules that still apply to every edit: `docs/messaging/copy-lessons-learned.md`, Title Case labels, no em dashes, and a claim tag on anything not yet true.
- A wording change that also changes the design (a longer headline that wraps, a new section) goes on the canvas first, so the canvas stays the source of truth.

## 7. Drift Found on 2026-12-01

`canvas_copy_check.py` over all 89 artboards (canvas version 1796164800-61e3, before the W-0157 fixes):

- **Fixed in this session (W-0157):**
  - "run by one of the three of us" (354 places on the canvas, 6 in `header_src.html`) and "Three people building ERP access risk software" (59 places) now use the L-010 wording
  - the Starter Pack artboard gained its third extra
  - `lead-magnet.md` now says "Risk Analysis engine" like the canvas
  - `demo.md` gained the canvas's "30 minutes" line
  - stale notes fixed in `starter-pack.md`, `starter-pack-terms.md`, `sitemap.md`, and canvas note n8
- **Matches already:** most content pages. Their remaining hits are formatting, or graphic descriptions that live only on the canvas (section 4, step 2).
- **Left for the page-by-page sync** (step 2 of section 4), each small:
  - placeholder spelling differs (`[domain]` on the canvas, `[TBD domain]` in copy). The build's tag check treats both as open.
  - pricing plan rows show consulting hours in a separate column on the canvas and inside the sentence in `pricing.md`
  - the legal pages' placeholders are worded slightly differently on the artboards
- **Settled after review (W-0160):** the Thank You Pack Waiting artboard now says 20 key access risks with 5 key SoD conflicts, like the Thank You Pack page; the Who We Are signature graphic stays as is (Connor).
