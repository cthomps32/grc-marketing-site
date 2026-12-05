import { expect, test } from "@playwright/test";

const PATH = "/who-we-are/partners";
const SYSTEMS = "Which systems do your clients run?";

test.describe("Partners (sitemap 6b)", () => {
  test("shows the title, the menu label, the steps, the form, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Partners | Countersign");
    await expect(page.locator("main p").first()).toHaveText("Who We Are");
    await expect(page.locator("h1")).toHaveText("Become a Partner");
    await expect(page.locator("main h2")).toHaveText([
      "Who It's For",
      "How It Works",
      "What Partners Get",
      "Apply to Partner",
      "Not Ready to Apply?",
    ]);
    await expect(page.locator("main h3")).toHaveText([
      "Tell Us About Your Firm",
      "Talk It Through",
      "Agree the Terms",
      "Work Together",
    ]);
    await expect(
      page.locator("main").getByRole("link", { name: "See the Product" }),
    ).toHaveAttribute("href", "/product");
  });

  test("Apply to Partner moves keyboard focus to the form (WCAG 2.4.3)", async ({ page }) => {
    await page.goto(PATH);
    const apply = page.locator("main").getByRole("link", { name: "Apply to Partner" });
    await expect(apply).toHaveAttribute("href", "#apply");
    await apply.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Name (required)")).toBeFocused();
  });

  test("marks every field required and names the form by its heading", async ({ page }) => {
    await page.goto(PATH);
    const form = page.getByRole("form", { name: "Apply to Partner" });
    for (const label of ["Name", "Work email", "Firm", SYSTEMS]) {
      await expect(form.getByLabel(`${label} (required)`)).toHaveAttribute("required", "");
    }
  });

  test("an empty send shows a focused summary linking to each field", async ({ page }) => {
    await page.goto(PATH);
    await page.getByRole("button", { name: "Send Partner Request" }).click();
    const summary = page.getByRole("group", { name: "Fix these fields to send your request." });
    await expect(summary).toBeFocused();
    await expect(summary.getByRole("link")).toHaveCount(4);
    await expect(page.getByText("Type at least one system.").first()).toBeVisible();
  });

  test("a sent request lands on its thank you page", async ({ page }) => {
    await page.goto(PATH);
    await page.getByLabel("Name (required)").fill("Ada Example");
    await page.getByLabel("Work email (required)").fill("ada@example.com");
    await page.getByLabel("Firm (required)").fill("Example Advisory");
    await page.getByLabel(`${SYSTEMS} (required)`).fill("NetSuite");
    await page.getByRole("button", { name: "Send Partner Request" }).click();
    await expect(page).toHaveURL(/\/thank-you\/partner$/);
    await expect(page.locator("h1")).toHaveText("Your Partner Request Is In");
  });

  test("the server error message shows and keeps what was typed", async ({ page }) => {
    await page.goto(`${PATH}?forms-mock=error`);
    await page.getByLabel("Name (required)").fill("Ada Example");
    await page.getByLabel("Work email (required)").fill("ada@example.com");
    await page.getByLabel("Firm (required)").fill("Example Advisory");
    await page.getByLabel(`${SYSTEMS} (required)`).fill("NetSuite");
    await page.getByRole("button", { name: "Send Partner Request" }).click();
    await expect(page.getByRole("alert")).toContainText("sales@");
    await expect(page.getByLabel("Firm (required)")).toHaveValue("Example Advisory");
  });
});
