import { expect, test } from "@playwright/test";

/** The four Ready ERP pages (sitemap 4a to 4d), which share one shape. */
const SYSTEMS = [
  { code: "netsuite", name: "Oracle NetSuite", shortName: "NetSuite" },
  { code: "sap-concur", name: "SAP Concur", shortName: "SAP Concur" },
  { code: "fusion-cloud", name: "Oracle Fusion Cloud", shortName: "Fusion Cloud" },
  {
    code: "business-central",
    name: "Microsoft Dynamics 365 Business Central",
    shortName: "Business Central",
  },
];

for (const { code, name, shortName } of SYSTEMS) {
  const path = `/erp-systems/${code}`;

  test.describe(`${name} (${path})`, () => {
    test("shows the title, the menu label, the seven rows, and the close", async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(`${name} | Countersign`);
      await expect(page.locator("main p").first()).toHaveText("ERP Systems");
      await expect(page.locator("h1")).toHaveText(`Sensitive Access and SoD Reporting for ${name}`);
      await expect(page.locator("main h2")).toHaveText([
        `How ${shortName} Grants Access`,
        "What the Ruleset Covers",
        "One Rule, Explained",
        "Each Release, Named",
        "One Page to Forward",
        "How Your Data Gets In",
        "Read the Access Guide",
        `See ${shortName} Findings in a 30-Minute Demo`,
      ]);
    });

    test("links the datasheet, which is served, and the guides", async ({ page, request }) => {
      await page.goto(path);
      const main = page.locator("main");
      const datasheet = `/datasheets/${code}-datasheet.pdf`;
      await expect(
        main.getByRole("link", { name: `Download the ${shortName} Datasheet` }),
      ).toHaveAttribute("href", datasheet);
      const response = await request.get(datasheet);
      expect(response.headers()["content-type"]).toBe("application/pdf");
      await expect(main.getByRole("link", { name: `See the ${shortName} Guides` })).toHaveAttribute(
        "href",
        `/resources/erp-access-guides#${code}`,
      );
      await expect(main.getByRole("link", { name: "See the Release Notes" })).toHaveAttribute(
        "href",
        "/erp-systems/release-notes",
      );
    });
  });
}
