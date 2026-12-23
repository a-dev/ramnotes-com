import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";

import { load } from "cheerio";
import TurndownService from "turndown";

import { defaultLocale, localeCodes, locales, parsePath } from "../src/i18n/locales.ts";

const converter = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced" });
converter.keep(["table"]);
converter.addRule("anchor", {
  filter: (node) => node.nodeName === "SPAN" && node.hasAttribute("data-md-anchor"),
  replacement: (_, node) => `\n\n<a id="${node.getAttribute("data-md-anchor")}"></a>\n\n`,
});
converter.addRule("keys", {
  filter: "kbd",
  replacement: (_, node) => `\`${node.textContent}\``,
});
converter.addRule("card", {
  filter: (node) => node.hasAttribute?.("data-card"),
  replacement: (_, node) => {
    const name = node.querySelector("strong").textContent;
    const label = node.nodeName === "A" ? `[${name}](${node.getAttribute("href")})` : `**${name}**`;
    return `\n- ${label}: ${node.querySelector("span").textContent}\n`;
  },
});
converter.addRule("term", {
  filter: "dt",
  replacement: (content) => `\n**${content.trim()}**: `,
});
converter.addRule("definition", {
  filter: "dd",
  replacement: (content) => `${content.trim()}\n`,
});
converter.addRule("faqQuestion", {
  filter: "summary",
  replacement: (question) => `\n\n### ${question}\n\n`,
});
converter.addRule("footnoteRef", {
  filter: (node) => node.nodeName === "SPAN" && node.hasAttribute("data-md-footnote-ref"),
  replacement: (_, node) => `[^${node.getAttribute("data-md-footnote-ref")}]`,
});
converter.addRule("footnote", {
  filter: (node) => node.nodeName === "LI" && node.hasAttribute("data-md-footnote"),
  replacement: (content, node) =>
    `[^${node.getAttribute("data-md-footnote")}]: ${content.trim().replace(/\n+/g, " ")}\n`,
});

/**
 * Converts the `<main>` of every page that links a Markdown version with
 * `<link rel="alternate" type="text/markdown">`. Works on rendered HTML, so the
 * Markdown always matches what the page shows. The build and the dev server
 * both call this.
 *
 * @param {Iterable<string>} documents HTML of every page
 * @param {{ name: string; description: string }} site
 * @returns {{ files: Map<string, string>; headers: string[] }} Markdown by URL path, including `/llms.txt`
 */
