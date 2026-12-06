import { CircleAlert } from "lucide-react";
import type { ReactElement, RefObject } from "react";

import type { CopyNode } from "../../content/copyTree";
import { Copy } from "../Copy";

/** One summary line: the field it jumps to and its error message as plain text. */
export interface SummaryLink {
  fieldId: string;
  /** Plain text, since a link inside the summary's link would be invalid HTML. */
  text: string;
}

/**
 * The error summary at the top of a form (standards 3.17): a group named by its heading, which
 * the form focuses after each failed send (useErrorSummary), linking to each failing field.
 * Postcondition: with keepAddress, a link moves focus to its field without changing the address,
 * for pages whose address must stay as it is (the upload page's link token).
 */
export function ErrorSummary({
  summaryRef,
  headingId,
  heading,
  links,
  keepAddress = false,
}: {
  summaryRef: RefObject<HTMLDivElement | null>;
  headingId: string;
  heading: readonly CopyNode[];
  links: readonly SummaryLink[];
  keepAddress?: boolean | undefined;
}): ReactElement {
  return (
    <div
      ref={summaryRef}
      tabIndex={-1}
      role="group"
      aria-labelledby={headingId}
      className="rounded-md border border-error px-16 py-14 text-error"
    >
      <p id={headingId} className="flex items-center gap-8 text-body font-medium">
        <CircleAlert aria-hidden="true" size={18} />
        <Copy nodes={heading} />
      </p>
      <ul className="mt-8 flex flex-col gap-4 pl-26 text-small">
        {links.map(({ fieldId, text }) => (
          <li key={fieldId}>
            <a
              href={`#${fieldId}`}
              className="text-error underline underline-offset-3"
              onClick={
                keepAddress
                  ? (event) => {
                      event.preventDefault();
                      document.getElementById(fieldId)?.focus();
                    }
                  : undefined
              }
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
