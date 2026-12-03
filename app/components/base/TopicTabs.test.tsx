// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import type { CopySection } from "../../content/copyTree";
import { TopicTabs } from "./TopicTabs";

const topic = (heading: string, text: string): CopySection => ({
  heading,
  fields: [],
  blocks: [{ tag: "p", children: [text] }],
});

const INTRO: CopySection = { heading: "What IT Audit Gets", fields: [], blocks: [] };
const TOPICS = [
  topic("Findings That Show Their Work", "Each finding names the user."),
  topic("Conflicts You Can Act On", "You choose which access levels count."),
  topic("Sensitive Access Beyond SoD", "One entitlement at a time."),
];

/** jsdom applies no CSS, so the shown panel is the one marked picked. */
function pickedPanel(): Element {
  const panels = document.querySelectorAll('[role="tabpanel"][data-picked="true"]');
  const [panel] = panels;
  if (panels.length !== 1 || !panel) throw new Error("expected exactly one picked panel");
  return panel;
}

function renderTabs() {
  const Stub = createRoutesStub([
    { path: "/", Component: () => <TopicTabs intro={INTRO} topics={TOPICS} links={{}} /> },
  ]);
  return render(<Stub />);
}

describe("TopicTabs", () => {
  afterEach(cleanup);

  it("shows the first topic and keeps every panel in the page", async () => {
    renderTabs();
    expect(await screen.findByRole("tablist", { name: "What IT Audit Gets" })).toBeTruthy();
    const tab = screen.getByRole("tab", { name: "Findings That Show Their Work" });
    expect(tab.getAttribute("aria-selected")).toBe("true");
    expect(pickedPanel().textContent).toContain("Each finding names the user.");
    expect(document.querySelectorAll('[role="tabpanel"]')).toHaveLength(3);
  });

  it("moves with the arrow keys, wraps, and jumps with Home and End", async () => {
    renderTabs();
    const first = await screen.findByRole("tab", { name: "Findings That Show Their Work" });
    fireEvent.keyDown(first, { key: "ArrowDown" });
    const second = screen.getByRole("tab", { name: "Conflicts You Can Act On" });
    expect(document.activeElement).toBe(second);
    expect(second.getAttribute("aria-selected")).toBe("true");
    expect(second.tabIndex).toBe(0);
    expect(first.tabIndex).toBe(-1);
    fireEvent.keyDown(second, { key: "End" });
    const last = screen.getByRole("tab", { name: "Sensitive Access Beyond SoD" });
    expect(document.activeElement).toBe(last);
    fireEvent.keyDown(last, { key: "ArrowDown" });
    expect(document.activeElement).toBe(first);
    fireEvent.keyDown(first, { key: "ArrowUp" });
    expect(document.activeElement).toBe(last);
    fireEvent.keyDown(last, { key: "Home" });
    expect(pickedPanel().textContent).toContain("Each finding names the user.");
  });

  it("opens a topic on click", async () => {
    renderTabs();
    fireEvent.click(await screen.findByRole("tab", { name: "Sensitive Access Beyond SoD" }));
    expect(pickedPanel().textContent).toContain("One entitlement at a time.");
  });
});
