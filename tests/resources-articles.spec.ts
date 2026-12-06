import { expect, test } from "@playwright/test";

const PATH = "/resources/articles";

test.describe("Articles (sitemap 5b)", () => {
  test("shows the title, the hero with its byline, and every topic", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Articles | Countersign");
    await expect(page.locator("main p").first()).toHaveText("Resources");
    await expect(page.locator("h1")).toHaveText("Articles on ERP Access Risk");
    await expect(page.getByText("Written by Connor Thompson, CIA, CISA, CISSP")).toBeVisible();
    await expect(page.locator("main h2")).toHaveText([
      "Access Models",
      "Why Sensitive Access Matters",
      "The Five Key Areas to Control",
      "Mitigating Controls for SoD Conflicts",
      "What to Test in a User Access Review",
      "SOX Access Testing",
      "See These Risks in Your Own Reports",
    ]);
  });

  test("lists all 21 articles, each linking to its own page", async ({ page }) => {
    await page.goto(PATH);
    const rows = page.locator("main ul li");
    await expect(rows).toHaveCount(21);
    await expect(
      page.getByRole("link", {
        name: "How NetSuite Access Works, and Where a Role Review Misses It",
      }),
    ).toHaveAttribute("href", "/resources/articles/netsuite-access-model");
    await expect(rows.last()).toContainText("Every ERP");
  });
});
