import { NAKSHATRAS, PLANET_INFO, type PlanetId, SIGNS, zoneOffsetMinutes } from "@naksha/engine";
import type { ExplainMode, Locale } from "./types";

const intlLocale = (l: Locale) => (l === "en" ? "en-IN" : `${l}-IN`);

export function dms(deg: number): string {
  const total = Math.round(deg * 60);
  const d = Math.floor(total / 60);
  const m = total % 60;
  return `${d}°${String(m).padStart(2, "0")}′`;
}

export function planetName(id: PlanetId, locale: Locale, mode: ExplainMode = "simple"): string {
  const p = PLANET_INFO[id];
  if (locale === "hi") return p.hi;
  return mode === "advanced" && p.sa !== p.en ? `${p.en} (${p.sa})` : p.en;
}

export function planetShort(id: PlanetId, locale: Locale): string {
  return locale === "hi" ? PLANET_INFO[id].abbr.hi : PLANET_INFO[id].abbr.en;
}

export function signName(index: number, locale: Locale, mode: ExplainMode = "simple"): string {
  const s = SIGNS[index]!;
  if (locale === "hi") return s.hi;
  return mode === "advanced" ? `${s.en} (${s.sa})` : s.en;
}

export function signSanskrit(index: number, locale: Locale): string {
  return locale === "hi" ? SIGNS[index]!.hi : SIGNS[index]!.sa;
}

export function nakshatraName(index: number, locale: Locale): string {
  return locale === "hi" ? NAKSHATRAS[index]!.hi : NAKSHATRAS[index]!.sa;
}

export function ordinal(n: number, locale: Locale): string {
  if (locale === "hi") return `${n.toLocaleString("hi-IN")}वां`;
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]!);
}

export function formatNumber(n: number, locale: Locale, digits = 0): string {
  return n.toLocaleString(intlLocale(locale), { maximumFractionDigits: digits, minimumFractionDigits: digits });
}

export function formatDate(iso: string | Date, locale: Locale, timeZone?: string, opts: Intl.DateTimeFormatOptions = {}): string {
  const d = typeof iso === "string" ? new Date(iso) : iso;
  return new Intl.DateTimeFormat(intlLocale(locale), { day: "numeric", month: "short", year: "numeric", timeZone, ...opts }).format(d);
}

export function formatTime(iso: string | Date, locale: Locale, timeZone?: string): string {
  const d = typeof iso === "string" ? new Date(iso) : iso;
  return new Intl.DateTimeFormat(intlLocale(locale), { hour: "numeric", minute: "2-digit", timeZone }).format(d);
}

/** The person's local birth date written out, without timezone shifting. */
export function formatBirthDate(date: string, locale: Locale): string {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  return new Intl.DateTimeFormat(intlLocale(locale), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

export function formatBirthTime(time: string, locale: Locale): string {
  const [h, mi] = time.split(":").map(Number) as [number, number];
  return new Intl.DateTimeFormat(intlLocale(locale), { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(
    new Date(Date.UTC(2000, 0, 1, h, mi)),
  );
}

export function yearsBetween(a: Date, b: Date): number {
  return (b.getTime() - a.getTime()) / (365.25 * 86400000);
}

export function formatSpan(fromIso: string, toIso: string, locale: Locale): string {
  return `${formatDate(fromIso, locale, undefined, { month: "short", year: "numeric", day: undefined })} – ${formatDate(toIso, locale, undefined, { month: "short", year: "numeric", day: undefined })}`;
}

/** "3 years, 4 months" style duration. */
export function formatDuration(ms: number, locale: Locale): string {
  const days = Math.max(0, ms / 86400000);
  const years = Math.floor(days / 365.25);
  const months = Math.floor((days - years * 365.25) / 30.44);
  const rtf = locale === "hi" ? { y: "वर्ष", m: "महीने", d: "दिन" } : { y: years === 1 ? "year" : "years", m: months === 1 ? "month" : "months", d: "days" };
  if (years > 0) return months > 0 ? `${years} ${rtf.y}, ${months} ${rtf.m}` : `${years} ${rtf.y}`;
  if (months > 0) return `${months} ${rtf.m}`;
  return `${Math.ceil(days)} ${rtf.d}`;
}

export function localDateString(d: Date, timeZone: string): string {
  const off = zoneOffsetMinutes(timeZone, d.getTime());
  const local = new Date(d.getTime() + off * 60000);
  return local.toISOString().slice(0, 10);
}

export function countryName(code: string, locale: Locale): string {
  try {
    return new Intl.DisplayNames([intlLocale(locale)], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}
