import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { BaseRows } from "../components/base/BaseRows";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { ReadySystem } from "../content/systems";
import { pageOf, READY_SYSTEMS } from "../content/systems";
import type { Route } from "./+types/erp-system";

/** The Ready system whose page this is, from the URL. Throws for any other path. */
function systemAt(pathname: string): ReadySystem {
  const system = READY_SYSTEMS.find(({ to }) => to === pathname);
  if (!system) throw new Error(`No Ready system has the page ${pathname}`);
  return system;
}

/**
 * Where the page's buttons and links go, as on the canvas Erp* artboards. The datasheets are in
 * assets/datasheets, served from the root, one per system code.
 */
function linksFor({ code, shortName }: ReadySystem): PageLinks {
  return {
    "Get a Starter Pack": "/starter-pack",
    "See the Release Notes": "/erp-systems/release-notes",
    [`Download the ${shortName} Datasheet`]: `/datasheets/${code}-datasheet.pdf`,
    "See Integrations": "/product/integrations",
    [`See the ${shortName} Guides`]: `/resources/erp-access-guides#${code}`,
  };
}

/** Runs only in the pre-render: reads the system's copy file, such as erp-netsuite.md (site-stack 5). */
export function loader({ request }: Route.LoaderArgs) {
  // The pre-render also asks for each page's data as /erp-systems/netsuite.data.
  const { code } = systemAt(new URL(request.url).pathname.replace(/\.data$/, ""));
  return { code, copy: loadCopy(`erp-${code}`) };
}

/** Title, description, canonical, and share tags from the copy file's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * One Ready ERP's page (sitemap 4a to 4d), in the base layout (W-0116, W-0125) from the canvas
 * ErpNetSuite, ErpSapConcur, ErpFusionCloud, and ErpBusinessCentral artboards, which share one
 * shape so the four compare side by side: the hero, seven ruled rows, then the close. One module
 * serves all four (app/routes.ts gives each its own id); every word comes from the system's copy
 * file.
 */
export default function ErpSystem({ loaderData }: Route.ComponentProps): ReactElement {
  const { code, copy } = loaderData;
  const system = READY_SYSTEMS.find((ready) => ready.code === code);
  if (!system) throw new Error(`"${code}" is not a Ready system`);
  const links = linksFor(system);
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={menuLabelFor(pageOf(system))}
        links={links}
      />
      <BaseRows sections={sectionsBetween(copy, "Hero", "Close")} links={links} />
      <CloseSection
        section={getSection(copy, `See ${system.shortName} Findings in a 30-Minute Demo`)}
      />
    </>
  );
}
