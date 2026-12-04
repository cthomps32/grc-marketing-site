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
 * The company LinkedIn page doesn't exist yet (WEB-005); who-we-are-news.md says its link comes
 * off until it does. Add it to LINKS then, and this filter goes.
 */
const NOT_YET = new Set(["Follow Countersign on LinkedIn"]);

/** Where each month's Link line goes, as on the canvas WhoWeAreNews artboard. */
const LINKS: PageLinks = {
  "Read the Articles": "/resources/articles",
  "See the Release Notes": "/erp-systems/release-notes",
};

/** A section without the Link lines whose pages don't exist yet. */
const withoutMissingLinks = (section: CopySection): CopySection => ({
  ...section,
  fields: section.fields.filter(
    (field) => field.key !== "Link" || !NOT_YET.has(textOf(field.value)),
  ),
});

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
 * the close. Every word comes from who-we-are-news.md; every item is [CONFIRM] before launch.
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
        links={LINKS}
      />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
