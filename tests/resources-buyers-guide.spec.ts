import { expect, test } from "@playwright/test";

const PATH = "/resources/buyers-guide";

test.describe("How to Choose Access Control Software (sitemap 5h)", () => {
  test("shows the title, the hero, ten questions with answers, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("How to Choose Access Control Software | Countersign");
    await expect(page.locator("main p").first()).toHaveText("Resources");
    await expect(page.locator("h1")).toHaveText("How to Choose Access Control Software");
    await expect(page.getByText("Can we see what's in a rule before we sign?")).toBeVisible();
    await expect(page.getByText("What does it cost, and what's in the price?")).toBeVisible();
    // The answer shows without its "How we answer:" key, as the question shows without "Question:".
    await expect(page.getByText(/^Every rule carries its Access Description/)).toBeVisible();
    await expect(page.getByText(/How we answer:/)).toHaveCount(0);
    await expect(page.locator("main h2").last()).toHaveText("Ask Us All Ten on a Call");
    await expect(page.getByRole("heading", { name: "Where We'll Say No" })).toBeVisible();
  });

  test("links each answer to its proof page", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    for (const [name, href] of [
      ["See the NetSuite Ruleset", "/erp-systems/netsuite"],
      ["See the Release Notes", "/erp-systems/release-notes"],
      ["See How We Build Rulesets", "/product/how-we-build-rulesets"],
      ["See the Audit Trail", "/product/audit-trail"],
      ["See How Your Data Gets In", "/product/integrations"],
      ["See Pricing", "/pricing"],
      ["See the Trust Center", "/trust"],
      ["Get a Starter Pack", "/starter-pack"],
    ] as const) {
      await expect(main.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });
});
