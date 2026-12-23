import type { VFile } from "vfile";

import { defaultLocale, isLocale, type Locale } from "../i18n/locales";

/** Reads the language from a content path such as `src/content/pages/es/help.md`. */
export function contentLocale(file: VFile): Locale {
  const folder = file.path?.match(/\/content\/[^/]+\/([^/]+)\//)?.[1];
  return isLocale(folder) ? folder : defaultLocale;
}
