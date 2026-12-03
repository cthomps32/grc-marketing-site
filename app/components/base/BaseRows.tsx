import "./BaseRows.css";

import type { ReactElement } from "react";

import type { CopyNode, CopySection } from "../../content/copyTree";
import { getFields, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { TextLink } from "../TextLink";
import { CopyTable } from "./CopyTable";
import { linkTo, type PageLinks } from "./pageLinks";

/**
 * A paragraph left empty once its claim tag is proven: the tag stood alone, so nothing is left to
 * show (copyTags.server.ts).
 */
const isEmptyParagraph = (block: CopyNode) =>
  typeof block !== "string" && block.tag === "p" && textOf(block.children).trim() === "";

/** One row: the heading on the left, the section's copy in file order on the right, then its links. */
function BaseRow({ section, links }: { section: CopySection; links: PageLinks }): ReactElement {
  return (
    <li className="grid grid-cols-row gap-48 border-t border-border py-40 max-layout:grid-cols-1 max-layout:gap-16">
      <h2 className="text-h3-wide leading-120 font-medium tracking-tight text-plum">
        {section.heading}
      </h2>
      <div className="base-row-body flex flex-col gap-16 text-17 leading-160">
        {section.blocks.map((block, index) => {
          if (isEmptyParagraph(block)) return null;
          if (typeof block !== "string" && block.tag === "table") {
            return <CopyTable key={index} table={block} />;
          }
          return <Copy key={index} nodes={[block]} />;
        })}
        {getFields(section, "Link")
          .map(textOf)
          .map((label) => (
            <TextLink key={label} to={linkTo(links, label)} tone="paper" className="self-start">
              {label}
            </TextLink>
          ))}
      </div>
    </li>
  );
}

/**
 * The base layout's body (W-0116): every section between the hero and the close as a ruled row,
 * heading left and copy right, stacked on phones (canvas ProductIntegrations artboard).
 * Precondition: every Link label in the sections is in links.
 */
export function BaseRows({
  sections,
  links,
}: {
  sections: readonly CopySection[];
  links: PageLinks;
}): ReactElement {
  return (
    <section className="mx-auto max-w-content px-32 py-96 max-layout:px-20 max-layout:py-56">
      <ul className="border-b border-border">
        {sections.map((section) => (
          <BaseRow key={section.heading} section={section} links={links} />
        ))}
      </ul>
    </section>
  );
}
