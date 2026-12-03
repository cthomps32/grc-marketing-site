import { expect, test } from "@playwright/test";

const PATH = "/solutions/internal-audit";

test.describe("Internal Audit (sitemap 3c)", () => {
  test("labels the page for its team and opens each row with a question", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Internal Audit | Countersign");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /^For chief audit executives and internal audit directors:/,
    );
    await expect(page.getByText("Solutions for Internal Audit")).toBeVisible();
    await expect(page.locator("h1")).toHaveText(
      "Access Risk Coverage Internal Audit Can Stand Behind",
    );
    await expect(page.locator("main h3")).toHaveText([
      "Rules You Can Defend to the Audit Committee",
      "Evidence That Ties Back to the ERP",
      "Consistent Reports Across Every ERP",
      "A Summary Management Can Act On",
      "Pricing You Can Plan Around",
    ]);
    await expect(page.getByText("Will management know what to fix first?")).toBeVisible();
  });

  test("offers Talk to an Auditor in the hero and the close", async ({ page }) => {
    await page.goto(PATH);
    const talk = page.locator("main").getByRole("link", { name: "Talk to an Auditor" });
    await expect(talk).toHaveCount(2);
    for (const link of await talk.all()) {
      await expect(link).toHaveAttribute("href", "/talk-to-an-auditor");
    }
  });

  test("links each row to its proof page", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "See the Audit Trail" })).toHaveAttribute(
      "href",
      "/product/audit-trail",
    );
    await expect(main.getByRole("link", { name: "See the Plans" })).toHaveAttribute(
      "href",
      "/pricing",
    );
  });

  test("has no sideways scroll on a 320px phone", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(PATH);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBeLessThanOrEqual(320);
  });
});
