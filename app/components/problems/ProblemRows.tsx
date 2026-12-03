import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { getField, splitTitledItem, textOf } from "../../content/copyTree";
import { linkTo, type PageLinks } from "../base/pageLinks";
import { Copy } from "../Copy";
import { TextLink } from "../TextLink";

/** One problem: its name on the left; "The problem", "How we solve it", and a link on the right. */
function ProblemRow({ section, links }: { section: CopySection; links: PageLinks }): ReactElement {
  const parts = section.blocks.map(splitTitledItem);
  const label = textOf(getField(section, "Link"));
  return (
    <li className="grid grid-cols-row gap-48 border-t border-border py-36 max-layout:grid-cols-1 max-layout:gap-16">
      <h2 className="text-26 leading-120 font-medium tracking-row text-plum">{section.heading}</h2>
      <div className="flex flex-col gap-18">
        {parts.map((part) => (
          <div key={part.title}>
            <p className="mb-6 text-label font-medium text-ochre-ink">{part.title}</p>
            <p className="text-17 leading-160">
              <Copy nodes={part.text} />
            </p>
          </div>
        ))}
        <TextLink to={linkTo(links, label)} tone="paper" className="self-start">
          {label}
        </TextLink>
      </div>
    </li>
  );
}

/**
 * The Problems page's rows (W-0103), from the canvas Problems artboard: full-width rows stacked as
 * a list, never a card grid (ban 2), each the problem as its heading, then its two labeled parts
 * and one link.
 * Precondition: every section's blocks are paragraphs starting with a bold label, such as
 * "**The problem:**", and each section has one Link line whose label is in links.
 */
export function ProblemRows({
  sections,
  links,
}: {
  sections: readonly CopySection[];
  links: PageLinks;
}): ReactElement {
  return (
    <section className="mx-auto max-w-content px-32 py-96 max-layout:px-20 max-layout:py-56">
      {/* role="list" because Safari drops list semantics from a list with no bullets. */}
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles -- reason: Safari and VoiceOver, above */}
      <ul role="list" className="border-b border-border">
        {sections.map((section) => (
          <ProblemRow key={section.heading} section={section} links={links} />
        ))}
      </ul>
    </section>
  );
}
