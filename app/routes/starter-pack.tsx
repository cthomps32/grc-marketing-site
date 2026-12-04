import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { CloseSection } from "../components/CloseSection";
import { PRODUCT_H2 } from "../components/product/productStyles";
import { PackIntro } from "../components/starter-pack/PackIntro";
import { loadCopy } from "../content/copy.server";
import { getSection } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import { READY_SYSTEMS } from "../content/systems";
import type { FieldSetup } from "../forms/CopyForm";
import { CopyForm } from "../forms/CopyForm";
import { readFormCopy } from "../forms/formCopy";
import { STARTER_PACK_RULES } from "../forms/validate";
import type { Route } from "./+types/starter-pack";

const FORM = "Request Your Access Risk Check";
const FORM_HEADING_ID = "request";
const CLOSE = "The Rest of the Ruleset";

/** The four fields, in the copy file's label order; the system is a dropdown of the Ready list. */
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

/** The optional boxes' names, in the copy's Checkbox order (STARTER_PACK_RULES). */
const BOXES = ["checklist", "sampleReview", "sampleReport", "updates"] as const;

/** Runs only in the pre-render: reads docs/messaging/pages/starter-pack.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("starter-pack") };
}

/** Title, description, canonical, and share tags from starter-pack.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Starter Pack (sitemap 9), from the canvas StarterPack artboard: the hero with no button or label
 * (as Demo), How It Works beside its two notes, the form on the surface band with its optional
 * boxes, then the close. A sent request goes to its system's thank you page. Every word comes
 * from starter-pack.md.
 */
export default function StarterPack({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero hero={getSection(copy, "Hero")} eyebrow={null} links={{}} action={null} />
      <PackIntro
        steps={getSection(copy, "How It Works")}
        notes={[getSection(copy, "The 20 Key Risks"), getSection(copy, "Your Data")]}
      />
      <section aria-labelledby={FORM_HEADING_ID} className="bg-surface">
        <div className="mx-auto flex max-w-content flex-col gap-24 px-32 py-96 max-layout:px-20 max-layout:py-56">
          <h2 id={FORM_HEADING_ID} className={PRODUCT_H2}>
            {FORM}
          </h2>
          <CopyForm
            formId="starter-pack"
            copy={readFormCopy(getSection(copy, FORM))}
            setup={FIELDS}
            rules={STARTER_PACK_RULES}
            labelledBy={FORM_HEADING_ID}
            checkboxes={BOXES}
          />
        </div>
      </section>
      <CloseSection section={getSection(copy, CLOSE)} links={{}} />
    </>
  );
}
