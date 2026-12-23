import {
  defaultLocale,
  isLocale,
  localeCodes,
  locales,
  localizeLinks,
  localizePath,
} from "./locales";
import type { Locale } from "./locales";
import { ar } from "./messages/ar";
import { de } from "./messages/de";
import { en, type Messages } from "./messages/en";
import { es } from "./messages/es";
import { fr } from "./messages/fr";
import { ja } from "./messages/ja";
import { pt } from "./messages/pt";
import { zhHans } from "./messages/zh-hans";

export const messages = {
  en,
  es,
  ar,
  pt,
  ja,
  de,
  "zh-hans": zhHans,
  fr,
} satisfies Record<Locale, Messages>;

/** Call with `Astro.currentLocale`. */
export function getI18n(currentLocale: string | undefined) {
  const locale: Locale = isLocale(currentLocale) ? currentLocale : defaultLocale;
  const t: Messages = messages[locale];
  return {
    locale,
    t,
    href: (path: string) => localizePath(locale, path),
    html: (text: string) => localizeLinks(text, locale),
    formatDate: (date: Date) =>
      date.toLocaleDateString(`${locales[locale].lang}-u-nu-latn`, {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      }),
  };
}

/** `getStaticPaths` entries for `[...locale]` routes. English has no prefix. */
export const localePaths = () =>
  localeCodes.map((locale) => ({
    params: { locale: locale === defaultLocale ? undefined : locale },
  }));
