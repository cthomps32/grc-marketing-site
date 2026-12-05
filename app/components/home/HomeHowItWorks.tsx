import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getField, getLists, splitTitledItem, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { TextLink } from "../TextLink";

const AUDIT_TRAIL_PATH = "/product/audit-trail";

/**
 * Home's "How It Works" on its own white band: the two ways to bring data in as paper cards, then
 * the four numbered steps, four across on desktop and stacked on phones (docs/mobile.md). White
 * parts it from the report section's surface band above and the paper band below; on a shared
 * band, with only empty space between, the two sections ran together.
 * Precondition: the section has a label paragraph, the two-option list, the numbered steps, and
 * a Link line.
 */
export function HomeHowItWorks({ section }: { section: CopySection }): ReactElement {
  const [optionItems, stepItems] = getLists(section);
  if (!optionItems || !stepItems) throw new Error("home.md How It Works: expected two lists");
  const options = optionItems.map(splitTitledItem);
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-content px-32 max-layout:px-20">
        <div className="flex flex-col gap-40 py-96 max-layout:gap-24 max-layout:py-56">
          <h2 className="text-46 leading-110 font-medium tracking-display text-plum max-layout:text-32">
            {section.heading}
          </h2>
          <div className="flex flex-col gap-12">
            <p className="text-label text-ochre-ink">
              {textOf(getBlock(section, "p")).replace(/:$/, "")}
            </p>
            <ul className="grid grid-cols-2 gap-16 max-layout:grid-cols-1">
              {options.map((option) => (
                <li key={option.title} className="rounded-md border border-border bg-paper p-20">
                  <p className="text-17 font-medium text-plum">{option.title}</p>
                  <p className="mt-6 text-body leading-150">
                    <Copy nodes={option.text} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <ol className="grid grid-cols-4 gap-24 max-layout:grid-cols-1">
            {stepItems.map((step, index) => (
              <li key={textOf([step])} className="border-t-2 border-plum pt-16">
                <p className="text-label text-ochre-ink" aria-hidden="true">
                  {index + 1}
                </p>
                <p className="mt-8 text-17 leading-145">
                  <Copy nodes={typeof step === "string" ? [step] : step.children} />
                </p>
              </li>
            ))}
          </ol>
          <TextLink to={AUDIT_TRAIL_PATH} tone="paper" className="self-start">
            {textOf(getField(section, "Link"))}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
