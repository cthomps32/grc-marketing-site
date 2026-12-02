import type { ReactElement } from "react";
import { Link } from "react-router";

import { DEMO_PATH } from "../content/navigation";

/**
 * The raspberry Book a Demo button from the canvas (`.btn`): the header, every dropdown's side card,
 * and the phone menu. Raspberry is for the main action only (CLAUDE.md, Brand).
 */
export function DemoButton({ className = "" }: { className?: string }): ReactElement {
  return (
    <Link
      to={DEMO_PATH}
      prefetch="intent"
      className={`inline-block rounded-btn bg-raspberry px-22 py-14 text-body leading-125 font-medium text-white no-underline ring-1 ring-paper hover:bg-raspberry-hover ${className}`}
    >
      Book a Demo
    </Link>
  );
}
