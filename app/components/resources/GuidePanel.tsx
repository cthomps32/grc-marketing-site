import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { splitAtSubheadings } from "../../content/copyTree";
import type { PageLinks } from "../base/pageLinks";
import { SectionCopy } from "../base/SectionCopy";

/**
 * One ERP's tab on ERP Access Guides (sitemap 5c, Connor's ask 2026-12-04): a box holding the ERP's
 * name, its access line, its guide PDF and its ERP page, then, set apart, the "### <ERP> Articles"
 * heading over that ERP's articles in a ruled box.
 * Precondition: topic has exactly one ### part; every Link label in it is in links.
 */
export function GuidePanel({
  topic,
  headingId,
  links,
}: {
  topic: CopySection;
  /** The id of the ERP's heading: its anchor, such as "netsuite". */
  headingId: string;
  links: PageLinks;
}): ReactElement {
  const { intro, parts } = splitAtSubheadings(topic);
  const [articles] = parts;
  if (parts.length !== 1 || !articles) {
    throw new Error(`"## ${topic.heading}" needs one "### ${topic.heading} Articles" part`);
  }
  const articlesId = `${headingId}-articles`;
  return (
    <div className="flex flex-col gap-56 max-layout:gap-40">
      <div className="flex flex-col gap-16 rounded-lg border border-border bg-surface p-28 max-layout:p-20">
        <h3 id={headingId} className="text-32 leading-120 font-medium tracking-wordmark text-plum">
          {topic.heading}
        </h3>
        <SectionCopy section={intro} links={links} headingId={headingId} />
      </div>
      <div className="flex flex-col gap-20">
        <h4 id={articlesId} className="text-22 leading-130 font-medium text-plum">
          {articles.heading}
        </h4>
        <div className="flex flex-col gap-16 rounded-lg border border-border p-28 text-17 max-layout:p-20">
          <SectionCopy section={articles} links={links} headingId={articlesId} />
        </div>
      </div>
    </div>
  );
}
