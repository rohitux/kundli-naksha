/**
 * Festival and vrat calendar (North Indian, Smarta conventions).
 *
 * Each lunar festival is a rule: Amanta month + paksha + tithi + the time of day
 * (kaal) at which the tithi must prevail, as almanacs decide it. The festival
 * falls on the first day whose kaal moment carries the tithi; if the tithi skips
 * that moment on every day, it falls on the day the tithi begins.
 * Solar festivals follow the Sun's sidereal ingress. Regional variants and
 * Vaishnava (Dashami-viddha) Ekadashi rules are not yet modelled.
 */
import * as A from "astronomy-engine";
import { type Ayanamsha, searchMoonEvent, searchSunEvent } from "./astro";
import { NAKSHATRA_SPAN } from "./constants";
import { newMoonsAround } from "./day";
import { elongation, sidereal } from "./panchang";
import { localToUtc, zoneOffsetMinutes } from "./time";

export type Kaal = "sunrise" | "madhyahna" | "aparahna" | "pradosh" | "nishita" | "moonrise";
export type FestivalKind = "festival" | "ekadashi" | "vrat" | "sankranti";

export interface FestivalEvent {
  id: string;
  date: string; // local YYYY-MM-DD
  kind: FestivalKind;
  name: { en: string; hi: string };
  /** What decided the date, for "why this day". */
  rule: string;
  /** Lunar month (Amanta index) the event belongs to, when lunar. */
  month?: number;
  /** A key moment: moonrise for Karva Chauth and Sankashti, the ingress for a sankranti. */
  at?: string;
  /** Ekadashi parana (fast-breaking) window. */
  window?: { start: string; end: string };
}

interface LunarRule {
  id: string;
  en: string;
  hi: string;
  month: number; // Amanta: 0 Chaitra … 11 Phalguna
  paksha: "shukla" | "krishna";
  tithi: number; // 1–15 within the paksha (15 = Purnima / Amavasya)
  kaal: Kaal;
  /** Shift the observance by days after the decided date (Holi after Holika Dahan). */
  plusDays?: number;
}

const M = { Chaitra: 0, Vaishakha: 1, Jyeshtha: 2, Ashadha: 3, Shravana: 4, Bhadrapada: 5, Ashwin: 6, Kartika: 7, Margashirsha: 8, Pausha: 9, Magha: 10, Phalguna: 11 };

