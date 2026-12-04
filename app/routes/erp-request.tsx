import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { NumberedPath } from "../components/base/NumberedPath";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { FieldSetup } from "../forms/CopyForm";
import { CopyForm } from "../forms/CopyForm";
import { readFormCopy } from "../forms/formCopy";
import { SYSTEM_REQUEST_RULES } from "../forms/validate";
import type { Route } from "./+types/erp-request";

const PATH = "/erp-systems/request";
/** The pinned intro (layout B); the sections after it, up to the form, are its numbered steps. */
const PATH_INTRO = "How a New System Gets Mapped";
const FORM = "Request a System";
const CLOSE = "Running a Ready System Too?";

/** Where the page's buttons and links go, as on the canvas ErpRequestSystem artboard. */
const LINKS: PageLinks = {
  "Read How We Build Rulesets": "/product/how-we-build-rulesets",
  "See the Design Partner Terms": "/pricing#design-partners",
};

/** The four fields, in the copy file's label order (docs/forms.md section 1, site-stack 8). */
const FIELDS: readonly FieldSetup[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "company", type: "text", autoComplete: "organization" },
  { name: "system", type: "text", autoComplete: "off" },
];

/** Runs only in the pre-render: reads docs/messaging/pages/erp-request-system.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("erp-request-system") };
}

/** Title, description, canonical, and share tags from erp-request-system.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Request a System (sitemap 4f), in the numbered path layout B (W-0116) from the canvas
 * ErpRequestSystem artboard: the centered hero, the intro pinned beside the five steps, the
 * four-field form as a ruled row (W-0112), then the close. Every word comes from
 * erp-request-system.md.
 */
export default function ErpRequest({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={menuLabelFor(PATH)}
        links={LINKS}
        layout="centered"
      />
      <NumberedPath
        intro={getSection(copy, PATH_INTRO)}
        steps={sectionsBetween(copy, PATH_INTRO, FORM)}
        links={LINKS}
      />
      <section className="mx-auto max-w-content px-32 pb-96 max-layout:px-20 max-layout:pb-56">
        <div className="grid grid-cols-row gap-48 border-y border-border py-40 max-layout:grid-cols-1 max-layout:gap-16">
          <h2
            id="request-form"
            className="text-h3-wide leading-120 font-medium tracking-tight text-plum"
          >
            {FORM}
          </h2>
          <CopyForm
            formId="system-request"
            copy={readFormCopy(getSection(copy, FORM))}
            setup={FIELDS}
            rules={SYSTEM_REQUEST_RULES}
            labelledBy="request-form"
          />
        </div>
      </section>
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
