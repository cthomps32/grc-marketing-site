import type { ReactElement } from "react";
import { useId } from "react";

import type { CopySection } from "../../content/copyTree";
import type { PageLinks } from "./pageLinks";
import { SECTION_COPY, SectionCopy } from "./SectionCopy";

/** A ruled row's frame and its heading, shared with rows built outside BaseRows (a form row). */
export const BASE_ROW =
  "grid grid-cols-row gap-48 border-t border-border py-40 max-layout:grid-cols-1 max-layout:gap-16";
export const BASE_ROW_H2 = "text-h3-wide leading-120 font-medium tracking-tight text-plum";

/** One row: the heading on the left, the section's copy in file order on the right, then its links. */
function BaseRow({ section, links }: { section: CopySection; links: PageLinks }): ReactElement {
  const headingId = useId();
  return (
    <div className={BASE_ROW}>
      <h2 id={headingId} className={BASE_ROW_H2}>
        {section.heading}
      </h2>
      <div className={`${SECTION_COPY} flex flex-col gap-16 text-17 leading-160`}>
        <SectionCopy section={section} links={links} headingId={headingId} />
      </div>
    </div>
  );
}

/**
 * The base layout's body (W-0116): every section between the hero and the close as a ruled row,
 * heading left and copy right, stacked on phones (canvas ProductIntegrations artboard).
 * Precondition: every Link and Button label in the sections is in links.
 */
export function BaseRows({
  sections,
  links,
  follows = false,
  leads = false,
}: {
  sections: readonly CopySection[];
  links: PageLinks;
  /** True when the rows sit right under another body section, which already gives the space above. */
  follows?: boolean;
  /** True when another body section comes right under the rows and gives the space between. */
  leads?: boolean;
}): ReactElement {
  return (
    <section
      className={`mx-auto max-w-content px-32 max-layout:px-20 ${follows ? "" : "pt-96 max-layout:pt-56"} ${leads ? "" : "pb-96 max-layout:pb-56"}`}
    >
      {/* Plain divs, not a list: each row is a headed section, and a list would only add noise. */}
      <div className="border-b border-border">
        {sections.map((section) => (
          <BaseRow key={section.heading} section={section} links={links} />
        ))}
      </div>
    </section>
  );
}
