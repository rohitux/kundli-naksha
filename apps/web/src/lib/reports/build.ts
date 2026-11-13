/**
 * Report engine: turns birth details into a structured report (sections of
 * typed blocks) that one renderer lays out for screen and print. Everything is
 * calculated on the device with the Naksha engine.
 */
import {
  aspects, ashtakavarga, type BirthDetails, type Chart, computeChart, computeVarga, computeYogas, DEFAULT_CONFIG, dayDetails, gocharEvents, jaimini, mangalDosha,
  matchCharts, moonFacts, NAKSHATRAS, planet, type PlanetId, porutham, saturnPhases, scoreMuhurtaDay, SIGNS, skyAt, varshaphal, vimshottari,
} from "@naksha/engine";
import { GOCHARA_GOOD } from "@naksha/core/rashifal";
import { closeSoundNames, NAMAKSHAR, namaksharFor, namesFor, rashiOfPada } from "@naksha/core/names";
import { NUMBER_INFO, numerology } from "@naksha/core/numerology";
import type { ReportKind } from "./catalog";
import { interp } from "./interp";
import { copyFor, type Copy } from "./copy";
import { MESSAGES_HI, MESSAGES_HI_EXTRA, PATTERNS_HI, PATTERNS_HI_2, PATTERNS_HI_3, PATTERNS_HI_4, PATTERNS_HI_5 } from "./messages.hi";

/* ------------------------------------------------------------------ */
/* Model                                                                 */
/* ------------------------------------------------------------------ */

export type Tone = "good" | "care" | "info";
export type Block =
  | { t: "p"; text: string }
  /** A sub-head inside a long section, so three lists are not one wall. */
  | { t: "h3"; text: string }
  /** The eight kootas as a ring: each arc is as wide as the points it can
   *  award, so the struck length around the circle is the score out of 36. */
  | { t: "kootas"; items: Array<{ name: string; score: number; max: number }>; total: number }
  | { t: "facts"; items: Array<{ label: string; value: string; sub?: string }> }
  | { t: "callout"; tone: Tone; title?: string; text: string }
  | { t: "list"; items: string[]; style?: "check" | "dot" | "care" }
  | { t: "table"; head: string[]; rows: string[][]; caption?: string }
  /** `value` is 0-100 and drives the bar. `raw` overrides the printed figure
   *  where the real scale is not a percentage (Guna Milan is out of 36). */
  | { t: "meters"; items: Array<{ label: string; value: number; note?: string; raw?: { value: number; max: number } }> }
  | { t: "timeline"; items: Array<{ label: string; start: string; end: string; score: number; note: string; noteLabel?: string }> }
  | { t: "chart"; title: string; lagnaSign: number | null; fallbackSign: number; placements: Array<{ id: PlanetId; sign: number; retrograde?: boolean }>; caption?: string }
  | { t: "names"; items: Array<{ en: string; hi: string; meaning: string; number: number; stars: number; tag?: string }> }
  | { t: "dates"; items: Array<{ date: string; weekday: string; grade: string; score: number; windows: string[]; tithi: string; nakshatra: string; why: string[] }> }
  | { t: "months"; items: Array<{ month: string; score: number; headline: string; areas: Array<{ label: string; value: number }> }> };

export interface Section {
  id: string;
  /** The section in plain words, for a reader who does not know the terms. */
  plain?: string;
  title: string;
  kicker: string;
  free?: boolean;
  /** One line shown on the locked card in the preview. */
  teaser: string;
  blocks: Block[];
}

export interface Report {
  kind: ReportKind;
  title: string;
  subject: { name: string; lines: string[] };
  generated: string;
  summary: { headline: string; bullets: string[] };
  sections: Section[];
}

export interface PersonInput {
  name: string;
  date: string;
  time: string | null;
  place: { name: string; latitude: number; longitude: number; timeZone: string };
}

/* ------------------------------------------------------------------ */
/* Helpers                                                               */
/* ------------------------------------------------------------------ */

const sign = (i: number, locale: "en" | "hi" = "en") => (locale === "hi" ? `${SIGNS[i]!.hi} (${SIGNS[i]!.sa})` : `${SIGNS[i]!.sa} (${SIGNS[i]!.en})`);
/** The sign name alone, for labels and for sentences that already name the house. */
const signEn = (i: number, locale: "en" | "hi" = "en") => (locale === "hi" ? SIGNS[i]!.hi : SIGNS[i]!.en);
const DIGNITY_SCORE: Record<string, number> = { exalted: 95, moolatrikona: 88, own: 84, friendly: 70, neutral: 58, enemy: 42, debilitated: 28 };
let dateLocale: "en" | "hi" = "en";
const fmt = (iso: string, o: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) =>
  new Intl.DateTimeFormat(dateLocale === "hi" ? "hi-IN" : "en-IN", { ...o, timeZone: "Asia/Kolkata" }).format(new Date(iso));
const monthYear = (iso: string) => fmt(iso, { month: "short", year: "numeric" });
const clamp = (n: number, a = 5, b = 98) => Math.max(a, Math.min(b, Math.round(n)));
const YEAR = 365.25 * 86400000;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
/**
 * Every section gets its plain-words lead from one table, keyed by id, so a
 * new section is a single entry rather than an edit in five builders.
 */
function withPlain(kind: ReportKind, sections: Section[], locale: "en" | "hi"): Section[] {
  const T = interp(locale);
  return sections.map((s) => ({ ...s, plain: T.KIND_SECTION_PLAIN[kind]?.[s.id] ?? T.SECTION_PLAIN[s.id] }));
}

/** The five limbs of the panchang, plus the pair of personal strengths. */
const MUHURTA_LIMB = { tithi: "Tithi", nakshatra: "Nakshatra", vara: "Vara", yoga: "Yoga", karana: "Karana", bala: "Tarabala and Chandrabala" } as const;
/** Viparita and Yogakaraka are one meaning each, under many ids. */
const yogaMeaning = (T: ReturnType<typeof interp>, id: string) =>
  T.YOGA_MEANING[id] ?? T.YOGA_MEANING[id.split("-")[0]!] ?? "";
/** A fragment lifted out of a longer line still opens a sentence. */
const upper = (x: string) => (x ? x[0]!.toLocaleUpperCase() + x.slice(1) : x);

/**
 * Swap the report's fixed strings for their Hindi, by exact English match.
 * Walks the finished Report, so build.ts keeps writing one language and no
 * call site has to change. Computed values never match a key, and a string
 * with no entry simply stays as it is.
 */
function localise<T>(value: T, locale: "en" | "hi"): T {
  if (locale !== "hi") return value;
  const tr = (x: string): string => {
    const direct = MESSAGES_HI[x] ?? MESSAGES_HI_EXTRA[x];
    if (direct) return direct;
    for (const [re, out] of [...PATTERNS_HI_2, ...PATTERNS_HI_3, ...PATTERNS_HI_4, ...PATTERNS_HI_5, ...PATTERNS_HI]) {
      const m = x.match(re);
      if (m) return out(m);
    }
    return x;
  };
  /* Keys whose values the renderer switches on, or that are machine data:
     translating them would change behaviour, not language. */
  const KEEP = new Set(["t", "tone", "style", "id", "kind", "grade", "start", "end", "date", "generated"]);
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return tr(v);
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, KEEP.has(k) ? x : walk(x)]));
    return v;
  };
  return walk(value) as T;
}

export function chartOf(p: PersonInput): Chart {
  const birth: BirthDetails = {
    date: p.date, time: p.time, timeAccuracy: p.time ? "exact" : "unknown",
    latitude: p.place.latitude, longitude: p.place.longitude, timeZone: p.place.timeZone, placeName: p.place.name,
  };
  return computeChart(birth, DEFAULT_CONFIG, new Date(`${p.date}T12:00:00Z`));
}

function strength(c: Chart, id: PlanetId) {
  const pl = planet(c, id);
  let s = pl.dignity ? DIGNITY_SCORE[pl.dignity]! : 58;
  if ([1, 4, 7, 10].includes(pl.house)) s += 6;
  if ([5, 9].includes(pl.house)) s += 5;
  if ([6, 8, 12].includes(pl.house)) s -= 8;
  if (pl.combust) s -= 10;
  return clamp(s);
}

function planetLine(c: Chart, id: PlanetId, locale: "en" | "hi" = "en") {
  const T = interp(locale);
  const C = copyFor(locale);
  const pl = planet(c, id);
  const bits: string[] = [];
  if (pl.dignity) bits.push(C.dignity[pl.dignity]!);
  if (pl.retrograde && id !== "rahu" && id !== "ketu") bits.push(C.retrograde);
  if (pl.combust) bits.push(C.combust);
  return C.placement(T.PLANET_NAME[id], sign(pl.sign, locale), T.ORD[pl.house - 1]!, bits);
}

/** Planets that aspect a house (Parashari full aspects, by sign). */
function aspecting(c: Chart, house: number): PlanetId[] {
  const target = c.houses[house - 1]!.sign;
  return c.planets.filter((p) => p.house !== house && aspects(p.id, p.sign, target)).map((p) => p.id);
}

function glance(c: Chart, name: string, locale: "en" | "hi" = "en"): Section {
  const T = interp(locale);
  const C = copyFor(locale);
  const pn = (id: PlanetId) => T.PLANET_NAME[id];
  const sg = (i: number) => sign(i, locale);
  const moon = planet(c, "moon");
  const nak = NAKSHATRAS[moon.nakshatra]!;
  const star = locale === "hi" ? nak.hi : nak.sa;
  const vim = vimshottari(moon.longitude, new Date(c.utc), 365.25, 2);
  const now = Date.now();
  const md = vim.mahadashas.find((m) => Date.parse(m.start) <= now && Date.parse(m.end) > now);
  const ad = md?.children?.find((m) => Date.parse(m.start) <= now && Date.parse(m.end) > now);
  return {
    id: "glance",
    title: C.glanceTitle,
    kicker: C.glanceKicker,
    free: true,
    teaser: "",
    blocks: [
      { t: "chart", title: C.birthChart, lagnaSign: c.lagna?.sign ?? null, fallbackSign: moon.sign, placements: c.planets.map((p) => ({ id: p.id, sign: p.sign, retrograde: p.retrograde })), caption: c.lagna ? undefined : C.noBirthTime },
      {
        t: "facts",
        items: [
          { label: C.lagna, value: c.lagna ? sg(c.lagna.sign) : C.needsTime, sub: c.lagna ? C.ruledBy(pn(SIGNS[c.lagna.sign]!.lord)) : undefined },
          { label: C.moonSign, value: sg(moon.sign), sub: C.ruledBy(pn(SIGNS[moon.sign]!.lord)) },
          { label: C.birthStar, value: C.padaOf(star, moon.pada), sub: C.starLord(pn(nak.lord), nak.deity) },
          { label: C.runningDasha, value: md ? `${pn(md.lord)}${ad ? ` – ${pn(ad.lord)}` : ""}` : "—", sub: ad ? C.until(fmt(ad.end)) : undefined },
        ],
      },
      { t: "p", text: C.glanceNote(name, Boolean(c.lagna)) },
    ],
  };
}

