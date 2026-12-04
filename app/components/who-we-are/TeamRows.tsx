import type { ReactElement } from "react";
import { useId } from "react";

import type { CopySection } from "../../content/copyTree";
import { splitAtSubheadings } from "../../content/copyTree";
import type { PageLinks } from "../base/pageLinks";
import { SECTION_COPY, SectionCopy } from "../base/SectionCopy";
import { PRODUCT_FRAME, PRODUCT_H2 } from "../product/productStyles";

/**
 * Splits a team heading, "Connor Thompson, Head of Product and GRC Solutions", at its first comma
 * into the name and the title. Throws when there is no title, so a typo fails the build.
 */
export function splitPerson(heading: string): { name: string; title: string } {
  const comma = heading.indexOf(", ");
  if (comma <= 0) throw new Error(`"### ${heading}": expected "Name, Title"`);
  return { name: heading.slice(0, comma), title: heading.slice(comma + 2) };
}

/**
 * The photo's path under assets/team/ (who-we-are.md notes): the name, lower case, hyphenated, as
 * the WebP that `npm run images` makes from Connor's PNG (site-stack 12).
 */
export const photoFor = (name: string) => `/team/${name.toLowerCase().replaceAll(" ", "-")}.webp`;

/** One person: the photo, the name and title, then the background and the LinkedIn link. */
function PersonRow({ part, links }: { part: CopySection; links: PageLinks }): ReactElement {
  const headingId = useId();
  const { name, title } = splitPerson(part.heading);
  return (
    <article
      aria-labelledby={headingId}
      className="grid grid-cols-team items-start gap-40 border-t border-border py-32 max-layout:grid-cols-1 max-layout:gap-16"
    >
      {/*
        A real photo Connor supplied (W-0096). Its alt is empty: the name is the heading right
        beside it, so a name in the alt would be read twice (WAI images tutorial, redundant images;
        standards 3.13; Connor, question 22).
      */}
      <img
        src={photoFor(name)}
        alt=""
        width={160}
        height={160}
        loading="lazy"
        className="size-photo-160 rounded-lg object-cover"
      />
      <div className="flex flex-col gap-6">
        <h3 id={headingId} className="text-h3 leading-120 font-medium tracking-tight text-plum">
          {name}
        </h3>
        <p className="text-15 text-muted">{title}</p>
      </div>
      <div className={`${SECTION_COPY} flex flex-col items-start gap-12 text-17 leading-155`}>
        <SectionCopy section={part} links={links} headingId={headingId} />
      </div>
    </article>
  );
}

/**
 * The Team section of the canvas WhoWeAre artboard, on the surface band: the heading, then each
 * `###` person as a ruled row, stacked on phones.
 * Precondition: the section has at least one `### Name, Title`; every Link label is in links.
 */
export function TeamRows({
  section,
  links,
}: {
  section: CopySection;
  links: PageLinks;
}): ReactElement {
  const headingId = useId();
  const { parts } = splitAtSubheadings(section);
  if (parts.length === 0) throw new Error(`"## ${section.heading}" has no ### people`);
  return (
    <section aria-labelledby={headingId} className="bg-surface">
      <div className={PRODUCT_FRAME}>
        <h2 id={headingId} className={PRODUCT_H2}>
          {section.heading}
        </h2>
        <div className="border-b border-border">
          {parts.map((part) => (
            <PersonRow key={part.heading} part={part} links={links} />
          ))}
        </div>
      </div>
    </section>
  );
}
