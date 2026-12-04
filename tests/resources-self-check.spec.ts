import { expect, test } from "@playwright/test";

const PATH = "/resources/self-check";

test.describe("Access Control Self-Check (sitemap 5g)", () => {
  test("shows the title, the hero, every group, and twenty questions", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Access Control Self-Check | Countersign");
    await expect(page.locator("h1")).toHaveText("Access Control Self-Check");
    await expect(page.locator("main h2")).toHaveText([
      "How It Works",
      "Who Has Access",
      "Sensitive Access",
      "Segregation of Duties",
      "Reviews and Evidence",
      "Your Score",
      "See It on Your Own Data",
    ]);
    await expect(page.getByRole("group")).toHaveCount(20);
  });

  test("starts at question 1 and leads to the Starter Pack, with Book a Demo beside it", async ({
    page,
  }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "Start the Self-Check" })).toHaveAttribute(
      "href",
      "#q1",
    );
    await expect(page.locator("#q1")).toHaveCount(1);
    await expect(main.getByRole("link", { name: "Get a Starter Pack" })).toHaveAttribute(
      "href",
      "/starter-pack",
    );
    await expect(main.getByRole("link", { name: "Book a Demo" })).toHaveAttribute("href", "/demo");
  });

  test("scores Yes answers live, names the band and the lowest group, and sends nothing", async ({
    page,
  }) => {
    const requests: string[] = [];
    await page.goto(PATH);
    await page.waitForLoadState("networkidle");
    page.on("request", (request) => requests.push(request.url()));
    const score = page.locator("[aria-live=polite]");
    await expect(score).toHaveText("0 of 20");
    // No band or lowest group before a first answer: an empty quiz isn't a verdict.
    await expect(page.getByRole("heading", { name: "Start With the Population" })).toHaveCount(0);
    await expect(page.getByText(/^Your lowest score is in/)).toHaveCount(0);

    // Yes on every Who Has Access question and the first eight others: 13 points.
    const groups = page.getByRole("group");
    for (let index = 0; index < 13; index += 1) {
      await groups.nth(index).getByRole("button", { name: "Yes" }).click();
    }
    // No on question 20: Reviews and Evidence is the only group with a point missed.
    await groups.nth(19).getByRole("button", { name: "No", exact: true }).click();
    await expect(score).toHaveText("13 of 20. The Basics Are There");
    await expect(groups.first().getByRole("button", { name: "Yes" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.getByRole("heading", { name: "The Basics Are There" })).toBeVisible();
    await expect(
      page.getByText("Your lowest score is in Reviews and Evidence. Start there."),
    ).toBeVisible();

    // Changing an answer to Not Sure takes its point away.
    await groups.first().getByRole("button", { name: "Not Sure" }).click();
    await expect(score).toHaveText("12 of 20. The Basics Are There");
    await expect(groups.first().getByRole("button", { name: "Yes" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    expect(requests).toEqual([]);
    expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  });
});

test("Start the Self-Check moves keyboard focus to question 1 (WCAG 2.4.3)", async ({ page }) => {
  await page.goto(PATH);
  await page.getByRole("link", { name: "Start the Self-Check" }).focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("group").first().getByRole("button", { name: "Yes" })).toBeFocused();
});

test.describe("Self-Check without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("reads as a checklist, with no toggles and no score", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.getByText(/Can you pull a complete list of every active user/)).toBeVisible();
    await expect(page.getByRole("button", { name: "Yes" })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Your Score" })).toHaveCount(0);
  });
});
