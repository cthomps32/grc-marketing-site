import type { RefObject } from "react";
import { useEffect, useRef, useState } from "react";

/** A form's field errors and the summary box that lists them. */
export interface ErrorSummaryState<Field extends string> {
  /** The fields that failed the last send, in the order given. */
  errors: readonly Field[];
  /** Attach to the summary box, so it can take focus. */
  summaryRef: RefObject<HTMLDivElement | null>;
  /** Show these errors and focus the summary, even when they match the last ones. */
  showErrors: (fields: readonly Field[]) => void;
  /** Drop every error without moving focus. */
  clearErrors: () => void;
  /** Whether a field failed the last send. */
  failed: (field: Field) => boolean;
}

/**
 * Field errors for a form, with the summary focused each time a send fails on them (standards
 * 3.17). A counter, not the error list, drives the focus, so a repeat failure with the same
 * fields still moves focus back to the summary.
 * Precondition: the caller renders the summary box with summaryRef while errors is non-empty.
 */
export function useErrorSummary<Field extends string>(): ErrorSummaryState<Field> {
  const summaryRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<readonly Field[]>([]);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown > 0) summaryRef.current?.focus();
  }, [shown]);

  return {
    errors,
    summaryRef,
    showErrors: (fields) => {
      setErrors(fields);
      setShown((count) => count + 1);
    },
    clearErrors: () => {
      setErrors([]);
    },
    failed: (field) => errors.includes(field),
  };
}
