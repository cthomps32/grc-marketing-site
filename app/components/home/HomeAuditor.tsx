import type { ReactElement } from "react";
import { Link } from "react-router";

import type { CopySection } from "../../content/copyTree";
import { getField, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";

const TEAM_PATH = "/who-we-are";

/**
 * Home's "Built by a Certified Internal Auditor": a short block under a rule, the paragraphs from
 * home.md and the link to the team page.
 */
export function HomeAuditor({ section }: { section: CopySection }): ReactElement {
  return (
    <section className="mx-auto max-w-content px-32 pt-48 pb-96 max-layout:px-20 max-layout:pt-24 max-layout:pb-56">
      <div className="flex max-w-intro flex-col gap-12 border-t border-border pt-48 max-layout:pt-24">
        <h2 className="text-h3-wide leading-120 font-medium tracking-tight text-plum">
          {section.heading}
        </h2>
        {section.blocks.map((block, index) =>
          typeof block !== "string" && block.tag === "p" ? (
            // Paragraphs keep file order and never reorder, so the index is a stable key.
            <p key={index} className="text-body leading-155">
              <Copy nodes={block.children} />
            </p>
          ) : null,
        )}
        <Link
          to={TEAM_PATH}
          prefetch="intent"
          className="self-start font-medium text-plum underline underline-offset-3"
        >
          {textOf(getField(section, "Link"))}
        </Link>
      </div>
    </section>
  );
}
