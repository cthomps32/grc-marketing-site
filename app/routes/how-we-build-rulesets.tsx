import type { ReactElement } from "react";

import { BaseRows } from "../components/base/BaseRows";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { CoreFields } from "../components/rulesets/CoreFields";
import { RulesetsHero } from "../components/rulesets/RulesetsHero";
import { RulesetSteps } from "../components/rulesets/RulesetSteps";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/how-we-build-rulesets";

/** The section after the five steps, and the closing section, by heading. */
const CORE_FIELDS = "Consistent Core Fields in Every Risk Report";
const CLOSE = "See the Software Run a Ruleset";

/** Where the page's links go (how-we-map.md notes). */
const LINKS: PageLinks = {
  "See the Design Partner Terms": "/pricing#design-partners",
};

/** Runs only in the pre-render: reads docs/messaging/pages/how-we-map.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("how-we-map") };
}

/** Title, description, canonical, and share tags from how-we-map.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * How We Build Rulesets (sitemap 3), from the canvas HowWeMap artboard: the split hero with the
 * business cycle clock, the five steps as numbered rows, the core fields card on the surface band,
 * the remaining sections as the base layout's ruled rows, then the close. Every word comes from
 * how-we-map.md.
 */
export default function HowWeBuildRulesets({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <RulesetsHero hero={getSection(copy, "Hero")} />
      <RulesetSteps steps={sectionsBetween(copy, "Hero", CORE_FIELDS)} links={LINKS} />
      <CoreFields section={getSection(copy, CORE_FIELDS)} />
      <BaseRows sections={sectionsBetween(copy, CORE_FIELDS, "Close")} links={LINKS} />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
