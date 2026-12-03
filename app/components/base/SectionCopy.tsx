import "./SectionCopy.css";

import type { ReactElement } from "react";

import type { CopyNode, CopySection } from "../../content/copyTree";
import { getFields, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { TextLink } from "../TextLink";
import { CopyTable } from "./CopyTable";
import { linkTo, type PageLinks } from "./pageLinks";

/** On the element that holds SectionCopy, so its lists get their bullets and spacing. */
export const SECTION_COPY = "section-copy";

/**
 * A paragraph left empty once its claim tag is proven: the tag stood alone, so nothing is left to
 * show (copyTags.server.ts).
 */
const isEmptyParagraph = (block: CopyNode) =>
  typeof block !== "string" && block.tag === "p" && textOf(block.children).trim() === "";

/**
 * A section's copy in file order, tables as CopyTable, then its Link lines as text links. Shared
 * by the base and editorial layouts (W-0116); the holder sets the type and gaps.
 * Precondition: every Link label in the section is in links.
 */
export function SectionCopy({
  section,
  links,
  headingId,
}: {
  section: CopySection;
  links: PageLinks;
  /** The id of the section's heading, which names any table in it. */
  headingId: string;
}): ReactElement {
  return (
    <>
      {section.blocks.map((block, index) => {
        if (isEmptyParagraph(block)) return null;
        if (typeof block !== "string" && block.tag === "table") {
          return <CopyTable key={index} table={block} labelledBy={headingId} />;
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
    </>
  );
}