function method(extra: string[] = [], locale: "en" | "hi" = "en"): Section {
  const C: Copy = copyFor(locale);
  return {
    id: "method",
    title: C.methodTitle,
    kicker: C.methodKicker,
    teaser: C.methodTeaser,
    blocks: [
      { t: "list", style: "dot", items: [...C.methodBullets, ...extra] },
      { t: "callout", tone: "info", text: C.methodDisclaimer },
    ],
  };
}

/**
 * A clock time. Node's hi-IN data still prints "pm" in Latin, so Hindi gets
 * the day-part written out the way a panchang does.
 */
function clockTime(iso: string, tz: string, locale: "en" | "hi") {
  const d = new Date(iso);
  const hm = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: tz }).format(d);
  if (locale !== "hi") return hm;
  const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: tz }).format(d));
  const part = h < 12 ? "सुबह" : h < 16 ? "दोपहर" : h < 19 ? "शाम" : "रात";
  return `${part} ${hm.replace(/\s*(am|pm|AM|PM)$/, "")}`;
}

const jupiterSignAt = (t: number) => skyAt(new Date(t)).find((p) => p.id === "jupiter")!.sign;

/* ------------------------------------------------------------------ */
/* Marriage                                                              */
/* ------------------------------------------------------------------ */

export function marriageReport(me: PersonInput, partner: PersonInput | null, now = new Date(), locale: "en" | "hi" = "en"): Report {
  /* The interpretation tables for this report's language. `pn` shadows the
     module-level helper so every planet name inside follows suit.
     dateLocale is module state read by fmt(); each builder runs start to
     finish synchronously, so there is nothing to interleave with it. */
  dateLocale = locale;
  const T = interp(locale);
  const pn = (id: PlanetId) => T.PLANET_NAME[id];
  const DIGNITY = copyFor(locale).dignity;

  const c = chartOf(me);
  const h7 = c.houses[6]!;
  const lord7 = h7.lord;
  const l7 = planet(c, lord7);
  const venus = planet(c, "venus");
  const jup = planet(c, "jupiter");
  const jm = jaimini(c);
  const dk = jm.karakas.find((k) => k.code === "DK")!.planet;
  const d9 = computeVarga(c, 9);
  const d9Lagna = d9.lagnaSign;
  const d9Sign = (id: PlanetId) => d9.placements.find((p) => p.id === id)!.sign;
  const d9h7 = d9Lagna === null ? null : (d9Lagna + 6) % 12;
  const vargottama = c.planets.filter((p) => d9Sign(p.id) === p.sign).map((p) => p.id);
  const mangal = mangalDosha(c);
  const asp7 = aspecting(c, 7);

  // Timing: Vimshottari antardashas in the next 15 years, weighted by marriage significators.
  const vim = vimshottari(planet(c, "moon").longitude, new Date(c.utc), 365.25, 2);
  // Seeded additively: a planet can be the 7th lord AND the Darakaraka, and an
  // object literal would silently keep only the last value for that key.
  const weights: Partial<Record<PlanetId, number>> = {};
  const addW = (id: PlanetId, n: number) => {
    weights[id] = (weights[id] ?? 0) + n;
  };
  addW(lord7, 3);
  addW("venus", 2.5);
  addW(dk, 2);
  addW("jupiter", 1.2);
  addW("rahu", 0.8);
  for (const o of h7.occupants) addW(o, 2);
  addW(c.houses[1]!.lord, 0.8);
  addW(c.houses[10]!.lord, 0.8);
  const t0 = now.getTime();
  const t1 = t0 + 15 * YEAR;
  const birth = new Date(c.utc).getTime();
  const windows = vim.mahadashas.flatMap((m) => m.children ?? []).filter((a) => Date.parse(a.end) > t0 && Date.parse(a.start) < t1).map((a) => {
    const mid = (Math.max(Date.parse(a.start), t0) + Math.min(Date.parse(a.end), t1)) / 2;
    const js = jupiterSignAt(mid);
    const jupHits = [h7.sign, l7.sign, c.houses[0]!.sign].some((s) => s === js || aspects("jupiter", js, s));
    const raw = (weights[a.path[0]!] ?? 0) * 0.8 + (weights[a.lord] ?? 0) + (jupHits ? 1.5 : 0);
    return { a, raw, jupHits, age: (mid - birth) / YEAR };
  });
  const maxRaw = Math.max(1, ...windows.map((w) => w.raw));
  const ranked = windows.map((w) => ({ ...w, score: clamp(25 + (w.raw / maxRaw) * 70) }));
  const strong = [...ranked].filter((w) => w.score >= 65).sort((x, y) => y.score - x.score).slice(0, 5).sort((x, y) => Date.parse(x.a.start) - Date.parse(y.a.start));

  // Love-marriage indicators: links between the 5th and 7th houses and Venus.
  const h5lord = c.houses[4]!.lord;
  const loveSigns: string[] = [];
  if (planet(c, h5lord).house === 7) loveSigns.push(`The 5th lord (${pn(h5lord)}) sits in the 7th house.`);
  if (l7.house === 5) loveSigns.push(`The 7th lord (${pn(lord7)}) sits in the 5th house.`);
  if (h5lord === lord7) loveSigns.push("One planet rules both the 5th and the 7th houses.");
  if (planet(c, h5lord).sign === l7.sign && h5lord !== lord7) loveSigns.push(`The 5th and 7th lords are together in ${sign(l7.sign, locale)}.`);
  if (venus.house === 5 || venus.house === 7) loveSigns.push(`Venus occupies the ${T.ORD[venus.house - 1]} house.`);
  if (planet(c, "rahu").house === 7 || planet(c, "rahu").house === 5) loveSigns.push("Rahu in the 5th or 7th house favours an unconventional or self-chosen match.");
  const loveScore = clamp(30 + loveSigns.length * 16, 20, 92);

  const sections: Section[] = [glance(c, me.name, locale)];

  sections.push({
    id: "seventh",
    title: "Your 7th house of marriage",
    kicker: "The house of partnership",
    free: true,
    teaser: "",
    blocks: [
      { t: "facts", items: [
        { label: "7th house sign", value: sign(h7.sign, locale) },
        { label: "7th lord", value: pn(lord7), sub: `In the ${T.ORD[l7.house - 1]} house, ${sign(l7.sign, locale)}` },
        { label: "Planets in the 7th", value: h7.occupants.length ? h7.occupants.map(pn).join(", ") : "None", sub: h7.occupants.length ? undefined : "An empty 7th is common and neutral" },
        { label: "Aspects on the 7th", value: asp7.length ? asp7.map(pn).join(", ") : "None" },
      ] },
      { t: "p", text: T.SEVENTH_SIGN[h7.sign]! },
      { t: "p", text: T.LORD7_IN[l7.house - 1]! },
      ...h7.occupants.map((o): Block => ({ t: "p", text: T.IN_SEVENTH[o] })),
      ...(asp7.includes("jupiter") ? [{ t: "callout", tone: "good", title: "Jupiter's blessing", text: "Jupiter aspects your 7th house, traditionally the strongest protection for marriage: wisdom, generosity and growth through partnership." } as Block] : []),
      ...(asp7.includes("saturn") ? [{ t: "callout", tone: "info", title: "Saturn's influence", text: "Saturn aspects your 7th house: commitment matures with time. Marriage may come a little later or be built patiently, and it tends to last." } as Block] : []),
      { t: "meters", items: [{ label: "7th lord strength", value: strength(c, lord7), note: l7.dignity ? `${pn(lord7)} is ${DIGNITY[l7.dignity]}` : undefined }] },
    ],
  });

  sections.push({
    id: "venus",
    title: "Venus and Jupiter: love and blessing",
    kicker: "The significators",
    teaser: `Venus is ${venus.dignity ? DIGNITY[venus.dignity] : `in ${sign(venus.sign, locale)}`}: what that means for love.`,
    blocks: [
      { t: "meters", items: [
        { label: "Venus (Shukra), love and harmony", value: strength(c, "venus"), note: planetLine(c, "venus", locale) },
        { label: "Jupiter (Guru), wisdom and blessing", value: strength(c, "jupiter"), note: planetLine(c, "jupiter", locale) },
      ] },
      { t: "p", text: `Venus is the natural significator (karaka) of love, marriage and harmony for everyone. Yours is in ${sign(venus.sign, locale)}, in the ${T.ORD[venus.house - 1]} house of ${T.HOUSE_AREA[venus.house - 1]}${venus.dignity ? `, and it is ${DIGNITY[venus.dignity]}` : ""}. ${strength(c, "venus") >= 70 ? "A strong Venus brings affection, charm and the capacity for a warm, lasting bond." : strength(c, "venus") >= 50 ? "A balanced Venus: love grows with attention and shared experiences." : "Venus needs conscious care: express affection openly and do not take the relationship for granted."}` },
      { t: "p", text: `Classical texts also read Jupiter as the significator of the husband in a woman's chart and of wisdom and blessing for all. Your Jupiter is in ${sign(jup.sign, locale)} in the ${T.ORD[jup.house - 1]} house${jup.dignity ? `, ${DIGNITY[jup.dignity]}` : ""}.` },
      ...(venus.combust ? [{ t: "callout", tone: "care", text: "Venus is close to the Sun (combust). Its gentle qualities can feel muted; make time for romance and appreciation deliberately." } as Block] : []),
    ],
  });

  const portrait = [upper(T.SEVENTH_SIGN[h7.sign]!.split(": ")[1] ?? ""), `The 7th lord in ${sign(l7.sign, locale)} adds ${signEn(l7.sign, locale) === signEn(h7.sign, locale) ? "emphasis to these qualities" : `${signEn(l7.sign, locale)} qualities`}.`, T.DARAKARAKA[dk]];
  sections.push({
    id: "partner",
    title: "A portrait of your future partner",
    kicker: "Spouse indications",
    teaser: `Your Darakaraka is ${pn(dk)}: the planet that describes your spouse.`,
    blocks: [
      { t: "facts", items: [
        { label: "7th sign", value: signEn(h7.sign, locale) },
        { label: "7th lord's sign", value: signEn(l7.sign, locale) },
        { label: "Darakaraka (Jaimini)", value: pn(dk), sub: `In ${sign(planet(c, dk).sign, locale)}` },
        { label: "D9 7th sign", value: d9h7 === null ? "Needs birth time" : signEn(d9h7, locale) },
      ] },
      { t: "list", style: "check", items: portrait },
      { t: "p", text: "These are traditional indications of temperament, not a description of looks or a guarantee. The most reliable signs of a good partner are shared values, kindness and communication." },
    ],
  });

  sections.push({
    id: "navamsa",
    title: "Navamsa (D9): the chart of marriage",
    kicker: "Divisional chart",
    teaser: vargottama.length ? `${plural(vargottama.length, "vargottama planet")} strengthen${vargottama.length === 1 ? "s" : ""} your D9.` : "Venus, the 7th lord and Jupiter in your marriage chart.",
    blocks: [
      { t: "chart", title: "Navamsa (D9)", lagnaSign: d9Lagna, fallbackSign: d9Sign("moon"), placements: d9.placements },
      { t: "p", text: `The Navamsa divides each sign into nine parts and is read for marriage, inner strength and the second half of life. ${d9Lagna === null ? "Without a birth time the D9 Lagna cannot be fixed, so read planet signs only." : `Your D9 Lagna is ${sign(d9Lagna, locale)} and its 7th house is ${sign(d9h7!, locale)}, ruled by ${pn(SIGNS[d9h7!]!.lord)}.`}` },
      { t: "facts", items: [
        { label: "Venus in D9", value: sign(d9Sign("venus"), locale) },
        { label: "7th lord in D9", value: sign(d9Sign(lord7), locale) },
        { label: "Jupiter in D9", value: sign(d9Sign("jupiter"), locale) },
        { label: "Vargottama planets", value: vargottama.length ? vargottama.map(pn).join(", ") : "None", sub: "Same sign in D1 and D9: extra strength" },
      ] },
      { t: "p", text: d9Sign("venus") === 11 ? "Venus is exalted in the Navamsa (Pisces): a classic sign of a loving, devoted marriage." : d9Sign("venus") === 5 ? "Venus is debilitated in the Navamsa (Virgo): relationships ask for patience and realistic expectations; Venus's sign in D1 still matters most." : `Venus in ${signEn(d9Sign("venus"), locale)} in the D9 colours the inner tone of your marriage.` },
    ],
  });

  sections.push({
    id: "mangal",
    title: "Mangal dosha, explained honestly",
    kicker: "Mangal dosha · also called Manglik or Kuja dosha",
    teaser: mangal.present ? (mangal.effective ? "Present: how to read it calmly." : "Present but cancelled by classical rules.") : "Not present in your chart.",
    blocks: [
      { t: "callout", tone: mangal.effective ? "care" : "good", title: mangal.present ? (mangal.effective ? "Mangal dosha is present" : "Mangal dosha is present but cancelled") : "No Mangal dosha", text: mangal.present ? (mangal.effective ? "Mars sits in one of the traditional houses. In matching, the classical advice is simply to prefer a partner who also has Mangal dosha, or a chart where it is cancelled. It is not a curse; a large share of all charts meet this condition." : `Classical cancellations apply: ${mangal.cancellations.join("; ")}.`) : `Mars is not in the 1st, 2nd, 4th, 7th, 8th or 12th house from your ${[...new Set(mangal.checks.map((ch) => (ch.from === "lagna" ? "Lagna" : ch.from === "moon" ? "Moon" : "Venus")))].join(", ")}.${c.lagna ? "" : " Without a birth time the Lagna cannot be checked."}` },
      { t: "table", head: ["Counted from", "Mars in house", "Dosha?"], rows: mangal.checks.map((ch) => [ch.from === "lagna" ? "Lagna" : ch.from === "moon" ? "Moon" : "Venus", T.ORD[ch.house - 1]!, ch.present ? "Yes" : "No"]) },
    ],
  });

  sections.push({
    id: "timing",
    title: "Marriage timing windows",
    kicker: "Next 15 years",
    teaser: strong.length ? `${strong.length} strong windows found, the first from ${monthYear(strong[0]!.a.start)}.` : "Your dasha and transit windows, ranked.",
    blocks: [
      { t: "p", text: `Marriage tends to happen in the dasha or sub-period of planets connected with the 7th house (here ${pn(lord7)}, the 7th lord), Venus, the Darakaraka (${pn(dk)}) and planets in the 7th, especially when Jupiter's transit touches the 7th house, its lord or the Lagna. Each sub-period below is scored on those links.` },
      { t: "timeline", items: ranked.slice(0, 18).map((w) => ({ label: `${pn(w.a.path[0]!)} – ${pn(w.a.lord)}`, start: w.a.start, end: w.a.end, score: w.score, note: `Age ${Math.floor(w.age)}${w.jupHits ? " · Jupiter's transit supports" : ""}`, noteLabel: "Age" })) },
      { t: "h3", text: "The strongest windows" },
      strong.length
        ? { t: "list", style: "check", items: strong.map((w) => `${monthYear(w.a.start)} to ${monthYear(w.a.end)}: ${pn(w.a.path[0]!)}–${pn(w.a.lord)} period (score ${w.score})${w.jupHits ? ", with Jupiter's transit supporting" : ""}.`) }
        : { t: "callout", tone: "info", text: "No sub-period stands out strongly in this window; marriage can still happen in any period when the wider chart and your circumstances support it." },
    ],
  });

  sections.push({
    id: "love",
    title: "Love or arranged marriage?",
    kicker: "5th and 7th house links",
    teaser: "What your chart says about a self-chosen match.",
    blocks: [
      { t: "meters", items: [{ label: "Love-marriage indicators", value: loveScore }] },
      loveSigns.length ? { t: "list", style: "check", items: loveSigns } : { t: "p", text: "No strong 5th–7th links: tradition would read a family-supported or arranged introduction as natural for you, though love can of course grow within it." },
      { t: "p", text: "These are tendencies. Many arranged marriages are deeply romantic, and many love marriages have strong family support." },
    ],
  });

  if (partner) {
    const pc = chartOf(partner);
    const m = matchCharts(c, pc);
    const por = porutham(moonFacts(c), moonFacts(pc));
    sections.push({
      id: "match",
      title: `Compatibility with ${partner.name || "your partner"}`,
      kicker: "Ashtakoota and Porutham",
      teaser: `Guna Milan: ${m.total} of 36.`,
      blocks: [
        { t: "p", text: m.total >= 25 ? "Very good. 18 of 36 is the traditional threshold." : m.total >= 18 ? "Acceptable. 18 of 36 is the traditional threshold." : "Below the traditional threshold of 18 of 36. Tradition weighs Nadi, Bhakoot and Mangal alongside the total, so read the rows below before drawing a conclusion." },
        { t: "kootas", items: m.kootas.map((k) => ({ name: k.name, score: k.score, max: k.max })), total: m.total },
        { t: "table", head: ["Koota", "Compares", "Score"], rows: m.kootas.map((k) => [k.name, k.compares, `${k.score} / ${k.max}`]) },
        {
          t: "callout",
          tone: m.nadiDosha.present && !m.nadiDosha.exceptions.length ? "care" : "info",
          title: "Nadi and Bhakoot",
          text: `${
            m.nadiDosha.present
              ? `Nadi dosha is present: both charts fall in the same nadi, the constitutional group counted from the birth star, which tradition reads as a caution about health and children. ${m.nadiDosha.exceptions.length ? `It is cancelled here by: ${m.nadiDosha.exceptions.join("; ")}.` : "Classical texts cancel it when the Moon signs differ, the birth stars differ or the rashi lords are the same, and many families weigh the whole chart rather than this one factor."}`
              : "No Nadi dosha: the two charts fall in different nadis, which is what tradition looks for."
          } ${
            m.bhakootDosha.present
              ? `Bhakoot dosha (${m.bhakootDosha.kind}) is present: the distance between the two Moon signs is one tradition reads as a strain on harmony.${m.bhakootDosha.exceptions.length ? ` It is relaxed by: ${m.bhakootDosha.exceptions.join("; ")}.` : ""}`
              : "No Bhakoot dosha: the Moon signs sit at a distance tradition considers harmonious."
          }`,
        },
        { t: "h3", text: "What each koota is measuring" },
        ...m.kootas.flatMap((k): Block[] => (T.KOOTA_LORE[k.name] ? [{ t: "h3", text: `${k.name} · ${k.score} of ${k.max}` }, { t: "p", text: T.KOOTA_LORE[k.name]! }] : [])),
        { t: "h3", text: "Porutham and Mangal" },
        { t: "p", text: `South Indian Porutham: ${por.matched} of 10 matched${por.essentialsOk ? ", with Rajju and Vedha clear" : "; Rajju or Vedha needs attention"}. Mangal: ${m.mangal.note}` },
      ],
    });
  } else {
    const moonSign = planet(c, "moon").sign;
    // Bhakoot-friendly offsets (1/7, 3/11, 4/10): a 5/9 pair scores 0 of 7 in our own Ashtakoota.
    const good = [6, 2, 10, 3, 9].map((d) => signEn((moonSign + d) % 12, locale));
    sections.push({
      id: "match",
      title: "What to look for in a partner's chart",
      kicker: "Compatibility guide",
      teaser: "The Moon signs and stars that suit you best.",
      blocks: [
        { t: "p", text: `For Guna Milan, the Moon signs that avoid Bhakoot dosha with yours (${signEn(moonSign, locale)}) and so tend to score well are: ${good.slice(0, 4).join(", ")}. A 5/9 (nava-pancham) pair feels harmonious in many ways but scores 0 of 7 on Bhakoot, so it needs the other kootas to be strong. Add your partner's details to this report for the full 36-guna comparison.` },
        { t: "list", style: "dot", items: ["Compare both Moon nakshatras for Nadi, Gana and Yoni.", "Check both charts for Mangal dosha together.", "Look at both 7th houses and Venus, not only the score."] },
      ],
    });
  }

  const strengths: string[] = [];
  const care: string[] = [];
  if (strength(c, "venus") >= 70) strengths.push("A strong Venus: affection and harmony come naturally.");
  if (asp7.includes("jupiter") || h7.occupants.includes("jupiter")) strengths.push("Jupiter blesses the 7th house.");
  if (strength(c, lord7) >= 70) strengths.push(`A strong 7th lord (${pn(lord7)}): partnership is well supported.`);
  if (vargottama.includes("venus")) strengths.push("Venus is vargottama: love is a stable strength.");
  if (h7.occupants.includes("saturn") || asp7.includes("saturn")) care.push("Saturn's influence: build trust patiently; maturity is your marriage's strength.");
  if (h7.occupants.includes("mars") || mangal.effective) care.push("Mars energy in partnership: agree on how you handle disagreements before they arise.");
  if (h7.occupants.includes("rahu") || h7.occupants.includes("ketu")) care.push("A node on the 7th axis: keep expectations realistic and communication very clear.");
  if (venus.combust) care.push("Combust Venus: plan time for romance deliberately.");
  if (!strengths.length) strengths.push("A balanced 7th house: steady effort brings a steady marriage.");
  if (!care.length) care.push("No major stress factors on the 7th house: keep nurturing the bond.");
  sections.push({
    id: "strengths",
    title: "Strengths, care points and guidance",
    kicker: "Living it well",
    teaser: `${plural(strengths.length, "strength")} and ${plural(care.length, "care point")} for your marriage.`,
    blocks: [
      { t: "h3", text: "Strengths" },
      { t: "list", style: "check", items: strengths },
      { t: "h3", text: "Care points" },
      { t: "list", style: "care", items: care },
      { t: "h3", text: "Guidance" },
      { t: "list", style: "dot", items: T.GUIDANCE_MARRIAGE },
    ],
  });
  sections.push(method([], locale));

  const bullets = [
    `7th house in ${signEn(h7.sign, locale)}, ruled by ${pn(lord7)} in the ${T.ORD[l7.house - 1]} house.`,
    `Venus ${venus.dignity ? DIGNITY[venus.dignity] : `in ${signEn(venus.sign, locale)}`}; Darakaraka ${pn(dk)}.`,
    mangal.present ? (mangal.effective ? "Mangal dosha present (read calmly inside)." : "Mangal dosha present but cancelled.") : "No Mangal dosha.",
    strong.length ? `Strongest window begins ${monthYear(strong[0]!.a.start)}.` : "Timing windows ranked inside.",
  ];
  return localise({
    kind: "marriage",
    title: "Marriage and Compatibility Report",
    subject: { name: me.name || "Your report", lines: personLines(me) },
    generated: now.toISOString(),
    summary: { headline: `Partnership in your chart is shaped by ${signEn(h7.sign, locale)} on the 7th house and a ${strength(c, "venus") >= 70 ? "strong" : strength(c, "venus") >= 50 ? "balanced" : "sensitive"} Venus.`, bullets },
    sections: withPlain("marriage", sections, locale),
  }, locale);
}

