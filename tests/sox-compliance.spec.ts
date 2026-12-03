import { expect, test } from "@playwright/test";

const PATH = "/solutions/sox-compliance";

test.describe("SOX and Compliance (sitemap 3e)", () => {
  test("shows the title, the team label, every row, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("SOX and Compliance | Countersign");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /^For SOX program and compliance managers:/,
    );
    await expect(page.getByText("Solutions for SOX and Compliance")).toBeVisible();
    await expect(page.locator("h1")).toHaveText(
      "Consistent Access Control Reporting for Your SOX Program",
    );
    await expect(page.locator("main h2")).toHaveText([
      "Reports You Can Compare, Quarter to Quarter",
      "Track Remediation Between Quarters",
      "Covered Risks Cleared with a Reason",
      "Start Without Building Rules from Scratch",
      "Access Reviews on the Same Rules",
      "Talk Through Your SOX Access Controls",
    ]);
  });

  test("links the starter pack, the plans, and access reviews", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "Get a Starter Pack" })).toHaveAttribute(
      "href",
      "/starter-pack",
    );
    await expect(main.getByRole("link", { name: "See the Plans" })).toHaveAttribute(
      "href",
      "/pricing",
    );
    await expect(main.getByRole("link", { name: "See User Access Reviews" })).toHaveAttribute(
      "href",
      "/product/access-reviews",
    );
  });

  test("has no sideways scroll on a 320px phone", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(PATH);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBeLessThanOrEqual(320);
  });
});
