import "./SectionCopy.css";

import type { ReactElement } from "react";
import { Fragment } from "react";

import type { CopyNode, CopySection } from "../../content/copyTree";
import { isLinkedList, readLinkedItem, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { OutlineButton } from "../OutlineButton";
import { TextLink } from "../TextLink";
import { CopyTable } from "./CopyTable";
import { linkTo, type PageLinks } from "./pageLinks";

/**
 * A list of linked items (ERP Access Guides' articles, canvas ResourcesAccessGuides): each title
 * links to its page, its summary under it. The label is dropped: the panel already names the ERP.
 */
function LinkedItems({ list }: { list: CopyNode }): ReactElement {
  if (typeof list === "string") throw new Error("Expected a list");
  return (
    <ul className="linked-items flex flex-col gap-18">
      {list.children.map((item) => {
        const { title, href, summary } = readLinkedItem(item);
        return (
          <li key={href} className="flex flex-col gap-4">
            <TextLink to={href} tone="paper" className="self-start">
              {title}
            </TextLink>
            <span className="text-body leading-150 text-muted">
              <Copy nodes={summary} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** On the element that holds SectionCopy, so its lists get their bullets and spacing. */
export const SECTION_COPY = "section-copy";

/**
 * A paragraph left empty once its claim tag is proven: the tag stood alone, so nothing is left to
 * show (copyTags.server.ts).
 */
export const isEmptyParagraph = (block: CopyNode) =>
  typeof block !== "string" && block.tag === "p" && textOf(block.children).trim() === "";

/**
 * A layout C answer line (`How we answer: ...`, the Buyer's Guide): shown as a paragraph, with its
 * key dropped.
 */
const ANSWER = "How we answer";

/**
 * A section's copy in file order, tables as CopyTable, each Link line as a text link, each
 * Button line as the outline button (canvas `.obtn`), and each How we answer line as a paragraph,
 * where the copy file puts it (a line with no place goes last). Raspberry stays for Book a Demo in
 * the hero and close, so a section's button is always the outline style. Shared by the base and
 * editorial layouts (W-0116); the holder sets the type and gaps.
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
          (field.key === "Link" || field.key === "Button" || field.key === ANSWER) &&
          (field.at ?? section.blocks.length) === place,
      )
      .map((field, index) => {
        if (field.key === ANSWER) {
          return (
            <p key={`${ANSWER}:${String(index)}`}>
              <Copy nodes={field.value} />
            </p>
          );
        }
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
          ) : isLinkedList(block) ? (
            <LinkedItems list={block} />
          ) : (
            <Copy nodes={[block]} />
          )}
        </Fragment>
      ))}
      {linksAt(section.blocks.length)}
    </>
  );
}
