import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock } from "../../content/copyTree";
import { Copy } from "../Copy";

/**
 * The example finding from the canvas: a made-up company and user only (SEC-007, W-0041). It's a
 * product screen, so its words live here rather than in home.md (home.md, section notes).
 */
const EXAMPLE = {
  label: "SoD finding · Northgate Supply (made-up company)",
  rank: "Critical",
  title: "Record and Maintain Manual Journal Entries vs Approve Journal Entries",
  sides: [
    {
      label: "Side A, from role Staff Accountant",
      entitlement: "Transactions > Make Journal Entry: Create",
    },
    {
      label: "Side B, from role GL Approver",
      entitlement: "Transactions > Journal Approval: Full",
    },
  ],
  facts: [
    { label: "User", value: "R. Okafor" },
    { label: "Owner", value: "Assistant Controller" },
    { label: "Status", value: "Open, 5 days" },
  ],
  access: "the user can enter manual journal entries and approve them.",
  risk: "one person could post a journal to the books with no second review.",
};

function ExampleFinding(): ReactElement {
  return (
    <figure
      aria-label="Example finding from a made-up company"
      className="flex flex-col gap-16 rounded-lg border border-border bg-surface p-24 text-ink"
    >
      <div className="flex items-center justify-between gap-12">
        <span className="text-label text-muted">{EXAMPLE.label}</span>
        <span className="rounded-btn bg-rank-critical px-10 py-4 text-label text-rank-critical-ink">
          {EXAMPLE.rank}
        </span>
      </div>
      <p className="text-22 font-medium tracking-tight text-plum">{EXAMPLE.title}</p>
      <div className="grid grid-cols-2 overflow-hidden rounded-md border border-border max-layout:grid-cols-1">
        {EXAMPLE.sides.map((side, index) => (
          <div
            key={side.label}
            className={`bg-paper p-14 ${index > 0 ? "border-l border-border max-layout:border-t max-layout:border-l-0" : ""}`}
          >
            <p className="mb-6 text-label text-ochre-ink">{side.label}</p>
            <code className="font-mono text-label">{side.entitlement}</code>
          </div>
        ))}
      </div>
      <dl className="grid grid-cols-3 gap-12 text-small">
        {EXAMPLE.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-muted">{fact.label}</dt>
            <dd className="mt-2 font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-small">
        <span className="font-medium">Access description:</span> {EXAMPLE.access}
      </p>
      <p className="text-small">
        <span className="font-medium">Risk description:</span> {EXAMPLE.risk}
      </p>
    </figure>
  );
}

/**
 * Home's "What a Finding Looks Like": the heading and copy from home.md beside the example
 * finding, two columns on desktop, stacked on phones (docs/mobile.md). Its id is the target of the
 * Problems page's "See a Finding" link.
 */
export function HomeFinding({ section }: { section: CopySection }): ReactElement {
  return (
    <section
      id="finding"
      className="mx-auto max-w-content px-32 pb-96 max-layout:px-20 max-layout:pb-56"
    >
      <div className="grid grid-cols-2 items-center gap-64 max-layout:grid-cols-1 max-layout:gap-24">
        <div className="flex flex-col gap-16">
          <h2 className="text-46 leading-110 font-medium tracking-display text-plum max-layout:text-32">
            {section.heading}
          </h2>
          <p className="text-19 leading-155">
            <Copy nodes={getBlock(section, "p")} />
          </p>
        </div>
        <ExampleFinding />
      </div>
    </section>
  );
}