const LUNAR_RULES: LunarRule[] = [
  { id: "chaitra-navratri", en: "Chaitra Navratri begins · Ugadi · Gudi Padwa", hi: "चैत्र नवरात्रि आरंभ · उगादि · गुड़ी पड़वा", month: M.Chaitra, paksha: "shukla", tithi: 1, kaal: "sunrise" },
  { id: "ram-navami", en: "Ram Navami", hi: "राम नवमी", month: M.Chaitra, paksha: "shukla", tithi: 9, kaal: "madhyahna" },
  { id: "mahavir-jayanti", en: "Mahavir Jayanti", hi: "महावीर जयंती", month: M.Chaitra, paksha: "shukla", tithi: 13, kaal: "sunrise" },
  { id: "hanuman-jayanti", en: "Hanuman Jayanti", hi: "हनुमान जयंती", month: M.Chaitra, paksha: "shukla", tithi: 15, kaal: "sunrise" },
  { id: "akshaya-tritiya", en: "Akshaya Tritiya", hi: "अक्षय तृतीया", month: M.Vaishakha, paksha: "shukla", tithi: 3, kaal: "sunrise" },
  { id: "buddha-purnima", en: "Buddha Purnima", hi: "बुद्ध पूर्णिमा", month: M.Vaishakha, paksha: "shukla", tithi: 15, kaal: "sunrise" },
  { id: "vat-savitri", en: "Vat Savitri Vrat", hi: "वट सावित्री व्रत", month: M.Vaishakha, paksha: "krishna", tithi: 15, kaal: "sunrise" },
  { id: "guru-purnima", en: "Guru Purnima", hi: "गुरु पूर्णिमा", month: M.Ashadha, paksha: "shukla", tithi: 15, kaal: "sunrise" },
  { id: "hariyali-teej", en: "Hariyali Teej", hi: "हरियाली तीज", month: M.Shravana, paksha: "shukla", tithi: 3, kaal: "sunrise" },
  { id: "nag-panchami", en: "Nag Panchami", hi: "नाग पंचमी", month: M.Shravana, paksha: "shukla", tithi: 5, kaal: "sunrise" },
  { id: "raksha-bandhan", en: "Raksha Bandhan", hi: "रक्षा बंधन", month: M.Shravana, paksha: "shukla", tithi: 15, kaal: "aparahna" },
  { id: "janmashtami", en: "Krishna Janmashtami", hi: "कृष्ण जन्माष्टमी", month: M.Shravana, paksha: "krishna", tithi: 8, kaal: "nishita" },
  { id: "hartalika-teej", en: "Hartalika Teej", hi: "हरतालिका तीज", month: M.Bhadrapada, paksha: "shukla", tithi: 3, kaal: "sunrise" },
  { id: "ganesh-chaturthi", en: "Ganesh Chaturthi", hi: "गणेश चतुर्थी", month: M.Bhadrapada, paksha: "shukla", tithi: 4, kaal: "madhyahna" },
  { id: "anant-chaturdashi", en: "Anant Chaturdashi", hi: "अनंत चतुर्दशी", month: M.Bhadrapada, paksha: "shukla", tithi: 14, kaal: "sunrise" },
  { id: "pitru-amavasya", en: "Sarva Pitru Amavasya", hi: "सर्व पितृ अमावस्या", month: M.Bhadrapada, paksha: "krishna", tithi: 15, kaal: "aparahna" },
  { id: "sharad-navratri", en: "Sharad Navratri begins", hi: "शारदीय नवरात्रि आरंभ", month: M.Ashwin, paksha: "shukla", tithi: 1, kaal: "sunrise" },
  { id: "durga-ashtami", en: "Durga Ashtami", hi: "दुर्गा अष्टमी", month: M.Ashwin, paksha: "shukla", tithi: 8, kaal: "sunrise" },
  { id: "maha-navami", en: "Maha Navami", hi: "महा नवमी", month: M.Ashwin, paksha: "shukla", tithi: 9, kaal: "sunrise" },
  { id: "dussehra", en: "Dussehra (Vijayadashami)", hi: "दशहरा (विजयादशमी)", month: M.Ashwin, paksha: "shukla", tithi: 10, kaal: "aparahna" },
  { id: "sharad-purnima", en: "Sharad Purnima", hi: "शरद पूर्णिमा", month: M.Ashwin, paksha: "shukla", tithi: 15, kaal: "pradosh" },
  { id: "karva-chauth", en: "Karva Chauth", hi: "करवा चौथ", month: M.Ashwin, paksha: "krishna", tithi: 4, kaal: "moonrise" },
  { id: "dhanteras", en: "Dhanteras", hi: "धनतेरस", month: M.Ashwin, paksha: "krishna", tithi: 13, kaal: "pradosh" },
  { id: "narak-chaturdashi", en: "Narak Chaturdashi (Choti Diwali)", hi: "नरक चतुर्दशी (छोटी दिवाली)", month: M.Ashwin, paksha: "krishna", tithi: 14, kaal: "sunrise" },
  { id: "diwali", en: "Diwali (Lakshmi Puja)", hi: "दीपावली (लक्ष्मी पूजा)", month: M.Ashwin, paksha: "krishna", tithi: 15, kaal: "pradosh" },
  { id: "govardhan-puja", en: "Govardhan Puja", hi: "गोवर्धन पूजा", month: M.Kartika, paksha: "shukla", tithi: 1, kaal: "sunrise" },
  { id: "bhai-dooj", en: "Bhai Dooj", hi: "भाई दूज", month: M.Kartika, paksha: "shukla", tithi: 2, kaal: "aparahna" },
  { id: "chhath", en: "Chhath Puja", hi: "छठ पूजा", month: M.Kartika, paksha: "shukla", tithi: 6, kaal: "sunrise" },
  { id: "kartik-purnima", en: "Kartik Purnima · Dev Deepawali", hi: "कार्तिक पूर्णिमा · देव दीपावली", month: M.Kartika, paksha: "shukla", tithi: 15, kaal: "sunrise" },
  { id: "vivah-panchami", en: "Vivah Panchami", hi: "विवाह पंचमी", month: M.Margashirsha, paksha: "shukla", tithi: 5, kaal: "sunrise" },
  { id: "vasant-panchami", en: "Vasant Panchami", hi: "वसंत पंचमी", month: M.Magha, paksha: "shukla", tithi: 5, kaal: "sunrise" },
  { id: "maha-shivaratri", en: "Maha Shivaratri", hi: "महा शिवरात्रि", month: M.Magha, paksha: "krishna", tithi: 14, kaal: "nishita" },
  { id: "holika-dahan", en: "Holika Dahan", hi: "होलिका दहन", month: M.Phalguna, paksha: "shukla", tithi: 15, kaal: "pradosh" },
  { id: "holi", en: "Holi", hi: "होली", month: M.Phalguna, paksha: "shukla", tithi: 15, kaal: "pradosh", plusDays: 1 },
];

