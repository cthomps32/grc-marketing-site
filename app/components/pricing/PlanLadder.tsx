import type { ReactElement } from "react";

import type { CopyNode, CopySection } from "../../content/copyTree";
import { splitAtSubheadings } from "../../content/copyTree";
import { Copy } from "../Copy";

/** A part's paragraphs, in file order. */
const paragraphs = (section: CopySection): CopyNode[][] =>
  section.blocks.flatMap((block) =>
    typeof block !== "string" && block.tag === "p" ? [block.children] : [],
  );

/** The price line's words that Title Case capitalizes and sentence case doesn't. */
const SMALL_WORDS = /\b(A|Year|Month)\b/g;

/**
 * Splits a plan's heading, written "Name, from $24,000 a Year", into the name and its price line.
 * The price line is body copy, so it reads in sentence case ("From $24,000 a year"); only its
 * fixed small words change case, so a name such as ERP keeps its capitals.
 */
export function splitPlanHeading(heading: string): { name: string; price: string } {
  const comma = heading.indexOf(", ");
  if (comma < 1) throw new Error(`Plan "${heading}" needs "Name, from $price" as its heading`);
  const rest = heading.slice(comma + 2).replace(SMALL_WORDS, (word) => word.toLowerCase());
  return { name: heading.slice(0, comma), price: rest.charAt(0).toUpperCase() + rest.slice(1) };
}

/**
 * The plan ladder (W-0094; never cards, bans 2 and 6), from the canvas Pricing artboard: one
 * full-width ruled row per plan, its name and price beside what it adds over the plan above, then
 * the list price note. The section's own heading is for screen readers only, as on the canvas.
 * Precondition: each plan is an h3 "Name, from $price" followed by one paragraph; any paragraphs
 * after the last plan's are the note.
 */
export function PlanLadder({ section }: { section: CopySection }): ReactElement {
  const { intro, parts } = splitAtSubheadings(section);
  // Only plans and the note show here, so any other copy would vanish: fail the build instead.
  const stray = [intro, ...parts].some((part) =>
    part.blocks.some((block) => typeof block === "string" || block.tag !== "p"),
  );
  if (intro.blocks.length > 0 || stray) {
    throw new Error(`"## ${section.heading}" may hold only plans (h3 then a paragraph) and a note`);
  }
  const last = parts.at(-1);
  const notes = last ? paragraphs(last).slice(1) : [];
  return (
    <section
      aria-labelledby="plans"
      className="mx-auto max-w-content px-32 pt-96 pb-48 max-layout:px-20 max-layout:pt-56"
    >
      <h2 id="plans" className="sr-only">
        {section.heading}
      </h2>
      {parts.map((part) => {
        const { name, price } = splitPlanHeading(part.heading);
        const [adds] = paragraphs(part);
        if (!adds) throw new Error(`Plan "${part.heading}" needs a paragraph`);
        return (
          <div
            key={part.heading}
            className="grid grid-cols-plan items-center gap-32 border-t border-border py-28 max-layout:grid-cols-1 max-layout:gap-12"
          >
            <div>
              <h3 className="text-h3-wide leading-120 font-medium tracking-tight text-plum">
                {name}
              </h3>
              <p className="mt-6 text-15 text-muted">{price}</p>
            </div>
            <p className="max-w-prose text-17 leading-155">
              <Copy nodes={adds} />
            </p>
          </div>
        );
      })}
      {notes.length > 0 && (
        <div className="flex flex-col gap-8 border-t border-border pt-16">
          {notes.map((note) => (
            <p key={JSON.stringify(note)} className="text-small text-muted">
              <Copy nodes={note} />
            </p>
          ))}
        </div>
      )}
    </section>
  );
}
