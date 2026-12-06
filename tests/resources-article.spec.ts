import { expect, test } from "@playwright/test";

const PATH = "/resources/articles/netsuite-access-model";

test.describe("Article page, NetSuite Access Model (sitemap 5e)", () => {
  test("shows the title, the hero with its eyebrow and byline, and every heading", async ({
    page,
  }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("How NetSuite Access Works | Countersign");
    await expect(page.locator("main p").first()).toHaveText("NetSuite Access Guide");
    await expect(page.locator("h1")).toHaveText(
      "How NetSuite Access Works, and Where a Role Review Misses It",
    );
    await expect(page.getByText("By Connor Thompson, CIA, CISA, CISSP")).toBeVisible();
    await expect(page.locator("main h2")).toHaveText([
      "Who Counts as a User",
      "Permissions and Access Levels",
      "Roles, and Users Who Hold Several",
      "Standard Roles Are Templates",
      "Access That Doesn't Come from a Role",
      "Restrictions Limit Records, Not Actions",
      "What to Test, in Order",
      "See NetSuite Findings in a 30-Minute Demo",
    ]);
  });

  test("reads the draft's words, with the pulled line and every margin fact", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(
      main.getByText(/^A NetSuite user's access can come from several places/),
    ).toBeVisible();
    await expect(
      main.getByText(
        "Access belongs to the user, and a role is only one of the ways it gets there.",
      ),
    ).toBeVisible();
    await expect(
      main.getByText("A user is any entity record with Give Access checked.", { exact: true }),
    ).toBeVisible();
    await expect(
      main.getByText("The NetSuite Standard Ruleset v1.0 covers NetSuite 2026.2.", { exact: true }),
    ).toBeVisible();
    // The draft's notes above its --- line never show.
    await expect(main.getByText("Facts from:")).toHaveCount(0);
    // Bold run-ins render as bold, not as asterisks (the canvas showed them raw).
    await expect(main.locator("li strong", { hasText: "A/P Clerk:" })).toHaveCount(1);
    // The steps keep their numbers.
    await expect(main.locator("ol li")).toHaveCount(7);
    await expect(main.locator("ol")).toHaveCSS("list-style-type", "decimal");
  });

  test("links its source, the demo, and the other NetSuite guides", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "KPMG" })).toHaveAttribute(
      "href",
      /^https:\/\/kpmg\.com\//,
    );
    await expect(main.getByRole("link", { name: "Book a Demo" })).toHaveCount(3);
    await expect(
      main.getByRole("link", { name: "Read the Other NetSuite Guides" }),
    ).toHaveAttribute("href", "/resources/erp-access-guides#netsuite");
  });
});

test.describe("Article pages published in W-0276", () => {
  test("a general article links its Solutions page, not an ERP's guides", async ({ page }) => {
    await page.goto("/resources/articles/sox-access-testing");
    await expect(page.locator("h1")).toHaveText(
      "SOX Access Testing for ERP Systems: What Testers Ask, and What Fails",
    );
    await expect(
      page.getByRole("link", { name: "See How Countersign Supports SOX Access Testing" }),
    ).toHaveAttribute("href", "/solutions/sox-access-testing");
  });

  test("another ERP's article links that ERP's guides", async ({ page }) => {
    await page.goto("/resources/articles/sap-concur-four-areas");
    await expect(
      page.getByRole("link", { name: "Read the Other SAP Concur Guides" }),
    ).toHaveAttribute("href", "/resources/erp-access-guides#sap-concur");
  });
});
