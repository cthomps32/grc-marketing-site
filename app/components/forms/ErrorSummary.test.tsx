// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { ErrorSummary } from "./ErrorSummary";

const LINKS = [
  { fieldId: "f-email", text: "Enter an email address." },
  { fieldId: "f-company", text: "Enter your company's name." },
];

function renderSummary(keepAddress?: boolean) {
  const summaryRef = createRef<HTMLDivElement>();
  render(
    <>
      <ErrorSummary
        summaryRef={summaryRef}
        headingId="f-summary"
        heading={["Fix these fields."]}
        links={LINKS}
        keepAddress={keepAddress}
      />
      <input id="f-email" aria-label="Email" />
      <input id="f-company" aria-label="Company" />
    </>,
  );
  return summaryRef;
}

describe("ErrorSummary", () => {
  afterEach(cleanup);

  it("is a focusable group named by its heading, with the ref on the box", () => {
    const summaryRef = renderSummary();
    const group = screen.getByRole("group", { name: "Fix these fields." });
    expect(summaryRef.current).toBe(group);
    expect(group.getAttribute("tabindex")).toBe("-1");
  });

  it("links to each field by its id, in order", () => {
    renderSummary();
    const links = screen.getAllByRole("link");
    expect(links.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
      ["Enter an email address.", "#f-email"],
      ["Enter your company's name.", "#f-company"],
    ]);
  });

  it("leaves a plain hash jump alone by default", () => {
    renderSummary();
    const click = new MouseEvent("click", { bubbles: true, cancelable: true });
    screen.getByRole("link", { name: "Enter your company's name." }).dispatchEvent(click);
    expect(click.defaultPrevented).toBe(false);
  });

  it("moves focus by hand without touching the address when asked to", () => {
    window.history.replaceState({}, "", "/upload");
    renderSummary(true);
    fireEvent.click(screen.getByRole("link", { name: "Enter your company's name." }));
    expect(document.activeElement).toBe(screen.getByLabelText("Company"));
    expect(window.location.hash).toBe("");
  });
});
