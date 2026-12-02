import type { ReactElement } from "react";
import { Link } from "react-router";

import { BUSINESS_INFO } from "../config/site";
import type { NavLink } from "../content/navigation";
import { FOOTER_LEGAL_LINKS, FOOTER_LINKS, FOOTER_TRADEMARK_NOTICE } from "../content/navigation";

function FooterLink({ link }: { link: NavLink }): ReactElement {
  return (
    <Link to={link.to} prefetch="intent" className="underline hover:text-paper">
      {link.label}
    </Link>
  );
}

/**
 * The canvas footer on every page: main links, the legal row with the business details, and the
 * trademark notice. Contact sits in the same place on every page (WCAG 3.2.6).
 */
export function SiteFooter(): ReactElement {
  return (
    <footer className="surface-night border-t border-night-border bg-night text-small text-night-muted">
      <div className="mx-auto flex max-w-content flex-col gap-24 px-32 py-48 max-layout:px-20">
        <nav aria-label="Footer" className="flex flex-wrap gap-24">
          {FOOTER_LINKS.map((link) => (
            <FooterLink key={link.to} link={link} />
          ))}
        </nav>
        <div className="flex flex-wrap gap-24 border-t border-night-border pt-20">
          <span>
            © {new Date().getFullYear()} {BUSINESS_INFO.legalEntity}
          </span>
          <span>{BUSINESS_INFO.mailingAddress}</span>
          {FOOTER_LEGAL_LINKS.map((link) => (
            <FooterLink key={link.to} link={link} />
          ))}
        </div>
        <p className="max-w-text-wide text-label leading-160 font-normal">
          {FOOTER_TRADEMARK_NOTICE}
        </p>
      </div>
    </footer>
  );
}
