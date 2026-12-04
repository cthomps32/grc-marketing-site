import type { ReactElement, ReactNode } from "react";
import { useId } from "react";

import type { CopyNode, CopySection } from "../../content/copyTree";
import { getFields } from "../../content/copyTree";
import { Copy } from "../Copy";
import type { PageLinks } from "./pageLinks";
import { SECTION_COPY, SectionCopy } from "./SectionCopy";

/** A field's single value, or undefined when the section has none. */
function optionalField(section: CopySection, key: string): CopyNode[] | undefined {
  const values = getFields(section, key);
  if (values.length > 1)
    throw new Error(`"## ${section.heading}" has more than one "${key}:" line`);
  return values[0];
}

/**
 * One section: its heading and copy in the wide column, its margin fact (if any) beside it with an
 * ochre rule, then its pulled line (if any) across the page, as on the canvas. A section with no
 * heading (an article's opening, sitemap 5e) shows its copy alone.
 */
function EditorialSection({
  section,
  links,
}: {
  section: CopySection;
  links: PageLinks;
}): ReactElement {
  const headingId = useId();
  const marginFact = optionalField(section, "Margin fact");
  const pulledLine = optionalField(section, "Pulled line");
  return (
    <>
      <div className="grid grid-cols-editorial items-start gap-56 max-layout:grid-cols-1 max-layout:gap-24">
        <div className={`${SECTION_COPY} flex flex-col gap-14 text-19 leading-165`}>
          {section.heading !== "" && (
            <h2
              id={headingId}
              className="text-32 leading-120 font-medium tracking-wordmark text-plum"
            >
              {section.heading}
            </h2>
          )}
          <SectionCopy section={section} links={links} headingId={headingId} />
        </div>
        {/* A div, not an aside: an aside inside main is a landmark per section, which is noise. */}
        {marginFact && (
          <div className="mt-8 border-l-2 border-ochre py-4 pl-18 max-layout:mt-0">
            <p className="text-small leading-155 text-muted">
              <Copy nodes={marginFact} />
            </p>
          </div>
        )}
      </div>
      {pulledLine && (
        <p className="my-8 max-w-hero text-44 leading-115 font-medium tracking-pull text-plum max-layout:text-32 max-layout:leading-112">
          <Copy nodes={pulledLine} />
        </p>
      )}
    </>
  );
}

/**
 * The editorial layout's body (W-0116, layout E; canvas ProductRunRecord artboard): every section
 * between the hero and the close, each with its margin fact beside it and any pulled line after it.
 * Precondition: every Link and Button label in the sections is in links; a section has at most
 * one margin fact and one pulled line; at most one section has no heading.
 * Postcondition: after, if given, closes the body (an article's link to its other guides).
 */
export function EditorialRows({
  sections,
  links,
  after,
}: {
  sections: readonly CopySection[];
  links: PageLinks;
  after?: ReactNode;
}): ReactElement {
  return (
    <section className="mx-auto flex max-w-content flex-col gap-64 px-32 pt-104 pb-112 max-layout:gap-24 max-layout:px-20 max-layout:py-56">
      {sections.map((section) => (
        <EditorialSection key={section.heading} section={section} links={links} />
      ))}
      {after}
    </section>
  );
}
