import { expect, test } from "@playwright/test";

const PATH = "/pricing";

test.describe("Pricing (sitemap 5)", () => {
  test("shows the title, the plan ladder, both tables, and every section", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Pricing | Countersign");
    await expect(page.locator("h1")).toHaveText("Pricing for ERP Access Risk Reporting");
    await expect(page.locator("main h2")).toHaveText([
      "Plans",
      "Compare Plans",
      "Add-Ons",
      "How We Count Users and Systems",
      "Design Partners",
      "Pricing Questions",
      "Get a Quote for Your Systems",
    ]);
    // Rows, never cards (bans 2 and 6): each plan's name, then its price as a plain line.
    await expect(page.locator("main h3")).toHaveText([
      "Essentials",
      "Professional",
      "Enterprise",
      "Enterprise Intelligence",
    ]);
    await expect(page.getByText("From $24,000 a year", { exact: true })).toBeVisible();
    await expect(page.getByRole("table")).toHaveCount(2);
  });

  test("keeps the copy file's in-page ids and links the questions page", async ({ page }) => {
    await page.goto(PATH);
    for (const id of [
      "plans",
      "compare",
      "add-ons",
      "how-we-count",
      "design-partners",
      "questions",
    ]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    await expect(
      page.locator("main").getByRole("link", { name: "Read the Pricing Questions" }),
    ).toHaveAttribute("href", "/pricing/questions");
  });
});
