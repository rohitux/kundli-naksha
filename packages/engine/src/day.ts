/**
 * Everything an almanac lists for one day beyond the five limbs: the daily
 * windows (Rahu Kaal, Yamaganda, Gulika Kaal, Durmuhurta, Varjyam, Amrit Kaal,
 * Brahma Muhurta, Abhijit), Choghadiya, Hora, and the calendar frame (lunar
 * month with Adhika detection, Samvat, Ritu, Ayana).
 *
 * Tables follow the commonly published North Indian almanac conventions and
 * are listed in docs/04-calculation-methodology.md for reviewer sign-off.
 */
import * as A from "astronomy-engine";
import { type Ayanamsha, searchSunEvent } from "./astro";
import { NAKSHATRA_SPAN, type PlanetId } from "./constants";
import { computePanchang, findCrossing, type Panchang, sidereal } from "./panchang";

export interface TimeWindow {
  start: string;
  end: string;
}

export type ChoghadiyaName = "Udveg" | "Char" | "Labh" | "Amrit" | "Kaal" | "Shubh" | "Rog";

export interface ChoghadiyaSlot extends TimeWindow {
  name: ChoghadiyaName;
  lord: PlanetId;
  quality: "good" | "neutral" | "bad";
}

export interface HoraSlot extends TimeWindow {
  lord: PlanetId;
  day: boolean;
}

export const LUNAR_MONTHS: ReadonlyArray<{ en: string; hi: string }> = [
  { en: "Chaitra", hi: "चैत्र" },
  { en: "Vaishakha", hi: "वैशाख" },
  { en: "Jyeshtha", hi: "ज्येष्ठ" },
  { en: "Ashadha", hi: "आषाढ़" },
  { en: "Shravana", hi: "श्रावण" },
  { en: "Bhadrapada", hi: "भाद्रपद" },
  { en: "Ashwin", hi: "आश्विन" },
  { en: "Kartika", hi: "कार्तिक" },
  { en: "Margashirsha", hi: "मार्गशीर्ष" },
  { en: "Pausha", hi: "पौष" },
  { en: "Magha", hi: "माघ" },
  { en: "Phalguna", hi: "फाल्गुन" },
];

export const RITUS: ReadonlyArray<{ en: string; hi: string }> = [
  { en: "Vasanta (spring)", hi: "वसंत" },
  { en: "Grishma (summer)", hi: "ग्रीष्म" },
  { en: "Varsha (monsoon)", hi: "वर्षा" },
  { en: "Sharad (autumn)", hi: "शरद" },
  { en: "Hemanta (pre-winter)", hi: "हेमंत" },
  { en: "Shishira (winter)", hi: "शिशिर" },
];

export interface CalendarFrame {
  /** 0 = Chaitra … 11 = Phalguna, named by the new moon that starts the month (Amanta). */
  amantaMonth: number;
  /** Purnimanta month: the next month's name during Krishna paksha. */
  purnimantaMonth: number;
  /** A lunar month with no solar ingress (Adhika / Purushottam maas). */
  adhika: boolean;
  vikramSamvat: number;
  shakaSamvat: number;
  ritu: number;
  ayana: "uttarayana" | "dakshinayana";
  /** New moon that began the current Amanta month, and the next one. */
  newMoon: string;
  nextNewMoon: string;
}

export interface DayDetails {
  panchang: Panchang;
  nextSunrise: string | null;
  windows: {
    rahuKaal: TimeWindow | null;
    yamaganda: TimeWindow | null;
    gulikaKaal: TimeWindow | null;
    abhijit: TimeWindow | null;
    brahmaMuhurta: TimeWindow | null;
    durmuhurta: TimeWindow[];
    varjyam: TimeWindow[];
    amritKaal: TimeWindow[];
  };
  choghadiya: { day: ChoghadiyaSlot[]; night: ChoghadiyaSlot[] };
  hora: HoraSlot[];
  calendar: CalendarFrame;
}

/** Weekday index (0 = Sunday) to the planet that rules it. */
const WEEKDAY_LORD: PlanetId[] = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn"];

/** Day eighths (0-based) for Yamaganda and Gulika Kaal, by weekday. */
const YAMAGANDA_SEG = [4, 3, 2, 1, 0, 6, 5];
const GULIKA_SEG = [6, 5, 4, 3, 2, 1, 0];

/** Durmuhurta: 1-based day muhurtas (of 15) and night muhurtas, by weekday. */
const DURMUHURTA: Array<{ day: number[]; night: number[] }> = [
  { day: [14], night: [] },
  { day: [9, 12], night: [] },
  { day: [4], night: [7] },
  { day: [8], night: [] },
  { day: [6, 12], night: [] },
  { day: [4, 9], night: [] },
  { day: [1, 2], night: [] },
];

