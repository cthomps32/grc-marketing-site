import { expect, test } from "@playwright/test";

import { mailtoFor } from "../app/config/site";

const PATH = "/contact";

test.describe("Contact (sitemap 8)", () => {
  test("shows the title, the hero, and every section", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Contact | Countersign");
    await expect(page.locator("h1")).toHaveText("Contact the Countersign Team");
    await expect(page.locator("main h2")).toHaveText(["Mailboxes", "Phone", "Mailing Address"]);
    await expect(page.locator("main").getByRole("link", { name: "Book a Demo" })).toHaveCount(1);
  });

  test("links each role mailbox as an email, and nothing personal", async ({ page }) => {
    await page.goto(PATH);
    const rows = page.locator("main li");
    await expect(rows).toHaveCount(4);
    const mailboxes = [
      ["Sales", "sales"],
      ["Support", "support"],
      ["Security", "security"],
      ["Privacy", "privacy"],
    ] as const;
    for (const [label, mailbox] of mailboxes) {
      const row = rows.filter({ hasText: label });
      await expect(row.getByRole("link")).toHaveAttribute("href", mailtoFor(mailbox));
    }
    // No personal numbers (WEB-017): at most the one main line (W-0101).
    expect(await page.locator('main a[href^="tel:"]').count()).toBeLessThanOrEqual(1);
  });
});
