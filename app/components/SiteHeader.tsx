import type { ReactElement } from "react";
import { Link } from "react-router";

/**
 * Bare sticky header: wordmark and Book a Demo only (W-0173). The full nav
 * is ported from the canvas in its own step.
 */
export function SiteHeader(): ReactElement {
  return (
    <header className="surface-night sticky top-0 z-10 border-b border-night-border bg-night">
      <div className="mx-auto flex max-w-content items-center justify-between gap-24 px-32 py-12 max-nav:px-20 max-nav:py-10">
        <Link
          to="/"
          prefetch="intent"
          className="text-22 font-medium tracking-wordmark text-paper no-underline"
        >
          Countersign
        </Link>
        <Link
          to="/demo"
          prefetch="intent"
          className="rounded-btn bg-raspberry px-22 py-14 text-body leading-125 font-medium text-white no-underline ring-1 ring-paper hover:bg-raspberry-hover"
        >
          Book a Demo
        </Link>
      </div>
    </header>
  );
}
