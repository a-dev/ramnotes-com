/**
 * Compares every translation with the English source: missing files, untranslated text, and
 * changed links, tags, code, headings, tables, and shortcuts.
 *
 *   bun scripts/check-translations.ts [locale...] [--catalog <Localizable.xcstrings>]
 *
 * `--catalog` also checks that names from the app match the app's own translations.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";

import { messages } from "../src/i18n";
import { isLocale, localeCodes, type Locale } from "../src/i18n/locales";

/** The default shortcuts use physical keys, so other keyboards print other characters on them. */
const KEYS: Partial<Record<Locale, Record<string, string>>> = {
  es: { "⌃\\": "⌃Ç", "⌃⌘\\": "⌃⌘Ç" },
  de: { "⌃\\": "⌃#", "⌃⌘\\": "⌃⌘#", "⌘]": "⇧⌘Ü", "⌘[": "⌘Ü" },
  fr: { "⌃\\": "⌃`", "⌃⌘\\": "⌃⌘`", "⌘]": "⌘$", "⌘[": "⌘^" },
  ja: { "⌃\\": "⌃]", "⌃⌘\\": "⌃⌘]", "⌘]": "⌘[", "⌘[": "⌘@" },
};
const CATALOG_LANGUAGE: Partial<Record<Locale, string>> = { "zh-hans": "zh-Hans" };
/** Shorter texts, such as product names, can be the same in both languages. */
const MIN_WORDS = 4;

interface Catalog {
  strings: Record<
    string,
    { localizations?: Record<string, { stringUnit?: { value: string } } | undefined> }
  >;
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { catalog: { type: "string" } },
});
const selected = positionals.length > 0 ? positionals.filter(isLocale) : localeCodes;
const catalog: Catalog | undefined =
  values.catalog && JSON.parse(readFileSync(values.catalog, "utf8"));

const problems: string[] = [];

const all = (text: string, pattern: RegExp) =>
  [...text.matchAll(pattern)].map((match) => match[1] ?? match[0]);

/** Items of `expected` that `actual` does not have often enough. */
function missing(expected: string[], actual: string[]) {
  const rest = [...actual];
  return expected.filter((item) => {
    const index = rest.indexOf(item);
    if (index >= 0) rest.splice(index, 1);
    return index < 0;
  });
}

function compareSame(where: string, what: string, source: string[], target: string[]) {
  const lost = missing(source, target);
  const added = missing(target, source);
  if (lost.length > 0) problems.push(`${where}: missing ${what}: ${lost.join(" | ")}`);
  if (added.length > 0) problems.push(`${where}: unexpected ${what}: ${added.join(" | ")}`);
}

