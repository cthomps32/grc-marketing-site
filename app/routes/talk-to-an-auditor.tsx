import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { BaseRows } from "../components/base/BaseRows";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getField, getSection, textOf } from "../content/copyTree";
import { DEMO_PATH } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { FieldSetup } from "../forms/CopyForm";
import { CopyForm } from "../forms/CopyForm";
import { readFormCopy } from "../forms/formCopy";
import { AUDITOR_CALL_RULES } from "../forms/validate";
import type { Route } from "./+types/talk-to-an-auditor";

const FORM = "Call Request";
const FORM_HEADING_ID = "call-request";
const COVERS = "What the Call Covers";
const CLOSE = "Want the Product Walkthrough Instead?";

/** Where the page's links go, as on the canvas TalkToAuditor artboard. */
const LINKS: PageLinks = { "Book a Demo": DEMO_PATH };

/**
 * The four fields, in the copy file's label order (docs/forms.md section 1). The system is typed
 * in, since auditors test more ERPs than the Ready ones (W-0121).
 */
const FIELDS: readonly FieldSetup[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "company", type: "text", autoComplete: "organization" },
  { name: "system", type: "text", autoComplete: "off" },
];

/** Runs only in the pre-render: reads docs/messaging/pages/talk-to-an-auditor.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("talk-to-an-auditor") };
}

/** Title, description, canonical, and share tags from talk-to-an-auditor.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Talk to an Auditor (sitemap 8b), in the base layout (W-0116) from the canvas TalkToAuditor
 * artboard: the hero with its own label and no button (the page is the destination), the form as
 * the first ruled row, What the Call Covers, then the close. Not in the nav; IT Audit, Internal
 * Audit, and Audit Firms link here. Every word comes from talk-to-an-auditor.md.
 */
export default function TalkToAnAuditor({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  const hero = getSection(copy, "Hero");
  return (
    <>
      <BaseHero
        hero={hero}
        eyebrow={textOf(getField(hero, "Eyebrow"))}
        links={LINKS}
        action={null}
      />
      <section className="mx-auto max-w-content px-32 pt-96 max-layout:px-20 max-layout:pt-56">
        {/* The rows below draw the rule under the form; this one opens the list above it. */}
        <div className="grid grid-cols-row gap-48 border-t border-border py-40 max-layout:grid-cols-1 max-layout:gap-16">
          <h2
            id={FORM_HEADING_ID}
            className="text-h3-wide leading-120 font-medium tracking-tight text-plum"
          >
            {FORM}
          </h2>
          <CopyForm
            formId="auditor-call"
            copy={readFormCopy(getSection(copy, FORM))}
            setup={FIELDS}
            rules={AUDITOR_CALL_RULES}
            labelledBy={FORM_HEADING_ID}
          />
        </div>
      </section>
      <BaseRows sections={[getSection(copy, COVERS)]} links={LINKS} follows />
      <CloseSection section={getSection(copy, CLOSE)} links={LINKS} />
    </>
  );
}
