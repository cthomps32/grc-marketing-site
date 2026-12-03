import { expect, test } from "@playwright/test";

const PATH = "/product/audit-trail";

test.describe("Report Audit Trail, editorial layout E (W-0116)", () => {
  test("shows the headline, every section, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.locator("h1")).toHaveText("Access Reports Testers Can Trust");
    await expect(page.locator("main h2")).toHaveText([
      "What the Audit Trail Holds",
      "Why It Matters for Testing",
      "Sealed When It Runs",
      "Every Finding Shows Its Work",
      "Runs Kept Between Quarters",
      "Rulesets Released Like Software",
      "See a Report's Audit Trail in a 30-Minute Demo",
    ]);
  });

  test("shows each margin fact and the pulled line, with no extra landmarks", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.getByText("NetSuite's current ruleset release, v1.0")).toBeVisible();
    await expect(page.getByText("If testers can't be sure a report is complete")).toBeVisible();
    await expect(page.locator("main aside")).toHaveCount(0);
  });

  test("links its buttons and Link lines to their pages", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "Get a Starter Pack" })).toHaveAttribute(
      "href",
      "/starter-pack",
    );
    await expect(main.getByRole("link", { name: "Read How We Build Rulesets" })).toHaveAttribute(
      "href",
      "/product/how-we-build-rulesets",
    );
  });

  test("has no sideways scroll on a 320px phone", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(PATH);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBeLessThanOrEqual(320);
  });
});
