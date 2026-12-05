import type { ReactElement } from "react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import { Copy } from "../components/Copy";
import { UploadForm } from "../components/upload/UploadForm";
import { UploadHero } from "../components/upload/UploadHero";
import { loadCopy } from "../content/copy.server";
import type { CopyNode } from "../content/copyTree";
import { getField, getSection, textOf } from "../content/copyTree";
import { linkMailboxes } from "../content/mailboxLinks";
import { pageMeta } from "../content/pageMeta";
import type { LinkStatus } from "../forms/upload";
import { checkUploadLink, LINK_MOCKS, pickMock, readToken, urlWithoutToken } from "../forms/upload";
import type { UploadState } from "../forms/uploadCopy";
import { fillSlots, readUploadCopy, UPLOAD_SLOT_FILL } from "../forms/uploadCopy";
import type { Route } from "./+types/starter-pack-upload";

/** The id of the form state's headline, which names the form. */
const FORM_TITLE = "upload-title";

/** No store to watch: this only tells the pre-render (false) from the browser (true). */
const subscribeNever = () => () => undefined;

/**
 * Runs only in the pre-render: reads starter-pack-upload.md with its runtime slots kept for the
 * page, links sales@ in the messages (question 29), and reads the check terms' Version line, which
 * the terms record keeps (L-007).
 */
export function loader() {
  const copy = loadCopy("starter-pack-upload", { fill: UPLOAD_SLOT_FILL });
  const sections = copy.sections.map((section) => ({
    ...section,
    blocks: linkMailboxes(section.blocks),
  }));
  const termsVersion = textOf(
    getField(getSection(loadCopy("starter-pack-terms"), "Hero"), "Version"),
  );
  return { copy: { ...copy, sections }, termsVersion };
}

/** Title and description from the copy, plus noindex: the page is reached only from our email. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname, { indexed: false });
}

/** Where the page stands: checking the link, then one state per answer, then done. */
type Phase =
  | { kind: "checking" }
  | { kind: "form"; systemName: string; company: string; token: string }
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

  // The link's token, read once and then held only here in memory (never stored, Finding 8).
  const linkToken = useRef<{ value: string | undefined } | undefined>(undefined);

  useEffect(() => {
    let current = true;
    const outcome = pickMock(window.location.search, "link-mock", LINK_MOCKS);
    // Read once: StrictMode runs this twice in dev, and the second run finds the hash cleared.
    linkToken.current ??= { value: readToken(window.location.hash) };
    const token = linkToken.current.value;
    // Off the address bar, history, and synced profiles; replaced, so Back never returns to it.
    // React Router's own history state is kept as it is. Its in-memory location keeps the old
    // hash on purpose: navigating through the router would re-run the route or add an entry.
    const cleaned = urlWithoutToken(window.location);
    const { pathname, search, hash } = window.location;
    if (cleaned !== `${pathname}${search}${hash}`) {
      window.history.replaceState(window.history.state, "", cleaned);
    }
    void checkUploadLink(token, outcome).then((status) => {
      if (!current) return;
      setPhase(
        status.kind === "valid" && token !== undefined
          ? { ...status, kind: "form", token }
          : { kind: status.kind === "valid" ? "invalid" : status.kind },
      );
    });
    return () => {
      current = false;
    };
  }, []);

  // The hero stays in place from checking to each link state (the form wraps it with its card).
  // The states the link check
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
                token={phase.token}
                termsVersion={loaderData.termsVersion}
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
