import type { ReactElement } from "react";
import { useId } from "react";

import type { CopySection } from "../../content/copyTree";
import type { PageLinks } from "./pageLinks";
import { SECTION_COPY, SectionCopy } from "./SectionCopy";

/** One step: its number in a plum circle, a line down to the next step, then its heading and copy. */
function Step({
  section,
  number,
  last,
  links,
}: {
  section: CopySection;
  number: number;
  last: boolean;
  links: PageLinks;
}): ReactElement {
  const headingId = useId();
  return (
    <li className={`relative grid grid-cols-step gap-28 ${last ? "" : "pb-48"}`}>
      {!last && (
        <span
          aria-hidden="true"
          className="absolute top-48 -bottom-8 left-24 mt-4 w-2 -translate-x-1/2 bg-border-card"
        />
      )}
      {/* The list already gives the order to screen readers, so the number is for the eye only. */}
      <span
        aria-hidden="true"
        className="flex h-48 w-48 items-center justify-center rounded-pill bg-plum font-mono text-small text-paper"
      >
        {String(number).padStart(2, "0")}
      </span>
      <div className={`${SECTION_COPY} flex flex-col gap-12 pt-8 text-17 leading-160`}>
        <h3 id={headingId} className="text-26 leading-120 font-medium tracking-wordmark text-plum">
          {section.heading}
        </h3>
        <SectionCopy section={section} links={links} headingId={headingId} />
      </div>
    </li>
  );
}

/**
 * The numbered path layout B (W-0116; canvas ProductAccessReviews artboard): the intro section's
 * heading and copy pinned on the left while its steps, numbered from 01, run down the right. Stacked,
 * and not pinned, on phones. A cut claim can remove a step; the rest renumber.
 * Precondition: every Link and Button label in the sections is in links.
 */
export function NumberedPath({
  intro,
  steps,
  links,
}: {
  intro: CopySection;
  steps: readonly CopySection[];
  links: PageLinks;
}): ReactElement {
  const introId = useId();
  return (
    <section className="mx-auto grid max-w-content grid-cols-row items-start gap-64 px-32 py-104 max-layout:grid-cols-1 max-layout:gap-24 max-layout:px-20 max-layout:py-56">
      <div className="sticky top-112 flex flex-col items-start gap-18 text-17 leading-160 text-muted max-layout:static">
        <h2
          id={introId}
          className="text-40 leading-110 font-medium tracking-wordmark text-plum max-layout:text-h3-wide max-layout:leading-115"
        >
          {intro.heading}
        </h2>
        <SectionCopy section={intro} links={links} headingId={introId} />
      </div>
      {/* role="list" because Safari drops list semantics from a list with no bullets, and the
          step numbers are hidden from screen readers on the strength of the list. */}
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles -- reason: Safari and VoiceOver, above */}
      <ol role="list" aria-labelledby={introId}>
        {steps.map((step, index) => (
          <Step
            key={step.heading}
            section={step}
            number={index + 1}
            last={index === steps.length - 1}
            links={links}
          />
        ))}
      </ol>
    </section>
  );
}
