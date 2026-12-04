import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { readLinkedItem } from "../../content/copyTree";
import { isEmptyParagraph } from "../base/SectionCopy";
import { Copy } from "../Copy";
import { TextLink } from "../TextLink";

/**
 * One topic of a simple list page (W-0116, canvas ResourcesArticles artboard): its heading, its
 * intro, then each article as a ruled row, the ERP in mono beside the linked title and its summary.
 * Precondition: every list item is written `**Title** (Label, `/route`): summary`.
 */
function ArticleTopic({ section }: { section: CopySection }): ReactElement {
  return (
    <div className="flex flex-col gap-12">
      <h2 className="text-32 leading-120 font-medium tracking-tight text-plum max-layout:text-h3-wide">
        {section.heading}
      </h2>
      {section.blocks.map((block, index) =>
        typeof block !== "string" && block.tag === "ul" ? (
          <ul key={index} className="border-b border-border-soft">
            {block.children.map((child) => {
              const { title, label, href, summary } = readLinkedItem(child);
              return (
                <li
                  key={href}
                  className="grid grid-cols-article gap-32 border-t border-border-soft py-20 max-layout:grid-cols-1 max-layout:gap-6"
                >
                  <span className="pt-4 font-mono text-label font-normal text-ochre-ink">
                    {label}
                  </span>
                  <div className="flex flex-col gap-6">
                    <span className="text-20 leading-130">
                      <TextLink to={href} tone="paper">
                        {title}
                      </TextLink>
                    </span>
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
    </div>
  );
}

/**
 * The simple list layout's body (W-0116): every topic between the hero and the close, 72px apart.
 * Precondition: sections is not empty.
 */
export function ArticleList({ sections }: { sections: readonly CopySection[] }): ReactElement {
  return (
    <section className="mx-auto flex max-w-content flex-col gap-72 px-32 pt-96 pb-104 max-layout:gap-48 max-layout:px-20 max-layout:py-56">
      {sections.map((section) => (
        <ArticleTopic key={section.heading} section={section} />
      ))}
    </section>
  );
}