function personLines(p: PersonInput) {
  return [fmt(`${p.date}T12:00:00Z`, { day: "numeric", month: "long", year: "numeric" }), p.time ? `${p.time} local time` : "Birth time not known", p.place.name];
}

/* ------------------------------------------------------------------ */
/* Career                                                                */
/* ------------------------------------------------------------------ */

export function careerReport(me: PersonInput, now = new Date(), locale: "en" | "hi" = "en"): Report {
  /* The interpretation tables for this report's language. `pn` shadows the
     module-level helper so every planet name inside follows suit.
     dateLocale is module state read by fmt(); each builder runs start to
     finish synchronously, so there is nothing to interleave with it. */
  dateLocale = locale;
  const T = interp(locale);
  const pn = (id: PlanetId) => T.PLANET_NAME[id];

  const c = chartOf(me);
  const h10 = c.houses[9]!;
  const lord10 = h10.lord;
  const l10 = planet(c, lord10);
  const jm = jaimini(c);
  const amk = jm.karakas.find((k) => k.code === "AmK")!.planet;
  const asp10 = aspecting(c, 10);
  const moon = planet(c, "moon");
  const moon10Lord = SIGNS[(moon.sign + 9) % 12]!.lord;

  // Field ranking.
  const w: Partial<Record<PlanetId, number>> = {};
  const add = (id: PlanetId, n: number) => (w[id] = (w[id] ?? 0) + n);
  h10.occupants.forEach((o) => add(o, 3));
  add(lord10, 3);
  add(amk, 2.5);
  add(moon10Lord, 1.5);
  asp10.forEach((a) => add(a, 1));
  const reasons: Partial<Record<PlanetId, string[]>> = {};
  const why10 = (id: PlanetId, r: string) => (reasons[id] = [...(reasons[id] ?? []), r]);
  h10.occupants.forEach((o) => why10(o, "in your 10th house"));
  why10(lord10, "lord of your 10th house");
  why10(amk, "your Amatyakaraka");
  why10(moon10Lord, "lord of the 10th from your Moon");
  asp10.forEach((x) => why10(x, "aspects your 10th house"));
  const signatures = (Object.entries(w) as Array<[PlanetId, number]>).map(([id, n]) => ({ id, score: n * (strength(c, id) / 70) })).sort((x, y) => y.score - x.score).slice(0, 4);
  const topSig = signatures[0]?.score ?? 1;
  const fields = signatures.flatMap((g) => T.CAREER_FIELDS[g.id].slice(0, 2).map((f): [string, PlanetId] => [f, g.id]));

  // Job vs business.
  const l7 = planet(c, c.houses[6]!.lord);
  const l6 = planet(c, c.houses[5]!.lord);
  let biz = 0;
  let job = 0;
  const why: string[] = [];
  if (strength(c, c.houses[6]!.lord) >= 65) {
    biz += 2;
    why.push("A strong 7th lord supports partnerships and trade.");
  }
  if (strength(c, "mercury") >= 65) {
    biz += 1.5;
    why.push("A strong Mercury favours business sense.");
  }
  if ([1, 3, 7, 10].includes(planet(c, "mars").house)) {
    biz += 1;
    why.push("Mars in an initiative house adds entrepreneurial drive.");
  }
  if (l10.house === 7) {
    biz += 2;
    why.push("The 10th lord in the 7th links career with partnerships.");
  }
  if (strength(c, c.houses[2]!.lord) >= 65) {
    biz += 1;
    why.push("A strong 3rd lord gives self-starting courage.");
  }
  if (l10.house === 6 || l6.house === 10) {
    job += 2;
    why.push("The 6th–10th link favours service and employment.");
  }
  if (strength(c, "saturn") >= 65) {
    job += 1.5;
    why.push("A strong Saturn suits structured organisations.");
  }
  if (strength(c, "sun") >= 65) {
    job += 1.5;
    why.push("A strong Sun suits authority within institutions or government.");
  }
  if (h10.occupants.includes("saturn") || h10.occupants.includes("sun")) {
    job += 1;
    why.push("Sun or Saturn in the 10th favours positions of responsibility.");
  }
  if (l7.house === 10) (biz += 1);
  const bizPct = clamp(50 + (biz - job) * 8, 15, 85);

  // Wealth.
  const yogas = computeYogas(c).filter((y) => y.present && !y.cancelled && (y.category === "raja" || y.category === "dhana" || y.category === "mahapurusha"));
  const av = ashtakavarga(c);
  const sav = (h: number) => av.savByHouse[h - 1]!;

  // Timeline.
  const vim = vimshottari(moon.longitude, new Date(c.utc), 365.25, 2);
  const t0 = now.getTime();
  const t1 = t0 + 15 * YEAR;
  const rules = (id: PlanetId) => c.houses.filter((h) => h.lord === id).map((h) => h.number);
  const rate = (id: PlanetId) => {
    let s = 0;
    for (const h of [...rules(id), planet(c, id).house]) s += [10, 11].includes(h) ? 2 : [1, 2, 9, 5].includes(h) ? 1.2 : h === 6 ? 0.6 : [8, 12].includes(h) ? -1 : 0.2;
    return s + (strength(c, id) - 58) / 20;
  };
  const periods = vim.mahadashas.flatMap((m) => m.children ?? []).filter((a) => Date.parse(a.end) > t0 && Date.parse(a.start) < t1);
  const rawRates = periods.map((a) => rate(a.path[0]!) * 0.6 + rate(a.lord));
  const lo = Math.min(...rawRates);
  const hi = Math.max(...rawRates);
  const timeline = periods.map((a, i) => ({ label: `${pn(a.path[0]!)} – ${pn(a.lord)}`, start: a.start, end: a.end, score: clamp(30 + ((rawRates[i]! - lo) / Math.max(0.01, hi - lo)) * 65), note: T.DASHA_THEME[a.lord].split(",")[0]! }));
  const best = [...timeline].sort((a, b) => b.score - a.score).slice(0, 3).sort((a, b) => Date.parse(a.start) - Date.parse(b.start));

  // Saturn phases and Jupiter growth years.
  const sat = saturnPhases(moon.sign, now, new Date(t1), "lahiri");
  const jupEvents = gocharEvents(now, new Date(t1), "lahiri", "mean", ["jupiter"]).filter((e) => e.kind === "ingress");
  // From the Moon, Jupiter is favourable in the 2nd, 5th, 7th, 9th and 11th (Phaladeepika).
  // The 10th is read from the Lagna instead, where it lifts career.
  const JUP_MOON = [2, 5, 7, 9, 11];
  const JUP_LAGNA = [2, 10, 11];
  const growth = jupEvents
    .map((e) => {
      const hm = ((e.sign - moon.sign + 12) % 12) + 1;
      const hl = c.lagna ? ((e.sign - c.lagna.sign + 12) % 12) + 1 : null;
      const fromMoonOk = JUP_MOON.includes(hm);
      const fromLagnaOk = hl !== null && JUP_LAGNA.includes(hl);
      return { e, hm, hl, fromMoonOk, fromLagnaOk };
    })
    .filter((g) => g.fromMoonOk || g.fromLagnaOk)
    .slice(0, 6);

  const sections: Section[] = [glance(c, me.name, locale)];
  sections.push({
    id: "tenth",
    title: "Your 10th house of career",
    kicker: "Karma bhava",
    free: true,
    teaser: "",
    blocks: [
      { t: "facts", items: [
        { label: "10th house sign", value: sign(h10.sign, locale) },
        { label: "10th lord", value: pn(lord10), sub: `In the ${T.ORD[l10.house - 1]} house, ${sign(l10.sign, locale)}` },
        { label: "Planets in the 10th", value: h10.occupants.length ? h10.occupants.map(pn).join(", ") : "None" },
        { label: "Amatyakaraka (career karaka)", value: pn(amk), sub: "Jaimini" },
      ] },
      { t: "p", text: T.SIGN_CAREER[h10.sign]! },
      { t: "p", text: T.LORD10_IN[l10.house - 1]! },
      ...h10.occupants.map((o): Block => ({ t: "p", text: T.IN_TENTH[o] })),
    ],
  });
  sections.push({
    id: "planets",
    title: "Your career planets, rated",
    kicker: "Strength",
    teaser: "Sun, Saturn, Mercury, Jupiter and Mars scored for your career.",
    blocks: [
      { t: "meters", items: (["sun", "saturn", "mercury", "jupiter", "mars"] as PlanetId[]).map((id) => ({ label: `${pn(id)} (${T.PLANET_HI[id]})`, value: strength(c, id), note: planetLine(c, id, locale) })) },
      { t: "p", text: "The Sun shows authority and recognition, Saturn discipline and long-term success, Mercury intellect and business, Jupiter wisdom and growth, and Mars drive and execution. Your strongest planets point to the qualities employers and clients will value most in you." },
    ],
  });
  sections.push({
    id: "fields",
    title: "The fields that suit you best",
    kicker: "Ranked from your chart",
    teaser: signatures[0] ? `Your strongest career signature: ${pn(signatures[0].id)}.` : "Your best fields, ranked.",
    blocks: [
      { t: "meters", items: signatures.map((g) => ({ label: pn(g.id), value: clamp(35 + (g.score / topSig) * 60), note: `${pn(g.id)} is ${[...new Set(reasons[g.id] ?? [])].join(", ")}` })) },
      { t: "p", text: "Each career signature below is a planet that rules or influences your 10th house, weighted by how strong it is in your chart. The fields under it are the ones classical texts give that planet; read them as the shape of the work, not as a job title." },
      ...signatures.flatMap((g): Block[] => [
        { t: "h3", text: pn(g.id) },
        { t: "p", text: T.CAREER_PROFILE[g.id] },
        { t: "list", style: "dot", items: T.CAREER_FIELDS[g.id] },
      ]),
    ],
  });
  sections.push({
    id: "job",
    title: "Job or business?",
    kicker: "Employment and enterprise",
    teaser: `Your chart leans ${bizPct >= 55 ? "towards business" : bizPct <= 45 ? "towards employment" : "evenly"}.`,
    blocks: [
      { t: "meters", items: [{ label: "Business inclination", value: bizPct }, { label: "Employment inclination", value: 100 - bizPct }] },
      { t: "h3" as const, text: "Why the chart leans this way" },
      why.length ? { t: "list", style: "check", items: why } : { t: "p", text: "No strong pull either way: you can succeed in a role or in your own venture; let opportunity and temperament decide." },
      { t: "p", text: bizPct >= 55 ? "A sensible path is often to gain experience in a job first, then build your own venture during a strong dasha period." : "You may do best within an organisation where your skills grow with responsibility; consulting or a side venture can come later." },
    ],
  });
  const d10 = computeVarga(c, 10);
  const d10Sign = (id: PlanetId) => d10.placements.find((p) => p.id === id)!.sign;
  sections.push({
    id: "d10",
    title: "Dashamsha (D10): the career chart",
    kicker: "Divisional chart",
    teaser: d10.lagnaSign === null ? "Needs birth time." : `D10 Lagna ${signEn(d10.lagnaSign, locale)}.`,
    blocks: [
      { t: "chart", title: "Dashamsha (D10)", lagnaSign: d10.lagnaSign, fallbackSign: d10Sign("sun"), placements: d10.placements, caption: d10.lagnaSign === null ? "The D10 Lagna needs an accurate birth time." : `The D10 Lagna moves about every ${Math.round(d10.minutesPerDivision)} minutes, so it is time-sensitive.` },
      { t: "facts", items: [
        { label: "10th lord in D10", value: sign(d10Sign(lord10), locale) },
        { label: "Sun in D10", value: sign(d10Sign("sun"), locale) },
        { label: "Saturn in D10", value: sign(d10Sign("saturn"), locale) },
        { label: "Mercury in D10", value: sign(d10Sign("mercury"), locale) },
      ] },
      { t: "p", text: "The D10 refines the 10th house: planets well placed here (own or exaltation signs) show the abilities that carry your career, and the D10 Lagna describes how you work." },
    ],
  });
  sections.push({
    id: "wealth",
    title: "Wealth: income, savings and yogas",
    kicker: "2nd and 11th houses",
    teaser: `${yogas.length} wealth or power yoga${yogas.length === 1 ? "" : "s"} in your chart.`,
    blocks: [
      { t: "facts", items: [
        { label: "2nd lord (savings)", value: pn(c.houses[1]!.lord), sub: `${T.ORD[planet(c, c.houses[1]!.lord).house - 1]} house` },
        { label: "11th lord (gains)", value: pn(c.houses[10]!.lord), sub: `${T.ORD[planet(c, c.houses[10]!.lord).house - 1]} house` },
        { label: "Ashtakavarga, 10th house", value: `${sav(10)} bindus`, sub: sav(10) >= 28 ? "Above average" : "Below average (28)" },
        { label: "Ashtakavarga, 11th house", value: `${sav(11)} bindus`, sub: sav(11) >= 28 ? "Above average" : "Below average (28)" },
      ] },
      yogas.length ? { t: "table", head: ["Yoga", "In your chart", "What it classically promises"], rows: yogas.slice(0, 8).map((y) => [y.name, y.evidence, yogaMeaning(T, y.id)]) } : { t: "p", text: "No classical Raja or Dhana yoga forms strictly in your chart. That is common: wealth also comes from well-placed house lords and good dasha periods." },
      { t: "p", text: `Houses with more than 28 Sarvashtakavarga bindus give stronger results. Your 2nd house has ${sav(2)} and your 11th ${sav(11)}: ${sav(11) >= 28 ? "gains come relatively easily" : "gains grow through steady, planned effort"}.` },
    ],
  });
  sections.push({
    id: "timeline",
    title: "Your 15-year career timeline",
    kicker: "Vimshottari dasha",
    teaser: best.length ? `Strongest period: ${best[0]!.label} from ${monthYear(best[0]!.start)}.` : "Every sub-period rated.",
    blocks: [
      { t: "timeline", items: timeline.slice(0, 20) },
      { t: "list", style: "check", items: best.map((b) => `${monthYear(b.start)} to ${monthYear(b.end)}: ${b.label} (score ${b.score}), a strong period for ${b.note}.`) },
      { t: "p", text: "Periods are rated by how their planets connect to your 10th, 11th, 2nd and 9th houses and by their strength. Use the high periods for job changes, launches and asking for more; use the quieter ones to build skills." },
    ],
  });
  sections.push({
    id: "transits",
    title: "Saturn and Jupiter transits",
    kicker: "Gochara",
    teaser: sat.length ? `Saturn phases ahead from ${monthYear(sat[0]!.start)}.` : "No Sade Sati in the next 15 years.",
    blocks: [
      sat.length ? { t: "table", head: ["Saturn phase", "From", "To"], rows: sat.map((s) => [s.kind === "sade-sati" ? "Sade Sati" : s.kind === "ashtama" ? "Ashtama Shani" : "Kantaka Shani", fmt(s.start), fmt(s.end)]) } : { t: "p", text: "No Sade Sati, Ashtama or Kantaka Shani in the next 15 years." },
      { t: "p", text: "Saturn's phases test patience and reward discipline: often a time of hard work that builds lasting results, not a time of misfortune." },
      growth.length
        ? {
            t: "list",
            style: "check",
            items: growth.map((g) =>
              g.fromMoonOk
                ? `${fmt(g.e.at)}: Jupiter enters ${signEn(g.e.sign, locale)}, the ${T.ORD[g.hm - 1]} from your Moon: a classically favourable transit for ${g.hm === 11 ? "gains and income" : g.hm === 2 ? "wealth and family" : g.hm === 10 ? "work" : "growth and opportunity"}.`
                : `${fmt(g.e.at)}: Jupiter enters ${signEn(g.e.sign, locale)}, the ${T.ORD[g.hl! - 1]} from your Lagna: supportive for ${g.hl === 10 ? "career and standing" : g.hl === 11 ? "gains" : "resources"}.`,
            ),
          } : { t: "p", text: "Jupiter's growth transits fall outside this window." },
    ],
  });
  sections.push({
    id: "guidance",
    title: "Guidance",
    kicker: "Next steps",
    teaser: "How to use your strongest periods.",
    blocks: [
      { t: "list", style: "dot", items: [
        fields[0] ? `Explore ${fields[0][0].toLowerCase()} and ${fields[1]?.[0].toLowerCase() ?? "related fields"}: your chart supports them most.` : "Lean into your strongest planets' qualities.",
        best[0] ? `Plan major moves for ${monthYear(best[0].start)}–${monthYear(best[0].end)}.` : "Plan major moves for your higher-rated periods.",
        "Invest in skills during quieter periods; they compound in strong ones.",
        "Astrology shows tendencies. Your skills, network and choices do the rest.",
      ] },
    ],
  });
  sections.push(method(copyFor(locale).methodExtra.career, locale));
  return localise({
    kind: "career",
    title: "Career and Money Report",
    subject: { name: me.name || "Your report", lines: personLines(me) },
    generated: now.toISOString(),
    summary: {
      headline: `Your career is shaped by ${signEn(h10.sign, locale)} on the 10th house and its lord ${pn(lord10)} in the ${T.ORD[l10.house - 1]} house.`,
      bullets: [
        fields[0] ? `Top fields: ${fields.slice(0, 3).map((f) => f[0]).join(", ")}.` : "Fields ranked inside.",
        `Leaning: ${bizPct >= 55 ? "business" : bizPct <= 45 ? "employment" : "balanced"}.`,
        `${yogas.length} wealth or power yoga${yogas.length === 1 ? "" : "s"}.`,
        best[0] ? `Strongest period from ${monthYear(best[0].start)}.` : "15-year timeline inside.",
      ],
    },
    sections: withPlain("career", sections, locale),
  }, locale);
}