/** Ekadashi names by Amanta month and paksha. */
const EKADASHI: Array<[string, string, string, string]> = [
  ["Kamada", "कामदा", "Varuthini", "वरूथिनी"],
  ["Mohini", "मोहिनी", "Apara", "अपरा"],
  ["Nirjala", "निर्जला", "Yogini", "योगिनी"],
  ["Devshayani", "देवशयनी", "Kamika", "कामिका"],
  ["Shravana Putrada", "श्रावण पुत्रदा", "Aja", "अजा"],
  ["Parsva", "पार्श्व", "Indira", "इंदिरा"],
  ["Papankusha", "पापांकुशा", "Rama", "रमा"],
  ["Devutthana", "देवउठनी", "Utpanna", "उत्पन्ना"],
  ["Mokshada", "मोक्षदा", "Saphala", "सफला"],
  ["Pausha Putrada", "पौष पुत्रदा", "Shattila", "षटतिला"],
  ["Jaya", "जया", "Vijaya", "विजया"],
  ["Amalaki", "आमलकी", "Papmochani", "पापमोचनी"],
];

const RASHI_HI = ["मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"];
const RASHI_EN = ["Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya", "Tula", "Vrishchika", "Dhanu", "Makara", "Kumbha", "Meena"];

interface DayRow {
  date: string;
  sunrise: number;
  sunset: number;
  nextSunrise: number;
}

const pad = (n: number) => String(n).padStart(2, "0");
const at = (ms: number) => A.MakeTime(new Date(ms));
const norm180 = (x: number) => ((((x + 180) % 360) + 360) % 360) - 180;
const tithiIndex = (paksha: "shukla" | "krishna", t: number) => (paksha === "shukla" ? t - 1 : 15 + t - 1);

/** Moment the Sun–Moon elongation reaches `target` degrees, found by secant from a nearby guess. */
function solveElongation(target: number, guessMs: number): number {
  let t0 = guessMs;
  let f0 = norm180(elongation(at(t0)) - target);
  let t1 = guessMs + 3600000;
  let f1 = norm180(elongation(at(t1)) - target);
  for (let i = 0; i < 24 && Math.abs(t1 - t0) > 1000 && f1 !== f0; i++) {
    const t2 = t1 - (f1 * (t1 - t0)) / (f1 - f0);
    t0 = t1;
    f0 = f1;
    t1 = t2;
    f1 = norm180(elongation(at(t1)) - target);
  }
  return t1;
}

