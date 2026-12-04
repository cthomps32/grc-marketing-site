import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router";

/** A link to a file we serve, such as a datasheet PDF, which the router has no page for. */
const FILE = /\.pdf$/i;

const TONES = {
  /** On dark sections (the canvas's `.lnk`): paper, ochre on hover. */
  night: "text-paper hover:text-ochre",
  /** On paper and surface sections: plum, night on hover. */
  paper: "text-plum hover:text-ink",
};

/**
 * The canvas's underlined text link to one of our pages, or to a file we serve (loaded as a full
 * page, since the router has no route for it). Labels are in Title Case (W-0091). The focus ring
 * comes from base.css.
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
      prefetch={FILE.test(to) ? "none" : "intent"}
      reloadDocument={FILE.test(to)}
      className={`font-medium underline underline-offset-3 ${TONES[tone]} ${className}`}
    >
      {children}
    </Link>
  );
}
