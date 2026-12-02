import type { ReactElement } from "react";
import { Link } from "react-router";

/**
 * Bare footer: Contact only, in the same place on every page (WCAG 3.2.6,
 * W-0173). The full footer is ported from the canvas in its own step.
 */
export function SiteFooter(): ReactElement {
  return (
    <footer className="surface-night border-t border-night-border bg-night text-small text-night-muted">
      <div className="mx-auto max-w-content px-32 py-48 max-layout:px-20">
        <nav aria-label="Footer">
          <Link to="/contact" prefetch="intent" className="hover:text-paper">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
