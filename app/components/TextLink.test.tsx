// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import { TextLink } from "./TextLink";

function renderLink(to: string) {
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: () => (
        <TextLink to={to} tone="paper">
          Go
        </TextLink>
      ),
    },
  ]);
  return render(<Stub />);
}

describe("TextLink", () => {
  afterEach(cleanup);

  it("points at the file a datasheet link names", async () => {
    renderLink("/datasheets/netsuite-datasheet.pdf");
    expect((await screen.findByRole("link", { name: "Go" })).getAttribute("href")).toBe(
      "/datasheets/netsuite-datasheet.pdf",
    );
  });

  it("links a page as usual", async () => {
    renderLink("/product");
    expect((await screen.findByRole("link", { name: "Go" })).getAttribute("href")).toBe("/product");
  });
});