/* ------------------------------------------------------------------ */
/* Year ahead 2027                                                       */
/* ------------------------------------------------------------------ */

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const AREAS: Record<string, PlanetId[]> = { Career: ["sun", "saturn", "mercury"], Money: ["jupiter", "venus", "mercury"], Love: ["venus", "jupiter", "moon"], Health: ["sun", "mars", "saturn"] };

export function yearReport(me: PersonInput, year = 2027, now = new Date(), locale: "en" | "hi" = "en"): Report {
  /* The interpretation tables for this report's language. `pn` shadows the
     module-level helper so every planet name inside follows suit.
     dateLocale is module state read by fmt(); each builder runs start to
     finish synchronously, so there is nothing to interleave with it. */
  dateLocale = locale;
  const T = interp(locale);
  const pn = (id: PlanetId) => T.PLANET_NAME[id];

  const c = chartOf(me);
  const moon = planet(c, "moon");
  const ys = Date.UTC(year, 0, 1);
  const ye = Date.UTC(year, 11, 31, 23);
  const where = me.place ? { latitude: me.place.latitude, longitude: me.place.longitude, timeZone: me.place.timeZone, placeName: me.place.name } : undefined;
  // The varsha runs birthday to birthday, so the return that governs most of the
  // calendar year is usually the previous one. Pick whichever overlaps it more.
  const overlap = (v: ReturnType<typeof varshaphal>) => Math.min(Date.parse(v.mudda.at(-1)!.end), ye) - Math.max(Date.parse(v.returnUtc), ys);
  const vp = [varshaphal(c, year - 1, where), varshaphal(c, year, where)].sort((a, b) => overlap(b) - overlap(a))[0]!;
  const varshaSpan = locale === "hi" ? `${fmt(vp.returnUtc)} से ${fmt(vp.mudda.at(-1)!.end)} तक` : `${fmt(vp.returnUtc)} to ${fmt(vp.mudda.at(-1)!.end)}`;
  const vim = vimshottari(moon.longitude, new Date(c.utc), 365.25, 3);
  const ads = vim.mahadashas.flatMap((m) => m.children ?? []).filter((a) => Date.parse(a.end) > ys && Date.parse(a.start) < ye);
  const pds = ads.flatMap((a) => a.children ?? []).filter((p) => Date.parse(p.end) > ys && Date.parse(p.start) < ye);
  const events = gocharEvents(new Date(ys), new Date(ye), "lahiri", "mean", ["jupiter", "saturn", "rahu"]);
  const jan1 = skyAt(new Date(ys + 6.5 * 3600000));
  const fromMoon = (s: number) => ((s - moon.sign + 12) % 12) + 1;
  const fromLagna = (s: number) => (c.lagna ? ((s - c.lagna.sign + 12) % 12) + 1 : null);
  const sat = saturnPhases(moon.sign, new Date(Date.UTC(year - 3, 0, 1)), new Date(ye), "lahiri").filter((s) => Date.parse(s.end) > ys && Date.parse(s.start) < ye);

  const months = MONTHS.map((mName, i) => {
    const mid = new Date(Date.UTC(year, i, 15, 6, 30));
    const sky = skyAt(mid);
    const signs = Object.fromEntries(sky.map((p) => [p.id, p.sign])) as Record<PlanetId, number>;
    const good = (id: PlanetId) => GOCHARA_GOOD[id].includes(fromMoon(signs[id]));
    const areas = Object.entries(AREAS).map(([label, ids]) => {
      const ok = ids.filter((id) => id !== "moon" && good(id)).length;
      const n = ids.filter((id) => id !== "moon").length;
      return { label, value: clamp(38 + (57 * ok) / n) };
    });
    const slow = (["jupiter", "saturn", "rahu"] as PlanetId[]).filter(good).length;
    const score = clamp(areas.reduce((s, a) => s + a.value, 0) / 4 + slow * 5 - 6);
    const top = [...areas].sort((a, b) => b.value - a.value)[0]!;
    const low = [...areas].sort((a, b) => a.value - b.value)[0]!;
    const headline = score >= 68 ? `A strong month, especially for ${top.label.toLowerCase()}.` : score >= 52 ? `A steady month: ${top.label.toLowerCase()} is your best area; go gently with ${low.label.toLowerCase()}.` : `A month to consolidate: protect ${low.label.toLowerCase()} and avoid big risks.`;
    return { month: `${mName} ${year}`, score, headline, areas };
  });
  const best = [...months].sort((a, b) => b.score - a.score).slice(0, 3);
  const quiet = [...months].sort((a, b) => a.score - b.score).slice(0, 2);
  const bestFor = (area: string) => [...months].sort((a, b) => b.areas.find((x) => x.label === area)!.value - a.areas.find((x) => x.label === area)!.value).slice(0, 3).map((m) => m.month.split(" ")[0]).join(", ");

  const sections: Section[] = [glance(c, me.name, locale)];
  sections.push({
    id: "varshphal",
    title: `Your Varshphal chart for ${year}`,
    kicker: `Annual chart (Tajik) · ${varshaSpan}`,
    free: true,
    teaser: "",
    blocks: [
      { t: "chart", title: `Varshphal, ${varshaSpan}`, lagnaSign: vp.chart.lagna?.sign ?? null, fallbackSign: planet(vp.chart, "moon").sign, placements: vp.chart.planets.map((p) => ({ id: p.id, sign: p.sign, retrograde: p.retrograde })) },
      { t: "facts", items: [
        { label: "Solar return", value: `${fmt(vp.returnUtc)}, ${clockTime(vp.returnUtc, me.place.timeZone, locale)}`, sub: `This varsha runs ${varshaSpan}` },
        { label: "Year Lagna", value: vp.chart.lagna ? sign(vp.chart.lagna.sign, locale) : "Needs birth time" },
        { label: "Muntha", value: `${signEn(vp.muntha.sign, locale)}, ${T.ORD[vp.muntha.house - 1]} house`, sub: `Lord ${pn(vp.muntha.lord)}` },
        { label: "Lord of the year Lagna", value: pn(vp.yearLagnaLord) },
      ] },
      { t: "p", text: T.MUNTHA_HOUSE[vp.muntha.house - 1]! },
    ],
  });
  sections.push({
    id: "dashas",
    title: `Your dashas in ${year}`,
    kicker: "Vimshottari",
    teaser: ads[0] ? `${pn(ads[0].path[0]!)}–${pn(ads[0].lord)} sets the tone of your year.` : "Your running periods.",
    blocks: [
      { t: "table", head: ["Period", "From", "To", "Themes"], rows: ads.map((a) => [`${pn(a.path[0]!)} – ${pn(a.lord)}`, fmt(a.start), fmt(a.end), T.DASHA_THEME[a.lord]]) },
      { t: "timeline", items: pds.map((p) => ({ label: `${pn(p.path[1]!)} – ${pn(p.lord)}`, start: p.start, end: p.end, score: clamp(40 + (strength(c, p.lord) - 40)), note: T.DASHA_THEME[p.lord].split(",")[0]! })) },
      ...(ads[0] ? [{ t: "h3" as const, text: `${pn(ads[0].path[0]!)} Mahadasha` }, { t: "p" as const, text: T.DASHA_LORE[ads[0].path[0]!] }] : []),
      { t: "p", text: "The Mahadasha sets the chapter, the Antardasha the theme of the season and the Pratyantardasha (shown above) the flavour of each few weeks. Stronger planets in your chart give smoother periods." },
    ],
  });
  sections.push({
    id: "transits",
    title: "The big transits, for your chart",
    kicker: "Saturn, Jupiter, Rahu",
    teaser: "Saturn into Aries and Jupiter's moves, counted from your Moon and Lagna.",
    blocks: [
      { t: "facts", items: (["saturn", "jupiter", "rahu", "ketu"] as PlanetId[]).map((id) => { const p = jan1.find((x) => x.id === id)!; return { label: `${pn(id)} on 1 January`, value: signEn(p.sign, locale), sub: `${T.ORD[fromMoon(p.sign) - 1]} from your Moon${fromLagna(p.sign) ? ` · ${T.ORD[fromLagna(p.sign)! - 1]} from Lagna` : ""}` }; }) },
      { t: "h3", text: "The major transits, in order" },
      { t: "table", head: ["Date", "Event", "From your Moon", "From your Lagna"], rows: events.map((e) => [fmt(e.at), `${pn(e.planet)} ${e.kind === "ingress" ? `enters ${signEn(e.sign, locale)}` : e.kind === "retrograde" ? `turns retrograde in ${signEn(e.sign, locale)}` : `turns direct in ${signEn(e.sign, locale)}`}`, `${T.ORD[fromMoon(e.sign) - 1]} house${GOCHARA_GOOD[e.planet].includes(fromMoon(e.sign)) ? " (favourable)" : ""}`, fromLagna(e.sign) ? `${T.ORD[fromLagna(e.sign)! - 1]} house` : "—"]) },
      { t: "p", text: "Transits are read from the Moon (classical gochara) and, for timing life areas, from the Lagna. A favourable transit opens doors; a challenging one asks for patience in that house's matters." },
    ],
  });
  const satKind = sat[0]?.kind;
  const satTitle = !sat.length
    ? `Saturn and your Moon in ${year}`
    : satKind === "ashtama"
      ? `Ashtama Shani in ${year}`
      : satKind === "kantaka"
        ? `Kantaka Shani in ${year}`
        : `Sade Sati in ${year}`;
  sections.push({
    id: "sadesati",
    title: satTitle,
    kicker: "Saturn and your Moon",
    teaser: sat.length ? "A Saturn phase is active for you in this year." : "No Saturn phase for your Moon this year.",
    blocks: sat.length
      ? [
          { t: "table", head: ["Phase", "From", "To"], rows: sat.flatMap((s) => (s.phases ?? [{ house: 0, start: s.start, end: s.end }]).map((ph) => [s.kind === "sade-sati" ? `Sade Sati, ${ph.house === 12 ? "rising" : ph.house === 1 ? "peak" : ph.house === 2 ? "setting" : ""}` : s.kind === "ashtama" ? "Ashtama Shani" : "Kantaka Shani", fmt(ph.start), fmt(ph.end)])) },
          ...(() => {
            const refT = Math.min(Math.max(now.getTime(), ys), ye);
            const s0 = sat[0]!;
            const ph = (s0.phases ?? []).find((x) => Date.parse(x.start) <= refT && Date.parse(x.end) > refT) ?? (s0.phases ?? []).find((x) => Date.parse(x.end) > refT) ?? (s0.phases ?? [])[0];
            const key = s0.kind !== "sade-sati" ? s0.kind : ph?.house === 12 ? "rising" : ph?.house === 2 ? "setting" : "peak";
            const startsLater = Date.parse(ph?.start ?? s0.start) > now.getTime();
            return [{ t: "p" as const, text: `${startsLater ? `From ${fmt(ph?.start ?? s0.start)} you enter` : "You are in"} ${T.SATURN_PHASE[key]}. Saturn rewards discipline, honesty and steady work; it is not a time of punishment.` }];
          })(),
        ]
      : [{ t: "callout", tone: "good", text: `Saturn is not in the 12th, 1st, 2nd, 4th or 8th from your Moon (${signEn(moon.sign, locale)}) in ${year}.` }],
  });
  sections.push({
    id: "months",
    title: "Month by month",
    kicker: `January to December ${year}`,
    teaser: `Best months: ${best.map((m) => m.month.split(" ")[0]).join(", ")}.`,
    blocks: [{ t: "months", items: months }],
  });
  sections.push({
    id: "mudda",
    title: "Mudda dasha: the year's planetary periods",
    kicker: `Tajik · ${varshaSpan}`,
    teaser: "Your annual sub-periods with dates.",
    blocks: [
      { t: "timeline", items: vp.mudda.map((m) => ({ label: pn(m.lord), start: m.start, end: m.end, score: strength(c, m.lord), note: T.DASHA_THEME[m.lord].split(",")[0]! })) },
      { t: "p", text: "Mudda dasha divides the solar year among the nine planets. Each period highlights its planet's themes in your Varshphal." },
    ],
  });
  sections.push({
    id: "planner",
    title: `Your ${year} planner`,
    kicker: "Best months",
    teaser: "When to push, sign, travel or rest.",
    blocks: [
      { t: "facts", items: [
        { label: "Career moves", value: bestFor("Career") },
        { label: "Money decisions", value: bestFor("Money") },
        { label: "Love and family", value: bestFor("Love") },
        { label: "Health routines", value: bestFor("Health") },
      ] },
      { t: "list", style: "check", items: best.map((m) => `${m.month}: ${m.headline}`) },
      { t: "list", style: "care", items: quiet.map((m) => `${m.month}: ${m.headline}`) },
    ],
  });
  sections.push(method(copyFor(locale).methodExtra.year, locale));
  return localise({
    kind: "year-2027",
    title: `Year Ahead ${year} Report`,
    subject: { name: me.name || "Your report", lines: personLines(me) },
    generated: now.toISOString(),
    summary: {
      headline: `${year} centres on ${T.HOUSE_AREA[vp.muntha.house - 1]} (Muntha in the ${T.ORD[vp.muntha.house - 1]}), with ${best[0]!.month.split(" ")[0]} as your strongest month.`,
      bullets: [
        ads[0] ? `Dasha: ${pn(ads[0].path[0]!)}–${pn(ads[0].lord)}${ads[1] ? `, then ${pn(ads[1].lord)} from ${monthYear(ads[1].start)}` : ""}.` : "Dashas inside.",
        sat.length ? "A Saturn phase is active for your Moon." : "No Sade Sati this year.",
        `Best months: ${best.map((m) => m.month.split(" ")[0]).join(", ")}.`,
        `Go gently in ${quiet.map((m) => m.month.split(" ")[0]).join(" and ")}.`,
      ],
    },
    sections: withPlain("year-2027", sections, locale),
  }, locale);
}

