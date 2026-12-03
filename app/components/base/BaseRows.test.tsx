// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import type { CopyElement, CopySection } from "../../content/copyTree";
import { BaseRows } from "./BaseRows";
import { linkTo, type PageLinks } from "./pageLinks";

const cell = (tag: "th" | "td", text: string): CopyElement => ({ tag, children: [text] });

const TABLE: CopyElement = {
  tag: "table",
  children: [
    {
      tag: "thead",
      children: [{ tag: "tr", children: [cell("th", "ERP"), cell("th", "Upload")] }],
    },
    {
      tag: "tbody",
      children: [{ tag: "tr", children: [cell("td", "Example ERP"), cell("td", "Yes")] }],
    },
  ],
};

const SECTION: CopySection = {
  heading: "By ERP",
  fields: [{ key: "Link", value: ["See the Audit Trail"] }],
  blocks: [{ tag: "p", children: ["Read only."] }, { tag: "p", children: [] }, TABLE],
};

function renderRows(links: PageLinks) {
  const Stub = createRoutesStub([
    { path: "/", Component: () => <BaseRows sections={[SECTION]} links={links} /> },
  ]);
  return render(<Stub />);
}

describe("BaseRows", () => {
  afterEach(cleanup);

  it("shows the heading, the copy, and the link, and skips an emptied paragraph", async () => {
    const { container } = renderRows({ "See the Audit Trail": "/product/audit-trail" });
    expect(await screen.findByRole("heading", { level: 2, name: "By ERP" })).toBeTruthy();
    expect(container.querySelectorAll(".section-copy > p")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "See the Audit Trail" }).getAttribute("href")).toBe(
      "/product/audit-trail",
    );
  });

  it("labels each table row by its first cell and repeats the rows as labeled cards", async () => {
    renderRows({ "See the Audit Trail": "/product/audit-trail" });
    const table = await screen.findByRole("table", { name: "By ERP" });
    expect(within(table).getByRole("rowheader", { name: "Example ERP" })).toBeTruthy();
    const card = within(screen.getByRole("list", { name: "By ERP" })).getByRole("listitem");
    expect(within(card).getByText("Upload").tagName).toBe("DT");
    expect(within(card).getByText("Yes").tagName).toBe("DD");
  });

  it("keeps a Link line where the copy file puts it", async () => {
    const section: CopySection = {
      heading: "Get Ready",
      fields: [
        { key: "Link", value: ["See the Free Tools"], at: 1 },
        { key: "Link", value: ["See the Plans"], at: 2 },
      ],
      blocks: [
        { tag: "p", children: ["Free tools."] },
        { tag: "p", children: ["From Professional up."] },
      ],
    };
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <BaseRows
            sections={[section]}
            links={{ "See the Free Tools": "/a", "See the Plans": "/b" }}
          />
        ),
      },
    ]);
    const { container } = render(<Stub />);
    await screen.findByRole("heading", { name: "Get Ready" });
    const order = [...(container.querySelector(".section-copy")?.children ?? [])].map(
      (element) => element.textContent,
    );
    expect(order).toEqual([
      "Free tools.",
      "See the Free Tools",
      "From Professional up.",
      "See the Plans",
    ]);
  });

  it("shows a section's Button line as a link styled as the outline button", async () => {
    const section: CopySection = {
      heading: "Talk It Through",
      fields: [{ key: "Button", value: ["Talk to an Auditor"], at: 1 }],
      blocks: [{ tag: "p", children: ["A 30-minute call."] }],
    };
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <BaseRows sections={[section]} links={{ "Talk to an Auditor": "/talk-to-an-auditor" }} />
        ),
      },
    ]);
    render(<Stub />);
    const button = await screen.findByRole("link", { name: "Talk to an Auditor" });
    expect(button.getAttribute("href")).toBe("/talk-to-an-auditor");
    expect(button.className).toContain("border-plum");
  });

  it("fails when a Link line has no path", () => {
    expect(() => linkTo({}, "See the Audit Trail")).toThrow(
      'No path given for the link "See the Audit Trail"',
    );
  });
});
