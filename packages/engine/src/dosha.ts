import * as A from "astronomy-engine";
import { type Chart, houseFrom, planet } from "./chart";
import { type Ayanamsha, norm360, trueAyanamsha, tropicalLongitude } from "./astro";
import { SEVEN_GRAHAS } from "./constants";

export interface MangalDoshaResult {
  /** Houses counted for the dosha in this convention. */
  houses: number[];
  checks: Array<{ from: "lagna" | "moon" | "venus"; house: number; present: boolean }>;
  present: boolean;
  cancellations: string[];
  /** present && no cancellation */
  effective: boolean;
}

/**
 * Mangal (Kuja) dosha: Mars in the 1st, 2nd, 4th, 7th, 8th or 12th house.
 * Checked from the Lagna, the Moon and Venus, as is common in matching.
 * Some North Indian practice omits the 2nd house; that variant is configurable.
 */
export function mangalDosha(chart: Chart, opts: { includeSecondHouse?: boolean } = {}): MangalDoshaResult {
  const houses = opts.includeSecondHouse === false ? [1, 4, 7, 8, 12] : [1, 2, 4, 7, 8, 12];
  const mars = planet(chart, "mars");
  const refs: Array<["lagna" | "moon" | "venus", number | null]> = [
    ["lagna", chart.lagna ? chart.lagna.sign : null],
    ["moon", planet(chart, "moon").sign],
    ["venus", planet(chart, "venus").sign],
  ];
  const checks = refs
    .filter((r): r is ["lagna" | "moon" | "venus", number] => r[1] !== null)
    .map(([from, sign]) => {
      const house = houseFrom(sign, mars.sign);
      return { from, house, present: houses.includes(house) };
    });
  const present = checks.some((c) => c.present);
  const cancellations: string[] = [];
  if (present) {
    if (mars.sign === 0 || mars.sign === 7) cancellations.push("Mars is in its own sign (Aries or Scorpio).");
    if (mars.sign === 9) cancellations.push("Mars is exalted in Capricorn.");
  }
  return { houses, checks, present, cancellations, effective: present && cancellations.length === 0 };
}

export interface KaalSarpResult {
  present: boolean;
  direction: "rahu-to-ketu" | "ketu-to-rahu" | null;
}

/**
 * All seven grahas on one side of the Rahu–Ketu axis.
 * Not described in BPHS or other classical texts; a later, popular concept.
 */
export function kaalSarp(chart: Chart): KaalSarpResult {
  const rahu = planet(chart, "rahu").longitude;
  const offsets = SEVEN_GRAHAS.map((id) => norm360(planet(chart, id).longitude - rahu));
  if (offsets.every((o) => o < 180)) return { present: true, direction: "rahu-to-ketu" };
  if (offsets.every((o) => o > 180)) return { present: true, direction: "ketu-to-rahu" };
  return { present: false, direction: null };
}

export interface SaturnPhase {
  kind: "sade-sati" | "kantaka" | "ashtama";
  start: string;
  end: string;
  /** For sade sati: sub-phases by sign (12th, 1st, 2nd from the Moon). */
  phases?: Array<{ house: 12 | 1 | 2; start: string; end: string }>;
}

function saturnSiderealSign(date: Date, ayanamsha: Ayanamsha): number {
  const t = A.MakeTime(date);
  return Math.floor(norm360(tropicalLongitude("saturn", t) - trueAyanamsha(t, ayanamsha)) / 30);
}

/** Saturn's sidereal sign intervals between two dates (handles retrograde re-entries). */
export function saturnSignIntervals(from: Date, to: Date, ayanamsha: Ayanamsha): Array<{ sign: number; start: Date; end: Date }> {
  const step = 3 * 86400000;
  const out: Array<{ sign: number; start: Date; end: Date }> = [];
  let t = from.getTime();
  let sign = saturnSiderealSign(from, ayanamsha);
  let start = t;
  while (t < to.getTime()) {
    const next = t + step;
    const s = saturnSiderealSign(new Date(next), ayanamsha);
    if (s !== sign) {
      // bisect to ~1 hour
      let lo = t;
      let hi = next;
      while (hi - lo > 3600000) {
        const mid = (lo + hi) / 2;
        if (saturnSiderealSign(new Date(mid), ayanamsha) === sign) lo = mid;
        else hi = mid;
      }
      out.push({ sign, start: new Date(start), end: new Date(hi) });
      sign = s;
      start = hi;
    }
    t = next;
  }
  out.push({ sign, start: new Date(start), end: to });
  return out;
}

/**
 * Saturn's transits relative to the natal Moon sign: Sade Sati (12th, 1st, 2nd),
 * Kantaka/Ardhashtama (4th) and Ashtama (8th). Intervals interrupted by brief
 * retrograde exits are merged, the way most almanacs report them.
 */
export function saturnPhases(moonSign: number, from: Date, to: Date, ayanamsha: Ayanamsha): SaturnPhase[] {
  const intervals = saturnSignIntervals(from, to, ayanamsha);
  const h = (sign: number) => houseFrom(moonSign, sign);
  const MERGE_GAP = 400 * 86400000;
  const collect = (houses: number[]) => {
    const spans: Array<{ start: Date; end: Date; parts: Array<{ house: number; start: Date; end: Date }> }> = [];
    for (const iv of intervals) {
      if (!houses.includes(h(iv.sign))) continue;
      const last = spans[spans.length - 1];
      if (last && iv.start.getTime() - last.end.getTime() < MERGE_GAP) {
        last.end = iv.end;
        last.parts.push({ house: h(iv.sign), start: iv.start, end: iv.end });
      } else {
        spans.push({ start: iv.start, end: iv.end, parts: [{ house: h(iv.sign), start: iv.start, end: iv.end }] });
      }
    }
    return spans;
  };
  const out: SaturnPhase[] = [];
  for (const s of collect([12, 1, 2])) {
    // Merge consecutive parts of the same house (retrograde back-and-forth).
    const phases: Array<{ house: 12 | 1 | 2; start: string; end: string }> = [];
    for (const p of s.parts) {
      const last = phases[phases.length - 1];
      if (last && last.house === p.house) last.end = p.end.toISOString();
      else phases.push({ house: p.house as 12 | 1 | 2, start: p.start.toISOString(), end: p.end.toISOString() });
    }
    out.push({ kind: "sade-sati", start: s.start.toISOString(), end: s.end.toISOString(), phases });
  }
  for (const s of collect([4])) out.push({ kind: "kantaka", start: s.start.toISOString(), end: s.end.toISOString() });
  for (const s of collect([8])) out.push({ kind: "ashtama", start: s.start.toISOString(), end: s.end.toISOString() });
  return out.sort((a, b) => a.start.localeCompare(b.start));
}
