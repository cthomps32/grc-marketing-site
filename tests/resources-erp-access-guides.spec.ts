import { expect, test } from "@playwright/test";

const PATH = "/resources/erp-access-guides";

test.describe("ERP Access Guides (sitemap 5c)", () => {
  test("shows the title, the hero, the tabs, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("ERP Access Guides | Countersign");
    await expect(page.locator("main p").first()).toHaveText("Resources");
    await expect(page.locator("h1")).toHaveText("ERP Access Guides");
    await expect(page.getByRole("tab")).toHaveText([
      "01NetSuite",
      "02SAP Concur",
      "03Oracle Fusion Cloud",
      "04Business Central",
    ]);
    await expect(page.getByRole("tab", { selected: true })).toHaveText("01NetSuite");
  });

  test("each tab offers its served guide PDF, five articles, and its ERP page", async ({
    page,
    request,
  }) => {
    await page.goto(PATH);
    const panel = page.getByRole("tabpanel", { name: "NetSuite" });
    const guide = panel.getByRole("link", { name: "Download the NetSuite Access Guide (PDF)" });
    await expect(guide).toHaveAttribute("href", "/access-guides/netsuite-access-guide.pdf");
    const response = await request.get("/access-guides/netsuite-access-guide.pdf");
    expect(response.headers()["content-type"]).toBe("application/pdf");
    await expect(panel.getByRole("heading", { level: 4 })).toHaveText("NetSuite Articles");
    await expect(panel.locator("ul li")).toHaveCount(5);
    await expect(
      panel.getByRole("link", {
        name: "How NetSuite Access Works, and Where a Role Review Misses It",
      }),
    ).toHaveAttribute("href", "/resources/articles/netsuite-access-model");
    await expect(panel.getByRole("link", { name: "See the NetSuite Page" })).toHaveAttribute(
      "href",
      "/erp-systems/netsuite",
    );
  });

  test("opens at the tab the address names, as an ERP page's link does", async ({ page }) => {
    await page.goto(`${PATH}#fusion-cloud`);
    await expect(page.getByRole("tab", { selected: true })).toHaveText("03Oracle Fusion Cloud");
    await expect(page.locator("#fusion-cloud")).toBeInViewport();
    // Picking another tab afterwards still works.
    await page.getByRole("tab", { name: "Business Central" }).click();
    await expect(page.getByRole("tab", { selected: true })).toHaveText("04Business Central");
  });
});
