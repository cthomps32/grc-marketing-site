import "./SectionCopy.css";

import type { ReactElement } from "react";
import { Fragment } from "react";

import type { CopyNode, CopySection } from "../../content/copyTree";
import { textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { OutlineButton } from "../OutlineButton";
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
 * A section's copy in file order, tables as CopyTable, each Link line as a text link and each
 * Button line as the outline button (canvas `.obtn`), where the copy file puts it (a line with no
 * place goes last). Raspberry stays for Book a Demo in the hero and close, so a section's button is
 * always the outline style. Shared by the base and editorial layouts (W-0116); the holder sets the
 * type and gaps.
 * Precondition: every Link and Button label in the section is in links.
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
  const linksAt = (place: number) =>
    section.fields
      .filter(
        (field) =>
          (field.key === "Link" || field.key === "Button") &&
          (field.at ?? section.blocks.length) === place,
      )
      .map((field) => {
        const label = textOf(field.value);
        return field.key === "Button" ? (
          <OutlineButton key={`Button:${label}`} to={linkTo(links, label)}>
            {label}
          </OutlineButton>
        ) : (
          <TextLink
            key={`Link:${label}`}
            to={linkTo(links, label)}
            tone="paper"
            className="self-start"
          >
            {label}
          </TextLink>
        );
      });
  return (
    <>
      {section.blocks.map((block, index) => (
        <Fragment key={index}>
          {linksAt(index)}
          {isEmptyParagraph(block) ? null : typeof block !== "string" && block.tag === "table" ? (
            <CopyTable table={block} labelledBy={headingId} />
          ) : (
            <Copy nodes={[block]} />
          )}
        </Fragment>
      ))}
      {linksAt(section.blocks.length)}
    </>
  );
}
