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

  it("fails when a close Link line has no path", () => {
    expect(() => render(<CloseSection section={CLOSE} />)).toThrow(
      'No path given for the link "Talk to an Auditor"',
    );
  });
});
