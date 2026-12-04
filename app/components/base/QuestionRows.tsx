import type { ReactElement, ReactNode } from "react";
import { useId } from "react";

import type { CopySection } from "../../content/copyTree";
import { getField } from "../../content/copyTree";
import { Copy } from "../Copy";
import type { PageLinks } from "./pageLinks";
import { SECTION_COPY, SectionCopy } from "./SectionCopy";

/**
 * One question row: the buyer's question in large type on the left; the section's heading as a
 * small label, then its copy and links, on the right. Every other row sits on a tinted band.
 * Precondition: the section has a Question line; with no children, every Link label is in links.
 */
export function QuestionRow({
  section,
  tinted,
  links,
  headingId,
  children,
}: {
  section: CopySection;
  tinted: boolean;
  links: PageLinks;
  /** A fixed id for the label, for a row that a link jumps to or a form is named by. */
  headingId?: string;
  /** What shows under the label in place of the section's copy, such as an intro and a form. */
  children?: ReactNode;
}): ReactElement {
  const generatedId = useId();
  const labelId = headingId ?? generatedId;
  return (
    <div className={tinted ? "bg-hover" : ""}>
      {/* The label comes first in the source, so moving by headings reaches the question right
          after it; grid placement puts the question on the left, as on the canvas. */}
      <div className="mx-auto grid max-w-content grid-cols-question items-start gap-x-64 gap-y-14 px-32 py-64 max-layout:grid-cols-1 max-layout:px-20">
        <h3
          id={labelId}
          className="col-start-2 row-start-1 pt-6 text-small font-semibold text-ochre-ink max-layout:col-start-1 max-layout:row-start-2 max-layout:pt-0"
        >
          {section.heading}
        </h3>
        <p className="col-start-1 row-span-2 row-start-1 text-36 leading-118 font-medium tracking-heading text-plum max-layout:row-span-1 max-layout:mb-10 max-layout:text-h3-wide">
          <Copy nodes={getField(section, "Question")} />
        </p>
        <div
          className={`${SECTION_COPY} col-start-2 row-start-2 flex flex-col gap-14 text-17 leading-160 max-layout:col-start-1 max-layout:row-start-3`}
        >
          {children ?? <SectionCopy section={section} links={links} headingId={labelId} />}
        </div>
      </div>
    </div>
  );
}

/**
 * Layout C, questions first (W-0116), from the canvas SoxAccessTesting artboard: the intro's
 * heading, then one row per section, each opening with its question, such as what a tester asks
 * (SOX Access Testing) or what a buyer should ask a vendor (the Buyer's Guide).
 * Precondition: every row section has a Question line, and every Link and Button label is in links.
 */
export function QuestionRows({
  intro,
  rows,
  links,
  children,
}: {
  /** The section whose heading introduces the questions, such as "What Testers Ask". */
  intro: CopySection;
  rows: readonly CopySection[];
  links: PageLinks;
  /** Rows built by the page after the copy rows, such as the Trust Center's request form. */
  children?: ReactNode;
}): ReactElement {
  return (
    <section className="pb-64">
      <div className="mx-auto max-w-content px-32 pt-96 pb-24 max-layout:px-20 max-layout:pt-56">
        <h2 className="text-40 leading-120 font-medium tracking-wordmark text-plum max-layout:text-h3-wide">
          {intro.heading}
        </h2>
      </div>
      {rows.map((section, index) => (
        <QuestionRow
          key={section.heading}
          section={section}
          tinted={index % 2 === 1}
          links={links}
        />
      ))}
      {children}
    </section>
  );
}
