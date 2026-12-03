import { expect, test } from "@playwright/test";

const PATH = "/solutions/audit-firms";

test.describe("For Audit and Advisory Firms (sitemap 3j)", () => {
  test("shows the headline, every section, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.locator("h1")).toHaveText("For Audit and Advisory Firms");
    await expect(page.locator("main h2")).toHaveText([
      "A Premium Ruleset Model",
      "Built From the Vendor's Own Sources",
      "Release Notes You Can Cite",
      "The Same Report Across Your Clients",
      "What We Don't Claim",
      "Talk It Through With a Certified Internal Auditor",
      "Partner With Us",
      "See the Software in Action or Discuss Partnership Opportunities",
    ]);
    await expect(page.getByText("Each ready system has a one-page datasheet")).toBeVisible();
  });

  test("sends Talk to an Auditor from the hero and the consulting row", async ({ page }) => {
    await page.goto(PATH);
    const talk = page.locator("main").getByRole("link", { name: "Talk to an Auditor" });
    await expect(talk).toHaveCount(2);
    for (const link of await talk.all()) {
      await expect(link).toHaveAttribute("href", "/talk-to-an-auditor");
    }
  });

  test("links the product, the release notes, and the partner program", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "See the Product" })).toHaveAttribute(
      "href",
      "/product",
    );
    await expect(main.getByRole("link", { name: "See the Release Notes" })).toHaveAttribute(
      "href",
      "/erp-systems/release-notes",
    );
    await expect(main.getByRole("link", { name: "See the Partner Program" })).toHaveAttribute(
      "href",
      "/who-we-are/partners",
    );
  });

  test("has no sideways scroll on a 320px phone", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(PATH);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBeLessThanOrEqual(320);
  });
});
