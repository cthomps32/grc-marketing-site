import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router";

/**
 * The canvas's outline button on paper and surface sections: plum border and text, filling plum
 * with paper text on hover, so the change shows on the pink band too (Connor, 2026-12-03). For
 * second actions beside or instead of the raspberry main one (CLAUDE.md, Brand).
 */
export function OutlineButton({ to, children }: { to: string; children: ReactNode }): ReactElement {
  return (
    <Link
      to={to}
      prefetch="intent"
      className="self-start rounded-btn border border-plum px-20 py-12 text-body font-medium text-plum no-underline transition-colors hover:bg-plum hover:text-paper"
    >
      {children}
    </Link>
  );
}
