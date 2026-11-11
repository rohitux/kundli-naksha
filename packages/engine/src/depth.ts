/**
 * Deeper natal techniques: Ashtakavarga (BPHS), Yogini dasha, Jaimini chara
 * karakas and arudha padas, Gulika / Mandi and Bhrigu Bindu.
 *
 * Tables are from Brihat Parashara Hora Shastra as commonly published; each
 * table and convention is listed in docs/04-calculation-methodology.md.
 */
import { norm360, searchSunEvent, siderealAscendant } from "./astro";
import { type Chart, planet, pointFromLongitude, type Point } from "./chart";
import { NAKSHATRA_SPAN, type PlanetId, SIGNS } from "./constants";
import { vargaSign } from "./varga";

export type SevenPlanet = "sun" | "moon" | "mars" | "mercury" | "jupiter" | "venus" | "saturn";
export const SEVEN: readonly SevenPlanet[] = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn"];

/* ------------------------------------------------------------------ */
/* Ashtakavarga                                                        */
/* ------------------------------------------------------------------ */

type Contributor = SevenPlanet | "lagna";
/** For each planet's own Ashtakavarga: the houses, counted from each contributor, that receive a bindu. */
const BAV_TABLE: Record<SevenPlanet, Record<Contributor, number[]>> = {
  sun: {
    sun: [1, 2, 4, 7, 8, 9, 10, 11],
    moon: [3, 6, 10, 11],
    mars: [1, 2, 4, 7, 8, 9, 10, 11],
    mercury: [3, 5, 6, 9, 10, 11, 12],
    jupiter: [5, 6, 9, 11],
    venus: [6, 7, 12],
    saturn: [1, 2, 4, 7, 8, 9, 10, 11],
    lagna: [3, 4, 6, 10, 11, 12],
  },
  moon: {
    sun: [3, 6, 7, 8, 10, 11],
    moon: [1, 3, 6, 7, 10, 11],
    mars: [2, 3, 5, 6, 9, 10, 11],
    mercury: [1, 3, 4, 5, 7, 8, 10, 11],
    jupiter: [1, 4, 7, 8, 10, 11, 12],
    venus: [3, 4, 5, 7, 9, 10, 11],
    saturn: [3, 5, 6, 11],
    lagna: [3, 6, 10, 11],
  },
  mars: {
    sun: [3, 5, 6, 10, 11],
    moon: [3, 6, 11],
    mars: [1, 2, 4, 7, 8, 10, 11],
    mercury: [3, 5, 6, 11],
    jupiter: [6, 10, 11, 12],
    venus: [6, 8, 11, 12],
    saturn: [1, 4, 7, 8, 9, 10, 11],
    lagna: [1, 3, 6, 10, 11],
  },
  mercury: {
    sun: [5, 6, 9, 11, 12],
    moon: [2, 4, 6, 8, 10, 11],
    mars: [1, 2, 4, 7, 8, 9, 10, 11],
    mercury: [1, 3, 5, 6, 9, 10, 11, 12],
    jupiter: [6, 8, 11, 12],
    venus: [1, 2, 3, 4, 5, 8, 9, 11],
    saturn: [1, 2, 4, 7, 8, 9, 10, 11],
    lagna: [1, 2, 4, 6, 8, 10, 11],
  },
  jupiter: {
    sun: [1, 2, 3, 4, 7, 8, 9, 10, 11],
    moon: [2, 5, 7, 9, 11],
    mars: [1, 2, 4, 7, 8, 10, 11],
    mercury: [1, 2, 4, 5, 6, 9, 10, 11],
    jupiter: [1, 2, 3, 4, 7, 8, 10, 11],
    venus: [2, 5, 6, 9, 10, 11],
    saturn: [3, 5, 6, 12],
    lagna: [1, 2, 4, 5, 6, 7, 9, 10, 11],
  },
  venus: {
    sun: [8, 11, 12],
    moon: [1, 2, 3, 4, 5, 8, 9, 11, 12],
    mars: [3, 5, 6, 9, 11, 12],
    mercury: [3, 5, 6, 9, 11],
    jupiter: [5, 8, 9, 10, 11],
    venus: [1, 2, 3, 4, 5, 8, 9, 10, 11],
    saturn: [3, 4, 5, 8, 9, 10, 11],
    lagna: [1, 2, 3, 4, 5, 8, 9, 11],
  },
  saturn: {
    sun: [1, 2, 4, 7, 8, 10, 11],
    moon: [3, 6, 11],
    mars: [3, 5, 6, 10, 11, 12],
    mercury: [6, 8, 9, 10, 11, 12],
    jupiter: [5, 6, 11, 12],
    venus: [6, 11, 12],
    saturn: [3, 5, 6, 11],
    lagna: [1, 3, 4, 6, 10, 11],
  },
};

