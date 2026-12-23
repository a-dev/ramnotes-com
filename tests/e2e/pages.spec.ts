import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

import { localeCodes, locales, localizePath } from "../../src/i18n/locales";

const paths = ["/", "/help", "/articles/ram-and-notes", "/privacy", "/support", "/support/thanks"];
const widths = [375, 768, 1280];
const translations = localeCodes.filter((locale) => locale !== "en");

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`${colorScheme} theme`, () => {
    test.use({ colorScheme });

    for (const path of [...paths, "/nope"]) {
      test(`${path} renders without errors or overflow`, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (message) => {
          if (
            message.type() === "error" &&
            /Content Security Policy|Refused to/.test(message.text())
          )
            errors.push(message.text());
        });

        for (const width of widths) {
          await page.setViewportSize({ width, height: 900 });
          const response = await page.goto(path);
          expect(response?.status()).toBe(path === "/nope" ? 404 : 200);
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          );
          expect(overflow, `horizontal overflow at ${width}px`).toBe(false);
        }
        expect(errors).toEqual([]);
      });

      test(`${path} passes axe at 375px`, async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 900 });
        await page.goto(path);
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])

          .exclude("[data-context-menu] [data-danger]")

          .exclude("[data-downloads-placeholder]")
          .analyze();
        expect(
          violations.map(({ id, nodes }) => ({ id, targets: nodes.map((n) => n.target) })),
        ).toEqual([]);
      });
    }
  });
}

test("pages reflow at 320px and with doubled text", async ({ page }) => {
  const session = await page.context().newCDPSession(page);
  for (const fontSize of [16, 32]) {
    await session.send("Page.setFontSizes", { fontSizes: { standard: fontSize } });
    await page.setViewportSize({ width: fontSize === 16 ? 320 : 1280, height: 900 });
    for (const path of paths) {
      await page.goto(path);
      expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe(
        `${fontSize}px`,
      );
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `${path} at ${fontSize}px`,
      ).toBe(true);
    }
  }
});

// A word that is too wide breaks onto the next line and does not widen the page.
// Japanese and Chinese can break between any characters. German headings use hyphens.
// The site uses the system font, so the result is only stable on macOS.
const splitHeadingWords = (page: Page) =>
  page.evaluate(() => {
    const split: string[] = [];
    const range = document.createRange();
    for (const heading of document.querySelectorAll("h1, h2, h3")) {
      if (getComputedStyle(heading).hyphens === "auto") continue;
      const texts = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      while (texts.nextNode()) {
        const text = texts.currentNode as Text;
        for (const word of text.data.matchAll(/[\p{L}\p{M}]+/gu)) {
          if (/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(word[0])) continue;
          range.setStart(text, word.index);
          range.setEnd(text, word.index + word[0].length);
          const tops = [...range.getClientRects()].map((rect) => rect.top);
          if (Math.max(...tops) - Math.min(...tops) > 10) split.push(word[0]);
        }
      }
    }
    return split;
  });

for (const locale of translations) {
  test.describe(`${locale} pages`, () => {
    test("reflow at every width without errors", async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      for (const path of [...paths, "/articles/mac-note-taking-apps"]) {
        for (const width of [320, ...widths]) {
          await page.setViewportSize({ width, height: 900 });
          await page.goto(localizePath(locale, path));
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
            `${path} at ${width}px`,
          ).toBe(true);
          if (process.platform === "darwin")
            expect(await splitHeadingWords(page), `${path} at ${width}px`).toEqual([]);
        }
      }
      expect(errors).toEqual([]);
    });

    test("set the language and link every translation", async ({ page }) => {
      await page.goto(localizePath(locale, "/help"));
      const html = page.locator("html");
      await expect(html).toHaveAttribute("lang", locales[locale].lang);
      await expect(html).toHaveAttribute("dir", locales[locale].dir);
      if (["ar", "ja", "zh-hans"].includes(locale))
        await expect(page.locator("h1")).toHaveCSS("letter-spacing", "normal");
      for (const code of localeCodes)
        await expect(page.locator(`link[hreflang="${code}"]`)).toHaveAttribute(
          "href",
          `https://ramnotes.com${localizePath(code, "/help")}`,
        );
    });

    test("keep page links in the same language", async ({ page, request }) => {
      for (const path of [...paths, "/articles/mac-note-taking-apps"]) {
        await page.goto(localizePath(locale, path));
        const links = page.locator(
          "main a[href^='/']:not([hreflang]), footer nav:first-of-type a[href^='/']",
        );
        for (const href of await links.evaluateAll((all) =>
          all.map((link) => link.getAttribute("href") ?? ""),
        )) {
          if (href === "/llms.txt") continue;
          expect(href, path).toMatch(new RegExp(`^/${locale}(?:[/#]|$)`));
          const response = await request.get(href);
          expect(response.status(), href).toBe(200);
          const anchor = href.split("#")[1];
          if (anchor) expect(await response.text(), href).toContain(`id="${anchor}"`);
        }
      }
    });

    test("have working anchors inside articles", async ({ page }) => {
      for (const path of ["/help", "/articles/ram-and-notes", "/articles/mac-note-taking-apps"]) {
        await page.goto(localizePath(locale, path));
        const broken = await page
          .locator("main a[href^='#']")
          .evaluateAll((all) =>
            all
              .map((link) => decodeURIComponent((link as HTMLAnchorElement).hash.slice(1)))
              .filter((id) => !document.getElementById(id)),
          );
        expect(broken, path).toEqual([]);
      }
    });

    test("pass axe on the home page", async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 900 });
      await page.goto(localizePath(locale, "/"));
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .exclude("[data-context-menu] [data-danger]")
        .exclude("[data-downloads-placeholder]")
        .analyze();
      expect(
        violations.map(({ id, nodes }) => ({ id, targets: nodes.map((n) => n.target) })),
      ).toEqual([]);
    });

    test("serve a translated 404", async ({ page }) => {
      const response = await page.goto(`/${locale}/nope`);
      expect(response?.status()).toBe(404);
      await expect(page.locator("html")).toHaveAttribute("lang", locales[locale].lang);
    });
  });
}

test("language menu opens the same page in another language", async ({ page }) => {
  await page.goto("/help");
  const trigger = page.getByRole("button", { name: "Language: English" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const german = page.getByRole("link", { name: "Deutsch", exact: true });
  await expect(german).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(german).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await german.click();
  await expect(page).toHaveURL(/\/de\/help$/);
  await page.locator("[popovertarget='language-menu']").click();
  await page.getByRole("link", { name: "English", exact: true }).click();
  await expect(page).toHaveURL(/\/help$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("home page links every language and marks the current one", async ({ page }) => {
  for (const current of localeCodes) {
    await page.goto(localizePath(current, "/"));
    const links = page.locator("main a[hreflang]");
    await expect(links).toHaveText(localeCodes.map((code) => locales[code].name));
    for (const code of localeCodes)
      await expect(page.locator(`main a[hreflang="${code}"]`)).toHaveAttribute(
        "href",
        localizePath(code, "/"),
      );
    await expect(page.locator("main a[hreflang][aria-current='page']")).toHaveText(
      locales[current].name,
    );
  }
});