/* ------------------------------------------------------------------ */
/* Baby names                                                            */
/* ------------------------------------------------------------------ */

export function babyNameReport(baby: PersonInput, gender: "m" | "f" | "any", now = new Date(), locale: "en" | "hi" = "en"): Report {
  /* The interpretation tables for this report's language. `pn` shadows the
     module-level helper so every planet name inside follows suit.
     dateLocale is module state read by fmt(); each builder runs start to
     finish synchronously, so there is nothing to interleave with it. */
  dateLocale = locale;
  const T = interp(locale);
  const pn = (id: PlanetId) => T.PLANET_NAME[id];

  const c = chartOf(baby);
  const moon = planet(c, "moon");
  const nak = NAKSHATRAS[moon.nakshatra]!;
  const birthVim = vimshottari(moon.longitude, new Date(c.utc), 365.25, 1);
  const birthDasha = birthVim.mahadashas[0]!;
  const balMs = Math.max(0, Date.parse(birthDasha.end) - Date.parse(c.utc));
  const balance = `${Math.floor(balMs / YEAR)} years ${Math.round((balMs % YEAR) / (YEAR / 12))} months`;
  const syl = namaksharFor(moon.nakshatra, moon.pada);
  /* A naming syllable, with the Devanagari leading in Hindi. */
  const sylOf = (roman: string, deva: string) => (locale === "hi" ? `${deva} (${roman})` : `${roman} (${deva})`);
  const sylPair = sylOf(syl.en, syl.hi);
  const g = gender === "any" ? undefined : gender;
  const base = numerology(baby.date);
  const scoreName = (en: string) => {
    const r = numerology(baby.date, en);
    const n = r.nameNumber ?? 0;
    const stars = n === base.moolank || n === base.bhagyank ? 5 : NUMBER_INFO[base.moolank]!.friends.includes(n) || NUMBER_INFO[base.bhagyank]!.friends.includes(n) ? 4 : 3;
    return { n, stars };
  };
  const rashi = moon.sign;
  const seen = new Set<string>();
  const take = <T extends { en: string }>(list: T[], tag: string) => list.filter((x) => !seen.has(x.en) && seen.add(x.en)).map((x) => ({ ...x, tag }));
  const own = take(namesFor(moon.nakshatra, moon.pada, g), "Lucky syllable");
  const others = take(namesFor(moon.nakshatra, undefined, g), "Same nakshatra");
  const close = take(closeSoundNames(moon.nakshatra).filter((x) => !g || x.gender === g), "Close sound");
  const rashiPadas = NAKSHATRAS.flatMap((_, k) => [1, 2, 3, 4].filter((q) => rashiOfPada(k, q) === rashi && !(k === moon.nakshatra)).map((q) => [k, q] as const));
  const byRashi = take(rashiPadas.flatMap(([k, q]) => namesFor(k, q, g)), "Rashi letter");
  const TAG_W: Record<string, number> = { "Lucky syllable": 3, "Same nakshatra": 2, "Close sound": 1.5, "Rashi letter": 1 };
  const all = [...own, ...others, ...close, ...byRashi].slice(0, 80).map((x) => ({ en: x.en, hi: x.hi, meaning: x.meaning, ...((s) => ({ number: s.n, stars: s.stars }))(scoreName(x.en)), tag: x.tag }));
  // Tier first (pada syllable beats nakshatra beats close sound beats rashi letter),
  // then numerological fit, so the picks really do lead with the lucky syllable.
  const top = [...all].sort((a, b) => TAG_W[b.tag]! - TAG_W[a.tag]! || b.stars - a.stars || a.en.length - b.en.length).slice(0, 10);
  const luckyPicks = top.filter((x) => x.tag === "Lucky syllable").length;
  const rashiSyllables = NAKSHATRAS.flatMap((_, n) => [1, 2, 3, 4].filter((p) => rashiOfPada(n, p) === rashi).map((p) => NAMAKSHAR[n]![p - 1]!));
  const start = new Date(Math.max(now.getTime(), Date.parse(`${baby.date}T00:00:00Z`) + 10 * 86400000)).toISOString().slice(0, 10);
  const days = Array.from({ length: 45 }, (_, i) => new Date(Date.parse(start + "T00:00:00Z") + i * 86400000).toISOString().slice(0, 10)).map((d) => scoreMuhurtaDay("naming", dayDetails(d, baby.place.latitude, baby.place.longitude, baby.place.timeZone), { birthNakshatra: moon.nakshatra, birthMoonSign: moon.sign }));
  const muhurats = days.filter((d) => d.grade === "excellent" || d.grade === "good").sort((a, b) => b.score - a.score).slice(0, 6).sort((a, b) => a.date.localeCompare(b.date));
  const timeFmt = (iso: string) => clockTime(iso, baby.place.timeZone, locale);

  const sections: Section[] = [
    {
      id: "star",
      title: "Your baby's birth star",
      kicker: "Janma nakshatra",
      free: true,
      teaser: "",
      blocks: [
        { t: "facts", items: [
          { label: "Nakshatra", value: `${nak.sa} (${nak.hi})`, sub: `Pada ${moon.pada}` },
          { label: "Rashi (Moon sign)", value: sign(rashi, locale) },
          { label: "Nakshatra lord", value: pn(nak.lord) },
          { label: "Deity and symbol", value: nak.deity, sub: nak.symbol },
          { label: "Yoni (animal)", value: nak.yoni.charAt(0).toUpperCase() + nak.yoni.slice(1), sub: T.YONI_LORE[nak.yoni] },
          {
            label: "Gana",
            value: nak.gana.charAt(0).toUpperCase() + nak.gana.slice(1),
            sub:
              nak.gana === "deva"
                ? "One of three temperament groups every nakshatra belongs to: gentle and cooperative by nature."
                : nak.gana === "manushya"
                  ? "One of three temperament groups every nakshatra belongs to: a balance of warmth and self-interest, the most common group."
                  : "One of three temperament groups every nakshatra belongs to. Despite the name, it means forthright and strong-willed, not malevolent; it is used only for matching, never as a judgement on a child.",
          },
          { label: "Lagna", value: c.lagna ? sign(c.lagna.sign, locale) : "Needs birth time" },
        ] },
        { t: "p", text: T.NAKSHATRA_NATURE[moon.nakshatra]! },
        { t: "h3", text: "The dasha your baby is born into" },
        { t: "p", text: `Vimshottari counts from the birth star, so the chapter a child begins life in is decided by the nakshatra lord. ${baby.name || "Your baby"} starts in the ${pn(birthDasha.lord)} mahadasha with ${balance} of it still to run.` },
        { t: "p", text: T.DASHA_LORE[birthDasha.lord] },
      ],
    },
    {
      id: "syllable",
      title: "The lucky first syllable",
      kicker: "Namakshar",
      free: true,
      teaser: "",
      blocks: [
        { t: "callout", tone: "good", title: `Your baby's syllable: ${sylPair}`, text: `By tradition, a name beginning with ${sylPair} matches ${nak.sa} pada ${moon.pada}.` },
        { t: "table", head: ["Pada", "Syllable", ""], rows: [1, 2, 3, 4].map((p) => [String(p), sylOf(NAMAKSHAR[moon.nakshatra]![p - 1]![1]!, NAMAKSHAR[moon.nakshatra]![p - 1]![0]!), p === moon.pada ? "Your baby's pada" : ""]) },
      ],
    },
    {
      id: "top",
      title: "Top 10 picks",
      kicker: "Best matches",
      teaser: luckyPicks ? `${luckyPicks === 1 ? "One" : luckyPicks} of these ${top.length} picks ${luckyPicks === 1 ? "starts" : "start"} with ${syl.en}; the rest come from the same nakshatra and rashi.` : `${top.length} picks from your baby's nakshatra and rashi letters, in numerological harmony.`,
      blocks: [
        { t: "names", items: top },
        { t: "p", text: "Picks favour names that begin with your baby's own pada syllable, then the same nakshatra, close sounds and rashi letters. Five stars: the name number equals the baby's Moolank or Bhagyank; four stars: a traditional friend number." },
      ],
    },
    {
      id: "names",
      title: `${all.length} names for your baby`,
      kicker: "With meanings",
      teaser: `${all.length} names with meanings and numbers.`,
      blocks: [{ t: "names", items: all }],
    },
    {
      id: "rashi",
      title: "Rashi letters",
      kicker: `${signEn(rashi, locale)} (${SIGNS[rashi]!.sa})`,
      teaser: "Name letters for families who follow the rashi.",
      blocks: [{ t: "p", text: `Some families choose a name by rashi rather than pada. For ${sign(rashi, locale)} the traditional syllables are: ${[...new Set(rashiSyllables.map((s) => sylOf(s[1]!, s[0]!)))].join(", ")}.` }],
    },
    {
      id: "numerology",
      title: "Numerology",
      kicker: "Moolank and Bhagyank",
      teaser: `Moolank ${base.moolank}, Bhagyank ${base.bhagyank}.`,
      blocks: [
        { t: "facts", items: [
          { label: "Moolank (birth number)", value: String(base.moolank), sub: `Ruled by ${pn(NUMBER_INFO[base.moolank]!.planet)}` },
          { label: "Bhagyank (destiny number)", value: String(base.bhagyank), sub: `Ruled by ${pn(NUMBER_INFO[base.bhagyank]!.planet)}` },
          { label: "Lucky days", value: NUMBER_INFO[base.bhagyank]!.days },
          { label: "Lucky colours", value: NUMBER_INFO[base.bhagyank]!.colours },
        ] },
        {
          t: "p",
          text:
            locale === "hi"
              ? `${NUMBER_INFO[base.moolank]!.traits.hi} नाम के लिए अनुकूल अंक: ${NUMBER_INFO[base.moolank]!.friends.join(", ")}।`
              : `${NUMBER_INFO[base.moolank]!.traits.en} Friendly numbers for names: ${NUMBER_INFO[base.moolank]!.friends.join(", ")}.`,
        },
      ],
    },
    {
      id: "namkaran",
      title: "Namkaran muhurat",
      kicker: "Naming ceremony dates",
      teaser: muhurats.length ? `${muhurats.length} good dates, the first on ${fmt(muhurats[0]!.date + "T12:00:00Z")}.` : "The best dates for the ceremony.",
      blocks: [
        muhurats.length
          ? { t: "dates", items: muhurats.map((d) => ({ date: d.date, weekday: d.weekday, grade: d.grade, score: d.score, windows: d.windows.map((w) => `${timeFmt(w.start)} – ${timeFmt(w.end)}${w.abhijit ? (locale === "hi" ? " (अभिजित)" : " (Abhijit)") : ""}`), tithi: d.tithi, nakshatra: d.nakshatra, why: d.good.slice(0, 4) })) }
          : { t: "callout", tone: "info", text: "No strongly favourable naming dates fall in this window; consult the free Muhurat tool for later dates." },
        { t: "p", text: "Traditionally Namkaran is held on the 11th or 12th day after birth, or on an auspicious day soon after. Dates are checked for tithi, nakshatra, weekday and the baby's Tarabala and Chandrabala, in the birth city." },
      ],
    },
    method(copyFor(locale).methodExtra.baby, locale),
  ];
  return localise({
    kind: "baby-name",
    title: "Baby Name Report",
    subject: { name: baby.name || "Your baby", lines: personLines(baby) },
    generated: now.toISOString(),
    summary: {
      headline: `Born under ${nak.sa} pada ${moon.pada}: names beginning with ${sylPair} are traditionally lucky.`,
      bullets: [`Rashi: ${signEn(rashi, locale)}.`, `${all.length} names with meanings and numbers.`, top[0] ? `Top pick: ${top[0].en} (${top[0].meaning}).` : "Top picks inside.", muhurats[0] ? `First Namkaran date: ${fmt(muhurats[0].date + "T12:00:00Z")}.` : "Naming dates inside."],
    },
    sections: withPlain("baby-name", sections, locale),
  }, locale);
}

