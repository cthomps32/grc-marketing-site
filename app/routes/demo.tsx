import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { Copy } from "../components/Copy";
import { PRODUCT_BODY, PRODUCT_FRAME, PRODUCT_H2 } from "../components/product/productStyles";
import { loadCopy } from "../content/copy.server";
import type { CopyElement } from "../content/copyTree";
import { getSection } from "../content/copyTree";
import { READY_SYSTEMS } from "../content/systems";
import { pageMeta } from "../content/pageMeta";
import type { FieldSetup } from "../forms/CopyForm";
import { CopyForm } from "../forms/CopyForm";
import { readFormCopy } from "../forms/formCopy";
import { DEMO_REQUEST_RULES } from "../forms/validate";
import type { Route } from "./+types/demo";

const FORM = "Demo Request";
const CALL = "What Happens on the Call";
const FORM_HEADING_ID = "demo-request";
const CALL_HEADING_ID = "what-happens-on-the-call";

/**
 * The four fields, in the copy file's label order (docs/forms.md section 1). The system is a
 * dropdown of the Ready list, sending each system's code (forms.md section 4, W-0100).
 */
const FIELDS: readonly FieldSetup[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "company", type: "text", autoComplete: "organization" },
  {
    name: "system",
    type: "select",
    choices: READY_SYSTEMS.map(({ code, name }) => ({ value: code, label: name })),
  },
];

/** Runs only in the pre-render: reads docs/messaging/pages/demo.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("demo") };
}

/** Title, description, canonical, and share tags from demo.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Book a Demo (sitemap 8a), from the canvas Demo artboard: the hero with no button or menu label
 * (every Book a Demo lands here), then the form beside What Happens on the Call, 7:5, stacked on
 * phones with the form first. The form's heading is for screen readers only, as the canvas names
 * the form without showing a heading. Every word comes from demo.md.
 */
export default function Demo({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  const [lead, details] = getSection(copy, CALL).blocks.filter(
    (block): block is CopyElement => typeof block !== "string" && block.tag === "p",
  );
  if (!lead || !details) throw new Error(`"## ${CALL}" needs two paragraphs`);
  return (
    <>
      <BaseHero hero={getSection(copy, "Hero")} eyebrow={null} links={{}} action={null} />
      <div className={PRODUCT_FRAME}>
        <div className="grid grid-cols-report items-start gap-64 max-layout:grid-cols-1 max-layout:gap-40">
          <section aria-labelledby={FORM_HEADING_ID}>
            <h2 id={FORM_HEADING_ID} className="sr-only">
              {FORM}
            </h2>
            <CopyForm
              formId="demo"
              copy={readFormCopy(getSection(copy, FORM))}
              setup={FIELDS}
              rules={DEMO_REQUEST_RULES}
              labelledBy={FORM_HEADING_ID}
            />
          </section>
          <section aria-labelledby={CALL_HEADING_ID} className="flex flex-col gap-16">
            <h2 id={CALL_HEADING_ID} className={PRODUCT_H2}>
              {CALL}
            </h2>
            <p className={PRODUCT_BODY}>
              <Copy nodes={lead.children} />
            </p>
            <p className="text-15 leading-150 text-muted">
              <Copy nodes={details.children} />
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
