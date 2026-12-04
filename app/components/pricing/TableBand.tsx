import type { ReactElement } from "react";
import { useId } from "react";

import type { CopySection } from "../../content/copyTree";
import { Copy } from "../Copy";
import { CopyTable } from "../base/CopyTable";

/**
 * A section whose copy is one table, from the canvas Pricing artboard (Compare Plans, Add-Ons):
 * the heading, the table in a white box (cards on phones, from CopyTable), then any paragraphs
 * after it. Paper or surface band.
 * Precondition: the section holds one table and, after it, only paragraphs.
 */
export function TableBand({
  section,
  id,
  surface = false,
}: {
  section: CopySection;
  /** The section's id, kept for in-page links (#compare, #add-ons). */
  id: string;
  surface?: boolean;
}): ReactElement {
  const headingId = useId();
  const table = section.blocks.find((block) => typeof block !== "string" && block.tag === "table");
  if (table === undefined || typeof table === "string") {
    throw new Error(`"## ${section.heading}" needs a table`);
  }
  const after = section.blocks
    .slice(section.blocks.indexOf(table) + 1)
    .flatMap((block) => (typeof block !== "string" && block.tag === "p" ? [block.children] : []));
  return (
    <section id={id} aria-labelledby={headingId} className={surface ? "bg-surface" : ""}>
      <div className="mx-auto flex max-w-content flex-col gap-28 px-32 py-96 max-layout:px-20 max-layout:py-56">
        <h2 id={headingId} className="text-40 leading-110 font-medium tracking-heading text-plum">
          {section.heading}
        </h2>
        <div className="overflow-x-auto rounded-md border border-border bg-white px-8 max-layout:border-0 max-layout:bg-transparent max-layout:px-0">
          <CopyTable table={table} labelledBy={headingId} />
        </div>
        {after.map((paragraph) => (
          <p key={JSON.stringify(paragraph)} className="max-w-prose text-17 leading-155">
            <Copy nodes={paragraph} />
          </p>
        ))}
      </div>
    </section>
  );
}
