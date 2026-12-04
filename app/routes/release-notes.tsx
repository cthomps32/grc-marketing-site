import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { EditorialRows } from "../components/base/EditorialRows";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/release-notes";

const PATH = "/erp-systems/release-notes";
const CLOSE = "See How a Release Reaches Your Reports";

/** Where the page's buttons and links go, as on the canvas ErpReleaseNotes artboard. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
};

/** Runs only in the pre-render: reads docs/messaging/pages/erp-release-notes.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("erp-release-notes") };
}

/** Title, description, canonical, and share tags from erp-release-notes.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Ruleset Release Notes (sitemap 4e), in the editorial layout E (W-0116) from the canvas
 * ErpReleaseNotes artboard: the hero, one section per ruleset release and one on what customers
 * get, each with its margin fact, then the close. A public summary only; the full notes are for
 * customers (W-0087). Every word comes from erp-release-notes.md.
 */
export default function ReleaseNotes({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={menuLabelFor(PATH)}
        links={LINKS}
        layout="editorial"
      />
      <EditorialRows sections={sectionsBetween(copy, "Hero", "Close")} links={LINKS} />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
