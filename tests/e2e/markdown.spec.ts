import { expect, test } from "@playwright/test";

import { localeCodes, localizePath } from "../../src/i18n/locales";

const englishPages = [
  ["/", "/index.md"],
  ["/help", "/help.md"],
  ["/privacy", "/privacy.md"],
  ["/support", "/support.md"],
  ["/articles/ram-and-notes", "/articles/ram-and-notes.md"],
  ["/articles/mac-note-taking-apps", "/articles/mac-note-taking-apps.md"],
] as const;
const pages = localeCodes.flatMap((locale) =>
  englishPages.map(([path, markdown]) =>
    locale === "en"
      ? [path, markdown]
      : [localizePath(locale, path), `${localizePath(locale, path)}.md`],
  ),
);

for (const [path, markdown] of pages) {
  test(`${markdown} is Markdown that links back to ${path}`, async ({ request }) => {
    const response = await request.get(markdown);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("text/markdown; charset=utf-8");
    expect(response.headers()["link"]).toContain(`<${path}>; rel="alternate"; type="text/html"`);
    expect(response.headers()["link"]).toMatch(/rel="canonical"/);
    const body = await response.text();
    expect(body).toMatch(/^# \S/m);
    for (const [, url] of body.matchAll(/\]\((\S+?)\)/g))
      expect(url).toMatch(/^(https?:\/\/|mailto:)/);
  });

  test(`${path} advertises ${markdown}`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.headers()["link"]).toBe(`<${markdown}>; rel="alternate"; type="text/markdown"`);
    expect(await response.text()).toContain(
      `<link rel="alternate" type="text/markdown" href="${markdown}">`,
    );
  });
}

for (const [accept, type] of [
  ["text/markdown", "text/markdown"],
  ["text/markdown, text/html", "text/markdown"],
  ["text/html, text/markdown;q=0.5", "text/html"],
  ["text/markdown;q=0, text/html", "text/html"],
  ["*/*", "text/html"],
  ["text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "text/html"],
] as const) {
  test(`Accept: ${accept} gets ${type}`, async ({ request }) => {
    const response = await request.get("/help", { headers: { Accept: accept } });
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain(type);
    expect(response.headers()["vary"]).toContain("Accept");
  });
}

test("Accept without HTML or Markdown gets 406", async ({ request }) => {
  const response = await request.get("/help", { headers: { Accept: "image/png" } });
  expect(response.status()).toBe(406);
});

for (const [path, accept] of [
  ["/no-such-page.md", "*/*"],
  ["/no-such-page", "text/markdown"],
] as const) {
  test(`missing ${path} with Accept ${accept} is a Markdown 404`, async ({ request }) => {
    const response = await request.get(path, { headers: { Accept: accept } });
    expect(response.status()).toBe(404);
    expect(response.headers()["content-type"]).toBe("text/markdown; charset=utf-8");
    expect(await response.text()).toContain("/llms.txt)");
  });
}

test("llms.txt lists every Markdown page", async ({ request }) => {
  const body = await (await request.get("/llms.txt")).text();
  expect(body).toMatch(/^# RAMnotes\n/);
  for (const [, markdown] of pages) expect(body).toContain(`(https://ramnotes.com${markdown})`);
});

test("noindex pages have no Markdown version", async ({ request }) => {
  for (const path of ["/support/thanks", "/404"]) {
    expect((await request.get(`${path}.md`)).status()).toBe(404);
  }
});
