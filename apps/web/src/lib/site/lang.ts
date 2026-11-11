export type Lang = "en" | "hi";

/** Pick the English or Hindi string. */
export const tr = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);

/** Path prefix for a language ("" for English, "/hi" for Hindi). */
export const lp = (lang: Lang) => (lang === "hi" ? "/hi" : "");

/** Long date, e.g. "Wednesday, 11 November 2026" or "बुधवार, 11 नवंबर 2026". */
export const longDateL = (date: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));

export const shortDateL = (date: string, lang: Lang) => new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));

/** Date without the weekday, e.g. "11 Nov 2026" or "11 नवंबर 2026". */
export const midDateL = (date: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: lang === "hi" ? "long" : "short", year: "numeric", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));
