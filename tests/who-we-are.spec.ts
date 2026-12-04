import { expect, test } from "@playwright/test";

const PATH = "/who-we-are";

test.describe("Who We Are (sitemap 6)", () => {
  test("shows the title, the hero, and every section in order", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Who We Are | Countersign");
    await expect(page.locator("h1")).toHaveText("The Team Behind Countersign");
    await expect(page.locator("main h2")).toHaveText([
      "Why We Started Countersign",
      "The Team",
      "How We Work",
      "See the Software with the People Who Built It",
    ]);
    await expect(page.locator("main li")).toHaveCount(4);
  });

  test("shows each person with their name, title, photo, and LinkedIn link", async ({ page }) => {
    await page.goto(PATH);
    const people: [name: string, title: string, link: string, linkedIn: string][] = [
      [
        "Connor Thompson",
        "Head of Product and GRC Solutions",
        "Connor on LinkedIn",
        "connor-thompson32",
      ],
      ["Daniel Holthus", "Engineering Advisor", "Daniel on LinkedIn", "daniel-holthus"],
      [
        "Jorgen Mandl",
        "Head of Business Strategy, Sales, and Marketing",
        "Jorgen on LinkedIn",
        "jorgen-mandl",
      ],
    ];
    await expect(page.getByRole("article")).toHaveCount(people.length);
    for (const [name, title, link, linkedIn] of people) {
      const row = page.getByRole("article", { name });
      await expect(row.getByRole("heading", { level: 3 })).toHaveText(name);
      await expect(row).toContainText(title);
      // Empty alt: the name is the heading beside it, so screen readers skip the photo.
      const photo = row.locator("img");
      await expect(photo).toHaveAttribute("alt", "");
      await expect(photo).toHaveAttribute(
        "src",
        `/team/${name.toLowerCase().replaceAll(" ", "-")}.webp`,
      );
      // The photo file is really there, not a broken image.
      expect(
        await photo.evaluate((image: HTMLImageElement) => image.decode().then(() => true)),
      ).toBe(true);
      await expect(row.getByRole("link", { name: link })).toHaveAttribute(
        "href",
        `https://www.linkedin.com/in/${linkedIn}`,
      );
    }
  });

  test("leads the hero and the close to Book a Demo", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.locator("main").getByRole("link", { name: "Book a Demo" })).toHaveCount(2);
  });

  test("shows Signature on desktop and hides it on phones", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PATH);
    await expect(page.locator(".split-hero-graphic canvas")).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".split-hero-graphic")).toBeHidden();
  });
});
