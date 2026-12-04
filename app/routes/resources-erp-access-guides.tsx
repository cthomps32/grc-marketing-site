import type { ReactElement } from "react";
import { useMemo } from "react";

import { BaseHero } from "../components/base/BaseHero";
import type { PageLinks } from "../components/base/pageLinks";
import { TopicTabs } from "../components/base/TopicTabs";
import { CloseSection } from "../components/CloseSection";
import { GuidePanel } from "../components/resources/GuidePanel";
import { loadCopy } from "../content/copy.server";
import type { CopySection } from "../content/copyTree";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { ReadySystem } from "../content/systems";
import { pageOf, READY_SYSTEMS } from "../content/systems";
import type { Route } from "./+types/resources-erp-access-guides";

const PATH = "/resources/erp-access-guides";
const TOPICS_INTRO = "Pick Your ERP";
const CLOSE = "See Your ERP's Findings in a 30-Minute Demo";

/** The system a tab is about: its heading is the system's short or full name. */
function systemFor(topic: CopySection): ReadySystem {
  const system = READY_SYSTEMS.find(
    ({ name, shortName }) => topic.heading === shortName || topic.heading === name,
  );
  if (!system) throw new Error(`"## ${topic.heading}" names no Ready system`);
  return system;
}

/**
 * Where the page's links go: each tab's guide PDF (assets/access-guides, served from the root,
 * W-0139) and its ERP page, as on the canvas ResourcesAccessGuides artboard.
 */
function linksFor(topics: readonly CopySection[]): PageLinks {
  return Object.fromEntries([
    ["Get a Starter Pack", "/starter-pack"],
    ...topics.flatMap((topic) => {
      const system = systemFor(topic);
      const { code, shortName } = system;
      return [
        [
          `Download the ${topic.heading} Access Guide (PDF)`,
          `/access-guides/${code}-access-guide.pdf`,
        ],
        [`See the ${shortName} Page`, pageOf(system)],
      ];
    }),
  ]) as PageLinks;
}

/** Runs only in the pre-render: reads docs/messaging/pages/resources-erp-access-guides.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("resources-erp-access-guides") };
}

/** Title, description, canonical, and share tags from the copy file's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * ERP Access Guides (sitemap 5c), in the topic explorer layout D (W-0116) from the canvas
 * ResourcesAccessGuides artboard: one tab per Ready ERP, each with a box for its guide PDF and
 * ERP page, then its five articles under their own heading (GuidePanel). Each tab's anchor is the system's code (#netsuite and so on), so an
 * ERP page's guides link opens its own tab. Every word comes from the copy file.
 */
export default function ResourcesErpAccessGuides({
  loaderData,
}: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  // Memoized so the tabs' anchor effect runs once, not on every tab change.
  const { topics, links, anchors } = useMemo(() => {
    const between = sectionsBetween(copy, TOPICS_INTRO, "Close");
    return {
      topics: between,
      links: linksFor(between),
      anchors: between.map((topic) => systemFor(topic).code),
    };
  }, [copy]);
  return (
    <>
      <BaseHero hero={getSection(copy, "Hero")} eyebrow={menuLabelFor(PATH)} links={links} />
      <TopicTabs
        intro={getSection(copy, TOPICS_INTRO)}
        topics={topics}
        links={links}
        anchors={anchors}
        panel={(topic, headingId) => (
          <GuidePanel topic={topic} headingId={headingId} links={links} />
        )}
      />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