/* ------------------------------------------------------------------ */
/* Wedding muhurat                                                       */
/* ------------------------------------------------------------------ */

export function weddingReport(bride: PersonInput, groom: PersonInput, city: PersonInput["place"], startMonth: string, months: number, now = new Date(), locale: "en" | "hi" = "en"): Report {
  /* The wedding report's prose is built from dates and muhurta scoring, not
     from the interpretation tables. It needs one of them now: the panchang
     limbs a date is judged on. */
  dateLocale = locale;
  const T = interp(locale);

  const bc = chartOf(bride);
  const gc = chartOf(groom);
  const bm = planet(bc, "moon");
  const gm = planet(gc, "moon");
  const match = matchCharts(bc, gc);
  const start = `${startMonth}-01`;
  const total = Math.round(months * 30.44);
  const timeFmt = (iso: string) => clockTime(iso, city.timeZone, locale);
  const days = Array.from({ length: total }, (_, i) => new Date(Date.parse(start + "T00:00:00Z") + i * 86400000).toISOString().slice(0, 10)).map((date) => {
    const d = dayDetails(date, city.latitude, city.longitude, city.timeZone);
    const b = scoreMuhurtaDay("marriage", d, { birthNakshatra: bm.nakshatra, birthMoonSign: bm.sign });
    const g = scoreMuhurtaDay("marriage", d, { birthNakshatra: gm.nakshatra, birthMoonSign: gm.sign });
    const order = ["avoid", "fair", "good", "excellent"];
    const grade = order[Math.min(order.indexOf(b.grade), order.indexOf(g.grade))]!;
    return { date, b, g, grade, score: Math.round(Math.min(b.score, g.score) * 0.5 + ((b.score + g.score) / 2) * 0.5), bad: [...new Set([...b.bad, ...g.bad])], good: [...new Set([...b.good, ...g.good])] };
  });
  const today = now.toISOString().slice(0, 10);
  const usable = days.filter((d) => d.date >= today && (d.grade === "excellent" || d.grade === "good"));
  const top = [...usable].sort((a, b) => b.score - a.score).slice(0, 10).sort((a, b) => a.date.localeCompare(b.date));
  const toItem = (d: (typeof days)[number]) => ({ date: d.date, weekday: d.b.weekday, grade: d.grade, score: d.score, windows: d.b.windows.map((w) => `${timeFmt(w.start)} – ${timeFmt(w.end)}${w.abhijit ? (locale === "hi" ? " (अभिजित)" : " (Abhijit)") : ""}`), tithi: d.b.tithi, nakshatra: d.b.nakshatra, why: d.good.slice(0, 4) });

  // Seasonal bars as date ranges.
  const BARS = ["Kharmas", "Chaturmas", "Adhika", "Venus is combust", "Jupiter is combust"];
  const ranges: Array<{ bar: string; from: string; to: string }> = [];
  for (const bar of BARS) {
    let cur: { from: string; to: string } | null = null;
    for (const d of days) {
      const has = d.bad.some((x) => x.includes(bar));
      if (has && !cur) cur = { from: d.date, to: d.date };
      else if (has && cur) cur.to = d.date;
      else if (!has && cur) {
        ranges.push({ bar, ...cur });
        cur = null;
      }
    }
    if (cur) ranges.push({ bar, ...cur });
  }
  const byMonth = new Map<string, typeof usable>();
  for (const d of usable) byMonth.set(d.date.slice(0, 7), [...(byMonth.get(d.date.slice(0, 7)) ?? []), d]);
  const eng = (activity: "general" | "griha-pravesh", from: string, n: number) =>
    Array.from({ length: n }, (_, i) => new Date(Date.parse(from + "T00:00:00Z") + i * 86400000).toISOString().slice(0, 10)).map((date) => {
      const d = dayDetails(date, city.latitude, city.longitude, city.timeZone);
      const b = scoreMuhurtaDay(activity, d, { birthNakshatra: bm.nakshatra, birthMoonSign: bm.sign });
      const g = scoreMuhurtaDay(activity, d, { birthNakshatra: gm.nakshatra, birthMoonSign: gm.sign });
      return { date, score: Math.min(b.score, g.score), ok: b.grade !== "avoid" && g.grade !== "avoid", weekday: b.weekday };
    }).filter((x) => x.ok).sort((a, b) => b.score - a.score).slice(0, 4).sort((a, b) => a.date.localeCompare(b.date));
  // 13 — the engagement must fall before the wedding, with room to plan.
  const engStart = today > start ? today : start;
  const engSpan = top[0] ? Math.round((Date.parse(`${top[0].date}T00:00:00Z`) - Date.parse(`${engStart}T00:00:00Z`)) / 86400000) : 0;
  const engagement = engSpan >= 7 ? eng("general", engStart, Math.min(engSpan, 60)) : [];
  const griha = top[0] ? eng("griha-pravesh", new Date(Date.parse(`${top[0].date}T00:00:00Z`) + 3 * 86400000).toISOString().slice(0, 10), 60) : [];
  const fmtD = (d: string) => fmt(d + "T12:00:00Z", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

  const sections: Section[] = [
    {
      id: "couple",
      title: "The couple at a glance",
      kicker: "Bride and groom",
      free: true,
      teaser: "",
      blocks: [
        { t: "facts", items: [
          { label: `${bride.name || "Bride"}: Moon sign`, value: sign(bm.sign, locale), sub: `${NAKSHATRAS[bm.nakshatra]!.sa}, pada ${bm.pada}` },
          { label: `${groom.name || "Groom"}: Moon sign`, value: sign(gm.sign, locale), sub: `${NAKSHATRAS[gm.nakshatra]!.sa}, pada ${gm.pada}` },
          { label: "Guna Milan", value: `${match.total} of 36`, sub: match.total >= 18 ? "Within the traditional range" : "Below the traditional 18" },
          { label: "Wedding city", value: city.name, sub: `${months} months from ${fmt(start + "T12:00:00Z", { month: "long", year: "numeric" })}` },
        ] },
        { t: "p", text: `Every day in your window has been scored for vivah muhurat and checked against both birth stars (Tarabala and Chandrabala). ${usable.length} days qualify as good or excellent for both of you.` },
      ],
    },
    {
      id: "top",
      title: top.length >= 10 ? "Your top 10 wedding dates" : top.length === 1 ? "Your best wedding date" : top.length ? `Your top ${top.length} wedding dates` : "Wedding dates in your window",
      kicker: "Ranked for both of you",
      teaser: top[0] ? `Best date: ${fmtD(top[0].date)}.` : "Your best dates, ranked.",
      blocks: top.length ? [{ t: "dates", items: top.map(toItem) }] : [{ t: "callout", tone: "info", text: "No day in this window is good for both birth stars. Try a longer window or different months." }],
    },
    {
      id: "calendar",
      title: "Every good date, month by month",
      kicker: "Calendar",
      teaser: `${usable.length} usable dates across ${byMonth.size} months.`,
      blocks: [{ t: "table", head: ["Month", "Good dates for both", "Count"], rows: [...byMonth.entries()].map(([m, ds]) => [fmt(m + "-15T12:00:00Z", { month: "long", year: "numeric" }), ds.map((d) => `${Number(d.date.slice(8))}${d.grade === "excellent" ? "★" : ""}`).join(", "), String(ds.length)]), caption: "★ marks excellent dates." },
        { t: "h3", text: "What a date is judged on" },
        { t: "p", text: "A muhurta is the five limbs of the panchang checked together, and then checked again against each of you. A date has to pass both." },
        ...(["tithi", "nakshatra", "vara", "yoga", "karana", "bala"] as const).flatMap((k): Block[] => [
          { t: "h3", text: MUHURTA_LIMB[k] },
          { t: "p", text: T.MUHURTA_FACTOR[k]! },
        ]),
      ],
    },
    {
      id: "avoid",
      title: "Periods to avoid",
      kicker: "Seasonal bars",
      teaser: `${ranges.length} traditional no-wedding periods in your window.`,
      blocks: [
        ranges.length ? { t: "table", head: ["Period", "From", "To"], rows: ranges.map((r) => [r.bar === "Adhika" ? "Adhika maas (extra month)" : r.bar.replace(" is combust", " combust (asta)"), fmtD(r.from), fmtD(r.to)]) } : { t: "p", text: "No seasonal bars fall in your window." },
        { t: "p", text: "Weddings are traditionally avoided during Kharmas (Sun in Dhanu or Meena), Chaturmas (Devshayani to Dev Uthani Ekadashi), Adhika maas, and when Venus or Jupiter is combust. Customs vary by region; your family priest may follow local practice." },
      ],
    },
    {
      id: "compat",
      title: "Compatibility summary",
      kicker: "Ashtakoota",
      teaser: `${match.total} of 36 gunas.`,
      blocks: [
        { t: "kootas", items: match.kootas.map((k) => ({ name: k.name, score: k.score, max: k.max })), total: match.total },
        { t: "table", head: ["Koota", "Score"], rows: match.kootas.map((k) => [k.name, `${k.score} / ${k.max}`]) },
        { t: "p", text: `${match.nadiDosha.present ? "Nadi dosha is present" + (match.nadiDosha.exceptions.length ? `, with exceptions (${match.nadiDosha.exceptions.join("; ")})` : "") : "No Nadi dosha"}. ${match.bhakootDosha.present ? `Bhakoot dosha${match.bhakootDosha.exceptions.length ? " is relaxed by classical exceptions" : " is present"}` : "No Bhakoot dosha"}. ${match.mangal.note}` },
      ],
    },
    {
      id: "related",
      title: "Engagement and griha pravesh",
      kicker: "Related ceremonies",
      teaser: "Good dates before and after the wedding.",
      blocks: [
        ...(engagement.length || griha.length
          ? [
              {
                t: "facts" as const,
                items: [
                  ...engagement.slice(0, 2).map((e, i) => ({ label: i === 0 ? "Engagement / roka" : "Engagement, alternative", value: fmtD(e.date) })),
                  ...griha.slice(0, 2).map((e, i) => ({ label: i === 0 ? "Griha pravesh" : "Griha pravesh, alternative", value: fmtD(e.date) })),
                ],
              },
              { t: "p" as const, text: "Engagement dates are checked as general auspicious days for both of you; griha pravesh dates follow the main wedding date." },
            ]
          : [
              {
                t: "callout" as const,
                tone: "info" as const,
                text: "No clear engagement or griha pravesh date falls inside the window you chose. Widen the window on the form and these will fill in.",
              },
            ]),
      ],
    },
    {
      id: "checklist",
      title: "Planning checklist",
      kicker: "Calm and practical",
      teaser: "A timeline for the months ahead.",
      blocks: [{ t: "list", style: "check", items: ["Shortlist two or three dates from the top 10 and check venue availability early: popular muhurat dates book fast.", "Confirm the exact time window with your family priest; the windows shown avoid Rahu Kaal and other inauspicious periods.", "Plan the engagement on one of the dates listed in this report.", "Keep a back-up date in a different month in case of travel or family needs.", "Enjoy the process: a good muhurat supports a marriage, and the care you give each other sustains it."] }],
    },
    method(copyFor(locale).methodExtra.wedding, locale),
  ];
  return localise({
    kind: "wedding-muhurat",
    title: "Wedding Muhurat Report",
    subject: { name: `${bride.name || "Bride"} & ${groom.name || "Groom"}`, lines: [`Wedding in ${city.name}`, `${fmt(start + "T12:00:00Z", { month: "long", year: "numeric" })} onwards, ${months} months`, `Guna Milan ${match.total}/36`] },
    generated: now.toISOString(),
    summary: {
      headline: top[0] ? `${usable.length} good dates for both of you; the best is ${fmtD(top[0].date)}.` : "Your window has few dates good for both; consider other months.",
      bullets: [top.slice(0, 3).map((d) => fmtD(d.date)).join(" · ") || "Top dates inside.", `${byMonth.size} months with usable dates.`, `${ranges.length} periods to avoid.`, `Guna Milan ${match.total} of 36.`],
    },
    sections: withPlain("wedding-muhurat", sections, locale),
  }, locale);
}