/** Moment the Sun's sidereal longitude reaches `target` degrees. */
function solveSun(target: number, guessMs: number, ayanamsha: Ayanamsha): number {
  let t0 = guessMs;
  let f0 = norm180(sidereal("sun", at(t0), ayanamsha) - target);
  let t1 = guessMs + 86400000;
  let f1 = norm180(sidereal("sun", at(t1), ayanamsha) - target);
  for (let i = 0; i < 24 && Math.abs(t1 - t0) > 1000 && f1 !== f0; i++) {
    const t2 = t1 - (f1 * (t1 - t0)) / (f1 - f0);
    t0 = t1;
    f0 = f1;
    t1 = t2;
    f1 = norm180(sidereal("sun", at(t1), ayanamsha) - target);
  }
  return t1;
}

/** Vishti (Bhadra) karana: the 7th movable karana. */
function isVishti(ms: number): boolean {
  const k = Math.floor(elongation(at(ms)) / 6);
  return k >= 1 && k <= 56 && (k - 1) % 7 === 6;
}

const KAAL_LABEL: Record<Kaal, string> = {
  sunrise: "at sunrise",
  madhyahna: "at midday (madhyahna)",
  aparahna: "in the afternoon (aparahna)",
  pradosh: "in the evening (pradosh)",
  nishita: "at midnight (nishita)",
  moonrise: "at moonrise",
};

interface LunarMonth {
  index: number;
  adhika: boolean;
  start: number;
  end: number;
  /** Lazily solved tithi boundaries: bounds[i] is when tithi i begins; bounds[30] is the next new moon. */
  bounds: Array<number | undefined>;
}

/**
 * Festivals, Ekadashis, monthly vrats and sankrantis between two local dates (inclusive).
 */
