import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router";

const TONES = {
  paper: "border-plum text-plum hover:bg-plum hover:text-paper",
  night: "border-paper text-paper hover:bg-surface hover:text-night",
} as const;

/**
 * The canvas's outline button. On paper and surface sections: plum border and text, filling plum
 * with paper text on hover, so the change shows on the pink band too (Connor, 2026-12-03). On the
 * night gradient: paper border and text, filling with the surface pink on hover (canvas `.btn2` in
 * the Resources hero). For second actions beside or instead of the raspberry main one (CLAUDE.md,
 * Brand).
 */
export function OutlineButton({
  to,
  children,
  tone = "paper",
}: {
  to: string;
  children: ReactNode;
  tone?: keyof typeof TONES;
}): ReactElement {
  return (
    <Link
      to={to}
      prefetch="intent"
      className={`self-start rounded-btn border px-20 py-12 text-body font-medium no-underline transition-colors ${TONES[tone]}`}
    >
      {children}
    </Link>
  );
}
