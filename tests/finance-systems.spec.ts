import { expect, test } from "@playwright/test";

const PATH = "/solutions/finance-systems";

test.describe("ERP and Finance Systems Teams (sitemap 3g)", () => {
  test("shows the title, the team label, and the five numbered steps", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("ERP and Finance Systems Teams | Countersign");
    await expect(page.getByText("Solutions for ERP and Finance Systems Teams")).toBeVisible();
    await expect(page.locator("h1")).toHaveText(
      "Clean Up ERP Access with a Clear Reason for Every Fix",
    );
    await expect(page.locator("main ol h3")).toHaveText([
      "Rules Your ERP Doesn't Ship With",
      "Findings Grouped by Role and Owner",
      "Change the Role, Then Check It",
      "When Access Can't Be Removed",
      "Consulting Hours to Fit the Rules to Your Roles",
    ]);
  });

  test("lands See Access Cleanup and Role Redesign on its Solutions row", async ({ page }) => {
    await page.goto(PATH);
    await page.getByRole("link", { name: "See Access Cleanup and Role Redesign" }).click();
    await expect(page).toHaveURL(/\/solutions#access-cleanup$/);
    await expect(page.locator("#access-cleanup")).toBeInViewport();
  });

  test("links the plans", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.locator("main").getByRole("link", { name: "See the Plans" })).toHaveAttribute(
      "href",
      "/pricing",
    );
  });
});
