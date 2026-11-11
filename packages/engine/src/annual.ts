/**
 * Varshaphal (Tajika annual chart): the solar return in the sidereal zodiac,
 * Muntha, and Mudda (compressed Vimshottari) dasha for the year.
 */
import * as A from "astronomy-engine";
import { type Chart, type BirthDetails, computeChart, planet } from "./chart";
import { DASHA_YEARS, NAKSHATRA_SPAN, type PlanetId, SIGNS } from "./constants";
import { sidereal } from "./panchang";
import { zoneOffsetMinutes } from "./time";

export interface MuddaPeriod {
  lord: PlanetId;
  start: string;
  end: string;
}

export interface Varshaphal {
  /** Completed years at this return (0 = the birth year itself). */
  age: number;
  /** Moment the Sun returns to its natal sidereal longitude. */
  returnUtc: string;
  chart: Chart;
  /** Muntha progresses one sign a year from the natal Lagna. */
  muntha: { sign: number; lord: PlanetId; house: number };
  yearLagnaLord: PlanetId;
  mudda: MuddaPeriod[];
}

/** Mudda dasha runs in this order (Vimshottari order starting from the Sun). */
const MUDDA_ORDER: PlanetId[] = ["sun", "moon", "mars", "rahu", "jupiter", "saturn", "mercury", "ketu", "venus"];

const norm180 = (x: number) => ((((x + 180) % 360) + 360) % 360) - 180;

/** Solar return: when the Sun's sidereal longitude equals `target`, searched near `guess`. */
export function solarReturn(target: number, guess: Date, ayanamsha: Chart["config"]["ayanamsha"]): Date {
  let t0 = guess.getTime() - 3 * 86400000;
  let f0 = norm180(sidereal("sun", A.MakeTime(new Date(t0)), ayanamsha) - target);
  let t1 = guess.getTime() + 3 * 86400000;
  let f1 = norm180(sidereal("sun", A.MakeTime(new Date(t1)), ayanamsha) - target);
  for (let i = 0; i < 30 && Math.abs(t1 - t0) > 500; i++) {
    const t2 = t1 - (f1 * (t1 - t0)) / (f1 - f0);
    t0 = t1;
    f0 = f1;
    t1 = t2;
    f1 = norm180(sidereal("sun", A.MakeTime(new Date(t1)), ayanamsha) - target);
  }
  return new Date(t1);
}

/**
 * Annual chart for the year of life that begins in `year` (Gregorian), cast for
 * the birthplace unless another place is given (many astrologers use the current residence).
 */
export function varshaphal(natal: Chart, year: number, place?: Pick<BirthDetails, "latitude" | "longitude" | "timeZone" | "placeName">): Varshaphal {
  const birthYear = Number(natal.birth.date.slice(0, 4));
  const age = year - birthYear;
  const sunLon = planet(natal, "sun").longitude;
  const natalUtc = new Date(natal.utc);
  const guess = new Date(natalUtc.getTime() + age * 365.2564 * 86400000);
  const ret = solarReturn(sunLon, guess, natal.config.ayanamsha);
  const where = place ?? natal.birth;
  const offset = zoneOffsetMinutes(where.timeZone, ret.getTime());
  const local = new Date(ret.getTime() + offset * 60000);
  const pad = (n: number) => String(n).padStart(2, "0");
  const chart = computeChart(
    {
      date: `${local.getUTCFullYear()}-${pad(local.getUTCMonth() + 1)}-${pad(local.getUTCDate())}`,
      time: `${pad(local.getUTCHours())}:${pad(local.getUTCMinutes())}:${pad(local.getUTCSeconds())}`,
      timeAccuracy: natal.lagna ? "exact" : "unknown",
      latitude: where.latitude,
      longitude: where.longitude,
      timeZone: where.timeZone,
      placeName: where.placeName,
      utcOffsetOverrideMinutes: offset,
    },
    natal.config,
    ret,
  );

  const natalRef = natal.lagna?.sign ?? planet(natal, "moon").sign;
  const munthaSign = (natalRef + age) % 12;
  const yearRef = chart.lagna?.sign ?? planet(chart, "moon").sign;

  // Mudda dasha: (birth nakshatra number + completed years − 2) mod 9 picks the first lord;
  // the nine periods share 360 days in Vimshottari proportions.
  const nak = Math.floor(planet(natal, "moon").longitude / NAKSHATRA_SPAN) + 1;
  const first = (((nak + age - 2) % 9) + 9) % 9; // 1 = Sun … 0 = Venus
  const startIndex = (first + 8) % 9;
  const yearMs = 360 * 86400000;
  const mudda: MuddaPeriod[] = [];
  let cursor = ret.getTime();
  for (let i = 0; i < 9; i++) {
    const lord = MUDDA_ORDER[(startIndex + i) % 9]!;
    const len = (yearMs * DASHA_YEARS[lord]) / 120;
    mudda.push({ lord, start: new Date(cursor).toISOString(), end: new Date(cursor + len).toISOString() });
    cursor += len;
  }

  return {
    age,
    returnUtc: ret.toISOString(),
    chart,
    muntha: { sign: munthaSign, lord: SIGNS[munthaSign]!.lord, house: ((munthaSign - yearRef + 12) % 12) + 1 },
    yearLagnaLord: SIGNS[yearRef]!.lord,
    mudda,
  };
}
