import type { ReactElement } from "react";
import { useId } from "react";

import type { CopySection } from "../../content/copyTree";
import { getLists, textOf } from "../../content/copyTree";
import { SECTION_COPY, SectionCopy } from "../base/SectionCopy";
import { Copy } from "../Copy";
import { PRODUCT_FRAME, PRODUCT_H2 } from "../product/productStyles";

/** A list item's own words, as written in the copy file. */
const itemNodes = (item: CopySection["blocks"][number]) =>
  typeof item === "string" ? [item] : item.children;

/**
 * One boxed note beside the steps: its heading and copy on the paper box (canvas StarterPack). An
 * h2 at the smaller size, since each note is its own section, not part of How It Works (WCAG 1.3.1).
 */
function PackNote({ section }: { section: CopySection }): ReactElement {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-10 rounded-lg border border-border bg-paper p-24"
    >
      <h2 id={headingId} className="text-h3 font-medium tracking-tight text-plum">
        {section.heading}
      </h2>
      <div className={`${SECTION_COPY} flex flex-col gap-10 text-body leading-155`}>
        <SectionCopy section={section} links={{}} headingId={headingId} />
      </div>
    </section>
  );
}

/**
 * Starter Pack's body above the form, from the canvas StarterPack artboard: How It Works as ruled,
 * numbered steps beside the notes (The 20 Key Risks, Your Data) at 7:5, stacked on phones.
 * Precondition: steps is one ordered list.
 */
export function PackIntro({
  steps,
  notes,
}: {
  steps: CopySection;
  notes: readonly CopySection[];
}): ReactElement {
  const headingId = useId();
  const [items] = getLists(steps);
  if (!items) throw new Error(`"## ${steps.heading}" needs its numbered list`);
  return (
    <div className={PRODUCT_FRAME}>
      <div className="grid grid-cols-report items-start gap-64 max-layout:grid-cols-1 max-layout:gap-40">
        <section aria-labelledby={headingId} className="flex flex-col gap-20">
          <h2 id={headingId} className={PRODUCT_H2}>
            {steps.heading}
          </h2>
          <ol className="border-b border-border">
            {items.map((item, index) => (
              <li
                key={textOf([item])}
                className="flex gap-16 border-t border-border py-14 text-17 leading-150"
              >
                <span aria-hidden="true" className="font-mono text-ochre-ink">
                  {index + 1}
                </span>
                <span>
                  <Copy nodes={itemNodes(item)} />
                </span>
              </li>
            ))}
          </ol>
        </section>
        <div className="flex flex-col gap-20">
          {notes.map((note) => (
            <PackNote key={note.heading} section={note} />
          ))}
        </div>
      </div>
    </div>
  );
}
