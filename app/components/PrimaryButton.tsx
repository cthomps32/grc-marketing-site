import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router";

/**
 * The raspberry button from the canvas (`.btn`) for a page's main action: Book a Demo nearly
 * everywhere (DemoButton), or a free tool's own start, such as the Self-Check's. Raspberry is for
 * the main action only (CLAUDE.md, Brand); the paper ring keeps it visible on the night gradient.
 * A jump within the page (`#q1`) is a plain anchor, so the browser moves the focus start point to
 * the target and the next Tab lands there (WCAG 2.4.3); a router Link would leave focus behind.
 */
export function PrimaryButton({
  to,
  className = "",
  children,
}: {
  to: string;
  className?: string;
  children: ReactNode;
}): ReactElement {
  const classes = `inline-block rounded-btn bg-raspberry px-22 py-14 text-body leading-125 font-medium text-white no-underline ring-1 ring-paper hover:bg-raspberry-hover ${className}`;
  if (to.startsWith("#")) {
    return (
      <a href={to} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} prefetch="intent" className={classes}>
      {children}
    </Link>
  );
}
