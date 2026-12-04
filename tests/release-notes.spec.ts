import { expect, test } from "@playwright/test";

const PATH = "/erp-systems/release-notes";

test.describe("Ruleset Release Notes (sitemap 4e)", () => {
  test("shows the title, the menu label, each release, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Ruleset Release Notes | Countersign");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /^A public summary of each Countersign ruleset release/,
    );
    await expect(page.locator("main p").first()).toHaveText("ERP Systems");
    await expect(page.locator("h1")).toHaveText("Ruleset Release Notes");
    await expect(page.locator("main h2")).toHaveText([
      "NetSuite Standard Ruleset v1.0",
      "SAP Concur Standard Ruleset v1.0",
      "Oracle Fusion Cloud Standard Ruleset v1.0",
      "Business Central Standard Ruleset v1.0",
      "What Customers Get with Each Release",
      "See How a Release Reaches Your Reports",
    ]);
  });

  test("shows the margin facts and the pulled line, and links the starter pack", async ({
    page,
  }) => {
    await page.goto(PATH);
    await expect(page.getByText("Approved 17 November 2026.")).toBeVisible();
    await expect(page.getByText("Every report says which ruleset release it used.")).toBeVisible();
    await expect(
      page.locator("main").getByRole("link", { name: "Get a Starter Pack" }),
    ).toHaveAttribute("href", "/starter-pack");
  });
});
