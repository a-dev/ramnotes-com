// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import { existsSync, readFileSync } from "node:fs";
import { site } from "./src/site.config.ts";
import { isProductionBuild } from "./src/lib/env.ts";
import { defaultLocale, localeCodes, parsePath } from "./src/i18n/locales.ts";

import { patchCssModules } from "vite-css-modules";

import { sharedViteConfig } from "./vite.shared.ts";
import { rehypeFootnotePopovers } from "./src/lib/rehype-footnote-popovers.ts";
import { rehypeExternalLinks } from "./src/lib/rehype-external-links.ts";
import { rehypeLocalizeLinks } from "./src/lib/rehype-localize-links.ts";
import markdownPages from "./scripts/markdown-pages.mjs";

/** @param {string} url The Markdown source of a page, or "" for a page without one. */
function readContent(url) {
  const { locale, path } = parsePath(new URL(url).pathname);
  const [, page, article] = path.split("/");
  const source = article ? `${page}/${locale}/${article}.md` : `pages/${locale}/${page}.md`;
  const file = new URL(`./src/content/${source}`, import.meta.url);
  return existsSync(file) ? readFileSync(file, "utf8") : "";
}

export default defineConfig({
  site: site.url,
  trailingSlash: "never",
  build: { format: "file" },
  i18n: { defaultLocale, locales: localeCodes, routing: { prefixDefaultLocale: false } },
  markdown: {
    processor: unified({
      remarkPlugins: [
        function sitePlaceholders() {
          return (tree) => {
            /** @param {string} value */
            const replace = (value) =>
              value
                .replaceAll("{{contactEmail}}", site.contactEmail)
                .replaceAll("{{publisherName}}", site.publisherName);
            /** @typedef {{type: string, value?: string, url?: string, children?: ContentNode[]}} ContentNode */
            /** @param {ContentNode} node */
            const visit = (node) => {
              if (typeof node.value === "string") node.value = replace(node.value);
              if (typeof node.url === "string") node.url = replace(node.url);
              if (node.children) node.children.forEach(visit);
            };
            visit(tree);
          };
        },
      ],
      rehypePlugins: [
        rehypeFootnotePopovers,
        rehypeLocalizeLinks,
        [rehypeExternalLinks, { siteUrl: site.url }],
      ],
      remarkRehype: { footnoteLabel: "Notes", footnoteLabelProperties: {} },
    }),
  },
  integrations: [
    {
      name: "validate-publisher",
      hooks: {
        "astro:build:start": () => {
          if (
            isProductionBuild &&
            (!site.publisherName.trim() || /^(TODO|TBD)$/i.test(site.publisherName.trim()))
          ) {
            throw new Error(
              "Set publisherName in src/site.config.ts before building for production.",
            );
          }
        },
      },
    },
    sitemap({
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(localeCodes.map((locale) => [locale, locale])),
      },
      filter: (url) => {
        if (["/support/thanks", "/404"].includes(parsePath(new URL(url).pathname).path))
          return false;
        return !/^draft:\s*true\s*$/m.test(readContent(url));
      },
      serialize: (item) => {
        const lastmod = /^updated:\s*(\S+)\s*$/m.exec(readContent(item.url))?.[1];
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    markdownPages({ name: site.name, description: site.summary }),
  ],
  vite: {
    ...sharedViteConfig,
    plugins: [
      patchCssModules({
        generateSourceTypes: true,
        declarationMap: true,
      }),
    ],
  },
});