/** Ghati (of 60 in the nakshatra) at which Varjyam (Tyajya) and Amrit Kaal begin; each lasts 4 ghatis. */
const TYAJYA_GHATI = [50, 24, 30, 40, 14, 21, 30, 20, 32, 30, 20, 18, 21, 20, 14, 14, 10, 14, 20, 24, 20, 10, 10, 18, 16, 24, 30];
const AMRIT_GHATI = [42, 48, 54, 52, 38, 35, 54, 44, 56, 54, 44, 42, 45, 44, 38, 38, 34, 38, 44, 48, 44, 34, 34, 42, 40, 48, 54];

const CHOGHADIYA_OF: Record<PlanetId, ChoghadiyaName> = {
  sun: "Udveg",
  moon: "Amrit",
  mars: "Rog",
  mercury: "Labh",
  jupiter: "Shubh",
  venus: "Char",
  saturn: "Kaal",
  rahu: "Kaal",
  ketu: "Kaal",
};
const CHOGHADIYA_QUALITY: Record<ChoghadiyaName, ChoghadiyaSlot["quality"]> = {
  Amrit: "good",
  Labh: "good",
  Shubh: "good",
  Char: "neutral",
  Udveg: "bad",
  Rog: "bad",
  Kaal: "bad",
};

const iso = (ms: number) => new Date(ms).toISOString();
const win = (startMs: number, endMs: number): TimeWindow => ({ start: iso(startMs), end: iso(endMs) });

/** Most recent new moon at or before `at`, and the next one after it. */
export function newMoonsAround(at: Date): { prev: Date; next: Date } {
  const found = A.SearchMoonPhase(0, A.MakeTime(new Date(at.getTime() - 32 * 86400000)), 40);
  let prev = found!.date;
  for (;;) {
    const n = A.SearchMoonPhase(0, A.MakeTime(new Date(prev.getTime() + 86400000)), 40)!.date;
    if (n.getTime() > at.getTime()) return { prev, next: n };
    prev = n;
  }
}

/** Amanta lunar month for a moment, with Adhika detection (no sankranti between the two new moons). */
export function lunarMonthAt(at: Date, ayanamsha: Ayanamsha = "lahiri"): { month: number; adhika: boolean; newMoon: Date; nextNewMoon: Date } {
  const { prev, next } = newMoonsAround(at);
  const s1 = Math.floor(sidereal("sun", A.MakeTime(prev), ayanamsha) / 30);
  const s2 = Math.floor(sidereal("sun", A.MakeTime(next), ayanamsha) / 30);
  return { month: (s1 + 1) % 12, adhika: s1 === s2, newMoon: prev, nextNewMoon: next };
}

export function calendarFrame(p: Panchang, ayanamsha: Ayanamsha = "lahiri"): CalendarFrame {
  const ref = new Date(p.sunrise ?? `${p.date}T06:00:00Z`);
  const lm = lunarMonthAt(ref, ayanamsha);
  const gYear = Number(p.date.slice(0, 4));
  const gMonth = Number(p.date.slice(5, 7));
  // Vikram Samvat turns over at Chaitra Shukla Pratipada.
  const vs = lm.month >= 9 && gMonth <= 4 ? gYear + 56 : gYear + 57;
  const sunLon = sidereal("sun", A.MakeTime(ref), ayanamsha);
  return {
    amantaMonth: lm.month,
    purnimantaMonth: p.tithi.paksha === "krishna" ? (lm.month + 1) % 12 : lm.month,
    adhika: lm.adhika,
    vikramSamvat: vs,
    shakaSamvat: vs - 135,
    ritu: Math.floor(lm.month / 2),
    ayana: sunLon >= 270 || sunLon < 90 ? "uttarayana" : "dakshinayana",
    newMoon: lm.newMoon.toISOString(),
    nextNewMoon: lm.nextNewMoon.toISOString(),
  };
}

function nakshatraSpanAround(ref: Date, index: number, ayanamsha: Ayanamsha): { start: Date; end: Date } | null {
  const moon = (t: A.AstroTime) => sidereal("moon", t, ayanamsha);
  const startTarget = index * NAKSHATRA_SPAN;
  // Search forward from ~30 h earlier for the moment the Moon entered this nakshatra.
  const start = findCrossing(new Date(ref.getTime() - 30 * 3600000), moon, startTarget, 32);
  const end = findCrossing(ref, moon, ((index + 1) * NAKSHATRA_SPAN) % 360, 32);
  return start && end ? { start, end } : null;
}

