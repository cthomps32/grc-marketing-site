// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { CopySection } from "../content/copyTree";
import { SplitHero } from "./SplitHero";

const HERO: CopySection = {
  heading: "Hero",
  fields: [],
  blocks: [
    { tag: "h1", children: ["20 Key Access Risks, Checked Against Your Data"] },
    { tag: "p", children: ["Send us user access reports from your ERP."] },
  ],
};

// Stands in for the scene module; the stubbed media query below stops the wrapper loading it.
const load = () => Promise.reject(new Error("not loaded in this test"));

describe("SplitHero", () => {
  beforeEach(() => {
    // Every media query matches, so the wrapper sees "900px and under" and draws no graphic.
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: true, media: query }));
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows no buttons or links with action none, for a hero that has none (Starter Pack)", async () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <SplitHero
            hero={HERO}
            action="none"
            load={load}
            description="Graphic: the free check in four steps."
            graphicHeight="hero-h-520"
          />
        ),
      },
    ]);
    render(<Stub />);
    expect(await screen.findByRole("heading", { level: 1 })).toBeTruthy();
    expect(screen.queryAllByRole("link")).toHaveLength(0);
    expect(screen.getByText("Graphic: the free check in four steps.")).toBeTruthy();
  });
});
