import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import type { CopyNode } from "../../content/copyTree";
import {
  getFields,
  isLinkedList,
  readDatedItem,
  readLinkedItem,
  textOf,
} from "../../content/copyTree";
import { linkTo, type PageLinks } from "../base/pageLinks";
import { isEmptyParagraph } from "../base/SectionCopy";
import { Copy } from "../Copy";
import { TextLink } from "../TextLink";

/**
 * A list item as one row's parts: an article's linked title (canvas ResourcesArticles), or a dated
 * item's plain title (canvas WhoWeAreNews), each with its mono label and summary.
 */
function readRow(item: CopyNode, linked: boolean) {
  if (linked) {
    const { title, label, href, summary } = readLinkedItem(item);
    return {
      key: href,
      label,
      summary,
      title: (
        <TextLink to={href} tone="paper">
          {title}
        </TextLink>
      ),
    };
  }
  const { title, label, summary } = readDatedItem(item);
  return {
    key: title,
    label,
    summary,
    title: <span className="font-medium text-plum">{title}</span>,
  };
}

/**
 * One topic of a simple list page (W-0116, canvas ResourcesArticles and WhoWeAreNews artboards): its
 * heading, its intro, then each item as a ruled row, its label in mono beside the title and its
 * summary, then any Link lines as text links.
 * Precondition: every list item is written `**Title** (Label, `/route`): summary` or, on a page
 * whose items have no page of their own, `**Title** (Label): summary`; every Link label is in links.
 */
function ArticleTopic({
  section,
  links,
}: {
  section: CopySection;
  links: PageLinks;
}): ReactElement {
  return (
    <div className="flex flex-col items-start gap-12">
      <h2 className="text-32 leading-120 font-medium tracking-tight text-plum max-layout:text-h3-wide">
        {section.heading}
      </h2>
      {section.blocks.map((block, index) =>
        typeof block !== "string" && block.tag === "ul" ? (
          <ul key={index} className="w-full border-b border-border-soft">
            {block.children.map((child) => {
              const { key, label, title, summary } = readRow(child, isLinkedList(block));
              return (
                <li
                  key={key}
                  className="grid grid-cols-article gap-32 border-t border-border-soft py-20 max-layout:grid-cols-1 max-layout:gap-6"
                >
                  <span className="pt-4 font-mono text-label font-normal text-ochre-ink">
                    {label}
                  </span>
                  <div className="flex flex-col gap-6">
                    <span className="text-20 leading-130">{title}</span>
                    <span className="text-body leading-150 text-muted">
                      <Copy nodes={summary} />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : isEmptyParagraph(block) ? null : (
          // The intro, and a claim tag's paragraph until the claim is proven (then empty, skipped).
          <p key={index} className="mb-8 max-w-sub-wide text-17 leading-160 text-muted">
            <Copy nodes={typeof block === "string" ? [block] : block.children} />
          </p>
        ),
      )}
      {getFields(section, "Link").map((value) => {
        const label = textOf(value);
        return (
          <TextLink key={label} to={linkTo(links, label)} tone="paper">
            {label}
          </TextLink>
        );
      })}
    </div>
  );
}

/**
 * The simple list layout's body (W-0116): every topic between the hero and the close, 72px apart.
 * Precondition: sections is not empty.
 */
export function ArticleList({
  sections,
  links = {},
}: {
  sections: readonly CopySection[];
  /** Where each topic's Link lines go, such as News's "See the Release Notes". */
  links?: PageLinks;
}): ReactElement {
  return (
    <section className="mx-auto flex max-w-content flex-col gap-72 px-32 pt-96 pb-104 max-layout:gap-48 max-layout:px-20 max-layout:py-56">
      {sections.map((section) => (
        <ArticleTopic key={section.heading} section={section} links={links} />
      ))}
    </section>
  );
}