export interface Ashtakavarga {
  /** Bhinnashtakavarga: bindus (0–8) per sign (index 0 = Aries) for each planet. */
  bav: Record<SevenPlanet, number[]>;
  /** Sarvashtakavarga per sign; sums to 337. */
  sav: number[];
  /** SAV by house from the reference point (Lagna, or Moon when the birth time is unknown). */
  savByHouse: number[];
  total: number;
  /** True when Lagna is unknown and the Moon stands in for it. */
  approximate: boolean;
}

export function ashtakavarga(chart: Chart): Ashtakavarga {
  const signOf: Record<Contributor, number> = {
    sun: planet(chart, "sun").sign,
    moon: planet(chart, "moon").sign,
    mars: planet(chart, "mars").sign,
    mercury: planet(chart, "mercury").sign,
    jupiter: planet(chart, "jupiter").sign,
    venus: planet(chart, "venus").sign,
    saturn: planet(chart, "saturn").sign,
    lagna: chart.lagna?.sign ?? planet(chart, "moon").sign,
  };
  const bav = {} as Record<SevenPlanet, number[]>;
  for (const p of SEVEN) {
    const row = new Array<number>(12).fill(0);
    for (const [from, houses] of Object.entries(BAV_TABLE[p]) as Array<[Contributor, number[]]>) {
      for (const h of houses) row[(signOf[from] + h - 1) % 12]! += 1;
    }
    bav[p] = row;
  }
  const sav = Array.from({ length: 12 }, (_, s) => SEVEN.reduce((sum, p) => sum + bav[p][s]!, 0));
  const ref = signOf.lagna;
  return {
    bav,
    sav,
    savByHouse: Array.from({ length: 12 }, (_, i) => sav[(ref + i) % 12]!),
    total: sav.reduce((a, b) => a + b, 0),
    approximate: chart.lagna === null,
  };
}

/* ------------------------------------------------------------------ */
/* Yogini dasha                                                        */
/* ------------------------------------------------------------------ */

export type YoginiName = "Mangala" | "Pingala" | "Dhanya" | "Bhramari" | "Bhadrika" | "Ulka" | "Siddha" | "Sankata";
export const YOGINIS: ReadonlyArray<{ name: YoginiName; hi: string; lord: PlanetId; years: number }> = [
  { name: "Mangala", hi: "मंगला", lord: "moon", years: 1 },
  { name: "Pingala", hi: "पिंगला", lord: "sun", years: 2 },
  { name: "Dhanya", hi: "धान्या", lord: "jupiter", years: 3 },
  { name: "Bhramari", hi: "भ्रामरी", lord: "mars", years: 4 },
  { name: "Bhadrika", hi: "भद्रिका", lord: "mercury", years: 5 },
  { name: "Ulka", hi: "उल्का", lord: "saturn", years: 6 },
  { name: "Siddha", hi: "सिद्धा", lord: "venus", years: 7 },
  { name: "Sankata", hi: "संकटा", lord: "rahu", years: 8 },
];

export interface YoginiPeriod {
  yogini: YoginiName;
  lord: PlanetId;
  level: 1 | 2;
  start: string;
  end: string;
  children?: YoginiPeriod[];
}

