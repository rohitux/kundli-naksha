/**
 * Panchang for a place and civil date: the five limbs (tithi, vara, nakshatra,
 * yoga, karana) evaluated at local sunrise, as in traditional almanacs, plus
 * end times and the commonly listed daily windows.
 */
import * as A from "astronomy-engine";
import { type Ayanamsha, norm360, searchSunEvent, searchMoonEvent, trueAyanamsha, tropicalLongitude } from "./astro";
import {
  MOVABLE_KARANAS,
  NAKSHATRAS,
  NAKSHATRA_SPAN,
  TITHI_NAMES,
  WEEKDAYS,
  YOGA_NAMES,
} from "./constants";
import { localToUtc, zoneOffsetMinutes } from "./time";

export interface Limb {
  index: number;
  name: string;
  /** When this limb ends (UTC ISO), if found within ~2 days. */
  endsAt: string | null;
}

export interface Tithi extends Limb {
  paksha: "shukla" | "krishna";
  /** 1–15 within the paksha. */
  number: number;
}

export interface Panchang {
  date: string; // local YYYY-MM-DD
  timeZone: string;
  latitude: number;
  longitude: number;
  sunrise: string | null;
  sunset: string | null;
  moonrise: string | null;
  moonset: string | null;
  vara: { index: number; name: string; sa: string };
  tithi: Tithi;
  nakshatra: Limb & { pada: number; lord: string };
  yoga: Limb;
  karana: Limb;
  moonSign: number;
  sunSign: number;
  rahuKaal: { start: string; end: string } | null;
  abhijit: { start: string; end: string } | null;
  /** Special days derived from the tithi at sunrise. */
  observances: Array<"ekadashi" | "purnima" | "amavasya" | "chaturthi" | "pradosh">;
}

export function sidereal(body: "sun" | "moon", t: A.AstroTime, ay: Ayanamsha) {
  return norm360(tropicalLongitude(body, t) - trueAyanamsha(t, ay));
}

/** Moon − Sun elongation, 0–360 (ayanamsha cancels out). */
export function elongation(t: A.AstroTime): number {
  return norm360(tropicalLongitude("moon", t) - tropicalLongitude("sun", t));
}

/** Find when `f` (monotonically increasing, wrapping at 360) next crosses `target`. */
export function findCrossing(start: Date, f: (t: A.AstroTime) => number, target: number, maxHours = 60): Date | null {
  const dist = (t: Date) => norm360(target - f(A.MakeTime(t)));
  let lo = start.getTime();
  let d0 = dist(start);
  const stepMs = 3600000;
  for (let h = 1; h <= maxHours; h++) {
    const hi = start.getTime() + h * stepMs;
    const d1 = dist(new Date(hi));
    if (d1 > d0 + 180) {
      // wrapped: crossing between lo and hi
      let a = lo;
      let b = hi;
      while (b - a > 30000) {
        const m = (a + b) / 2;
        if (dist(new Date(m)) > 180) b = m;
        else a = m;
      }
      return new Date(b);
    }
    lo = hi;
    d0 = d1;
  }
  return null;
}

function localDateParts(date: string) {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  return { year: y, month: m, day: d };
}

