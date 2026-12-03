import { expect, test } from "@playwright/test";

const PATH = "/solutions/sox-access-testing";

test.describe("SOX Access Testing (sitemap 3i)", () => {
  test("opens each of the six rows with the tester's question", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.locator("h1")).toHaveText("SOX Access Testing for ERP Systems");
    await expect(page.locator("main h3")).toHaveText([
      "The Population",
      "The Rules",
      "The Level of Detail",
      "Covered Conflicts",
      "Reviews and Removals",
      "Changes Between Quarters",
    ]);
    await expect(
      page.getByText("Is this every user who can sign in, and how do you know?"),
    ).toBeVisible();
  });

  test("links the article, the KPMG source, and the release notes", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(
      main.getByRole("link", { name: "Read the Full SOX Access Testing Article" }),
    ).toHaveAttribute("href", "/resources/articles/sox-access-testing");
    await expect(main.getByRole("link", { name: "Read the KPMG Report" })).toHaveAttribute(
      "href",
      /^https:\/\/kpmg\.com\//,
    );
    await expect(main.getByRole("link", { name: "See the Release Notes" })).toHaveAttribute(
      "href",
      "/erp-systems/release-notes",
    );
  });
});
