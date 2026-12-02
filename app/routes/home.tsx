import type { ReactElement } from "react";
import type { MetaFunction } from "react-router";

/** Title and description from docs/messaging/pages/home.md (Meta). */
export const meta: MetaFunction = () => [
  { title: "Sensitive access and SoD reporting for ERP systems | Countersign" },
  {
    name: "description",
    content:
      "Sensitive access and SoD reporting for ERP systems. Every finding traces to the user, role, and entitlement behind it, with its ranking and reason written down.",
  },
];

/**
 * Placeholder home page for the scaffold: the canvas headline only. The
 * full Home page, hero included, is ported from the canvas in its own step.
 */
export default function Home(): ReactElement {
  return (
    <section className="surface-night bg-night text-paper">
      <div className="mx-auto max-w-content px-32 py-96 max-layout:px-20 max-layout:py-56">
        <h1 className="max-w-text-wide text-h1 font-medium tracking-hero max-layout:text-40 max-layout:leading-108">
          Sensitive Access and SoD Reporting for ERP Systems
        </h1>
      </div>
    </section>
  );
}
