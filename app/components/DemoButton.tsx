import type { ReactElement } from "react";

import { DEMO_PATH } from "../content/navigation";
import { PrimaryButton } from "./PrimaryButton";

/**
 * The raspberry Book a Demo button from the canvas (`.btn`): the header, every dropdown's side card,
 * the phone menu, and most heroes and closes. Its label is fixed site-wide (WCAG 3.2.6).
 */
export function DemoButton({ className = "" }: { className?: string }): ReactElement {
  return (
    <PrimaryButton to={DEMO_PATH} className={className}>
      Book a Demo
    </PrimaryButton>
  );
}
