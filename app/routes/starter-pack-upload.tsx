import type { ReactElement } from "react";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

import { Copy } from "../components/Copy";
import { UploadForm } from "../components/upload/UploadForm";
import { UploadHero } from "../components/upload/UploadHero";
import { loadCopy } from "../content/copy.server";
import type { CopyNode } from "../content/copyTree";
import { linkMailboxes } from "../content/mailboxLinks";
import { pageMeta } from "../content/pageMeta";
import type { LinkStatus } from "../forms/upload";
import { checkUploadLink, LINK_MOCKS, pickMock, readToken } from "../forms/upload";
import type { UploadState } from "../forms/uploadCopy";
import { fillSlots, readUploadCopy, UPLOAD_SLOT_FILL } from "../forms/uploadCopy";
import type { Route } from "./+types/starter-pack-upload";

/** The id of the form state's headline, which names the form. */
const FORM_TITLE = "upload-title";

/** No store to watch: this only tells the pre-render (false) from the browser (true). */
const subscribeNever = () => () => undefined;

/**
 * Runs only in the pre-render: reads starter-pack-upload.md with its runtime slots kept for the
 * page, and links sales@ in the messages (question 29).
 */
export function loader() {
  const copy = loadCopy("starter-pack-upload", { fill: UPLOAD_SLOT_FILL });
  const sections = copy.sections.map((section) => ({
    ...section,
    blocks: linkMailboxes(section.blocks),
  }));
  return { copy: { ...copy, sections } };
}

/** Title and description from the copy, plus noindex: the page is reached only from our email. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname, { indexed: false });
}

/** Where the page stands: checking the link, then one state per answer, then done. */
type Phase =
  | { kind: "checking" }
  | { kind: "form"; systemName: string; company: string }
  | { kind: "done" }
  | { kind: Exclude<LinkStatus["kind"], "valid"> };

/**
 * Starter Pack upload (sitemap 15b, docs/forms.md section 9), reached only from the upload link
 * email. The pre-rendered page shows the headline alone (and, without script, the No JavaScript
 * line); in the browser it reads the token from the link's #t= part, asks for the link's state,
 * and shows the form for that system and company from our records, or the matching link state.
 * Every word comes from starter-pack-upload.md; the headline of the checking and message states is
 * the page title's. No artboard yet (W-0157): the compact hero, then the site's form card.
 */
export default function StarterPackUpload({ loaderData }: Route.ComponentProps): ReactElement {
  const copy = useMemo(() => readUploadCopy(loaderData.copy), [loaderData.copy]);
  const title = loaderData.copy.meta.title.split(" | ")[0] ?? loaderData.copy.meta.title;
  const [phase, setPhase] = useState<Phase>({ kind: "checking" });
  // The checking line shows only in the browser; without script, No JavaScript shows instead.
  const inBrowser = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );

  useEffect(() => {
    const outcome = pickMock(window.location.search, "link-mock", LINK_MOCKS);
    void checkUploadLink(readToken(window.location.hash), outcome).then((status) => {
      setPhase(status.kind === "valid" ? { ...status, kind: "form" } : { kind: status.kind });
    });
  }, []);

  // One hero stays in place across states, so the band never flickers. The states the link check
  // answers with arrive as the page loads, so they leave focus alone (the skip link stays first);
  // only Success, which follows the visitor's upload, moves focus to its headline.
  const titleOnly = (lines: readonly (readonly CopyNode[])[]) => (
    <UploadHero heading={[title]} paragraphs={lines} focus={false} />
  );
  const linkState = (state: UploadState, focus = false) => (
    <UploadHero heading={state.heading} paragraphs={state.paragraphs} focus={focus} />
  );

  switch (phase.kind) {
    case "checking":
      return (
        <UploadHero heading={[title]} paragraphs={[]} focus={false}>
          <p role="status" className="max-w-lead text-19 leading-150 text-night-muted">
            {inBrowser && <Copy nodes={copy.checking} />}
          </p>
          <noscript>
            <p className="max-w-lead text-19 leading-150 text-night-muted">
              <Copy nodes={copy.noJavaScript} />
            </p>
          </noscript>
        </UploadHero>
      );
    case "form": {
      const record = { "system name": phase.systemName, company: phase.company };
      return (
        <>
          <UploadHero
            id={FORM_TITLE}
            heading={fillSlots(copy.form.heading, record)}
            paragraphs={[fillSlots(copy.form.intro, record)]}
            focus={false}
          />
          <section>
            <div className="mx-auto max-w-content px-32 py-80 max-layout:px-20 max-layout:py-56">
              <UploadForm
                copy={copy}
                labelledBy={FORM_TITLE}
                onDone={() => {
                  setPhase({ kind: "done" });
                }}
              />
            </div>
          </section>
        </>
      );
    }
    case "done":
      return linkState(copy.success, true);
    case "expired":
      return linkState(copy.expired);
    case "used":
      return linkState(copy.used);
    case "invalid":
      return linkState(copy.invalid);
    case "rateLimited":
      return titleOnly([copy.tooManyTries]);
    case "serverError":
      return titleOnly([copy.serverError]);
  }
}
