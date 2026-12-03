import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router";

const TONES = {
  /** On dark sections (the canvas's `.lnk`): paper, ochre on hover. */
  night: "text-paper hover:text-ochre",
  /** On paper and surface sections: plum, night on hover. */
  paper: "text-plum hover:text-ink",
};

/**
 * The canvas's underlined text link to one of our pages. Labels are in Title Case (W-0091). The
 * focus ring comes from base.css.
 */
export function TextLink({
  to,
  tone,
  className = "",
  children,
}: {
  to: string;
  tone: keyof typeof TONES;
  /** Layout from the section, such as self-start in a column. */
  className?: string;
  children: ReactNode;
}): ReactElement {
  return (
    <Link
      to={to}
      prefetch="intent"
      className={`font-medium underline underline-offset-3 ${TONES[tone]} ${className}`}
    >
      {children}
    </Link>
  );
}
