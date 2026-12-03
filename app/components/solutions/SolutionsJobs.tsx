import type { ReactElement } from "react";
import { useId } from "react";

import type { CopySection } from "../../content/copyTree";
import { Copy } from "../Copy";
import type { PageLinks } from "../base/pageLinks";
import { SECTION_COPY, SectionCopy } from "../base/SectionCopy";

/**
 * A section without its first block, the audience line, which the row shows under the heading.
 * Link lines keep their place among the remaining blocks.
 */
function withoutAudience(section: CopySection): CopySection {
  return {
    ...section,
    blocks: section.blocks.slice(1),
    fields: section.fields.map((field) =>
      field.at === undefined ? field : { ...field, at: Math.max(0, field.at - 1) },
    ),
  };
}

/** One job: heading and audience on the left, what we do and its proof link on the right. */
function JobRow({
  section,
  id,
  links,
}: {
  section: CopySection;
  id: string;
  links: PageLinks;
}): ReactElement {
  const headingId = useId();
  const [audience] = section.blocks;
  if (audience === undefined) throw new Error(`"## ${section.heading}" has no audience line`);
  return (
    <div
      id={id}
      className="grid grid-cols-split gap-64 border-t border-border py-48 max-layout:grid-cols-1 max-layout:gap-24"
    >
      <div className="flex flex-col gap-12">
        <h2
          id={headingId}
          className="text-40 leading-110 font-medium tracking-display text-plum max-layout:text-h3-wide max-layout:leading-115"
        >
          {section.heading}
        </h2>
        <div className="text-body leading-150 font-medium text-ochre-ink">
          <Copy nodes={[audience]} />
        </div>
      </div>
      <div className={`${SECTION_COPY} flex flex-col gap-16 text-17 leading-155`}>
        <SectionCopy section={withoutAudience(section)} links={links} headingId={headingId} />
      </div>
    </div>
  );
}

/**
 * Solutions' four jobs as full-width ruled rows, never cards (ban 2), from the canvas Solutions
 * artboard. Each row has the anchor id solutions.md names, such as #sox-itgc, so other pages can
 * link to one job; the menu itself links one page per item (W-0120).
 * Precondition: every section's first block is its audience line, every heading is in ids, and
 * every Link label is in links.
 */
export function SolutionsJobs({
  sections,
  ids,
  links,
}: {
  sections: readonly CopySection[];
  /** The anchor id for each row, by heading. */
  ids: Readonly<Record<string, string>>;
  links: PageLinks;
}): ReactElement {
  return (
    <section className="mx-auto max-w-content px-32 py-96 max-layout:px-20 max-layout:py-56">
      {/* Plain divs, not a list: each row is a headed section, as in the base layout. */}
      <div className="border-b border-border">
        {sections.map((section) => {
          const id = ids[section.heading];
          if (id === undefined) throw new Error(`No anchor id for "## ${section.heading}"`);
          return <JobRow key={section.heading} section={section} id={id} links={links} />;
        })}
      </div>
    </section>
  );
}
