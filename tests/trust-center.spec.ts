import { expect, test } from "@playwright/test";

const PATH = "/trust";
const DOCUMENTS = "Which documents?";
const SEND = "Request Security Documents";

test.describe("Trust Center (sitemap 7a)", () => {
  test("shows the title, the questions, the form row, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Trust Center | Countersign");
    await expect(page.locator("h1")).toHaveText("Trust Center");
    await expect(page.locator("main h2")).toHaveText([
      "What Security Reviews Ask Us",
      "Send Us Your Security Questionnaire",
    ]);
    await expect(page.locator("main h3")).toHaveText([
      "Updates",
      "Questionnaires, Ready to Send",
      "Security Whitepaper",
      "Penetration Test Summary",
      "SOC 1 and SOC 2: On Our Roadmap",
      "Policy Set",
      "Subprocessors",
      "Accessibility and AI Statements",
      "Status Page",
      "Request Documents",
    ]);
    await expect(page.getByRole("table")).toHaveCount(1);
  });

  test("Request Documents moves keyboard focus to the form (WCAG 2.4.3)", async ({ page }) => {
    await page.goto(PATH);
    const request = page.locator("main").getByRole("link", { name: "Request Documents" });
    await expect(request).toHaveAttribute("href", "#request");
    await request.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Name (required)")).toBeFocused();
  });

  test("marks every field required and names the form by its label", async ({ page }) => {
    await page.goto(PATH);
    const form = page.getByRole("form", { name: "Request Documents" });
    for (const label of ["Name", "Work email", "Company", DOCUMENTS]) {
      await expect(form.getByLabel(`${label} (required)`)).toHaveAttribute("required", "");
    }
    await expect(form.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
      "href",
      "/privacy",
    );
  });

  test("an empty send shows a focused summary linking to each field", async ({ page }) => {
    await page.goto(PATH);
    await page.getByRole("button", { name: SEND }).click();
    const summary = page.getByRole("group", { name: "Fix these fields to send your request." });
    await expect(summary).toBeFocused();
    await expect(summary.getByRole("link")).toHaveCount(4);
  });

  test("a sent request lands on its thank you page", async ({ page }) => {
    await page.goto(PATH);
    await page.getByLabel("Name (required)").fill("Ada Example");
    await page.getByLabel("Work email (required)").fill("ada@example.com");
    await page.getByLabel("Company (required)").fill("Example Co");
    await page.getByLabel(`${DOCUMENTS} (required)`).fill("All of them");
    await page.getByRole("button", { name: SEND }).click();
    await expect(page).toHaveURL(/\/thank-you\/security-documents$/);
    await expect(page.locator("h1")).toHaveText("Your Document Request Is In");
  });

  test("the server error names the security mailbox and keeps what was typed", async ({ page }) => {
    await page.goto(`${PATH}?forms-mock=error`);
    await page.getByLabel("Name (required)").fill("Ada Example");
    await page.getByLabel("Work email (required)").fill("ada@example.com");
    await page.getByLabel("Company (required)").fill("Example Co");
    await page.getByLabel(`${DOCUMENTS} (required)`).fill("All of them");
    await page.getByRole("button", { name: SEND }).click();
    await expect(page.getByRole("alert")).toContainText("security@");
    await expect(page.getByLabel("Company (required)")).toHaveValue("Example Co");
  });
});
