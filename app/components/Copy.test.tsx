// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";

import type { CopyNode } from "../content/copyTree";
import { Copy } from "./Copy";

function renderCopy(nodes: CopyNode[]) {
  const Stub = createRoutesStub([{ path: "/", Component: () => <Copy nodes={nodes} /> }]);
  return render(<Stub />);
}

describe("Copy", () => {
  it("renders text, formatting, and lists as plain elements", () => {
    const { container } = renderCopy([
      { tag: "p", children: ["Every ", { tag: "strong", children: ["finding"] }, " traces back."] },
      { tag: "ul", children: [{ tag: "li", children: ["One"] }] },
      { tag: "hr", children: [] },
    ]);
    expect(container.innerHTML).toBe(
      "<p>Every <strong>finding</strong> traces back.</p><ul><li>One</li></ul><hr>",
    );
  });

  it("links our own pages through the router and others as plain links", () => {
    renderCopy([
      {
        tag: "p",
        children: [
          { tag: "a", href: "/pricing", children: ["Pricing"] },
          { tag: "a", href: "mailto:sales@example.com", children: ["Email"] },
        ],
      },
    ]);
    expect(screen.getByRole("link", { name: "Pricing" }).getAttribute("href")).toBe("/pricing");
    expect(screen.getByRole("link", { name: "Email" }).getAttribute("href")).toBe(
      "mailto:sales@example.com",
    );
  });

  it("shows an open tag as a highlighted mark", () => {
    renderCopy([
      { tag: "p", children: ["Fast. ", { tag: "mark", children: ["LAUNCH CHECK C-0001"] }] },
    ]);
    expect(screen.getByText("LAUNCH CHECK C-0001").tagName).toBe("MARK");
  });
});
