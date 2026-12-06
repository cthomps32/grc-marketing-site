// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import type { CopyElement } from "../../content/copyTree";
import { SystemTiles } from "./SystemTiles";

const row = (...cells: string[]): CopyElement => ({
  tag: "tr",
  children: cells.map((text) => ({ tag: "td", children: [text] })),
});

const table = (...rows: CopyElement[]): CopyElement => ({
  tag: "table",
  children: [
    { tag: "thead", children: [row("System", "Stage", "Back of the tile")] },
    { tag: "tbody", children: rows },
  ],
});

const NETSUITE = row("Oracle NetSuite", "Ready", "Release v1.0 covers an example release.");
const CONCUR = row("SAP Concur", "Ready", "Another fact.");

/** Renders the tiles; with links, inside a router so each link can render (and catch errors). */
function renderTiles(
  tiles: CopyElement,
  links?: Readonly<Record<string, { to: string; label: string }>>,
) {
  const tree = (
    <>
      <h2 id="systems">Systems</h2>
      <SystemTiles table={tiles} labelledBy="systems" links={links} />
    </>
  );
  if (!links) return render(tree);
  const Stub = createRoutesStub([{ path: "/", Component: () => tree }]);
  return render(<Stub />);
}

describe("SystemTiles", () => {
  afterEach(cleanup);

  it("names each tile by its system, describes it by its fact, and makes it a tab stop", () => {
    renderTiles(table(NETSUITE, CONCUR));
    const list = screen.getByRole("list", { name: "Systems" });
    const tile = within(list).getByRole("group", { name: "Oracle NetSuite" });
    expect(tile.getAttribute("tabindex")).toBe("0");
    expect(tile.getAttribute("aria-describedby")).toBe(
      screen.getByText("Release v1.0 covers an example release.").id,
    );
    expect(within(tile).getByText("Ready")).toBeTruthy();
    expect(within(list).getAllByRole("group")).toHaveLength(2);
  });

  it("turns back to the front on Escape until focus leaves (WCAG 1.4.13)", () => {
    renderTiles(table(NETSUITE));
    const tile = screen.getByRole("group", { name: "Oracle NetSuite" });
    fireEvent.keyDown(tile, { key: "Escape" });
    expect(tile.dataset.resting).toBe("true");
    fireEvent.blur(tile);
    expect(tile.dataset.resting).toBeUndefined();
  });

  it("hides the back's repeat of the name from screen readers", () => {
    renderTiles(table(NETSUITE));
    const names = screen.getAllByText("Oracle NetSuite");
    expect(names.map((name) => name.getAttribute("aria-hidden"))).toEqual([null, "true"]);
  });

  it("refuses a stage other than Ready, and a last row of three", () => {
    expect(() => renderTiles(table(row("Oracle NetSuite", "Final review", "Not yet.")))).toThrow(
      /not a Ready system/,
    );
    expect(() => renderTiles(table(NETSUITE, CONCUR, NETSUITE))).toThrow(/row of three/);
  });

  it("puts a system's page link under its tile, outside the part that turns (W-0281)", () => {
    renderTiles(table(NETSUITE, CONCUR), {
      "Oracle NetSuite": { to: "/erp-systems/netsuite", label: "Explore NetSuite Coverage" },
    });
    const link = screen.getByRole("link", { name: "Explore NetSuite Coverage" });
    expect(link.getAttribute("href")).toBe("/erp-systems/netsuite");
    expect(link.closest(".system-tile")).toBeNull();
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("refuses a tile link whose system has no tile", () => {
    expect(() =>
      render(
        <SystemTiles
          table={table(NETSUITE)}
          labelledBy="systems"
          links={{ "Renamed ERP": { to: "/erp-systems/netsuite", label: "Explore" } }}
        />,
      ),
    ).toThrow(/"Renamed ERP" has a tile link but no tile/);
  });
});