function renderMarkdown(documents, site) {
  const pages = new Map();
  for (const html of documents) {
    const $ = load(html);
    const alternate = $('link[rel="alternate"][type="text/markdown"]').attr("href");
    if (!alternate) continue;
    const canonical = new URL($('link[rel="canonical"]').attr("href"));
    pages.set(canonical.href, {
      $,
      canonical,
      markdown: new URL(alternate, canonical),
      title: $("head > title").text().replace(` · ${site.name}`, ""),
      description: $('meta[name="description"]').attr("content") ?? "",
    });
  }

  const files = new Map();
  const headers = new Set();
  for (const { $, canonical, markdown } of pages.values()) {
    const main = $("main");

    main.find("form").each((_, form) => {
      const link = $("<a data-html-only>")
        .attr("href", canonical.href)
        .text(`Open the form at ${canonical.href}`);
      $(form).replaceWith($("<p>").append(link));
    });
    main.find("[data-footnote-ref]").each((_, ref) => {
      const label = $(ref).text().replace(/^\*/, "");
      $(ref).closest("sup").replaceWith($("<span>ref</span>").attr("data-md-footnote-ref", label));
    });
    main.find("[data-footnotes] li[id^='user-content-fn-']").each((_, item) => {
      $(item).attr("data-md-footnote", $(item).attr("id").replace("user-content-fn-", ""));
      $(item).removeAttr("id");
    });
    main
      .find(
        "script, style, template, svg, form, button, nav, [popover], [data-footnote-backref], [data-markdown-skip], [hidden], [aria-hidden='true']",
      )
      .remove();
    main
      .find("[id]")
      .not("[data-footnotes] [id], [data-footnotes]")
      .each((_, element) => {
        const anchor = $("<span>anchor</span>").attr("data-md-anchor", $(element).attr("id"));
        $(element).before(anchor);
      });
    main.find("a[href], img[src]").each((_, element) => {
      const attr = element.name === "a" ? "href" : "src";
      const target = new URL($(element).attr(attr), canonical);
      const lookup = new URL(target);
      lookup.hash = "";
      lookup.search = "";
      if (attr === "href" && !$(element).is("[data-html-only]") && pages.has(lookup.href)) {
        target.pathname = pages.get(lookup.href).markdown.pathname;
      }
      $(element).attr(attr, target.href);
    });

    const body = converter
      .turndown(main.html() ?? "")
      .replace(/\n[ \t]+(?=\n)/g, "\n")
      .replace(/\n{3,}/g, "\n\n");
    if (!/^# \S/m.test(body)) throw new Error(`Missing Markdown content for ${canonical.href}`);
    files.set(markdown.pathname, body + "\n");

    // Cloudflare allows 100 rules in `_headers`, so all translations of a page share one rule.
    const { locale, path } = parsePath(canonical.pathname);
    const shared = locale !== defaultLocale && path !== "/";
    const html = shared ? `/:locale${path}` : canonical.pathname;
    const md = shared ? `${html}.md` : markdown.pathname;
    headers.add(`${html}\n  Link: <${md}>; rel="alternate"; type="text/markdown"`);
    headers.add(
      `${md}\n  Link: <${canonical.origin}${html}>; rel="canonical", <${html}>; rel="alternate"; type="text/html"`,
    );
  }

  const list = (items) =>
    items
      .toSorted((a, b) => a.canonical.pathname.localeCompare(b.canonical.pathname))
      .map(({ title, description, markdown }) => `- [${title}](${markdown.href}): ${description}`);
  const isArticle = ({ canonical }) => canonical.pathname.startsWith("/articles/");
  const inLocale = (code) =>
    [...pages.values()].filter(({ canonical }) => parsePath(canonical.pathname).locale === code);
  const entries = inLocale(defaultLocale);
  const translations = localeCodes
    .filter((code) => code !== defaultLocale && inLocale(code).length > 0)
    .flatMap((code) => [`## ${locales[code].name}`, "", ...list(inLocale(code)), ""]);
  files.set(
    "/llms.txt",
    [
      `# ${site.name}`,
      "",
      `> ${site.description}`,
      "",
      "## Pages",
      "",
      ...list(entries.filter((entry) => !isArticle(entry))),
      "",
      "## Articles",
      "",
      ...list(entries.filter(isArticle)),
      "",
      ...translations,
    ].join("\n"),
  );
  return { files, headers: [...headers] };
}

/**
 * Collects the HTML of every page reachable by links from the home page.
 *
 * @param {string} origin
 */
async function crawl(origin) {
  const queue = ["/"];
  const seen = new Set(queue);
  const documents = [];
  for (const path of queue) {
    const response = await fetch(new URL(path, origin), { headers: { Accept: "text/html" } });
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) continue;
    const html = await response.text();
    documents.push(html);
    load(html)("a[href]").each((_, element) => {
      const url = new URL(element.attribs.href, origin);
      if (url.origin !== origin || /\.\w+$/.test(url.pathname) || seen.has(url.pathname)) return;
      seen.add(url.pathname);
      queue.push(url.pathname);
    });
  }
  return documents;
}

/**
 * Writes the Markdown pages, `llms.txt`, and the HTML <-> Markdown `Link`
 * headers at build time. The dev server renders the same files on request.
 *
 * @param {{ name: string; description: string }} site
 */
export default function markdownPages(site) {
  return {
    name: "markdown-pages",
    hooks: {
      "astro:server:setup": ({ server }) => {
        server.middlewares.use(async (request, response, next) => {
          const path = request.url?.split("?")[0] ?? "";
          if (path !== "/llms.txt" && !path.endsWith(".md")) return next();
          try {
            const { port } = server.httpServer.address();
            const { files } = renderMarkdown(await crawl(`http://localhost:${port}`), site);
            const file = files.get(path);
            response.statusCode = file ? 200 : 404;
            response.setHeader(
              "Content-Type",
              path.endsWith(".txt") ? "text/plain; charset=utf-8" : "text/markdown; charset=utf-8",
            );
            response.end(file ?? "# Not found\n\nSee the [site index](/llms.txt).\n");
          } catch (error) {
            next(error);
          }
        });
      },
      "astro:build:done": async ({ dir }) => {
        const documents = [];
        for (const file of await readdir(dir, { recursive: true })) {
          if (file.endsWith(".html")) documents.push(await readFile(new URL(file, dir), "utf8"));
        }
        const { files, headers } = renderMarkdown(documents, site);
        for (const [path, body] of files) {
          const target = new URL(`.${path}`, dir);
          await mkdir(new URL(".", target), { recursive: true });
          await writeFile(target, body);
        }
        const existing = await readFile(new URL("_headers", dir), "utf8").catch(() => "");
        await writeFile(
          new URL("_headers", dir),
          [existing.trimEnd(), ...headers].filter(Boolean).join("\n\n") + "\n",
        );
      },
    },
  };
}
