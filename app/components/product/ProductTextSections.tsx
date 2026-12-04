import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getField, getLists, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { TextLink } from "../TextLink";
import { PRODUCT_BODY, PRODUCT_FRAME, PRODUCT_H2, PRODUCT_H3 } from "./productStyles";
import { ProductSplit } from "./ProductSplit";

const ERP_SYSTEMS_PATH = "/erp-systems";
const DESIGN_PARTNER_TERMS_PATH = "/pricing#design-partners";

/** A list item's own words, bold title included, as written in the copy file. */
const itemNodes = (item: CopySection["blocks"][number]) =>
  typeof item === "string" ? [item] : item.children;

/** "User Access Reviews": one paragraph, on the pink band. Leaves the page if its claim is cut. */
export function ProductAccessReviews({ section }: { section: CopySection }): ReactElement {
  return (
    <ProductSplit heading={section.heading} surface>
      <p className={PRODUCT_BODY}>
        <Copy nodes={getBlock(section, "p")} />
      </p>
    </ProductSplit>
  );
}

/**
 * A heading over its list as ruled rows: Product's "Every Ruleset Comes With" and Who We Are's
 * "How We Work".
 * Precondition: the section has one list.
 */
export function RuledListSection({ section }: { section: CopySection }): ReactElement {
  const [items] = getLists(section);
  if (!items) throw new Error(`"## ${section.heading}": expected a list`);
  return (
    <section>
      <div className={PRODUCT_FRAME}>
        <h2 className={PRODUCT_H2}>{section.heading}</h2>
        <ul>
          {items.map((item) => (
            <li key={textOf([item])} className="border-t border-border py-20 text-19 leading-150">
              <Copy nodes={itemNodes(item)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * "How Your Data Gets In": the API and upload options with their bold names, the any-ERP line, and
 * the link to ERP Systems, on the pink band.
 * Precondition: the section has the two-option list, one paragraph, and a Link line.
 */
export function ProductDataIn({ section }: { section: CopySection }): ReactElement {
  const [options] = getLists(section);
  if (!options) throw new Error("product.md How Your Data Gets In: expected the options list");
  return (
    <ProductSplit heading={section.heading} surface>
      <ul className="flex flex-col gap-16">
        {options.map((option) => (
          <li key={textOf([option])} className={PRODUCT_BODY}>
            <Copy nodes={itemNodes(option)} />
          </li>
        ))}
      </ul>
      <p className={PRODUCT_BODY}>
        <Copy nodes={getBlock(section, "p")} />
      </p>
      <TextLink to={ERP_SYSTEMS_PATH} tone="paper" className="self-start">
        {textOf(getField(section, "Link"))}
      </TextLink>
    </ProductSplit>
  );
}

/**
 * "What the Software Doesn't Do", with the design partner offer under it as a sub-heading, as on
 * the canvas.
 * Precondition: each section has one paragraph; the offer has a Link line.
 */
export function ProductLimits({
  limits,
  partner,
}: {
  limits: CopySection;
  partner: CopySection;
}): ReactElement {
  return (
    <ProductSplit heading={limits.heading}>
      <p className={PRODUCT_BODY}>
        <Copy nodes={getBlock(limits, "p")} />
      </p>
      <h3 className={PRODUCT_H3}>{partner.heading}</h3>
      <p className={PRODUCT_BODY}>
        <Copy nodes={getBlock(partner, "p")} />
      </p>
      <TextLink to={DESIGN_PARTNER_TERMS_PATH} tone="paper" className="self-start">
        {textOf(getField(partner, "Link"))}
      </TextLink>
    </ProductSplit>
  );
}
