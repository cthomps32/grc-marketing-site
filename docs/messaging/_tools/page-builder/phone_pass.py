"""Phone pass for Countersign canvas pages (v1).

Applies the same edits to any page that uses the shared header:
  1. Header: menu button, back button, and classes the phone CSS keys on.
  2. Script: a small wrapper that adds the phone menu state to renderVals().
  3. CSS: one marked phone block (nav below 900px, page rules below 760px).
Idempotent: a page that already has the marker is skipped.
"""

import re
import sys
from pathlib import Path

MARKER = '/* phone v1 */'

BURGER = (
    '<button type="button" class="nav-burger" aria-label="Open menu" aria-expanded="{{ navExp }}" '
    'onClick="{{ toggleNav }}"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" '
    'stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"></line>'
    '<line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line></svg></button>'
)

BACK = (
    '<button type="button" class="nav-back" onClick="{{ backNav }}"><svg aria-hidden="true" width="16" height="16" '
    'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
    'stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>All menus</button>'
)

CSS = MARKER + """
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
[style*="grid-template-columns"]{grid-template-columns:minmax(0,1fr)!important}
[style*="max-width:1200px"]{padding-left:20px!important;padding-right:20px!important}
[style*="padding:96px"],[style*="padding:104px"],[style*="padding:112px"],[style*="padding:120px"],[style*="padding:128px"]{padding-top:56px!important;padding-bottom:56px!important}
[style*="gap:48px"],[style*="gap:56px"],[style*="gap:64px"],[style*="gap:80px"]{gap:24px!important}
[style*="font-size:72px"],[style*="font-size:64px"],[style*="font-size:60px"]{font-size:40px!important;line-height:1.08!important}
[style*="font-size:56px"],[style*="font-size:52px"]{font-size:34px!important;line-height:1.1!important}
[style*="font-size:48px"],[style*="font-size:44px"]{font-size:32px!important;line-height:1.12!important}
[style*="font-size:40px"],[style*="font-size:36px"]{font-size:28px!important;line-height:1.15!important}
table{display:block;max-width:100%;overflow-x:auto}
img{max-width:100%;height:auto}
}
"""

# Added at the top of the class; renderVals() is renamed pageVals() and wrapped.
SCRIPT_ADD = """
  // Phone menu (phone v1): below 900px the nav sits behind a menu button; a dropdown
  // opens in place of the list, with a back button. Hover never opens menus on phones.
  toggleNav = () => this.setState({ navOpen: !this.state.navOpen, menu: null });
  backNav = () => this.setState({ menu: null });

  renderVals() {
    const v = this.pageVals();
    const s = this.state || {};
    if (s.navOpen) Object.keys(v).forEach((k) => { if (k.startsWith('hover_')) v[k] = () => {}; });
    return {
      ...v,
      toggleNav: this.toggleNav,
      backNav: this.backNav,
      navExp: s.navOpen ? 'true' : 'false',
      navCls: 'hdr' + (s.navOpen ? ' nav-open' : '') + (s.menu ? ' menu-open' : ''),
    };
  }
"""


def sub_once(text, pattern, repl, label, flags=0):
    new, n = re.subn(pattern, repl, text, count=1, flags=flags)
    if n != 1:
        raise ValueError(f'{label}: pattern not found')
    return new


def transform(src):
    if MARKER in src:
        return src, False
    h0 = src.index('<header')
    h1 = src.index('</header>', h0)
    head = src[h0:h1]

    head = sub_once(head, r'<header ', '<header class="{{ navCls }}" ', 'header')
    head = sub_once(head, r'(<a href="Main\.dc\.html"[^>]*>Countersign</a>)', r'\1' + BURGER + BACK, 'logo')
    head = sub_once(head, r'<nav aria-label="Main" ', '<nav aria-label="Main" class="nav-main" ', 'nav')
    head = sub_once(head, r'(</nav>\s*)<a class="btn" ', r'\1<a class="btn nav-cta" ', 'cta')
    head = re.sub(r'<div id="menu-([a-z]+)" style="', r'<div id="menu-\1" class="mpanel" style="', head)

    out = src[:h0] + head + src[h1:]

    # CSS: inside the first <style> block of the helmet.
    s_end = out.index('</style>')
    out = out[:s_end] + CSS + out[s_end:]

    # Script: wrap renderVals().
    c0 = out.index('class Component extends DCLogic {')
    body_start = c0 + len('class Component extends DCLogic {')
    rest = out[body_start:]
    rest = sub_once(rest, r'\n(\s*)renderVals\(\) \{', r'\n\1pageVals() {', 'renderVals')
    out = out[:body_start] + SCRIPT_ADD + rest
    return out, True


if __name__ == '__main__':
    for path in sys.argv[1:]:
        p = Path(path)
        new, changed = transform(p.read_text())
        if changed:
            p.write_text(new)
        print(('updated ' if changed else 'skipped ') + p.name)
