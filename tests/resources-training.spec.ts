import { expect, test } from "@playwright/test";

const PATH = "/resources/training";

test.describe("Training and Docs (sitemap 5d)", () => {
  test("shows the title, the hero, every question, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Training and Docs | Countersign");
    await expect(page.locator("main p").first()).toHaveText("Resources");
    await expect(page.locator("h1")).toHaveText("Training and Docs for ERP Access Work");
    for (const question of [
      "How do we pull a complete export of users, roles, and entitlements?",
      "What does a finding actually tell us?",
      "Which mitigating controls hold up in testing?",
      "How do we get ready for our next access review?",
      "How does our team learn the software?",
      "Who helps when the rules don't fit our roles?",
    ]) {
      await expect(page.getByText(question, { exact: true })).toBeVisible();
    }
    await expect(page.getByRole("heading", { name: "More Answers in Our Articles" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "See the Software Your Team Would Learn" }),
    ).toBeVisible();
  });

  test("links each guide and offer where the canvas does", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    for (const [name, href] of [
      ["See How Your Data Gets In", "/product/integrations"],
      ["See the Free Resources", "/resources#extras"],
      ["See Pricing", "/pricing"],
      ["Read the Articles", "/resources/articles"],
      ["Get a Starter Pack", "/starter-pack"],
      // Not written yet (C-0120): its claim tag blocks a production build until it lands, and the
      // launch link check (PROJECT_LOG next steps) will catch it.
      ["Download the Article (PDF)", "/training/how-to-read-a-finding.pdf"],
      ["Download the Guide (PDF)", "/training/common-mitigating-controls.pdf"],
    ] as const) {
      await expect(main.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  test("serves the mitigating controls guide as a PDF", async ({ request }) => {
    const response = await request.get("/training/common-mitigating-controls.pdf");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });
});
