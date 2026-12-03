import type { ReactElement } from "react";
import { useId } from "react";

import type { CopySection } from "../../content/copyTree";
import { SECTION_COPY, SectionCopy } from "../base/SectionCopy";
import type { PageLinks } from "../base/pageLinks";

/** A step heading as the copy file writes it: "1. Build the Entitlement List ...". */
const STEP_HEADING = /^(\d+)\.\s+(.+)$/;

/** Splits a step's number from its heading. Throws when the heading isn't numbered. */
function splitStep(heading: string): { number: string; title: string } {
  const match = STEP_HEADING.exec(heading);
  if (!match?.[1] || !match[2]) throw new Error(`Step "## ${heading}" needs a "1. " number`);
  return { number: match[1], title: match[2] };
}

/** One step: the zero-padded number, the heading, then the step's copy, stacked on phones. */
function Step({ section, links }: { section: CopySection; links: PageLinks }): ReactElement {
  const headingId = useId();
  const { number, title } = splitStep(section.heading);
  return (
    <li className="grid grid-cols-method gap-40 border-t border-border py-32 max-layout:grid-cols-1 max-layout:gap-12">
      <span aria-hidden="true" className="font-mono text-h3-wide leading-120 text-ochre-ink">
        {number.padStart(2, "0")}
      </span>
      <h2 id={headingId} className="text-h3 leading-120 font-medium tracking-tight text-plum">
        <span className="sr-only">Step {number}: </span>
        {title}
      </h2>
      <div className={`${SECTION_COPY} flex flex-col gap-16 text-17 leading-155`}>
        <SectionCopy section={section} links={links} headingId={headingId} />
      </div>
    </li>
  );
}

/**
 * How We Build Rulesets' five steps as ruled rows (canvas HowWeMap artboard): the step number in
 * mono ochre, the heading, then the copy. The number is hidden from screen readers, which hear
 * "Step 1:" before each heading instead.
 * Precondition: each section's heading starts with its number, such as "1. ".
 */
export function RulesetSteps({
  steps,
  links,
}: {
  steps: readonly CopySection[];
  links: PageLinks;
}): ReactElement {
  return (
    <section className="mx-auto max-w-content px-32 py-96 max-layout:px-20 max-layout:py-56">
      {/* role="list" keeps the list semantics in Safari, which drops them with list-style: none. */}
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles -- reason: Safari, see above */}
      <ol role="list" className="border-b border-border">
        {steps.map((section) => (
          <Step key={section.heading} section={section} links={links} />
        ))}
      </ol>
    </section>
  );
}
