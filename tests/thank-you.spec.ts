import { expect, test } from "@playwright/test";

import { READY_SYSTEMS } from "../app/content/systems";

/** The five fixed thank you pages (sitemap 10, 11a to 11d), each with its canvas headings. */
const PAGES = [
  {
    path: "/thank-you/demo",
    title: "Demo Request Received | Countersign",
    h1: "Your Demo Request Is In",
    headings: ["Before the Call"],
    action: "Book a Time",
  },
  {
    path: "/thank-you/system-request",
    title: "System Request Received | Countersign",
    h1: "Your System Request Is In",
    headings: ["Before the Call", "The Terms", "Want to See the Software First?"],
    action: "Book a Demo",
  },
  {
    path: "/thank-you/auditor-call",
    title: "Call Request Received | Countersign",
    h1: "Your Call Request Is In",
    headings: ["Before the Call", "One Next Step"],
    action: "Book a Time",
  },
  {
    path: "/thank-you/partner",
    title: "Partner Request Received | Countersign",
    h1: "Your Partner Request Is In",
    headings: ["Before the Call", "One Next Step"],
    action: null,
  },
  {
    path: "/thank-you/security-documents",
    title: "Document Request Received | Countersign",
    h1: "Your Document Request Is In",
    headings: ["While You Wait", "Bring Your Security Lead to a Demo"],
    action: "Book a Demo",
  },
] as const;

test.describe("Thank you pages (sitemap 10 to 11d)", () => {
  for (const { path, title, h1, headings, action } of PAGES) {
    test(`${path} confirms the request and stays out of search`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(title);
      await expect(page.locator("h1")).toHaveText(h1);
      await expect(page.locator("main h2")).toHaveText([...headings]);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
      const heroLinks = page.locator("main section").first().getByRole("link");
      await expect(heroLinks).toHaveText(action === null ? [] : [action]);
    });
  }

  test("Book a Time waits on the calendar tool (forms.md)", async ({ page }) => {
    for (const path of ["/thank-you/demo", "/thank-you/auditor-call"]) {
      await page.goto(path);
      await expect(page.getByRole("link", { name: "Book a Time" })).toHaveAttribute("href", "#");
    }
  });

  test("each Ready system has its own Starter Pack page (forms.md section 8)", async ({ page }) => {
    for (const { code, shortName } of READY_SYSTEMS) {
      await page.goto(`/thank-you/starter-pack/${code}`);
      await expect(page).toHaveTitle("Access Risk Check Request Received | Countersign");
      await expect(page.locator("h1")).toHaveText(`Your ${shortName} Check Is Next`);
      await expect(page.locator("main h2")).toHaveText(["Next Step"]);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    }
  });

  test("a system code not on our list gets no thank you page", async ({ page }) => {
    await page.goto("/thank-you/starter-pack/not-a-system");
    await expect(page.locator("h1")).not.toHaveText(/Check Is Next/);
  });
});
