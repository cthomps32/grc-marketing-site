import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import type { PageLinks } from "../components/base/pageLinks";
import { QuestionRow, QuestionRows } from "../components/base/QuestionRows";
import { CloseSection } from "../components/CloseSection";
import { Copy } from "../components/Copy";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { FieldSetup } from "../forms/CopyForm";
import { CopyForm } from "../forms/CopyForm";
import { readFormCopy } from "../forms/formCopy";
import { SECURITY_DOCUMENTS_RULES } from "../forms/validate";
import type { Route } from "./+types/trust-center";

const PATH = "/trust";
/** The questions' intro, and the form row that ends them (layout C). */
const QUESTIONS_INTRO = "What Security Reviews Ask Us";
const REQUEST = "Request Documents";
/** The form row's label id, which the Request Documents link jumps to (W-0122). */
const REQUEST_ID = "request";
const CLOSE = "Send Us Your Security Questionnaire";

/** Where the page's links go, as on the canvas TrustCenter artboard. */
const LINKS: PageLinks = {
  [REQUEST]: `#${REQUEST_ID}`,
  "See How We Protect Your Data": "/security",
  "See Subprocessors": "/subprocessors",
  "See Reporting a Vulnerability": "/security#reporting-a-vulnerability",
};

/** The four fields, in the copy file's label order (docs/forms.md section 1, site-stack 8). */
const FIELDS: readonly FieldSetup[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "company", type: "text", autoComplete: "organization" },
  { name: "documents", type: "text", autoComplete: "off" },
];

/** Runs only in the pre-render: reads docs/messaging/pages/trust-center.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("trust-center") };
}

/** Title, description, canonical, and share tags from trust-center.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Trust Center (sitemap 7a), in layout C, questions first (W-0116), from the canvas TrustCenter
 * artboard: the base hero, one row per question a security review asks, the last holding the
 * document request form, then the close. Every word comes from trust-center.md.
 */
export default function TrustCenter({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  const rows = sectionsBetween(copy, QUESTIONS_INTRO, REQUEST);
  const request = getSection(copy, REQUEST);
  const form = readFormCopy(request);
  return (
    <>
      <BaseHero hero={getSection(copy, "Hero")} eyebrow={menuLabelFor(PATH)} links={LINKS} />
      <QuestionRows intro={getSection(copy, QUESTIONS_INTRO)} rows={rows} links={LINKS}>
        <QuestionRow
          section={request}
          tinted={rows.length % 2 === 1}
          links={LINKS}
          headingId={REQUEST_ID}
        >
          {form.intro && (
            <p>
              <Copy nodes={form.intro} />
            </p>
          )}
          <CopyForm
            formId="security-documents"
            copy={form}
            setup={FIELDS}
            rules={SECURITY_DOCUMENTS_RULES}
            labelledBy={REQUEST_ID}
          />
        </QuestionRow>
      </QuestionRows>
      <CloseSection section={getSection(copy, CLOSE)} links={LINKS} />
    </>
  );
}
