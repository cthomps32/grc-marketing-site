// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import type { CopySection } from "../content/copyTree";
import { CloseSection } from "./CloseSection";

const CLOSE: CopySection = {
  heading: "Bring Your Audit Plan to a 30-Minute Demo",
  fields: [
    { key: "Button", value: ["Book a Demo"] },
    { key: "Link", value: ["Talk to an Auditor"] },
  ],
  blocks: [{ tag: "p", children: ["We show you the software."] }],
};

describe("CloseSection", () => {
  afterEach(cleanup);

  it("puts a Link line beside Book a Demo", async () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <CloseSection section={CLOSE} links={{ "Talk to an Auditor": "/talk-to-an-auditor" }} />
        ),
      },
    ]);
    render(<Stub />);
    expect((await screen.findByRole("link", { name: "Book a Demo" })).getAttribute("href")).toBe(
      "/demo",
    );
    expect(screen.getByRole("link", { name: "Talk to an Auditor" }).getAttribute("href")).toBe(
      "/talk-to-an-auditor",
    );
  });

  it("leads with a free tool's own action, with Book a Demo as a link", async () => {
    const section: CopySection = {
      heading: "See It on Your Own Data",
      fields: [
        { key: "Button", value: ["Get a Starter Pack"] },
        { key: "Link", value: ["Book a Demo"] },
      ],
      blocks: [{ tag: "p", children: ["Our free check."] }],
    };
    const links = { "Get a Starter Pack": "/starter-pack", "Book a Demo": "/demo" };
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <CloseSection section={section} links={links} action="Get a Starter Pack" />
        ),
      },
    ]);
    render(<Stub />);
    const main = await screen.findByRole("link", { name: "Get a Starter Pack" });
    expect(main.getAttribute("href")).toBe("/starter-pack");
    expect(main.className).toContain("bg-raspberry");
    expect(screen.getByRole("link", { name: "Book a Demo" }).className).not.toContain(
      "bg-raspberry",
    );
    // Without the action, the same copy is a mistake and fails.
    expect(() => render(<CloseSection section={section} links={links} />)).toThrow(
      'expected "Button: Book a Demo"',
    );
  });

  it("fails when a close Link line has no path", () => {
    expect(() => render(<CloseSection section={CLOSE} />)).toThrow(
      'No path given for the link "Talk to an Auditor"',
    );
  });
});
