import { readdir, readFile, writeFile } from "node:fs/promises";

import { load } from "cheerio";
import TurndownService from "turndown";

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
 * Writes a Markdown copy of every page that links one with
 * `<link rel="alternate" type="text/markdown">`, plus `llms.txt` and the
 * `Link` headers between the two versions. It reads the built HTML, so the
 * Markdown always matches what the page shows.
 *
 * @param {{ name: string; description: string }} site
 */
export default function markdownPages(site) {
  return {
    name: "markdown-pages",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const pages = new Map();
        for (const file of await readdir(dir, { recursive: true })) {
          if (!file.endsWith(".html")) continue;
          const $ = load(await readFile(new URL(file, dir), "utf8"));
          const alternate = $('link[rel="alternate"][type="text/markdown"]').attr("href");
          if (!alternate) continue;
          const canonical = new URL($('link[rel="canonical"]').attr("href"));
          const title = $("head > title").text().replace(` · ${site.name}`, "");
          pages.set(canonical.href, {
            title,
            $,
            canonical,
            markdown: new URL(alternate, canonical),
            file: file.replace(/\.html$/, ".md"),
            description: $('meta[name="description"]').attr("content") ?? "",
          });
        }

        const headers = [];
        const entries = [];
        for (const page of pages.values()) {
          const { $, canonical, markdown, file } = page;
          const main = $("main");

          main.find("form").each((_, form) => {
            const link = $("<a data-html-only>")
              .attr("href", canonical.href)
              .text(`Open the form at ${canonical.href}`);
            $(form).replaceWith($("<p>").append(link));
          });
          main.find("[data-footnote-ref]").each((_, ref) => {
            const label = $(ref).text().replace(/^\*/, "");
            $(ref)
              .closest("sup")
              .replaceWith($("<span>ref</span>").attr("data-md-footnote-ref", label));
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
          if (!/^# \S/m.test(body))
            throw new Error(`Missing Markdown content for ${canonical.href}`);
          await writeFile(new URL(file, dir), body + "\n");

          headers.push(
            `${canonical.pathname}\n  Link: <${markdown.pathname}>; rel="alternate"; type="text/markdown"`,
            `${markdown.pathname}\n  Link: <${canonical.href}>; rel="canonical", <${canonical.pathname}>; rel="alternate"; type="text/html"`,
          );
          entries.push(page);
        }

        const list = (items) =>
          items
            .toSorted((a, b) => a.canonical.pathname.localeCompare(b.canonical.pathname))
            .map(
              ({ title, description, markdown }) =>
                `- [${title}](${markdown.href}): ${description}`,
            );
        const isArticle = ({ canonical }) => canonical.pathname.startsWith("/articles/");
        await writeFile(
          new URL("llms.txt", dir),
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
          ].join("\n"),
        );

        const existing = await readFile(new URL("_headers", dir), "utf8").catch(() => "");
        await writeFile(
          new URL("_headers", dir),
          [existing.trimEnd(), ...headers].filter(Boolean).join("\n\n") + "\n",
        );
      },
    },
  };
}
