import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { BaseRows } from "../components/base/BaseRows";
import { NumberedPath } from "../components/base/NumberedPath";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/access-reviews";

const PATH = "/product/access-reviews";
/** The pinned intro, and the plain row after the numbered steps (layout B). */
const PATH_INTRO = "Five Steps in Every Review";
const AFTER_STEPS = "Get Ready Before Your Next Review";

/** Where the page's buttons and links go (access-reviews.md notes). */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "See the Product": "/product",
  "See the Free Tools": "/resources",
  "See the Plans": "/pricing#plans",
};

/** Runs only in the pre-render: reads docs/messaging/pages/access-reviews.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("access-reviews") };
}

/** Title, description, canonical, and share tags from access-reviews.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * User Access Reviews (sitemap 2c), in the numbered path layout B (W-0116) from the canvas
 * ProductAccessReviews artboard: the centered hero, the five steps beside their pinned intro, the
 * plain row after them, then the close. Every word comes from access-reviews.md. Until access
 * reviews are built, the hero says they're being built, release planned in the near future (C-0001, W-0296).
 */
export default function AccessReviews({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={menuLabelFor(PATH)}
        links={LINKS}
        layout="centered"
      />
      <NumberedPath
        intro={getSection(copy, PATH_INTRO)}
        steps={sectionsBetween(copy, PATH_INTRO, AFTER_STEPS)}
        links={LINKS}
      />
      <BaseRows
        sections={[getSection(copy, AFTER_STEPS), ...sectionsBetween(copy, AFTER_STEPS, "Close")]}
        links={LINKS}
        follows
      />
      <CloseSection section={getSection(copy, "See Access Reviews in a 30-Minute Demo")} />
    </>
  );
}
