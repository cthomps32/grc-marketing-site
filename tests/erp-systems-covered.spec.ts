import { expect, test } from "@playwright/test";

const PATH = "/erp-systems/covered";

test.describe("ERPs We Currently Cover (sitemap 4g, W-0267)", () => {
  test("shows the title, the menu label, the headline, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("ERPs We Currently Cover | Countersign");
    await expect(page.locator("main p").first()).toHaveText("ERP Systems");
    await expect(page.locator("h1")).toHaveText("ERPs We Currently Cover");
    await expect(page.locator("main h2")).toHaveText([
      "Covered Systems",
      "See Your ERP's Findings in a 30-Minute Demo",
    ]);
    await expect(page.getByRole("link", { name: "Request a System" }).first()).toHaveAttribute(
      "href",
      "/erp-systems/request",
    );
  });

  test("lists every covered ERP in order, linking each one that has a page", async ({ page }) => {
    await page.goto(PATH);
    const list = page.getByRole("list", { name: "Covered Systems" });
    await expect(list.getByRole("listitem")).toHaveText([
      "Oracle NetSuite",
      "SAP Concur",
      "Oracle Fusion Cloud",
      "Microsoft Dynamics 365 Business Central",
      "SAP S/4HANA",
      "Microsoft Dynamics 365 Finance and Operations",
      "Oracle PeopleSoft",
      "Acumatica",
      "Sage Intacct",
    ]);
    await expect(list.getByRole("link")).toHaveCount(4);
    await expect(list.getByRole("link", { name: "SAP Concur" })).toHaveAttribute(
      "href",
      "/erp-systems/sap-concur",
    );
  });
});
