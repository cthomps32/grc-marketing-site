import type { ReactElement } from "react";

import { CloseSection } from "../components/CloseSection";
import { HomeAuditor } from "../components/home/HomeAuditor";
import { HomeErps } from "../components/home/HomeErps";
import { HomeFinding } from "../components/home/HomeFinding";
import { HomeHero } from "../components/home/HomeHero";
import { HomeHowItWorks } from "../components/home/HomeHowItWorks";
import { HomeProblems } from "../components/home/HomeProblems";
import { HomeReport } from "../components/home/HomeReport";
import { HomeStarterPack } from "../components/home/HomeStarterPack";
import { loadCopy } from "../content/copy.server";
import { getSection } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/home";

/** Runs only in the pre-render: reads docs/messaging/pages/home.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("home") };
}

/** Title, description, canonical, and share tags from home.md's Meta section (site-stack 13). */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Home, ported from the canvas Main artboard one section at a time (content-pipeline section 4).
 * Every word comes from home.md.
 */
export default function Home({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <HomeHero hero={getSection(copy, "Hero")} />
      <HomeProblems section={getSection(copy, "The Access Control Problems We Solve")} />
      <HomeFinding section={getSection(copy, "What a Finding Looks Like")} />
      <HomeReport section={getSection(copy, "What Every Access Report Includes")} />
      <HomeHowItWorks section={getSection(copy, "How It Works")} />
      <HomeErps section={getSection(copy, "Built for Every ERP")} />
      <HomeAuditor section={getSection(copy, "Built by a Certified Internal Auditor")} />
      <HomeStarterPack
        section={getSection(copy, "20 Key Access Risks, Checked Against Your Data")}
      />
      <CloseSection section={getSection(copy, "See Your ERP's Access Risk in One Report")} />
    </>
  );
}
