import type { Root, RootContent } from "hast";
import type { VFile } from "vfile";

import { localizeHref, localizeLinks } from "../i18n/locales";
import { contentLocale } from "./content-locale";

/** Inline HTML from Markdown. `hast` itself does not declare this node. */
type Raw = { type: "raw"; value: string };
type Node = Root | RootContent | Raw;

/** Points links such as `/help` in a translated Markdown file to the same language. */
export function rehypeLocalizeLinks() {
  return (tree: Root, file: VFile) => {
    const locale = contentLocale(file);
    const visit = (node: Node) => {
      if (node.type === "raw") {
        node.value = localizeLinks(node.value, locale);
        return;
      }
      if (node.type === "element" && node.tagName === "a" && node.properties.href)
        node.properties.href = localizeHref(locale, String(node.properties.href));
      if ("children" in node) (node.children as Node[]).forEach(visit);
    };
    visit(tree);
  };
}
