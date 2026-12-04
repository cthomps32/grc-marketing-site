import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router";

/** Raspberry for the main action; ochre for a hero's own non-demo start (question 20). */
const KINDS = {
  main: "bg-raspberry text-white ring-1 ring-paper hover:bg-raspberry-hover",
  tool: "bg-ochre text-night hover:bg-ochre-soft",
} as const;

/**
 * The raspberry button from the canvas (`.btn`) for a page's main action: Book a Demo nearly
 * everywhere (DemoButton), or a free tool's own start, such as the Self-Check's. Raspberry is for
 * the main action only (CLAUDE.md, Brand); the paper ring keeps it visible on the night gradient.
 * Any link that isn't one of our pages is a plain anchor: a jump within the page (`#q1`), so the
 * browser moves the focus start point to the target and the next Tab lands there (WCAG 2.4.3),
 * which a router Link would leave behind; or an email link (Security's mailto).
 * The tool kind is an ochre fill with night text, for a night hero's own non-demo start (the
 * Self-Check's Start the Self-Check, Partners' Apply to Partner), so the raspberry stays with Book
 * a Demo and the form's send (Connor, question 20, 2026-12-04).
 */
export function PrimaryButton({
  to,
  kind = "main",
  className = "",
  children,
}: {
  to: string;
  kind?: keyof typeof KINDS;
  className?: string;
  children: ReactNode;
}): ReactElement {
  const classes = `inline-block rounded-btn px-22 py-14 text-body leading-125 font-medium no-underline transition-colors ${KINDS[kind]} ${className}`;
  // A jump within the page or an email link is a plain anchor; only our own pages use the router.
  if (!to.startsWith("/")) {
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
