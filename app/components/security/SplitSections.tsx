import type { ReactElement } from "react";
import { useId } from "react";

import type { CopySection } from "../../content/copyTree";
import { getLists, textOf } from "../../content/copyTree";
import type { PageLinks } from "../base/pageLinks";
import { SECTION_COPY, SectionCopy } from "../base/SectionCopy";
import { Copy } from "../Copy";
import { PRODUCT_BODY } from "../product/productStyles";
import { ProductSplit } from "../product/ProductSplit";

/** A list item's own words, as written in the copy file. */
const itemNodes = (item: CopySection["blocks"][number]) =>
  typeof item === "string" ? [item] : item.children;

/** One section: a list on its own as 18px ruled rows, or otherwise its copy and links. */
function SplitSection({
  section,
  surface,
  links,
  anchor,
}: {
  section: CopySection;
  surface: boolean;
  links: PageLinks;
  /** A fixed id for the heading, so another page can link to this section. */
  anchor?: string;
}): ReactElement {
  const generatedId = useId();
  const headingId = anchor ?? generatedId;
  const [items] = getLists(section);
  const listOnly = items !== undefined && section.blocks.length === 1;
  return (
    <ProductSplit heading={section.heading} headingId={headingId} surface={surface}>
      {listOnly ? (
        <ul className="border-b border-border">
          {items.map((item) => (
            <li key={textOf([item])} className="border-t border-border py-18 text-18 leading-150">
              <Copy nodes={itemNodes(item)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className={`${SECTION_COPY} flex flex-col items-start gap-16 ${PRODUCT_BODY}`}>
          <SectionCopy section={section} links={links} headingId={headingId} />
        </div>
      )}
    </ProductSplit>
  );
}

/**
 * Sections as 5:7 rows, the heading beside its copy, on alternating paper and surface bands
 * (canvas Security and Pricing artboards). A section that is only a list shows it as ruled rows;
 * any other section shows its copy and Link lines.
 * Precondition: every Link label in the sections is in links.
 */
export function SplitSections({
  sections,
  links,
  anchors = {},
}: {
  sections: readonly CopySection[];
  links: PageLinks;
  /** Fixed heading ids by section heading, for sections other pages link to. */
  anchors?: Readonly<Record<string, string>>;
}): ReactElement {
  return (
    <>
      {sections.map((section, index) => (
        <SplitSection
          key={section.heading}
          section={section}
          surface={index % 2 === 1}
          links={links}
          anchor={anchors[section.heading]}
        />
      ))}
    </>
  );
}
