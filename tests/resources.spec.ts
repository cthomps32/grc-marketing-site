import { expect, test } from "@playwright/test";

const PATH = "/resources";

test.describe("Resources (sitemap 5a)", () => {
  test("shows the title, the hero, every section, and the anchors", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Resources | Countersign");
    await expect(page.locator("h1")).toHaveText("Resources for ERP Access Risk Work");
    await expect(page.locator("main h2")).toHaveText([
      "The Starter Pack: A Free Access Risk Check",
      "Free Resources You Keep, Whether You Buy or Not",
      "Learn",
      "How We Build Sensitive Access and SoD Rulesets",
      "Glossary",
      "See the Software at Work",
    ]);
    await expect(page.locator("main h3")).toHaveText([
      "Sample Access Risk Report",
      "UAR Readiness Checklist",
      "Sample Access Review Report",
      "Articles",
      "ERP Access Guides",
      "Training and Docs",
      "How to Choose Access Control Software",
    ]);
    for (const id of ["starter-packs", "extras", "learn", "how-we-build-rulesets", "glossary"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
  });

  test("leads the hero to the Starter Pack and each Learn row to its page", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "Get a Starter Pack" })).toHaveCount(2);
    for (const [name, href] of [
      ["Read the Articles", "/resources/articles"],
      ["See the ERP Access Guides", "/resources/erp-access-guides"],
      ["See Training and Docs", "/resources/training"],
      ["Read the Buyer's Guide", "/resources/buyers-guide"],
      ["Read How We Build Rulesets", "/product/how-we-build-rulesets"],
    ] as const) {
      await expect(main.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  test("reads the glossary as a description list, term with meaning", async ({ page }) => {
    await page.goto(PATH);
    const terms = page.locator("main dl dt");
    await expect(terms).toHaveCount(10);
    await expect(terms.first()).toHaveText("SoD conflict");
    await expect(page.locator("main dl dd").first()).toHaveText(/^Two entitlements, or two sets/);
  });
});
