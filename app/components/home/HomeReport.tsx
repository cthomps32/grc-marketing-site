import type { ReactElement } from "react";
import { Link } from "react-router";

import type { CopyNode, CopySection } from "../../content/copyTree";
import { getField, getLists, splitTitledItem, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";

const STARTER_PACK_PATH = "/starter-pack";

/** The section's paragraphs in order: the intro, then the label over the rule names. */
function paragraphs(section: CopySection): CopyNode[][] {
  return section.blocks
    .filter((block) => typeof block !== "string" && block.tag === "p")
    .map((block) => (typeof block === "string" ? [] : block.children));
}

/**
 * Home's "What Every Access Report Includes" on the surface band: the six report fields as a
 * definition list, and beside them a few NetSuite rule names (names only, W-0074) with the
 * outline Starter Pack button.
 * Precondition: the section has an intro, the field list, a label paragraph, the rule list, and
 * a Button line.
 */
export function HomeReport({ section }: { section: CopySection }): ReactElement {
  const [intro, label] = paragraphs(section);
  const [fieldItems, ruleItems] = getLists(section);
  if (!intro || !label || !fieldItems || !ruleItems) {
    throw new Error("home.md report: expected an intro, the fields, a label, and the rules");
  }
  const fields = fieldItems.map(splitTitledItem);
  return (
    <section className="bg-surface">
      <div className="mx-auto flex max-w-content flex-col gap-40 px-32 py-96 max-layout:gap-24 max-layout:px-20 max-layout:py-56">
        <div className="flex max-w-intro flex-col gap-12">
          <h2 className="text-46 leading-110 font-medium tracking-display text-plum max-layout:text-32">
            {section.heading}
          </h2>
          <p className="text-lead text-muted">
            <Copy nodes={intro} />
          </p>
        </div>
        <div className="grid grid-cols-report items-start gap-64 max-layout:grid-cols-1 max-layout:gap-24">
          <dl className="border-b border-border">
            {fields.map((field) => (
              <div key={field.title} className="border-t border-border py-16">
                <dt className="text-17 font-medium text-plum">{field.title}</dt>
                <dd className="mt-4 text-body leading-150">
                  <Copy nodes={field.text} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-16">
            <p className="text-label text-ochre-ink">{textOf(label).replace(/:$/, "")}</p>
            <ul className="border-b border-border">
              {ruleItems.map((rule) => (
                <li
                  key={textOf([rule])}
                  className="border-t border-border py-12 text-body leading-145 font-medium"
                >
                  <Copy nodes={typeof rule === "string" ? [rule] : rule.children} />
                </li>
              ))}
            </ul>
            <Link
              to={STARTER_PACK_PATH}
              prefetch="intent"
              className="self-start rounded-btn border border-plum px-20 py-12 text-body font-medium text-plum no-underline hover:bg-hover"
            >
              {textOf(getField(section, "Button"))}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
