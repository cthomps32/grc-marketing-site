import type { ReactElement } from "react";
import { Link } from "react-router";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getField, getLists, splitTitledItem, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";

const ERP_SYSTEMS_PATH = "/erp-systems";

/**
 * Home's "Built for Every ERP": three plain figures with top rules, never cards (ban 2), then the
 * any-ERP line and the link to every system's stage.
 * Precondition: the section has the stat list (`**figure** text`), one paragraph, and a Link line.
 */
export function HomeErps({ section }: { section: CopySection }): ReactElement {
  const [statItems] = getLists(section);
  if (!statItems) throw new Error("home.md Built for Every ERP: no stat list");
  const stats = statItems.map(splitTitledItem);
  return (
    <section className="mx-auto flex max-w-content flex-col gap-40 px-32 pt-96 pb-48 max-layout:gap-24 max-layout:px-20 max-layout:pt-56 max-layout:pb-24">
      <h2 className="text-46 leading-110 font-medium tracking-display text-plum max-layout:text-32">
        {section.heading}
      </h2>
      <ul className="grid grid-cols-3 gap-32 max-layout:grid-cols-1 max-layout:gap-24">
        {stats.map((stat) => (
          <li key={stat.title} className="flex flex-col gap-10 border-t-2 border-plum pt-16">
            <span className="text-44 leading-104 font-medium tracking-display text-plum">
              {stat.title}
            </span>
            <span className="text-body leading-150">
              <Copy nodes={stat.text} />
            </span>
          </li>
        ))}
      </ul>
      <div className="flex max-w-intro flex-col gap-12">
        <p className="text-17 leading-155">
          <Copy nodes={getBlock(section, "p")} />
        </p>
        <Link
          to={ERP_SYSTEMS_PATH}
          prefetch="intent"
          className="self-start font-medium text-plum underline underline-offset-3"
        >
          {textOf(getField(section, "Link"))}
        </Link>
      </div>
    </section>
  );
}
