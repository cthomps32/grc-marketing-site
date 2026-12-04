import type { ReactElement } from "react";
import { useId } from "react";

import type { CopySection } from "../../content/copyTree";
import { splitAtSubheadings, splitTitledItem } from "../../content/copyTree";
import type { PageLinks } from "../base/pageLinks";
import { SECTION_COPY, SectionCopy } from "../base/SectionCopy";
import { Copy } from "../Copy";
import { PRODUCT_BODY, PRODUCT_H2 } from "../product/productStyles";

/**
 * A heading beside its copy in the canvas's 5:7 split, stacked on phones: the Starter Pack and How
 * We Build Rulesets rows of the canvas Resources artboard.
 * Precondition: every Link and Button label in the section is in links.
 */
export function SplitRow({
  section,
  links,
  id,
}: {
  section: CopySection;
  links: PageLinks;
  /** The anchor other pages link to, such as "starter-packs". */
  id: string;
}): ReactElement {
  const headingId = useId();
  return (
    <div
      id={id}
      className="grid grid-cols-split items-start gap-64 max-layout:grid-cols-1 max-layout:gap-16"
    >
      <h2 id={headingId} className={PRODUCT_H2}>
        {section.heading}
      </h2>
      <div className={`${SECTION_COPY} flex flex-col items-start gap-20 ${PRODUCT_BODY}`}>
        <SectionCopy section={section} links={links} headingId={headingId} />
      </div>
    </div>
  );
}

/**
 * A section's heading and intro, then each `###` part as a ruled row, its heading beside its copy
 * and links: the extras and Learn sections of the canvas Resources artboard.
 * Precondition: the section has at least one h3; every Link and Button label in it is in links.
 */
export function SubheadedRows({
  section,
  links,
  id,
}: {
  section: CopySection;
  links: PageLinks;
  /** The anchor other pages link to, such as "extras". */
  id: string;
}): ReactElement {
  const headingId = useId();
  const { intro, parts } = splitAtSubheadings(section);
  if (parts.length === 0) throw new Error(`"## ${section.heading}" has no ### parts`);
  return (
    <div id={id} className="flex flex-col gap-40 max-layout:gap-24">
      <div className={`${SECTION_COPY} flex flex-col gap-16`}>
        <h2 id={headingId} className={PRODUCT_H2}>
          {section.heading}
        </h2>
        <div className={`flex flex-col gap-16 text-muted ${PRODUCT_BODY}`}>
          <SectionCopy section={intro} links={links} headingId={headingId} />
        </div>
      </div>
      <div className="border-b border-border">
        {parts.map((part) => (
          <SubheadedRow key={part.heading} part={part} links={links} />
        ))}
      </div>
    </div>
  );
}

function SubheadedRow({ part, links }: { part: CopySection; links: PageLinks }): ReactElement {
  const headingId = useId();
  return (
    <div className="grid grid-cols-topic gap-40 border-t border-border py-24 max-layout:grid-cols-1 max-layout:gap-10">
      <h3 id={headingId} className="text-h3 leading-120 font-medium tracking-tight text-plum">
        {part.heading}
      </h3>
      <div className={`${SECTION_COPY} flex flex-col items-start gap-10 ${PRODUCT_BODY}`}>
        <SectionCopy section={part} links={links} headingId={headingId} />
      </div>
    </div>
  );
}

/**
 * The glossary as a description list (the copy file's note), so screen readers read each term with
 * its meaning: two columns of ruled terms, one on phones (canvas Resources artboard).
 * Precondition: every block is a `**Term:** meaning` paragraph.
 */
export function Glossary({ section, id }: { section: CopySection; id: string }): ReactElement {
  const terms = section.blocks.map(splitTitledItem);
  return (
    <div className="flex flex-col gap-40 max-layout:gap-24">
      <h2 id={id} className={PRODUCT_H2}>
        {section.heading}
      </h2>
      <dl className="grid grid-cols-2 gap-x-64 max-layout:grid-cols-1">
        {terms.map(({ title, text }) => (
          <div key={title} className="border-t border-border py-18">
            <dt className="text-17 font-medium text-plum">{title}</dt>
            <dd className="mt-6 text-body leading-155">
              <Copy nodes={text} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
