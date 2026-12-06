import { expect, test } from "@playwright/test";

const PATH = "/solutions/security-iam";

test.describe("Security and IAM (sitemap 3f)", () => {
  test("shows the title, the team label, every section, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Security and IAM | Countersign");
    await expect(page.getByText("Solutions for Security and IAM")).toBeVisible();
    await expect(page.locator("h1")).toHaveText(
      "Least Privilege for Your ERPs, One Entitlement at a Time",
    );
    await expect(page.locator("main h2")).toHaveText([
      "Sensitive Access Risks, Ranked",
      "The Exact Entitlement Behind Each Finding",
      "Each ERP Read on Its Own Terms",
      "A Read-Only Connection",
      "How We Handle Your Data",
      "See Sensitive Access Reporting in a 30-Minute Demo",
    ]);
  });

  test("shows the margin facts and the pulled line", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.getByText("We never ask for transactions, balances")).toBeVisible();
    await expect(
      page.getByText("Least privilege starts with knowing exactly which entitlement to take away."),
    ).toBeVisible();
  });

  test("links each section to its page", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    for (const [name, href] of [
      ["See the Product", "/product"],
      ["See the ERP Systems We Cover", "/erp-systems"],
      ["See Integrations", "/product/integrations"],
      ["See Security", "/security"],
    ] as const) {
      await expect(main.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });
});
