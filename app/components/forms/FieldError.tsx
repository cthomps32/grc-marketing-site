import { CircleAlert } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

import { errorId } from "../../forms/fieldWiring";

/**
 * A field's error line (standards 3.17): text and an icon, not color alone, under the id the
 * field's aria-describedby names (errorId).
 * Precondition: rendered only while the field has failed.
 */
export function FieldError({
  fieldId,
  children,
}: {
  fieldId: string;
  children: ReactNode;
}): ReactElement {
  return (
    <p id={errorId(fieldId)} className="mt-6 flex items-center gap-6 text-small text-error">
      <CircleAlert aria-hidden="true" size={16} />
      {children}
    </p>
  );
}
