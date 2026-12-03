import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { BaseRows } from "../components/base/BaseRows";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { linkLabelFor, menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/sox-compliance";

const PATH = "/solutions/sox-compliance";
const CLOSE = "Talk Through Your SOX Access Controls";

/** Where the page's buttons and links go, as on the canvas TeamSoxCompliance artboard. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "See the Plans": "/pricing",
  "See User Access Reviews": "/product/access-reviews",
};

/** Runs only in the pre-render: reads docs/messaging/pages/team-sox-compliance.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("team-sox-compliance") };
}

/** Title, description, canonical, and share tags from team-sox-compliance.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * SOX and Compliance (sitemap 3e), in the base layout (W-0116) from the canvas TeamSoxCompliance
 * artboard: the hero with the team label, the five sections as ruled rows, then the close. Every
 * word comes from team-sox-compliance.md.
 */
export default function SoxCompliance({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={`${menuLabelFor(PATH)} for ${linkLabelFor(PATH)}`}
        links={LINKS}
      />
      <BaseRows sections={sectionsBetween(copy, "Hero", "Close")} links={LINKS} />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
