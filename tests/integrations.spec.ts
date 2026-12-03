import { expect, test } from "@playwright/test";

const PATH = "/product/integrations";

test.describe("Integrations, base layout (W-0116)", () => {
  test("shows the menu label, the headline, and each section as a row", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PATH);
    await expect(page.locator("h1")).toHaveText("How Your Access Data Gets into Countersign");
    await expect(page.locator("h1").locator("xpath=preceding-sibling::p")).toHaveText("Product");
    await expect(page.locator("main h2")).toContainText([
      "Connect by API",
      "Upload an Export",
      "What We Read, and What We Don't",
      "By ERP",
      "Every Run Is Recorded",
      "See How Your Data Would Get In",
    ]);
  });

  test("links its buttons and Link lines to their pages", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "Get a Starter Pack" })).toHaveAttribute(
      "href",
      "/starter-pack",
    );
    await expect(main.getByRole("link", { name: "See Training and Docs" })).toHaveAttribute(
      "href",
      "/resources/training",
    );
    await expect(main.getByRole("link", { name: "See the Audit Trail" })).toHaveAttribute(
      "href",
      "/product/audit-trail",
    );
  });

  test("shows the ERP table on desktop, with each ERP as a row heading", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PATH);
    const table = page.getByRole("table");
    await expect(table).toBeVisible();
    await expect(table.getByRole("rowheader")).toHaveCount(4);
    await expect(page.locator(".copy-table-cards")).toBeHidden();
  });

  test("shows the ERP rows as labeled cards on phones", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(PATH);
    await expect(page.getByRole("table")).toBeHidden();
    const cards = page.locator(".copy-table-cards > li");
    await expect(cards).toHaveCount(4);
    await expect(cards.first().locator("dt")).toHaveText(["Connect by API", "Upload an export"]);
  });
});
