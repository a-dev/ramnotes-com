import type { Locale } from "./locales";

interface FootnoteLabels {
  heading: string;
  note: (label: string) => string;
  close: string;
  back: (label: string) => string;
}

/** The Markdown pipeline reads this file from `astro.config.mjs`, so an edit restarts the dev server. */
export const footnotes: Record<Locale, FootnoteLabels> = {
  en: {
    heading: "Notes",
    note: (label) => `Note ${label}`,
    close: "Close note",
    back: (label) => `Back to reference ${label}`,
  },
  es: {
    heading: "Notas al pie",
    note: (label) => `Nota ${label}`,
    close: "Cerrar nota",
    back: (label) => `Volver a la referencia ${label}`,
  },
  ar: {
    heading: "الحواشي",
    note: (label) => `الحاشية ${label}`,
    close: "إغلاق الحاشية",
    back: (label) => `العودة إلى موضع الحاشية ${label}`,
  },
  pt: {
    heading: "Notas",
    note: (label) => `Nota ${label}`,
    close: "Fechar nota",
    back: (label) => `Voltar à referência ${label}`,
  },
  ja: {
    heading: "注",
    note: (label) => `注${label}`,
    close: "注を閉じる",
    back: (label) => `注${label}の参照元に戻る`,
  },
  de: {
    heading: "Anmerkungen",
    note: (label) => `Anmerkung ${label}`,
    close: "Anmerkung schließen",
    back: (label) => `Zurück zu Verweis ${label}`,
  },
  "zh-hans": {
    heading: "注释",
    note: (label) => `注释 ${label}`,
    close: "关闭注释",
    back: (label) => `返回引用位置 ${label}`,
  },
  fr: {
    heading: "Notes de bas de page",
    note: (label) => `Note ${label}`,
    close: "Fermer la note",
    back: (label) => `Retour à l’appel de note ${label}`,
  },
};
