import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { NumberedPath } from "../components/base/NumberedPath";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { linkLabelFor, menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/finance-systems";

const PATH = "/solutions/finance-systems";
/** The pinned intro (layout B); every section after it, up to the close, is a numbered step. */
const PATH_INTRO = "From Finding to a Cleaner Role";
const CLOSE = "Talk Through Your Role Cleanup";

/** Where the page's buttons and links go, as on the canvas TeamFinanceSystems artboard. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  // The Solutions job row of the same name (solutions.md gives each row an id).
  "See Access Cleanup and Role Redesign": "/solutions#access-cleanup",
  "See the Plans": "/pricing",
};

/** Runs only in the pre-render: reads docs/messaging/pages/team-finance-systems.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("team-finance-systems") };
}

/** Title, description, canonical, and share tags from team-finance-systems.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * ERP and Finance Systems Teams (sitemap 3g), in the numbered path layout B (W-0116) from the
 * canvas TeamFinanceSystems artboard: the centered hero with the team label, the intro pinned
 * beside its five numbered steps, then the close. Every word comes from team-finance-systems.md.
 */
export default function FinanceSystems({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={`${menuLabelFor(PATH)} for ${linkLabelFor(PATH)}`}
        links={LINKS}
        layout="centered"
      />
      <NumberedPath
        intro={getSection(copy, PATH_INTRO)}
        steps={sectionsBetween(copy, PATH_INTRO, "Close")}
        links={LINKS}
      />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
