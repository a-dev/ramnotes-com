import { expect, type Page, test } from "@playwright/test";

import { localeCodes, locales, localizePath } from "../../src/i18n/locales";

const articles = ["/articles/ram-and-notes", "/articles/mac-note-taking-apps"];

const meta = (page: Page, property: string) =>
  page.locator(`meta[property="${property}"]`).getAttribute("content");

async function structuredData(page: Page, type: string) {
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  return scripts.map((script) => JSON.parse(script)).filter((data) => data["@type"] === type);
}

for (const locale of localeCodes) {
  test(`${locale} articles describe themselves to search engines and social sites`, async ({
    page,
    request,
  }) => {
    for (const article of articles) {
      const path = localizePath(locale, article);
      await page.goto(path);
      expect(await meta(page, "og:type")).toBe("article");
      expect(await meta(page, "og:locale")).toBe(locales[locale].og);
      await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveCount(
        localeCodes.length - 1,
      );

      const [post, ...others] = await structuredData(page, "BlogPosting");
      expect(others).toEqual([]);
      expect(post).toMatchObject({
        headline: await page.locator("h1").innerText(),
        inLanguage: locales[locale].lang,
        mainEntityOfPage: `https://ramnotes.com${path}`,
        author: { "@type": "Person", name: "a-dev" },
      });
      expect(post.dateModified).toBe(await page.locator("article time").getAttribute("datetime"));
      expect(post.datePublished <= post.dateModified).toBe(true);
      expect(post.image).toBe(await meta(page, "og:image"));

      const image = await request.get(new URL(post.image).pathname);
      expect(image.status(), post.image).toBe(200);
      expect(image.headers()["content-type"]).toBe("image/jpeg");
    }
  });

  test(`${locale} home page describes the app`, async ({ page }) => {
    const path = localizePath(locale, "/");
    await page.goto(path);
    const [app, ...others] = await structuredData(page, "SoftwareApplication");
    expect(others).toEqual([]);
    expect(app).toMatchObject({
      name: "RAMnotes",
      url: `https://ramnotes.com${path}`,
      operatingSystem: "macOS",
      offers: { price: 0, priceCurrency: "USD" },
    });
  });
}

test("pages that are not articles have the default social images", async ({ page, request }) => {
  await page.goto("/help");
  expect(await meta(page, "og:type")).toBe("website");
  expect(await structuredData(page, "BlogPosting")).toEqual([]);
  for (const image of ["/og.jpg", "/twitter.jpg"]) {
    await expect(page.locator(`meta[content="https://ramnotes.com${image}"]`)).toHaveCount(1);
    expect((await request.get(image)).status()).toBe(200);
  }
});

for (const [from, to] of [
  ["/article", "/articles/ram-and-notes"],
  ["/og.png", "/og.jpg"],
  ["/twitter.png", "/twitter.jpg"],
] as const) {
  test(`${from} redirects permanently to ${to}`, async ({ request }) => {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(response.headers()["location"]).toBe(to);
  });
}

test("sitemap dates match the dates on the pages", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const lastmod = new Map(
    [...sitemap.matchAll(/<url><loc>(.*?)<\/loc>(?:<lastmod>(.*?)<\/lastmod>)?/g)].map(
      ([, url = "", date]) => [new URL(url).pathname, date?.slice(0, 10)],
    ),
  );
  for (const path of [...articles, "/help", "/privacy", "/de/help"]) {
    await page.goto(path);
    expect(lastmod.get(path), path).toBe(
      await page.locator("article time").first().getAttribute("datetime"),
    );
  }
  expect(lastmod.has("/")).toBe(true);
  expect(lastmod.get("/")).toBeUndefined();
});
