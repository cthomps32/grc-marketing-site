# Phone Layout (W-0144)

**Status:** applied to every page on the canvas and checked by Connor on his iPhone, 2026-12-01.
**Goal:** a desktop-first site that still looks professional for the occasional phone visitor.
**Breakpoints:** 1040px (nav; 900px on the canvas, moved in the build so the six tabs never wrap, W-0181) and 760px (page layout). Nothing changes above 1040px.

## What a phone visitor gets

### Nav (1040px and under)

- The six tabs and Book a Demo hide behind a menu button (44px tap target, top right).
- Tapping it opens the six menus as a full-width list, each row 52px tall, with Book a Demo full width at the bottom.
- Tapping a menu swaps the list for that menu's links in one column, with an "All Menus" button to go back (Title Case, W-0083).
- Hover never opens a menu on phones (a tap fired hover then click, which opened and closed the menu in one go).

### Page layout (760px and under)

- Multi-column sections stack into one column. Small number-and-text rows (a 16, 40, or 48px first column, such as the numbered steps on IPO Readiness and User Access Reviews) stay side by side.
- Side padding 20px; big section padding (96 to 128px) drops to 56px; big gaps (48px and up) drop to 24px.
- Headings scale: 60 to 72px become 40px, 52 to 56px become 34px, 44 to 48px become 32px, 36 to 40px become 28px.
- Sticky side columns scroll normally (pinned next to the text on desktop, they covered it once stacked). The header stays sticky.
- Very tall hero minimums (640px, 720px) are removed.
- Comparison tables (Pricing, Product, Integrations, IPO Readiness) become stacked cards: the feature name as the card title, then one line per plan or column ("Essentials: Up to 500"). No sideways scrolling. Other tables scroll inside their box.
- ERP Systems: the system cards stack one per row, 240px tall.

### 3D graphics

- No 3D on phones. The eight pages with a graphic (Product, Solutions, Pricing, Resources, ERP Systems, How We Build Rulesets, Who We Are, Starter Pack) hide it and its box, so the section ends cleanly; their Pause buttons hide too. A still image was weighed and dropped: a still of a wide desktop scene looks cramped on a phone.
- Home is the one exception: it shows the finished lock as a still image under the hero copy (`docs/home-hero.md`).

## How it's built on the canvas

Each page's style block carries a section marked `/* phone v1 */`; the menu button, back button, and phone menu state were added to each page's header and script. `docs/messaging/_tools/page-builder/phone_pass.py` applies the base pass to a page. The later fixes (sticky columns, tall minimums, hidden graphic boxes, table cards, the style spacing fix) were applied straight to the canvas on 2026-12-01 and are in the CSS below, not in `phone_pass.py`.

**Don't regenerate canvas pages from the page builder.** The canvas is now ahead of the builder scripts: a rebuilt page would lose the phone pass and, for Home, the key and lock hero.

## Lessons for the coded site

1. **Build phone styles on classes, not inline style matching.** The canvas rules match inline styles (`[style*="..."]`) because the mockups are written with inline styles. The page renders those styles with a space after each colon, which silently broke the first version of these rules. In the React build, give layout pieces real classes (or use the design tokens) and write the breakpoints against them.
2. **Keep icon columns out of "stack everything" rules.** A blanket one-column rule broke the numbered steps.
3. **Sticky elements need a phone rule.** Anything pinned beside content on desktop must scroll normally once stacked.
4. **Hide a graphic's box, not just the graphic,** or the space stays behind.
5. **Comparison tables need a phone layout of their own** (cards), decided per table.
6. Test on a real phone, not just a narrow desktop window.

## The CSS as shipped on the canvas (reference)

The generic block every page carries (Contact shown). Pages with graphics add `div:has(> canvas){display:none!important}` and `.pause{display:none!important}`; table pages add the `.ptable` card rules; ERP Systems adds `.grid` and `.tile` rules; Home adds its `.hero` rules.

```css
/* phone v1 */
.nav-burger,.nav-back{display:none}
@media (max-width:900px){
.hdr>div:first-child{padding:10px 20px!important;gap:0!important}
.nav-main,.nav-cta{display:none!important}
.nav-burger{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:8px;color:#fbf1ee;cursor:pointer}
.nav-burger:focus-visible,.nav-back:focus-visible{outline:2px solid #fbf1ee;outline-offset:2px}
.hdr.nav-open{max-height:100vh;overflow-y:auto}
.hdr.nav-open .nav-main{display:flex!important;flex-direction:column;align-items:stretch;gap:0!important;width:100%;order:3;padding:8px 0}
.hdr.nav-open .nav-main .tab{width:100%;justify-content:space-between;min-height:52px;font-size:17px;border-bottom:1px solid #4a2550}
.hdr.nav-open .nav-cta{display:block!important;order:4;width:100%;box-sizing:border-box;text-align:center;margin:16px 0 8px}
.hdr.menu-open .nav-main,.hdr.menu-open .nav-cta{display:none!important}
.hdr.nav-open.menu-open .nav-back{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:8px;order:3;width:100%;min-height:48px;color:#c4abbb;font-size:15px;cursor:pointer}
.hdr:not(.nav-open) .mpanel{display:none!important}
.mpanel{position:static!important;border-bottom:0!important}
.mpanel>div{grid-template-columns:minmax(0,1fr)!important;padding:4px 20px 24px!important;gap:20px!important}
}
@media (max-width:760px){
[style*="grid-template-columns"]:not([style*="columns:16px"]):not([style*="columns: 16px"]):not([style*="columns:40px"]):not([style*="columns: 40px"]):not([style*="columns:48px"]):not([style*="columns: 48px"]){grid-template-columns:minmax(0,1fr)!important}
[style*="max-width:1200px"],[style*="max-width: 1200px"]{padding-left:20px!important;padding-right:20px!important}
[style*="padding:96px"],[style*="padding: 96px"],[style*="padding:104px"],[style*="padding: 104px"],[style*="padding:112px"],[style*="padding: 112px"],[style*="padding:120px"],[style*="padding: 120px"],[style*="padding:128px"],[style*="padding: 128px"]{padding-top:56px!important;padding-bottom:56px!important}
[style*="gap:48px"],[style*="gap: 48px"],[style*="gap:56px"],[style*="gap: 56px"],[style*="gap:64px"],[style*="gap: 64px"],[style*="gap:80px"],[style*="gap: 80px"]{gap:24px!important}
[style*="font-size:72px"],[style*="font-size: 72px"],[style*="font-size:64px"],[style*="font-size: 64px"],[style*="font-size:60px"],[style*="font-size: 60px"]{font-size:40px!important;line-height:1.08!important}
[style*="font-size:56px"],[style*="font-size: 56px"],[style*="font-size:52px"],[style*="font-size: 52px"]{font-size:34px!important;line-height:1.1!important}
[style*="font-size:48px"],[style*="font-size: 48px"],[style*="font-size:44px"],[style*="font-size: 44px"]{font-size:32px!important;line-height:1.12!important}
[style*="font-size:40px"],[style*="font-size: 40px"],[style*="font-size:36px"],[style*="font-size: 36px"]{font-size:28px!important;line-height:1.15!important}
table{display:block;max-width:100%;overflow-x:auto}
img{max-width:100%;height:auto}
[style*="position:sticky"]:not(.hdr),[style*="position: sticky"]:not(.hdr){position:static!important}
[style*="min-height:640px"],[style*="min-height: 640px"],[style*="min-height:720px"],[style*="min-height: 720px"]{min-height:0!important}
}
```