export function computePanchang(
  date: string,
  latitude: number,
  longitude: number,
  timeZone: string,
  ayanamsha: Ayanamsha = "lahiri",
): Panchang {
  const { year, month, day } = localDateParts(date);
  const midnight = localToUtc({ year, month, day, hour: 0, minute: 0, second: 0 }, timeZone).utc;
  const sunrise = searchSunEvent("rise", midnight, latitude, longitude);
  const sunset = sunrise ? searchSunEvent("set", sunrise, latitude, longitude) : null;
  const moonrise = searchMoonEvent("rise", midnight, latitude, longitude);
  const moonset = searchMoonEvent("set", midnight, latitude, longitude);
  const ref = sunrise ?? new Date(midnight.getTime() + 6 * 3600000);
  const t = A.MakeTime(ref);

  // Vara: weekday of the local date at sunrise
  const offset = zoneOffsetMinutes(timeZone, ref.getTime());
  const localRef = new Date(ref.getTime() + offset * 60000);
  const w = WEEKDAYS[localRef.getUTCDay()]!;

  // Tithi
  const elong = elongation(t);
  const tithiIndex = Math.floor(elong / 12); // 0–29
  const tithiEnd = findCrossing(ref, elongation, ((tithiIndex + 1) * 12) % 360);
  const paksha = tithiIndex < 15 ? "shukla" : "krishna";
  const number = (tithiIndex % 15) + 1;
  const tithiName = number === 15 ? (paksha === "shukla" ? "Purnima" : "Amavasya") : TITHI_NAMES[number - 1]!;

  // Nakshatra
  const moonSid = sidereal("moon", t, ayanamsha);
  const nakIndex = Math.min(26, Math.floor(moonSid / NAKSHATRA_SPAN));
  const pada = Math.floor((moonSid - nakIndex * NAKSHATRA_SPAN) / (NAKSHATRA_SPAN / 4)) + 1;
  const nakEnd = findCrossing(ref, (tt) => sidereal("moon", tt, ayanamsha), ((nakIndex + 1) * NAKSHATRA_SPAN) % 360);

  // Yoga
  const sunSid = sidereal("sun", t, ayanamsha);
  const yogaF = (tt: A.AstroTime) => norm360(sidereal("sun", tt, ayanamsha) + sidereal("moon", tt, ayanamsha));
  const yogaIndex = Math.min(26, Math.floor(yogaF(t) / NAKSHATRA_SPAN));
  const yogaEnd = findCrossing(ref, yogaF, ((yogaIndex + 1) * NAKSHATRA_SPAN) % 360);

  // Karana: 60 half-tithis per lunar month
  const k = Math.floor(elong / 6); // 0–59
  const karanaName = k === 0 ? "Kimstughna" : k === 57 ? "Shakuni" : k === 58 ? "Chatushpada" : k === 59 ? "Naga" : MOVABLE_KARANAS[(k - 1) % 7]!;
  const karanaEnd = findCrossing(ref, elongation, ((k + 1) * 6) % 360);

  // Rahu Kaal: daytime in 8 parts; segment by weekday (Sun 8th, Mon 2nd, Tue 7th, Wed 5th, Thu 6th, Fri 4th, Sat 3rd)
  let rahuKaal: Panchang["rahuKaal"] = null;
  let abhijit: Panchang["abhijit"] = null;
  if (sunrise && sunset) {
    const len = sunset.getTime() - sunrise.getTime();
    const seg = [7, 1, 6, 4, 5, 3, 2][localRef.getUTCDay()]!;
    rahuKaal = {
      start: new Date(sunrise.getTime() + (seg * len) / 8).toISOString(),
      end: new Date(sunrise.getTime() + ((seg + 1) * len) / 8).toISOString(),
    };
    // Abhijit: the 8th of 15 daytime muhurtas
    abhijit = {
      start: new Date(sunrise.getTime() + (7 * len) / 15).toISOString(),
      end: new Date(sunrise.getTime() + (8 * len) / 15).toISOString(),
    };
  }

  const observances: Panchang["observances"] = [];
  if (number === 11) observances.push("ekadashi");
  if (tithiIndex === 14) observances.push("purnima");
  if (tithiIndex === 29) observances.push("amavasya");
  if (number === 4) observances.push("chaturthi");
  if (number === 13) observances.push("pradosh");

  return {
    date,
    timeZone,
    latitude,
    longitude,
    sunrise: sunrise?.toISOString() ?? null,
    sunset: sunset?.toISOString() ?? null,
    moonrise: moonrise?.toISOString() ?? null,
    moonset: moonset?.toISOString() ?? null,
    vara: { index: localRef.getUTCDay(), name: w.en, sa: w.sa },
    tithi: { index: tithiIndex, name: tithiName, paksha, number, endsAt: tithiEnd?.toISOString() ?? null },
    nakshatra: {
      index: nakIndex,
      name: NAKSHATRAS[nakIndex]!.sa,
      pada,
      lord: NAKSHATRAS[nakIndex]!.lord,
      endsAt: nakEnd?.toISOString() ?? null,
    },
    yoga: { index: yogaIndex, name: YOGA_NAMES[yogaIndex]!, endsAt: yogaEnd?.toISOString() ?? null },
    karana: { index: k, name: karanaName, endsAt: karanaEnd?.toISOString() ?? null },
    moonSign: Math.floor(moonSid / 30),
    sunSign: Math.floor(sunSid / 30),
    rahuKaal,
    abhijit,
    observances,
  };
}