export function dayDetails(date: string, latitude: number, longitude: number, timeZone: string, ayanamsha: Ayanamsha = "lahiri"): DayDetails {
  const p = computePanchang(date, latitude, longitude, timeZone, ayanamsha);
  const wd = p.vara.index;
  const rise = p.sunrise ? Date.parse(p.sunrise) : null;
  const set = p.sunset ? Date.parse(p.sunset) : null;
  const nextRise = set ? searchSunEvent("rise", new Date(set), latitude, longitude)?.getTime() ?? null : null;
  const prevSet = rise ? searchSunEvent("set", new Date(rise - 24 * 3600000), latitude, longitude)?.getTime() ?? null : null;

  const windows: DayDetails["windows"] = {
    rahuKaal: p.rahuKaal,
    abhijit: p.abhijit,
    yamaganda: null,
    gulikaKaal: null,
    brahmaMuhurta: null,
    durmuhurta: [],
    varjyam: [],
    amritKaal: [],
  };
  const choghadiya: DayDetails["choghadiya"] = { day: [], night: [] };
  const hora: HoraSlot[] = [];

  if (rise && set) {
    const dayLen = set - rise;
    const eighth = dayLen / 8;
    windows.yamaganda = win(rise + YAMAGANDA_SEG[wd]! * eighth, rise + (YAMAGANDA_SEG[wd]! + 1) * eighth);
    windows.gulikaKaal = win(rise + GULIKA_SEG[wd]! * eighth, rise + (GULIKA_SEG[wd]! + 1) * eighth);
    const dayMuhurta = dayLen / 15;
    for (const m of DURMUHURTA[wd]!.day) windows.durmuhurta.push(win(rise + (m - 1) * dayMuhurta, rise + m * dayMuhurta));
    if (nextRise) {
      const nightMuhurta = (nextRise - set) / 15;
      for (const m of DURMUHURTA[wd]!.night) windows.durmuhurta.push(win(set + (m - 1) * nightMuhurta, set + m * nightMuhurta));
    }
    if (prevSet) {
      const prevNightMuhurta = (rise - prevSet) / 15;
      windows.brahmaMuhurta = win(rise - 2 * prevNightMuhurta, rise - prevNightMuhurta);
    }

    // Choghadiya: 8 parts of the day starting with the weekday lord (step +5 in weekday order);
    // night starts with the lord five days on (step +4).
    for (let i = 0; i < 8; i++) {
      const lord = WEEKDAY_LORD[(wd + 5 * i) % 7]!;
      const name = CHOGHADIYA_OF[lord];
      choghadiya.day.push({ ...win(rise + i * eighth, rise + (i + 1) * eighth), name, lord, quality: CHOGHADIYA_QUALITY[name] });
    }
    // Hora: 12 day hours and 12 night hours, in descending Chaldean order from the weekday lord.
    for (let i = 0; i < 12; i++) {
      hora.push({ ...win(rise + (i * dayLen) / 12, rise + ((i + 1) * dayLen) / 12), lord: WEEKDAY_LORD[(wd + 5 * i) % 7]!, day: true });
    }
    if (nextRise) {
      const nightLen = nextRise - set;
      for (let i = 0; i < 8; i++) {
        const lord = WEEKDAY_LORD[(wd + 4 + 4 * i) % 7]!;
        const name = CHOGHADIYA_OF[lord];
        choghadiya.night.push({ ...win(set + (i * nightLen) / 8, set + ((i + 1) * nightLen) / 8), name, lord, quality: CHOGHADIYA_QUALITY[name] });
      }
      for (let i = 0; i < 12; i++) {
        hora.push({ ...win(set + (i * nightLen) / 12, set + ((i + 1) * nightLen) / 12), lord: WEEKDAY_LORD[(wd + 5 * (12 + i)) % 7]!, day: false });
      }
    }

    // Varjyam and Amrit Kaal for the nakshatra running at sunrise and the one after it,
    // kept when they fall inside this civil day (sunrise to next sunrise).
    const dayEnd = nextRise ?? rise + 86400000;
    const spans: Array<{ index: number; start: Date; end: Date }> = [];
    const first = nakshatraSpanAround(new Date(rise), p.nakshatra.index, ayanamsha);
    if (first) {
      spans.push({ index: p.nakshatra.index, ...first });
      const nextIdx = (p.nakshatra.index + 1) % 27;
      const second = nakshatraSpanAround(new Date(first.end.getTime() + 60000), nextIdx, ayanamsha);
      if (second) spans.push({ index: nextIdx, ...second });
    }
    for (const sp of spans) {
      const len = sp.end.getTime() - sp.start.getTime();
      const make = (ghati: number) => {
        const s = sp.start.getTime() + (ghati / 60) * len;
        return { s, e: s + (4 / 60) * len };
      };
      const v = make(TYAJYA_GHATI[sp.index]!);
      if (v.e > rise && v.s < dayEnd) windows.varjyam.push(win(v.s, v.e));
      const a = make(AMRIT_GHATI[sp.index]!);
      if (a.e > rise && a.s < dayEnd) windows.amritKaal.push(win(a.s, a.e));
    }
  }

  return {
    panchang: p,
    nextSunrise: nextRise ? iso(nextRise) : null,
    windows,
    choghadiya,
    hora,
    calendar: calendarFrame(p, ayanamsha),
  };
}
