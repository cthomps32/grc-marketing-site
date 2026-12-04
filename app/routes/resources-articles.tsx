import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { ArticleList } from "../components/resources/ArticleList";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/resources-articles";

const PATH = "/resources/articles";
const CLOSE = "See These Risks in Your Own Reports";

/** Where the hero's text link goes, as on the canvas ResourcesArticles artboard. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
};

/** Runs only in the pre-render: reads docs/messaging/pages/resources-articles.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("resources-articles") };
}

/** Title, description, canonical, and share tags from resources-articles.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Articles (sitemap 5b), in the simple list layout (W-0116) from the canvas ResourcesArticles
 * artboard: the hero with its byline, each topic's articles as ruled rows linking to their pages
 * (5e), then the close. Every word comes from resources-articles.md.
 */
export default function ResourcesArticles({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={menuLabelFor(PATH)}
        links={LINKS}
        layout="list"
      />
      <ArticleList sections={sectionsBetween(copy, "Hero", "Close")} />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
