/** Every site language. The key is the URL segment, the content folder, and the `hreflang` value. */
export const locales = {
  en: { name: "English", lang: "en", dir: "ltr" },
  es: { name: "Español", lang: "es", dir: "ltr" },
  ar: { name: "العربية", lang: "ar", dir: "rtl" },
  pt: { name: "Português", lang: "pt-BR", dir: "ltr" },
  ja: { name: "日本語", lang: "ja", dir: "ltr" },
  de: { name: "Deutsch", lang: "de", dir: "ltr" },
  "zh-hans": { name: "简体中文", lang: "zh-Hans", dir: "ltr" },
  fr: { name: "Français", lang: "fr", dir: "ltr" },
} as const;

export type Locale = keyof typeof locales;

export const defaultLocale = "en" satisfies Locale;
export const localeCodes = Object.keys(locales) as Locale[];

export const isLocale = (value: string | undefined): value is Locale =>
  value !== undefined && Object.hasOwn(locales, value);

/** `/help` → `/es/help`. English has no prefix. */
export const localizePath = (locale: Locale, path: string) =>
  locale === defaultLocale ? path : `/${locale}${path.replace(/^\/(?=$|[#?])/, "")}`;

/** `/es/help.html` → `{ locale: "es", path: "/help" }`. The home page path is `/`. */
export function parsePath(pathname: string): { locale: Locale; path: string } {
  const clean = pathname.replace(/(?:\/index)?(?:\.html)?\/?$/, "");
  const segment = clean.split("/")[1];
  return isLocale(segment) && segment !== defaultLocale
    ? { locale: segment, path: clean.slice(segment.length + 1) || "/" }
    : { locale: defaultLocale, path: clean || "/" };
}

/** Points root-relative page links in an HTML string to the same pages in `locale`. */
export const localizeLinks = (html: string, locale: Locale) =>
  html.replaceAll(
    /(<a\b[^>]*\shref=")(\/[^"]*)(?=")/g,
    (_, before: string, path: string) => before + localizeHref(locale, path),
  );

/** Like `localizePath`, but leaves external links, anchors, and files such as `/llms.txt` alone. */
export const localizeHref = (locale: Locale, href: string) =>
  /^\/(?!\/)/.test(href) && !/\.\w+$/.test(href) ? localizePath(locale, href) : href;
