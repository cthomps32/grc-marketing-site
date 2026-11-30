"""Batch 8 (W-0137): one page per article, read from the -v3 drafts in articles/ at build time.

Same article layout (E) as the NetSuite access model page (W-0118), which stays in batch4.py with its margin facts.
The words stay in the article files (W-0112): each copy file points to its article. No pulled line or margin
facts on these pages yet; add them per article after Connor's edit.
"""

from batch4 import (ARTICLES, BYLINE, ERP_PAGE, ERPS, SOX_ARTBOARD, TOPIC_FILE, TOPICS, article_artboard)

CLOSE_P = ("We walk you through the software in a demo environment built on made-up {erp} data, learn where access risk hurts most for your team, "
           "and show how we'd help.")


def _copy_md(path, route, eyebrow, h1, sub, after, close_h2, close_p):
    return f"""```
Route {route}. Linked from Articles and ERP Access Guides; no menu entry. Layout E, article (W-0116, W-0137).
The words are not copied here (W-0112): the page shows articles/{path} as it stands, headings in Title Case and
source links inline. Edit the article file, then rebuild. [CONFIRM] Connor's edit before launch (articles/PLAN.md,
Process). Publish date [TBD], not on the canvas. No graphics (3D paused).
```

Voice: the article's own (articles/skills, Connor's voice)

## Meta

Title: {h1} | Countersign

## Hero

Eyebrow: {eyebrow}

# {h1}

{sub}

{BYLINE}

Published: [TBD]

Button: Book a Demo

Button: Get a Starter Pack

## Body

From `articles/{path}`, everything below its `---` line. Headings in Title Case.

Link: {after}

## Close

## {close_h2}

{close_p}

Button: Book a Demo
"""


def _spec(path, artboard, route, eyebrow, title, sub, after, close_h2, close_p):
    return dict(file=f"article-{route.rsplit('/', 1)[1]}.md", artboard=artboard, layout="article", title=title,
                copy_md=_copy_md(path, route, eyebrow, title, sub, after[0], close_h2, close_p),
                article=path, eyebrow=eyebrow, h1=title, sub=sub, byline=BYLINE, after_link=after, rows=[],
                close_h2=close_h2, close_p=close_p)


SPECS = []
for erp, name in ERPS:
    short = ERP_PAGE[erp][1]
    for key, _heading, _intro in TOPICS:
        if (erp, key) == ("netsuite", "access-model"):
            continue  # batch4.py ARTICLE_PAGE
        title, summary = ARTICLES[erp][key]
        SPECS.append(_spec(f"{erp}/{TOPIC_FILE[key]}", article_artboard(erp, key), f"/resources/articles/{erp}-{key}",
                           f"{name} Access Guide", title, summary,
                           (f"Read the Other {short} Guides", "ResourcesAccessGuides.dc.html"),
                           f"See {short} Findings in a 30-Minute Demo", CLOSE_P.format(erp=name)))

SPECS.append(_spec("general/sox-access-testing-v3.md", SOX_ARTBOARD, "/resources/articles/sox-access-testing", "Article",
                   "SOX Access Testing for ERP Systems: What Testers Ask, and What Fails",
                   "What a tester asks when they test ERP user access and SoD, and what you need in hand before they ask.",
                   ("See SOX Access Testing", "SoxAccessTesting.dc.html"),
                   "See How Findings Hold Up in a 30-Minute Demo",
                   "We show you the software on test data, from a complete user list to findings a tester can trace back to the ERP."))
