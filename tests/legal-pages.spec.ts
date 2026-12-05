import { expect, test } from "@playwright/test";

import { mailtoFor, type Mailbox } from "../app/config/site";

/**
 * The legal pages (sitemap 12 to 15a): drafts for counsel, ported word for word, so the checks
 * pin each page's headline, its date or version line, and every heading in file order.
 */
const PAGES = [
  {
    path: "/privacy",
    title: "Privacy Policy | Countersign",
    h1: "Privacy Policy",
    line: /^Effective date:/,
    headings: [
      "Who We Are",
      "What We Collect and Why",
      "Our Legal Basis (EU and UK)",
      "How Long We Keep It",
      "Who Else Handles It",
      "Where It's Processed",
      "Your Rights",
      "Cookies and Do Not Track",
      "Children",
      "Changes",
      "Contact",
      "What Changed",
    ],
  },
  {
    path: "/terms",
    title: "Terms of Use | Countersign",
    h1: "Terms of Use",
    line: /^Effective date:/,
    headings: [
      "Who These Terms Are With",
      "The Software Is Covered Separately",
      "Our Content",
      "Free Content Is Information, Not Advice",
      "Using the Site",
      "Trademarks",
      "Links to Other Sites",
      "No Warranty",
      "Limit of Liability",
      "Governing Law",
      "Changes",
      "Contact",
    ],
  },
  {
    path: "/accessibility",
    title: "Accessibility | Countersign",
    h1: "Accessibility",
    line: null,
    headings: [
      "The Standard We Build To",
      "How We Test",
      "What We Know Isn't There Yet",
      "Tell Us About a Barrier",
      "The Software",
    ],
  },
  {
    path: "/starter-pack/terms",
    title: "Free Access Risk Check Terms | Countersign",
    h1: "Free Access Risk Check Terms",
    line: /^Version:/,
    headings: [
      "What We Do With Your Upload",
      "Our Role",
      "What to Upload",
      "How We Protect It",
      "How Long We Keep It",
      "If Something Goes Wrong",
      "Requests From Your People",
      "What the Results Are",
      "An NDA If You Want One",
      "Contact",
    ],
  },
  {
    path: "/subprocessors",
    title: "Subprocessors | Countersign",
    h1: "Subprocessors",
    line: null,
    headings: ["The Countersign Software", "This Website", "Changes"],
  },
] as const;

test.describe("Legal pages (sitemap 12 to 15a)", () => {
  for (const { path, title, h1, line, headings } of PAGES) {
    test(`${path} shows its title, hero, and every section in order`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(title);
      await expect(page.locator("h1")).toHaveText(h1);
      await expect(page.locator("main h2")).toHaveText([...headings]);
      const hero = page.locator("main section").first();
      // No menu label and no button: the page is a destination, not a step (as on the canvas).
      await expect(hero.getByRole("link")).toHaveCount(0);
      if (line !== null) await expect(hero.locator("p").nth(1)).toHaveText(line);
    });
  }

  test("the privacy policy links the Subprocessors page and shows its tables", async ({ page }) => {
    await page.goto("/privacy");
    await expect(
      page.getByRole("link", { name: "Subprocessors", exact: true }).first(),
    ).toHaveAttribute("href", "/subprocessors");
    await expect(page.locator("main table")).toHaveCount(2);
  });

  test("Subprocessors lists the software's and the website's companies", async ({ page }) => {
    await page.goto("/subprocessors");
    // The date sits in the hero's sub-line here, not on a line of its own.
    await expect(page.locator("main section").first()).toContainText("Last updated");
    const tables = page.locator("main table");
    await expect(tables).toHaveCount(2);
    await expect(tables.first().locator("thead th")).toHaveText([
      "Company",
      "What it does",
      "Data",
      "Location",
      "Added",
    ]);
  });

  test("the terms link the check terms and the Trust Center", async ({ page }) => {
    await page.goto("/terms");
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "Free Access Risk Check Terms" })).toHaveAttribute(
      "href",
      "/starter-pack/terms",
    );
    await expect(main.getByRole("link", { name: "Trust Center" })).toHaveAttribute(
      "href",
      "/trust",
    );
  });

  test("every role mailbox on a legal page is an email link (question 29)", async ({ page }) => {
    const mailboxes: [string, Mailbox[]][] = [
      ["/privacy", ["privacy"]],
      ["/terms", ["legal"]],
      ["/accessibility", ["accessibility"]],
      ["/starter-pack/terms", ["sales", "privacy"]],
      ["/subprocessors", ["privacy"]],
    ];
    for (const [path, names] of mailboxes) {
      await page.goto(path);
      for (const name of names) {
        const links = page.locator(`main a[href="${mailtoFor(name)}"]`);
        await expect(links.first()).toContainText(`${name}@`);
      }
    }
  });
});
