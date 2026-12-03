import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getLists, splitTitledItem } from "../../content/copyTree";
import { Copy } from "../Copy";
import { PRODUCT_BODY, PRODUCT_FRAME, PRODUCT_H2 } from "../product/productStyles";

/**
 * "Consistent Core Fields in Every Risk Report" on the surface band (canvas HowWeMap artboard): the
 * heading and intro on the left, and on the right a card listing each field beside what it holds,
 * as a definition list. The canvas's card title isn't in the copy file, so it's left out.
 * Precondition: the section has an intro paragraph and one list of `**Field:** meaning` items.
 */
export function CoreFields({ section }: { section: CopySection }): ReactElement {
  const [items, ...extra] = getLists(section);
  if (!items || extra.length > 0) {
    throw new Error(`"## ${section.heading}": expected one list of fields`);
  }
  const fields = items.map(splitTitledItem);
  return (
    <section className="bg-surface">
      <div className={PRODUCT_FRAME}>
        <div className="grid grid-cols-split items-start gap-64 max-layout:grid-cols-1 max-layout:gap-24">
          <div className="flex flex-col gap-16">
            <h2 className={PRODUCT_H2}>{section.heading}</h2>
            <p className={PRODUCT_BODY}>
              <Copy nodes={getBlock(section, "p")} />
            </p>
          </div>
          <dl className="rounded-lg border border-border bg-paper p-28 max-layout:p-20">
            {fields.map((field) => (
              <div
                key={field.title}
                className="grid grid-cols-field gap-24 border-t border-border py-16 first:border-t-0 first:pt-0 last:pb-0 max-layout:grid-cols-1 max-layout:gap-4"
              >
                <dt className="text-label text-ochre-ink">{field.title}</dt>
                <dd className="text-body leading-150">
                  <Copy nodes={field.text} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