export function festivalsBetween(startDate: string, endDate: string, latitude: number, longitude: number, timeZone: string, ayanamsha: Ayanamsha = "lahiri"): FestivalEvent[] {
  const days = new Map<string, DayRow>();
  const addDays = (date: string, n: number) => new Date(Date.parse(date + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);
  const localDate = (ms: number) => {
    const local = new Date(ms + zoneOffsetMinutes(timeZone, ms) * 60000);
    return `${local.getUTCFullYear()}-${pad(local.getUTCMonth() + 1)}-${pad(local.getUTCDate())}`;
  };
  const day = (date: string): DayRow => {
    const hit = days.get(date);
    if (hit) return hit;
    const [y, m, d] = date.split("-").map(Number) as [number, number, number];
    const midnight = localToUtc({ year: y, month: m, day: d, hour: 0, minute: 0, second: 0 }, timeZone).utc;
    const sunrise = searchSunEvent("rise", midnight, latitude, longitude)!.getTime();
    const sunset = searchSunEvent("set", new Date(sunrise), latitude, longitude)!.getTime();
    const nextSunrise = searchSunEvent("rise", new Date(sunset), latitude, longitude)!.getTime();
    const row = { date, sunrise, sunset, nextSunrise };
    days.set(date, row);
    return row;
  };
  /** The civil day (sunrise to sunrise) that a moment belongs to. */
  const ownerOf = (ms: number) => {
    const d = localDate(ms);
    return ms < day(d).sunrise ? addDays(d, -1) : d;
  };
  /** The window of a day in which the tithi must prevail (a point for sunrise and moonrise). */
  const kaalWindow = (d: DayRow, kaal: Kaal): [number, number] | null => {
    const dayLen = d.sunset - d.sunrise;
    const night = d.nextSunrise - d.sunset;
    switch (kaal) {
      case "sunrise":
        return [d.sunrise, d.sunrise + 60000];
      case "madhyahna":
        return [d.sunrise + dayLen * 0.4, d.sunrise + dayLen * 0.6]; // third fifth of the day
      case "aparahna":
        return [d.sunrise + dayLen * 0.6, d.sunrise + dayLen * 0.8]; // fourth fifth
      case "pradosh":
        return [d.sunset, d.sunset + night * 0.2]; // three night muhurtas after sunset
      case "nishita":
        return [d.sunset + (night * 7) / 15, d.sunset + (night * 8) / 15]; // the eighth night muhurta
      case "moonrise": {
        const mr = searchMoonEvent("rise", new Date(d.sunrise), latitude, longitude);
        return mr && mr.getTime() < d.nextSunrise ? [mr.getTime(), mr.getTime() + 60000] : null;
      }
    }
  };
  const kaalMoment = (d: DayRow, kaal: Kaal): number | null => {
    const w = kaalWindow(d, kaal);
    return w ? (w[0] + w[1]) / 2 : null;
  };
  const bound = (m: LunarMonth, i: number) => {
    if (m.bounds[i] === undefined) m.bounds[i] = i === 0 ? m.start : i === 30 ? m.end : solveElongation(i * 12, m.start + (i * (m.end - m.start)) / 30);
    return m.bounds[i]!;
  };
  /**
   * Day on which the tithi covers most of the kaal window (the first such day on a tie).
   * If it touches no day's window: the day it prevails at sunrise, else the day it begins.
   */
  const decide = (s: number, e: number, kaal: Kaal): string => {
    const first = ownerOf(s);
    const last = ownerOf(e);
    let best: string | null = null;
    let bestOverlap = 0;
    for (let d = first; d <= last; d = addDays(d, 1)) {
      const w = kaalWindow(day(d), kaal);
      if (!w) continue;
      const overlap = Math.min(e, w[1]) - Math.max(s, w[0]);
      if (overlap > bestOverlap + 1000) {
        best = d;
        bestOverlap = overlap;
      }
    }
    if (best) return best;
    for (let d = first; d <= last; d = addDays(d, 1)) {
      const rise = day(d).sunrise;
      if (rise >= s && rise < e) return d;
    }
    return first;
  };

  const out: FestivalEvent[] = [];
  const inRange = (date: string) => date >= startDate && date <= endDate;
  const push = (e: FestivalEvent) => {
    if (inRange(e.date) && !out.some((x) => x.id === e.id && x.date === e.date)) out.push(e);
  };
  /** Local clock time as "3:07 pm", matching how times are shown everywhere else. */
  const time = (ms: number) => {
    const local = new Date(ms + zoneOffsetMinutes(timeZone, ms) * 60000);
    const h = local.getUTCHours();
    return `${h % 12 || 12}:${pad(local.getUTCMinutes())} ${h < 12 ? "am" : "pm"}`;
  };

  // Lunar months overlapping the range (with margin, since a month can start well before it).
  const months: LunarMonth[] = [];
  const rangeStart = localToUtc({ ...dateParts(startDate), hour: 0, minute: 0, second: 0 }, timeZone).utc.getTime();
  const rangeEnd = localToUtc({ ...dateParts(endDate), hour: 23, minute: 59, second: 59 }, timeZone).utc.getTime();
  let { prev, next } = newMoonsAround(new Date(rangeStart - 3 * 86400000));
  while (prev.getTime() < rangeEnd + 2 * 86400000) {
    const s1 = Math.floor(sidereal("sun", A.MakeTime(prev), ayanamsha) / 30);
    const s2 = Math.floor(sidereal("sun", A.MakeTime(next), ayanamsha) / 30);
    months.push({ index: (s1 + 1) % 12, adhika: s1 === s2, start: prev.getTime(), end: next.getTime(), bounds: [] });
    prev = next;
    next = A.SearchMoonPhase(0, A.MakeTime(new Date(prev.getTime() + 20 * 86400000)), 20)!.date;
  }

  for (const m of months) {
    const tithi = (idx: number) => ({ s: bound(m, idx), e: bound(m, idx + 1) });
    if (!m.adhika) {
      for (const rule of LUNAR_RULES.filter((x) => x.month === m.index)) {
        const idx = tithiIndex(rule.paksha, rule.tithi);
        const { s, e } = tithi(idx);
        let date = decide(s, e, rule.kaal);
        let why = `${rule.paksha === "shukla" ? "Shukla" : "Krishna"} ${rule.tithi === 15 ? (rule.paksha === "shukla" ? "Purnima" : "Amavasya") : `tithi ${rule.tithi}`} ${KAAL_LABEL[rule.kaal]}`;
        // Bhadra (Vishti karana) is avoided for Holika Dahan and Raksha Bandhan.
        if (rule.id === "holika-dahan" || rule.id === "holi") {
          const d = day(date);
          const nextDay = day(addDays(date, 1));
          if (isVishti(kaalMoment(d, "nishita")!) && e > nextDay.sunrise) {
            date = nextDay.date;
            why += "; Bhadra covers that night, so the next evening";
          }
        }
        if (rule.id === "raksha-bandhan") {
          const d = day(date);
          const nextDay = day(addDays(date, 1));
          const threeMuhurtas = ((nextDay.sunset - nextDay.sunrise) * 3) / 15;
          if (isVishti(kaalMoment(d, "aparahna")!) && e > nextDay.sunrise + threeMuhurtas) {
            date = nextDay.date;
            why += "; Bhadra covers that afternoon and Purnima lasts three muhurtas into the next morning";
          }
        }
        const observed = rule.plusDays ? addDays(date, rule.plusDays) : date;
        const ev: FestivalEvent = { id: rule.id, date: observed, kind: "festival", name: { en: rule.en, hi: rule.hi }, rule: why + (rule.plusDays ? ", the day after" : ""), month: m.index };
        if (rule.id === "karva-chauth") {
          const mr = kaalMoment(day(observed), "moonrise");
          if (mr) ev.at = new Date(mr).toISOString();
        }
        push(ev);
      }
    }

    const names = EKADASHI[m.index]!;
    const recurring: Array<{ id: string; target: number; kaal: Kaal; kind: FestivalKind; en: string; hi: string }> = [
      { id: "ekadashi-s", target: 10, kaal: "sunrise", kind: "ekadashi", en: `${m.adhika ? "Padmini" : names[0]} Ekadashi`, hi: `${m.adhika ? "पद्मिनी" : names[1]} एकादशी` },
      { id: "ekadashi-k", target: 25, kaal: "sunrise", kind: "ekadashi", en: `${m.adhika ? "Parama" : names[2]} Ekadashi`, hi: `${m.adhika ? "परमा" : names[3]} एकादशी` },
      { id: "pradosh-s", target: 12, kaal: "pradosh", kind: "vrat", en: "Pradosh Vrat", hi: "प्रदोष व्रत" },
      { id: "pradosh-k", target: 27, kaal: "pradosh", kind: "vrat", en: "Pradosh Vrat", hi: "प्रदोष व्रत" },
      { id: "sankashti", target: 18, kaal: "moonrise", kind: "vrat", en: "Sankashti Chaturthi", hi: "संकष्टी चतुर्थी" },
      { id: "vinayaka", target: 3, kaal: "madhyahna", kind: "vrat", en: "Vinayaka Chaturthi", hi: "विनायक चतुर्थी" },
      { id: "shivaratri", target: 28, kaal: "nishita", kind: "vrat", en: "Masik Shivaratri", hi: "मासिक शिवरात्रि" },
      { id: "purnima", target: 14, kaal: "sunrise", kind: "vrat", en: "Purnima", hi: "पूर्णिमा" },
      { id: "amavasya", target: 29, kaal: "sunrise", kind: "vrat", en: "Amavasya", hi: "अमावस्या" },
    ];
    for (const r of recurring) {
      // Skip monthly entries that a major festival already names.
      if (!m.adhika && r.id === "shivaratri" && m.index === M.Magha) continue;
      if (!m.adhika && r.id === "vinayaka" && m.index === M.Bhadrapada) continue;
      if (!m.adhika && r.id === "sankashti" && m.index === M.Ashwin) continue;
      const { s, e } = tithi(r.target);
      const date = decide(s, e, r.kaal);
      const ev: FestivalEvent = { id: r.id, date, kind: r.kind, name: { en: r.en, hi: r.hi }, rule: `Tithi ${(r.target % 15) + 1} ${KAAL_LABEL[r.kaal]}`, month: m.index };
      if (r.kind === "ekadashi") {
        // Parana (breaking the fast) next day: after Hari Vasara (first quarter of Dwadashi) and
        // before Dwadashi ends; in the morning (first fifth of the day) when possible, otherwise
        // after midday, never during madhyahna.
        const dw = tithi(r.target + 1);
        const nd = day(addDays(date, 1));
        const len = nd.sunset - nd.sunrise;
        let from = Math.max(nd.sunrise, dw.s + (dw.e - dw.s) / 4);
        let until = nd.sunrise + len / 5;
        if (from >= until) {
          from = Math.max(from, nd.sunrise + len * 0.6);
          until = nd.sunrise + len * 0.8;
        }
        if (dw.e > from) until = Math.min(until, dw.e);
        ev.window = { start: new Date(from).toISOString(), end: new Date(until).toISOString() };
      }
      if (r.id === "sankashti") {
        const mr = kaalMoment(day(date), "moonrise");
        if (mr) ev.at = new Date(mr).toISOString();
      }
      push(ev);
    }
  }

  // Sankrantis: the Sun's sidereal ingress; observed that day if before sunset, otherwise the next day.
  const sunNow = sidereal("sun", A.MakeTime(new Date(rangeStart - 2 * 86400000)), ayanamsha);
  for (let sign = Math.floor(sunNow / 30) + 1; ; sign++) {
    const target = (sign % 12) * 30;
    const guess = rangeStart - 2 * 86400000 + ((sign * 30 - sunNow) / 0.9856) * 86400000;
    const ms = solveSun(target, guess, ayanamsha);
    if (ms > rangeEnd + 86400000) break;
    const civil = localDate(ms);
    const afterSunset = ms >= day(civil).sunset;
    const date = afterSunset ? addDays(civil, 1) : civil;
    const s = sign % 12;
    const special: Record<number, { id: string; en: string; hi: string }> = {
      9: { id: "makar-sankranti", en: "Makar Sankranti · Pongal", hi: "मकर संक्रांति · पोंगल" },
      0: { id: "mesha-sankranti", en: "Mesha Sankranti · Baisakhi", hi: "मेष संक्रांति · बैसाखी" },
    };
    const sp = special[s];
    push({
      id: sp?.id ?? `sankranti-${s}`,
      date,
      kind: sp ? "festival" : "sankranti",
      name: sp ? { en: sp.en, hi: sp.hi } : { en: `${RASHI_EN[s]} Sankranti`, hi: `${RASHI_HI[s]} संक्रांति` },
      rule: `Sun enters ${RASHI_EN[s]} (sidereal) at ${time(ms)}${afterSunset ? ", after sunset, so observed next day" : ""}`,
      at: new Date(ms).toISOString(),
    });
    if (s === 9) push({ id: "lohri", date: addDays(date, -1), kind: "festival", name: { en: "Lohri", hi: "लोहड़ी" }, rule: "Eve of Makar Sankranti" });
    if (s === 4) {
      // Onam: Thiruvonam (Shravana) nakshatra at sunrise during Chingam (Sun in Simha).
      for (let d = date; d <= addDays(date, 31); d = addDays(d, 1)) {
        const rise = day(d).sunrise;
        const nak = Math.floor(sidereal("moon", at(rise + 60000), ayanamsha) / NAKSHATRA_SPAN);
        if (nak === 21) {
          push({ id: "onam", date: d, kind: "festival", name: { en: "Onam (Thiruvonam)", hi: "ओणम" }, rule: "Shravana nakshatra at sunrise in Simha (Chingam)" });
          break;
        }
      }
    }
  }

  return out.sort((a, b) => a.date.localeCompare(b.date) || kindOrder(a.kind) - kindOrder(b.kind));
}

function dateParts(date: string) {
  const [year, month, day] = date.split("-").map(Number) as [number, number, number];
  return { year, month, day };
}



const kindOrder = (k: FestivalKind) => (k === "festival" ? 0 : k === "ekadashi" ? 1 : k === "sankranti" ? 2 : 3);
