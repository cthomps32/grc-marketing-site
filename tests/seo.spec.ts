import { expect, test } from "@playwright/test";

import routes from "../app/routes";
import { SITE_URL } from "../app/config/site";
import { sitePaths } from "./routePaths";

// Link previews and crawlers read the pre-rendered HTML, so these checks run without JavaScript.
test.use({ javaScriptEnabled: false });

for (const path of sitePaths(routes)) {
  test(`page ${path} has its canonical and share tags in the HTML (site-stack 13)`, async ({
    page,
  }) => {
    await page.goto(path);
    const url = `${SITE_URL}${path}`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", url);
    const title = await page.title();
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description).toBeTruthy();
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
      "content",
      description ?? "",
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  });
}

test("the build serves a sitemap of the indexable pages, and a preview's robots.txt shuts crawlers out", async ({
  request,
}) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).toContain(`<loc>${SITE_URL}/</loc>`);
  expect(xml).toContain(`<loc>${SITE_URL}/pricing</loc>`);
  for (const hidden of ["/thank-you/demo", "/starter-pack/upload", "/404"]) {
    expect(xml).not.toContain(`<loc>${SITE_URL}${hidden}</loc>`);
  }
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toBe("User-agent: *\nDisallow: /\n");
});