/** Yogini dasha (36-year cycle) from the Moon's longitude, with antardashas, for 108 years. */
export function yoginiDasha(moonLongitude: number, birthUtc: Date, yearDays = 365.25): { startIndex: number; balanceYears: number; periods: YoginiPeriod[] } {
  const lon = norm360(moonLongitude);
  const nak = Math.min(26, Math.floor(lon / NAKSHATRA_SPAN));
  const elapsed = (lon - nak * NAKSHATRA_SPAN) / NAKSHATRA_SPAN;
  // (nakshatra number + 3) mod 8, where 1 = Mangala and 0 = Sankata.
  const startIndex = ((nak + 1 + 3) % 8 + 7) % 8;
  const yearMs = yearDays * 86400000;
  let cursor = birthUtc.getTime() - elapsed * YOGINIS[startIndex]!.years * yearMs;
  const horizon = birthUtc.getTime() + 108 * yearMs;
  const periods: YoginiPeriod[] = [];
  for (let i = 0; cursor < horizon; i++) {
    const y = YOGINIS[(startIndex + i) % 8]!;
    const len = y.years * yearMs;
    const children: YoginiPeriod[] = [];
    let c = cursor;
    for (let j = 0; j < 8; j++) {
      const sub = YOGINIS[(startIndex + i + j) % 8]!;
      const subLen = (len * sub.years) / 36;
      children.push({ yogini: sub.name, lord: sub.lord, level: 2, start: new Date(c).toISOString(), end: new Date(c + subLen).toISOString() });
      c += subLen;
    }
    periods.push({ yogini: y.name, lord: y.lord, level: 1, start: new Date(cursor).toISOString(), end: new Date(cursor + len).toISOString(), children });
    cursor += len;
  }
  return { startIndex, balanceYears: (1 - elapsed) * YOGINIS[startIndex]!.years, periods };
}

/* ------------------------------------------------------------------ */
/* Jaimini                                                             */
/* ------------------------------------------------------------------ */

export type KarakaCode = "AK" | "AmK" | "BK" | "MK" | "PiK" | "PK" | "GK" | "DK";
export const KARAKA_INFO: Record<KarakaCode, { name: string; hi: string; signifies: string }> = {
  AK: { name: "Atmakaraka", hi: "आत्मकारक", signifies: "the self, the soul's main lesson" },
  AmK: { name: "Amatyakaraka", hi: "अमात्यकारक", signifies: "career, advisers, the means of the self" },
  BK: { name: "Bhratrikaraka", hi: "भ्रातृकारक", signifies: "siblings, courage, teachers" },
  MK: { name: "Matrikaraka", hi: "मातृकारक", signifies: "mother, home, education" },
  PiK: { name: "Pitrikaraka", hi: "पितृकारक", signifies: "father" },
  PK: { name: "Putrakaraka", hi: "पुत्रकारक", signifies: "children, creativity, followers" },
  GK: { name: "Gnatikaraka", hi: "ज्ञातिकारक", signifies: "rivals, obstacles, illness, relatives" },
  DK: { name: "Darakaraka", hi: "दारकारक", signifies: "spouse and partnerships" },
};

export interface Jaimini {
  scheme: 7 | 8;
  karakas: Array<{ code: KarakaCode; planet: PlanetId; degree: number }>;
  /** Navamsa sign of the Atmakaraka. */
  karakamsha: number;
  /** Arudha pada sign for each house (index 0 = A1 / Arudha Lagna … 11 = A12 / Upapada). */
  arudhas: number[];
  approximate: boolean;
}

/**
 * Chara karakas by degree within the sign (highest first). The 7-karaka scheme
 * excludes Rahu; the 8-karaka scheme adds Rahu, counted as 30° minus its degree.
 */
