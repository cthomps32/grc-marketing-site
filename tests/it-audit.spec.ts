import { expect, type Page, test } from "@playwright/test";

const PATH = "/solutions/it-audit";
const TOPICS = [
  "Findings That Show Their Work",
  "Conflicts You Can Act On",
  "Sensitive Access Beyond SoD",
  "Rules That Keep Up with Each Release",
  "Access Reviews Reviewers Can Judge",
];

/** Waits until React has hydrated the first tab, so key presses reach its handler. */
async function waitForTabs(page: Page): Promise<void> {
  await page.waitForFunction(() => {
    const tab = document.querySelector('[role="tab"]');
    return tab !== null && Object.keys(tab).some((key) => key.startsWith("__reactFiber"));
  });
}

test.describe("IT Audit, layout D topic explorer (W-0116)", () => {
  test("shows the title, the team label, and one tab per topic", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("IT Audit | Countersign");
    await expect(page.getByText("Solutions for IT Audit")).toBeVisible();
    await expect(page.locator("h1")).toHaveText("Test User Access and SoD Down to the Entitlement");
    await expect(page.getByRole("tab")).toHaveText(TOPICS.map((topic) => new RegExp(topic)));
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
  });

  test("moves between topics with the keyboard", async ({ page }) => {
    await page.goto(PATH);
    await expect
      .poll(() =>
        waitForTabs(page).then(
          () => true,
          () => false,
        ),
      )
      .toBe(true);
    const first = page.getByRole("tab", { name: TOPICS[0] });
    await first.focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("tab", { name: TOPICS[1] })).toBeFocused();
    await expect(page.getByRole("tabpanel")).toContainText("You choose which access levels count");
    await page.keyboard.press("End");
    await expect(page.getByRole("tabpanel")).toContainText("See User Access Reviews");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("tabpanel")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "See User Access Reviews" })).toBeFocused();
  });

  test("offers Talk to an Auditor in the hero and the close", async ({ page }) => {
    await page.goto(PATH);
    const talk = page.locator("main").getByRole("link", { name: "Talk to an Auditor" });
    await expect(talk).toHaveCount(2);
    for (const link of await talk.all()) {
      await expect(link).toHaveAttribute("href", "/talk-to-an-auditor");
    }
  });

  test("has no sideways scroll on a 320px phone", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(PATH);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBeLessThanOrEqual(320);
  });
});

test.describe("IT Audit without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("shows every topic in order, with no tabs", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.getByRole("tab")).toHaveCount(0);
    await expect(page.locator("main h3")).toHaveText(TOPICS);
    for (const topic of TOPICS) {
      await expect(page.getByRole("heading", { level: 3, name: topic })).toBeVisible();
    }
  });
});
