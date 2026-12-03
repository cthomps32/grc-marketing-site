import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router";

/**
 * The canvas's underlined text link on dark sections (`.lnk`): paper, ochre on hover. Labels are in
 * Title Case (W-0091). The focus ring comes from base.css.
 */
export function TextLink({ to, children }: { to: string; children: ReactNode }): ReactElement {
  return (
    <Link
      to={to}
      prefetch="intent"
      className="font-medium text-paper underline underline-offset-3 hover:text-ochre"
    >
      {children}
    </Link>
  );
}