export function jaimini(chart: Chart, scheme: 7 | 8 = 7): Jaimini {
  const pool: Array<{ id: PlanetId; deg: number }> = SEVEN.map((id) => ({ id, deg: planet(chart, id).degreeInSign }));
  if (scheme === 8) pool.push({ id: "rahu", deg: 30 - planet(chart, "rahu").degreeInSign });
  pool.sort((a, b) => b.deg - a.deg);
  const codes: KarakaCode[] = scheme === 8 ? ["AK", "AmK", "BK", "MK", "PiK", "PK", "GK", "DK"] : ["AK", "AmK", "BK", "MK", "PK", "GK", "DK"];
  const karakas = codes.map((code, i) => ({ code, planet: pool[i]!.id, degree: pool[i]!.deg }));
  const ak = planet(chart, karakas[0]!.planet);

  const ref = chart.lagna?.sign ?? planet(chart, "moon").sign;
  const arudhas = Array.from({ length: 12 }, (_, h) => {
    const s = (ref + h) % 12;
    const lord = SIGNS[s]!.lord;
    const ls = planet(chart, lord).sign;
    const d = (ls - s + 12) % 12;
    let pada = (ls + d) % 12;
    // A pada may not fall in the house itself or its 7th; then take the 10th from there.
    if (pada === s || pada === (s + 6) % 12) pada = (pada + 9) % 12;
    return pada;
  });

  return { scheme, karakas, karakamsha: vargaSign(9, ak.longitude), arudhas, approximate: chart.lagna === null };
}

/* ------------------------------------------------------------------ */
/* Gulika, Mandi, Bhrigu Bindu                                         */
/* ------------------------------------------------------------------ */

const WEEKDAY_LORD: PlanetId[] = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn"];

export interface Upagrahas {
  /** Ascendant at the start of Saturn's portion of the day or night. */
  gulika: Point | null;
  /** Ascendant at the middle of Saturn's portion. */
  mandi: Point | null;
  /** Midpoint of the Moon and Rahu (the shorter arc from Rahu to the Moon). */
  bhriguBindu: Point;
}

export function upagrahas(chart: Chart): Upagrahas {
  const moon = planet(chart, "moon").longitude;
  const rahu = planet(chart, "rahu").longitude;
  const bhriguBindu = pointFromLongitude(rahu + norm360(moon - rahu) / 2);
  if (!chart.lagna) return { gulika: null, mandi: null, bhriguBindu };

  const { latitude, longitude } = chart.birth;
  const birth = new Date(chart.utc);
  // Sunrise that began the Vedic day of birth, and the sunset and sunrise around it.
  let rise = searchSunEvent("rise", new Date(birth.getTime() - 86400000), latitude, longitude);
  if (rise && rise.getTime() > birth.getTime()) rise = searchSunEvent("rise", new Date(birth.getTime() - 2 * 86400000), latitude, longitude);
  if (!rise) return { gulika: null, mandi: null, bhriguBindu };
  let next = searchSunEvent("rise", new Date(rise.getTime() + 60000), latitude, longitude);
  while (next && next.getTime() <= birth.getTime()) {
    rise = next;
    next = searchSunEvent("rise", new Date(rise.getTime() + 60000), latitude, longitude);
  }
  const set = searchSunEvent("set", rise, latitude, longitude);
  if (!set || !next) return { gulika: null, mandi: null, bhriguBindu };

  // Weekday of the Vedic day (it starts at sunrise), in local time at the birthplace.
  const local = new Date(rise.getTime() + chart.offsetMinutes * 60000 + 3 * 3600000);
  const wd = local.getUTCDay();
  const isDay = birth.getTime() < set.getTime();
  const start = isDay ? rise.getTime() : set.getTime();
  const span = ((isDay ? set.getTime() : next.getTime()) - start) / 8;
  const first = isDay ? wd : (wd + 4) % 7;
  let seg = 0;
  while (WEEKDAY_LORD[(first + seg) % 7] !== "saturn") seg++;
  const ascAt = (ms: number) => pointFromLongitude(siderealAscendant(new Date(ms), latitude, longitude, chart.config.ayanamsha));
  return { gulika: ascAt(start + seg * span), mandi: ascAt(start + (seg + 0.5) * span), bhriguBindu };
}