const kbd = (text: string) =>
  all(text, /<kbd>(.*?)<\/kbd>/g).map((key) => key.replaceAll(/\\(?=[\\`])/g, ""));
const isKeyName = (key: string) => /\p{L}{3,}/u.test(key);

function compareKeys(where: string, locale: Locale, source: string, target: string) {
  const expected = kbd(source)
    .filter((key) => !isKeyName(key))
    .map((key) => KEYS[locale]?.[key] ?? key);
  const lost = missing(expected, kbd(target));
  if (lost.length > 0) problems.push(`${where}: missing shortcut: ${lost.join(" | ")}`);
}

/** Domains, paths, and file names do not count as words. */
const words = (text: string) => all(text.replaceAll(/\S+[./]\S+/g, " "), /\p{L}{2,}/gu);
const isUntranslated = (source: string, target: string) =>
  source === target && words(source).length >= MIN_WORDS;

function appName(source: string, locale: Locale) {
  const language = CATALOG_LANGUAGE[locale] ?? locale;
  return catalog?.strings[source]?.localizations?.[language]?.stringUnit?.value;
}

function* leaves(value: unknown, path = ""): Generator<[string, string]> {
  if (typeof value === "string") yield [path, value];
  else if (typeof value === "function") yield [path, String(value("{1}", "{2}"))];
  else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value))
      yield* leaves(child, path ? `${path}.${key}` : key);
  }
}

function checkMessages(locale: Locale) {
  const target = new Map(leaves(messages[locale]));
  for (const [path, source] of leaves(messages.en)) {
    if (path.startsWith("wordNotes.words")) continue;
    const where = `${locale} messages ${path}`;
    const text = target.get(path);
    if (!text?.trim()) {
      problems.push(`${where}: missing`);
      continue;
    }
    if (isUntranslated(source, text)) problems.push(`${where}: same as English`);
    const tags = (value: string) => all(value, /<(?!\/?kbd)[^>]+>/g);
    compareSame(where, "tags", tags(source), tags(text));
    compareSame(where, "values", all(source, /\{\d\}/g), all(text, /\{\d\}/g));
    compareKeys(where, locale, source, text);
    const name = appName(source, locale);
    if (name && name !== text)
      problems.push(`${where}: the app says "${name}" for "${source}", not "${text}"`);
  }
  const flying = messages[locale].wordNotes.words;
  if (flying.length < 100 || new Set(flying).size !== flying.length)
    problems.push(`${locale} messages wordNotes.words: needs at least 100 different words`);
}

const headings = (text: string) =>
  all(text, /^(#{2,6}) |<h([2-6])\b/gm).map((mark) => `h${/\d/.exec(mark)?.[0] ?? mark.length}`);
/** Tags without text that a translation changes. */
const structure = (text: string) =>
  all(text, /<(?!\/?(?:kbd|h[2-6]|br))[^>]+>/g).map((tag) => tag.replace(/ alt="[^"]*"/, ""));
/** Menu paths point left in Arabic. */
const uiNames = (text: string) =>
  all(text, /\*\*(.+?)\*\*/g).flatMap((bold) => bold.split(/ [→←] /));

function checkContent(locale: Locale, folder: string, file: string) {
  const where = `src/content/${folder}/${locale}/${file}`;
  if (!existsSync(where)) {
    problems.push(`${where}: missing`);
    return;
  }
  const source = readFileSync(`src/content/${folder}/en/${file}`, "utf8");
  const target = readFileSync(where, "utf8");
  const same = (what: string, read: (text: string) => string[]) =>
    compareSame(where, what, read(source), read(target));

  same("dates", (text) => all(text, /^(?:published|updated): .*$/gm));
  same("headings", headings);
  same("links", (text) => all(text, /\]\(([^)]+)\)/g));
  same("tags", structure);
  same("code", (text) => all(text.replaceAll("\\`", ""), /`[^`\n]+`/g));
  same("footnotes", (text) => all(text, /\[\^\d+\]:?/g));
  same("table rows", (text) =>
    all(text, /^\s*\|.*\|$/gm).map((row) => `${row.split("|").length - 2} cells`),
  );
  compareKeys(where, locale, source, target);

  const blocks = new Set(target.split(/\n+/));
  for (const block of source.split(/\n+/)) {
    const prose = block.replaceAll(/<[^>]+>|`[^`]*`|\]\([^)]*\)/g, " ");
    if (blocks.has(block) && isUntranslated(prose, prose) && !/^[|\s:-]+$|^<[^>]+>$/.test(block))
      problems.push(`${where}: same as English: ${block.slice(0, 80)}`);
  }

  const expected = uiNames(source).flatMap((name) => appName(name, locale) ?? []);
  const lost = missing(expected, uiNames(target));
  if (lost.length > 0) problems.push(`${where}: missing app names: ${lost.join(" | ")}`);
}

for (const locale of selected) {
  if (locale === "en") continue;
  checkMessages(locale);
  for (const folder of ["pages", "articles"])
    for (const file of readdirSync(`src/content/${folder}/en`)) checkContent(locale, folder, file);
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} translation problems.`);
  process.exit(1);
}
console.log(`Translations: ${selected.join(", ")} match the English source.`);
