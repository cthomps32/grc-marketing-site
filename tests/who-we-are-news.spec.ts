import { expect, test } from "@playwright/test";

const PATH = "/who-we-are/news";

test.describe("News (sitemap 6a)", () => {
  test("shows the title, the hero, and the months newest first", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("News | Countersign");
    await expect(page.locator("h1")).toHaveText("Countersign News");
    await expect(page.locator("main h2")).toHaveText([
      "January 2027",
      "December 2026",
      "November 2026",
      "See What's New in a 30-Minute Demo",
    ]);
    await expect(page.locator("main li")).toHaveCount(6);
  });

  test("shows each item's date beside its title and summary", async ({ page }) => {
    await page.goto(PATH);
    const item = page
      .locator("main li")
      .filter({ hasText: "NetSuite Standard Ruleset v1.0 Released" });
    await expect(item).toContainText("17 November 2026");
    await expect(item).toContainText("Our first ruleset release covers NetSuite 2026.2");
    // News items have no page of their own, so their titles aren't links.
    await expect(item.getByRole("link")).toHaveCount(0);
  });

  test("links the months to their pages and leaves out Follow Along for now", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "Read the Articles" })).toHaveAttribute(
      "href",
      "/resources/articles",
    );
    await expect(main.getByRole("link", { name: "See the Release Notes" })).toHaveAttribute(
      "href",
      "/erp-systems/release-notes",
    );
    // The company LinkedIn page doesn't exist yet (WEB-005), so its section stays off.
    await expect(page.getByRole("heading", { name: "Follow Along" })).toHaveCount(0);
    await expect(main.getByRole("link", { name: "Follow Countersign on LinkedIn" })).toHaveCount(0);
    await expect(main.getByRole("link", { name: "Book a Demo" })).toHaveCount(2);
  });
});
