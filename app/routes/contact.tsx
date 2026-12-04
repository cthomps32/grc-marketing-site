import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { ContactSections } from "../components/contact/ContactSections";
import { loadCopy } from "../content/copy.server";
import { getSection } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/contact";

const PATH = "/contact";

/** Runs only in the pre-render: reads docs/messaging/pages/contact.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("contact") };
}

/** Title, description, canonical, and share tags from contact.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Contact (sitemap 8), from the canvas Contact artboard: the hero with Book a Demo, the role
 * mailboxes, then the phone line and mailing address. No close: the hero already books the demo.
 * Every word comes from contact.md.
 */
export default function Contact({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero hero={getSection(copy, "Hero")} eyebrow={menuLabelFor(PATH)} links={{}} />
      <ContactSections
        mailboxes={getSection(copy, "Mailboxes")}
        phone={getSection(copy, "Phone")}
        address={getSection(copy, "Mailing Address")}
      />
    </>
  );
}
