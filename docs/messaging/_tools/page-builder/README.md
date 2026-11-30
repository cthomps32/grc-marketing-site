# Page builder for the W-0111 nav pages

A small Python tool that builds each nav page's canvas artboard and its copy file (`website/docs/messaging/pages/`)
from one spec, so the two never drift apart. Made in the 2026-11-26 session (W-0113 to W-0117). Standard library only.

## Files

- `css_src.css`, `header_src.html`: Home's shared CSS and working dropdown header, copied from `project/Main.dc.html`
  on the canvas (lines 11 to 29 and 56 to 75). Recopy them if Home's header changes.
- `cs_site.py`: base layout (heading left, copy right), footer, nav script, `LINKS` (Planned menu item to artboard),
  and `linkify()`, which turns Planned menu items into live links.
- `layouts.py`: layouts B (numbered path), C (questions first), D (topic explorer), E (editorial), and base with a
  count band (W-0116). `templates.py` holds the shared CSS, page shell, and the five template option artboards (W-0115).
- `layouts_res.py` (batch 4, W-0118): the simple list layout (Articles) and the article layout, which reads an article
  from the project's `articles/` folder at build time, turns its headings into Title Case, and keeps its links inline.
  Set `ARTICLES_DIR` to point at a copy of `articles/` when the builder runs somewhere else.
- `cs_spec.py`: writes a spec out as a copy file. A spec with `copy_md` writes that text instead (the article page
  points to its article rather than copying it, W-0112). A `('guides', [...])` part lists articles.
- `batch2.py`, `batch3.py`, `batch4.py`, `specs.py`: the page specs (batch 1 lives in `specs.py`). Add new batches the same way.
- `batch7.py` (W-0121, W-0122): the competitor gap pages (Self-Check, IPO Readiness, SOX Access Testing, For Audit and
  Advisory Firms, Partners, the Buyer's Guide, Talk to an Auditor, and two thank you pages), moved from hand-written copy
  files into specs. `quiz.py`: the Self-Check's quiz layout (Yes, No, Not Sure toggles scored live; nothing sent or stored).
  `add_menu_items.py`: puts the W-0122 pages in the menus; already applied to `header_src.html`.
- Spec keys added in W-0122 (`layouts.py` docstring and `cs_spec.py`): `hero_buttons` and `close_buttons` as
  `[(kind, label, href)]` (kind `btn` or `lnk`; an empty `hero_buttons` hides the hero's buttons), `hero_note`,
  `close_note`, `voice`, spec-level `intro` and `outro` rows (B, C, and E), row `id` for anchors, parts `dl` (bold term
  list) and `button` (an outlined second action), and layout `rows` (base rows through `layouts.py`). An inline
  `[LAUNCH CHECK]` in a spec's text shows in the copy file only; artboards strip it.
- `build.py`: builds pages.
- `nav_dedupe.py` (W-0120): keeps one menu link per page, under the name Connor picked. Already applied to
  `header_src.html`; run it over `Main.dc.html` and `NavDesktop.dc.html` if they are ever recopied. `batch6.py` holds
  the Pricing Questions page.

## Use

1. Copy the canvas's artboards to a folder (the canvas's `project/` files) and run, for example:
   `python build.py <artboard folder> <copy folder> ErpNetSuite.dc.html`
   (Batch 4 and later also need `articles/` five folders up, or `ARTICLES_DIR` set.)
2. To link new pages from Home and "Nav: desktop", add them to `LINKS`, then run `linkify()` over
   `Main.dc.html` and `NavDesktop.dc.html`. For a page not yet in the menus, add it to `NEW_ITEMS` in `add_menu_items.py` and run that
   script over `header_src.html`, `Main.dc.html`, and `NavDesktop.dc.html`.
3. Add new boards to `project/canvas.json` and publish.

**A build overwrites the copy file of each page it builds.** Put any hand edit to a copy file into its spec first.
