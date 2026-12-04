import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { ArticleList } from "../components/resources/ArticleList";
import { loadCopy } from "../content/copy.server";
import type { CopySection } from "../content/copyTree";
import { getSection, sectionsBetween, textOf } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/who-we-are-news";

const PATH = "/who-we-are/news";
const CLOSE = "See What's New in a 30-Minute Demo";

/**
 * Link lines whose page doesn't exist yet: the company LinkedIn page (WEB-005). Follow Along stays
 * on the page without its link until then (Connor, question 23); add the link to LINKS when the
 * page exists, and drop this.
 */
const NOT_YET = new Set(["Follow Countersign on LinkedIn"]);

/** A section without the Link lines whose pages don't exist yet. */
const withoutMissingLinks = (section: CopySection): CopySection => ({
  ...section,
  fields: section.fields.filter(
    (field) => field.key !== "Link" || !NOT_YET.has(textOf(field.value)),
  ),
});

/** Where each month's Link line goes, as on the canvas WhoWeAreNews artboard. */
const LINKS: PageLinks = {
  "Read the Articles": "/resources/articles",
  "See the Release Notes": "/erp-systems/release-notes",
};

/** Runs only in the pre-render: reads docs/messaging/pages/who-we-are-news.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("who-we-are-news") };
}

/** Title, description, canonical, and share tags from who-we-are-news.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * News (sitemap 6a), in the simple list layout (W-0116) from the canvas WhoWeAreNews artboard: the
 * hero, each month's dated items as ruled rows, newest first, with their links, Follow Along, then
 * the close.
 * Every word comes from who-we-are-news.md, whose made-up items carry a [CONFIRM] tag, so a
 * production build stops until each is fixed or cut.
 */
export default function WhoWeAreNews({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={menuLabelFor(PATH)}
        links={LINKS}
        layout="list"
      />
      <ArticleList
        sections={sectionsBetween(copy, "Hero", "Close").map(withoutMissingLinks)}
        items="dated"
        links={LINKS}
      />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
