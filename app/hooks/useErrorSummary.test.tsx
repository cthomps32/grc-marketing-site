// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { useErrorSummary } from "./useErrorSummary";

/** A form stand-in: the summary box shows while there are errors, as in both forms. */
function Harness(): ReactElement {
  const { errors, summaryRef, showErrors, clearErrors, failed } = useErrorSummary<
    "name" | "email"
  >();
  return (
    <>
      <button
        type="button"
        onClick={() => {
          showErrors(["email"]);
        }}
      >
        Fail
      </button>
      <button type="button" onClick={clearErrors}>
        Clear
      </button>
      <p data-testid="state">
        {errors.join(",")}|{String(failed("name"))},{String(failed("email"))}
      </p>
      {errors.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="group" aria-label="Summary" />
      )}
    </>
  );
}

const state = () => screen.getByTestId("state").textContent;

describe("useErrorSummary", () => {
  afterEach(cleanup);

  it("starts with no errors and no summary", () => {
    render(<Harness />);
    expect(state()).toBe("|false,false");
    expect(screen.queryByRole("group")).toBeNull();
  });

  it("shows the errors and focuses the summary each time a send fails", () => {
    render(<Harness />);
    const fail = screen.getByRole("button", { name: "Fail" });
    fireEvent.click(fail);
    expect(state()).toBe("email|false,true");
    expect(document.activeElement).toBe(screen.getByRole("group"));

    // A second failure with the same errors still takes focus back to the summary.
    fail.focus();
    fireEvent.click(fail);
    expect(document.activeElement).toBe(screen.getByRole("group"));
  });

  it("clears the errors and the summary", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Fail" }));
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(state()).toBe("|false,false");
    expect(screen.queryByRole("group")).toBeNull();
  });
});
