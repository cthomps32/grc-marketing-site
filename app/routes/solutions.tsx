import type { ReactElement } from "react";

import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { SolutionsJobs } from "../components/solutions/SolutionsJobs";
import { SplitHero } from "../components/SplitHero";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/solutions";

const loadAssemble = () => import("../graphics/assemble/scene");

/**
 * The canvas's hidden line for the graphic. Kept here, not in solutions.md, as W-0189 did for the
 * findings landscape: the copy files have no Graphic field.
 */
const ASSEMBLE_DESCRIPTION =
  "Graphic: scattered points that pull together into a neat cube-shaped lattice, then loop.";

const CLOSE = "Start with the Job in Front of You";

/** Where the page's buttons and links go (solutions.md notes, W-0122). */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "See SOX Access Testing": "/solutions/sox-access-testing",
  "See the Plans": "/pricing",
  "See the Product": "/product",
  "See IPO Readiness": "/solutions/ipo-readiness",
};

/** Each job row's anchor, from solutions.md's opening note. */
const JOB_IDS = {
  "SOX ITGC Access Testing": "sox-itgc",
  "Access Cleanup and Role Redesign": "access-cleanup",
  "Sensitive Access and Least Privilege": "sensitive-access",
  "Audit and IPO Readiness": "audit-readiness",
};

/** Runs only in the pre-render: reads docs/messaging/pages/solutions.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("solutions") };
}

/** Title, description, canonical, and share tags from solutions.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Solutions (sitemap 3a), from the canvas Solutions artboard: the split hero with Assemble
 * (W-0098), the four jobs as ruled rows, then the close. Every word comes from solutions.md.
 */
export default function Solutions({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <SplitHero
        hero={getSection(copy, "Hero")}
        links={LINKS}
        load={loadAssemble}
        description={ASSEMBLE_DESCRIPTION}
        graphicHeight="hero-h-420"
        columns="grid-cols-2"
      />
      <SolutionsJobs
        sections={sectionsBetween(copy, "Hero", "Close")}
        ids={JOB_IDS}
        links={LINKS}
      />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
