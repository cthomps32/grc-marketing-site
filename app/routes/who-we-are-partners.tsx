import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { BaseRows } from "../components/base/BaseRows";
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
import { PARTNER_REQUEST_RULES } from "../forms/validate";
import type { Route } from "./+types/who-we-are-partners";

const PATH = "/who-we-are/partners";
const APPLY = "Apply to Partner";
const FORM_ID = "apply";
/** The pinned intro (layout B); the sections after it, up to What Partners Get, are its steps. */
const PATH_INTRO = "How It Works";
const GETS = "What Partners Get";
const CLOSE = "Not Ready to Apply?";

/** Where the page's buttons and links go, as on the canvas Partners artboard. */
const LINKS: PageLinks = {
  [APPLY]: `#${FORM_ID}`,
  "See the Product": "/product",
};

/** The four fields, in the copy file's label order (docs/forms.md section 1, site-stack 8). */
const FIELDS: readonly FieldSetup[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "firm", type: "text", autoComplete: "organization" },
  { name: "systems", type: "text", autoComplete: "off" },
];

/** Runs only in the pre-render: reads docs/messaging/pages/partners.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("partners") };
}

/** Title, description, canonical, and share tags from partners.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Partners (sitemap 6b), in the numbered path layout B (W-0116) from the canvas Partners artboard:
 * the centered hero, whose Apply to Partner jumps to the form, Who It's For as a ruled row, the
 * intro pinned beside the four steps, then What Partners Get and the four-field form as ruled rows,
 * and the close. Every word comes from partners.md.
 */
export default function WhoWeArePartners({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={menuLabelFor(PATH)}
        links={LINKS}
        layout="centered"
        action={APPLY}
      />
      <BaseRows sections={[getSection(copy, "Who It's For")]} links={LINKS} leads />
      <NumberedPath
        intro={getSection(copy, PATH_INTRO)}
        steps={sectionsBetween(copy, PATH_INTRO, GETS)}
        links={LINKS}
      />
      <BaseRows sections={[getSection(copy, GETS)]} links={LINKS} follows leads />
      <section className="mx-auto max-w-content px-32 pb-96 max-layout:px-20 max-layout:pb-56">
        {/* The rows above draw the rule over the form; this one closes it underneath. */}
        <div className="grid grid-cols-row gap-48 border-b border-border py-40 max-layout:grid-cols-1 max-layout:gap-16">
          <h2
            id={FORM_ID}
            className="text-h3-wide leading-120 font-medium tracking-tight text-plum"
          >
            {APPLY}
          </h2>
          <CopyForm
            formId="partner"
            copy={readFormCopy(getSection(copy, APPLY))}
            setup={FIELDS}
            rules={PARTNER_REQUEST_RULES}
            labelledBy={FORM_ID}
          />
        </div>
      </section>
      <CloseSection section={getSection(copy, CLOSE)} links={LINKS} />
    </>
  );
}
