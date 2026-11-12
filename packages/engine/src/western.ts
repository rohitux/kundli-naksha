/**
 * Western (tropical) astrology and other world systems built on the same
 * astronomy: tropical positions with the outer planets, Placidus houses,
 * aspects, planetary returns, retrograde stations, Moon phases, the Chinese
 * New Year date and Human Design gates. Positions come from Astronomy Engine
 * (about ±1 arcminute), the same source as the Vedic engine.
 */
import * as A from "astronomy-engine";
import { ascendantAndMc, centuriesTT, nodeLongitude, norm360 } from "./astro";

const RAD = Math.PI / 180;
const DAY = 86400000;

export type WesternBody = "sun" | "moon" | "mercury" | "venus" | "mars" | "jupiter" | "saturn" | "uranus" | "neptune" | "pluto" | "node" | "lilith";
export const WESTERN_BODIES: WesternBody[] = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto", "node", "lilith"];
export const PERSONAL_BODIES: WesternBody[] = ["sun", "moon", "mercury", "venus", "mars"];

const AE: Partial<Record<WesternBody, A.Body>> = {
  sun: A.Body.Sun,
  moon: A.Body.Moon,
  mercury: A.Body.Mercury,
  venus: A.Body.Venus,
  mars: A.Body.Mars,
  jupiter: A.Body.Jupiter,
  saturn: A.Body.Saturn,
  uranus: A.Body.Uranus,
  neptune: A.Body.Neptune,
  pluto: A.Body.Pluto,
};

/** Mean Black Moon Lilith: the mean lunar apogee (Meeus, ch. 50, mean perigee + 180°). */
function lilithLongitude(t: A.AstroTime): number {
  const T = centuriesTT(t);
  return norm360(83.3532465 + 4069.0137287 * T - 0.01032 * T ** 2 - T ** 3 / 80053 + T ** 4 / 18999000 + 180);
}

/** Apparent geocentric tropical longitude, degrees. The node is the true node. */
export function westernLongitude(body: WesternBody, utc: Date): number {
  const t = A.MakeTime(utc);
  if (body === "node") return nodeLongitude(t, "true");
  if (body === "lilith") return lilithLongitude(t);
  return norm360(A.Ecliptic(A.GeoVector(AE[body]!, t, true)).elon);
}

/** Degrees per day; negative means retrograde. */
export function westernSpeed(body: WesternBody, utc: Date): number {
  const a = westernLongitude(body, new Date(utc.getTime() - DAY / 2));
  const b = westernLongitude(body, new Date(utc.getTime() + DAY / 2));
  let d = norm360(b - a);
  if (d > 180) d -= 360;
  return d;
}

export interface WesternPoint {
  id: WesternBody;
  longitude: number;
  sign: number;
  degree: number;
  speed: number;
  retrograde: boolean;
  /** 1–12 (Placidus), or null when the birth time is unknown. */
  house: number | null;
}

/** Placidus cusps from RAMC, obliquity and latitude; null where Placidus is undefined (polar latitudes). */
export function placidusCusps(ramc: number, eps: number, lat: number, asc: number, mc: number): number[] | null {
  const tanPhi = Math.tan(lat * RAD);
  const lonFromRa = (ra: number) => norm360(Math.atan2(Math.sin(ra * RAD), Math.cos(ra * RAD) * Math.cos(eps * RAD)) / RAD);
  const cusp = (above: boolean, f: number): number | null => {
    let ra = above ? ramc + 90 * f : ramc + 180 - 90 * f;
    for (let i = 0; i < 30; i++) {
      const lon = lonFromRa(ra);
      const dec = Math.asin(Math.sin(eps * RAD) * Math.sin(lon * RAD));
      const x = -tanPhi * Math.tan(dec);
      if (Math.abs(x) > 1) return null;
      const sda = Math.acos(x) / RAD;
      const next = above ? ramc + sda * f : ramc + 180 - (180 - sda) * f;
      if (Math.abs(next - ra) < 1e-7) break;
      ra = next;
    }
    return lonFromRa(ra);
  };
  const c11 = cusp(true, 1 / 3);
  const c12 = cusp(true, 2 / 3);
  const c2 = cusp(false, 2 / 3);
  const c3 = cusp(false, 1 / 3);
  if (c11 === null || c12 === null || c2 === null || c3 === null) return null;
  return [asc, c2, c3, norm360(mc + 180), norm360(c11 + 180), norm360(c12 + 180), norm360(asc + 180), norm360(c2 + 180), norm360(c3 + 180), mc, c11, c12];
}

/** Porphyry cusps: each quadrant split in three. Used where Placidus fails. */
function porphyryCusps(asc: number, mc: number): number[] {
  const ic = norm360(mc + 180);
  const dsc = norm360(asc + 180);
  const q1 = norm360(ic - asc);
  const q2 = norm360(dsc - ic);
  const out = [asc, asc + q1 / 3, asc + (2 * q1) / 3, ic, ic + q2 / 3, ic + (2 * q2) / 3];
  return [...out, ...out.map((x) => x + 180)].map(norm360);
}

export function houseOf(lon: number, cusps: number[]): number {
  for (let i = 0; i < 12; i++) {
    const a = cusps[i]!;
    const b = cusps[(i + 1) % 12]!;
    if (norm360(lon - a) < norm360(b - a)) return i + 1;
  }
  return 1;
}

export type AspectKind = "conjunction" | "sextile" | "square" | "trine" | "opposition";
export const ASPECT_ANGLE: Record<AspectKind, number> = { conjunction: 0, sextile: 60, square: 90, trine: 120, opposition: 180 };
const NATAL_ORB: Record<AspectKind, number> = { conjunction: 8, opposition: 8, trine: 7, square: 7, sextile: 5 };

export interface Aspect {
  a: WesternBody;
  b: WesternBody;
  kind: AspectKind;
  orb: number;
  /** true for trine and sextile; false for square and opposition; null for conjunction. */
  harmonious: boolean | null;
}

/** Aspects between two sets of points (pass the same list twice for a natal chart). Orbs shrink by `orbScale`. */
export function findAspects(left: Array<{ id: WesternBody; longitude: number }>, right: Array<{ id: WesternBody; longitude: number }>, orbScale = 1, same = true): Aspect[] {
  const out: Aspect[] = [];
  left.forEach((p, i) => {
    right.forEach((q, j) => {
      if (same && j <= i) return;
      if (p.id === "lilith" || q.id === "lilith") return;
      if (same && ((p.id === "node" && q.id === "node") || p.id === q.id)) return;
      const d = norm360(p.longitude - q.longitude);
      const sep = d > 180 ? 360 - d : d;
      for (const kind of Object.keys(ASPECT_ANGLE) as AspectKind[]) {
        const lum = p.id === "sun" || p.id === "moon" || q.id === "sun" || q.id === "moon" ? 2 : 0;
        const orb = Math.abs(sep - ASPECT_ANGLE[kind]);
        if (orb <= (NATAL_ORB[kind] + lum) * orbScale) {
          out.push({ a: p.id, b: q.id, kind, orb: Math.round(orb * 10) / 10, harmonious: kind === "conjunction" ? null : kind === "trine" || kind === "sextile" });
          break;
        }
      }
    });
  });
  return out.sort((x, y) => x.orb - y.orb);
}

export interface WesternChart {
  utc: string;
  timeKnown: boolean;
  points: WesternPoint[];
  ascendant: number | null;
  mc: number | null;
  /** 12 cusp longitudes, house 1 first, or null without a birth time. */
  cusps: number[] | null;
  houseSystem: "placidus" | "porphyry" | null;
  aspects: Aspect[];
  elements: Record<"fire" | "earth" | "air" | "water", number>;
  modalities: Record<"cardinal" | "fixed" | "mutable", number>;
}

const ELEMENT = ["fire", "earth", "air", "water"] as const;
const MODALITY = ["cardinal", "fixed", "mutable"] as const;
export const signElement = (sign: number) => ELEMENT[sign % 4]!;
export const signModality = (sign: number) => MODALITY[sign % 3]!;

/**
 * Tropical chart. Without a birth time pass `timeKnown: false` and noon local time:
 * houses, Ascendant and MC are left out and the Moon may be a few degrees off.
 */
export function westernChart(utc: Date, latitude: number, longitude: number, timeKnown = true, bodies: WesternBody[] = WESTERN_BODIES): WesternChart {
  const t = A.MakeTime(utc);
  let ascendant: number | null = null;
  let mc: number | null = null;
  let cusps: number[] | null = null;
  let houseSystem: WesternChart["houseSystem"] = null;
  if (timeKnown) {
    const am = ascendantAndMc(utc, latitude, longitude);
    ascendant = am.asc;
    mc = am.mc;
    const eps = A.e_tilt(t).tobl;
    cusps = placidusCusps(am.ramc, eps, latitude, am.asc, am.mc);
    houseSystem = "placidus";
    if (!cusps) {
      cusps = porphyryCusps(am.asc, am.mc);
      houseSystem = "porphyry";
    }
  }
  const points: WesternPoint[] = bodies.map((id) => {
    const lon = westernLongitude(id, utc);
    const speed = id === "lilith" ? 0.111 : westernSpeed(id, utc);
    return { id, longitude: lon, sign: Math.floor(lon / 30), degree: lon % 30, speed, retrograde: id === "node" ? false : speed < 0, house: cusps ? houseOf(lon, cusps) : null };
  });
  const elements = { fire: 0, earth: 0, air: 0, water: 0 };
  const modalities = { cardinal: 0, fixed: 0, mutable: 0 };
  // Classical balance: the ten planets, luminaries counted double, plus the Ascendant.
  for (const p of points) {
    if (p.id === "node" || p.id === "lilith") continue;
    const w = p.id === "sun" || p.id === "moon" ? 2 : 1;
    elements[signElement(p.sign)] += w;
    modalities[signModality(p.sign)] += w;
  }
  if (ascendant !== null) {
    elements[signElement(Math.floor(ascendant / 30))] += 2;
    modalities[signModality(Math.floor(ascendant / 30))] += 2;
  }
  return { utc: utc.toISOString(), timeKnown, points, ascendant, mc, cusps, houseSystem, aspects: findAspects(points, points), elements, modalities };
}

/* ------------------------------------------------------------------ */
/* Returns, crossings and stations                                     */
/* ------------------------------------------------------------------ */

const signedDiff = (a: number, b: number) => {
  let d = norm360(a - b);
  if (d > 180) d -= 360;
  return d;
};

/** Every moment between two dates when a body reaches an exact longitude (to the minute). */
export function longitudeCrossings(body: WesternBody, target: number, from: Date, to: Date, stepDays = 1): Date[] {
  const out: Date[] = [];
  const step = stepDays * DAY;
  let t0 = from.getTime();
  let d0 = signedDiff(westernLongitude(body, from), target);
  for (let t1 = t0 + step; t0 < to.getTime(); t1 += step) {
    const d1 = signedDiff(westernLongitude(body, new Date(t1)), target);
    if (Math.sign(d0) !== Math.sign(d1) && Math.abs(d0 - d1) < 90) {
      let lo = t0;
      let hi = t1;
      while (hi - lo > 60000) {
        const mid = (lo + hi) / 2;
        if (Math.sign(signedDiff(westernLongitude(body, new Date(mid)), target)) === Math.sign(d0)) lo = mid;
        else hi = mid;
      }
      if (hi <= to.getTime()) out.push(new Date(hi));
    }
    t0 = t1;
    d0 = d1;
  }
  return out;
}

export interface Station {
  body: WesternBody;
  kind: "retrograde" | "direct";
  at: string;
  longitude: number;
}

/** Retrograde and direct stations of a planet between two dates. */
export function stations(body: WesternBody, from: Date, to: Date): Station[] {
  const out: Station[] = [];
  const step = DAY;
  let t0 = from.getTime();
  let s0 = westernSpeed(body, from);
  for (let t1 = t0 + step; t0 < to.getTime(); t1 += step) {
    const s1 = westernSpeed(body, new Date(t1));
    if (Math.sign(s0) !== Math.sign(s1) && s0 !== 0) {
      let lo = t0;
      let hi = t1;
      while (hi - lo > 60000) {
        const mid = (lo + hi) / 2;
        if (Math.sign(westernSpeed(body, new Date(mid))) === Math.sign(s0)) lo = mid;
        else hi = mid;
      }
      out.push({ body, kind: s0 > 0 ? "retrograde" : "direct", at: new Date(hi).toISOString(), longitude: westernLongitude(body, new Date(hi)) });
    }
    t0 = t1;
    s0 = s1;
  }
  return out;
}

export interface RetrogradePeriod {
  body: WesternBody;
  start: string;
  end: string;
  startLongitude: number;
  endLongitude: number;
  /** When the planet first reaches the degree where it will later turn direct. */
  shadowStart: string | null;
  /** When it moves past the degree where it turned retrograde. */
  shadowEnd: string | null;
}

/** Retrograde periods that overlap a window, with pre- and post-shadow dates. */
export function retrogradePeriods(body: WesternBody, from: Date, to: Date): RetrogradePeriod[] {
  const pad = body === "mercury" ? 30 : body === "venus" ? 50 : body === "mars" ? 80 : 160;
  const st = stations(body, new Date(from.getTime() - pad * DAY), new Date(to.getTime() + pad * DAY));
  const out: RetrogradePeriod[] = [];
  for (let i = 0; i < st.length; i++) {
    const r = st[i]!;
    const d = st[i + 1];
    if (r.kind !== "retrograde" || !d || d.kind !== "direct") continue;
    if (Date.parse(d.at) < from.getTime() || Date.parse(r.at) > to.getTime()) continue;
    const rs = new Date(r.at);
    const de = new Date(d.at);
    const pre = longitudeCrossings(body, d.longitude, new Date(rs.getTime() - (pad + 40) * DAY), rs);
    const post = longitudeCrossings(body, r.longitude, de, new Date(de.getTime() + (pad + 40) * DAY));
    out.push({ body, start: r.at, end: d.at, startLongitude: r.longitude, endLongitude: d.longitude, shadowStart: pre.at(-1)?.toISOString() ?? null, shadowEnd: post[0]?.toISOString() ?? null });
  }
  return out;
}

/** Saturn returns: exact passes over natal Saturn, grouped by return (first, second, third). */
export function saturnReturns(birthUtc: Date): Array<{ number: number; passes: string[]; entersSign: string | null; leavesSign: string | null }> {
  const natal = westernLongitude("saturn", birthUtc);
  const signStart = Math.floor(natal / 30) * 30;
  const year = 365.2422 * DAY;
  return [1, 2, 3].map((n) => {
    const from = new Date(birthUtc.getTime() + (29.46 * n - 3.5) * year);
    const to = new Date(birthUtc.getTime() + (29.46 * n + 3.5) * year);
    const passes = longitudeCrossings("saturn", natal, from, to, 2).map((d) => d.toISOString());
    const enter = longitudeCrossings("saturn", signStart, from, to, 2);
    const leave = longitudeCrossings("saturn", norm360(signStart + 30), from, to, 2);
    const first = passes[0] ? Date.parse(passes[0]) : from.getTime();
    const last = passes.at(-1) ? Date.parse(passes.at(-1)!) : to.getTime();
    return {
      number: n,
      passes,
      entersSign: enter.filter((d) => d.getTime() <= first).at(-1)?.toISOString() ?? enter[0]?.toISOString() ?? null,
      leavesSign: leave.filter((d) => d.getTime() >= last).at(-1)?.toISOString() ?? leave.at(-1)?.toISOString() ?? null,
    };
  });
}

/** The exact moment the Sun returns to its natal longitude in a given year. */
export function tropicalSolarReturn(birthUtc: Date, year: number): Date | null {
  const natal = westernLongitude("sun", birthUtc);
  const bd = new Date(birthUtc);
  const guess = Date.UTC(year, bd.getUTCMonth(), bd.getUTCDate(), bd.getUTCHours());
  return longitudeCrossings("sun", natal, new Date(guess - 3 * DAY), new Date(guess + 3 * DAY), 0.5)[0] ?? null;
}

/* ------------------------------------------------------------------ */
/* Moon phases                                                         */
/* ------------------------------------------------------------------ */

export type MoonPhaseName = "new" | "waxing-crescent" | "first-quarter" | "waxing-gibbous" | "full" | "waning-gibbous" | "last-quarter" | "waning-crescent";

export interface MoonState {
  /** Sun–Moon elongation in longitude: 0 new, 90 first quarter, 180 full, 270 last quarter. */
  angle: number;
  /** 0–1 lit fraction of the disc. */
  illumination: number;
  /** Days since the last new moon. */
  age: number;
  phase: MoonPhaseName;
  waxing: boolean;
  /** Tropical longitude of the Moon. */
  longitude: number;
}

export function moonState(at: Date): MoonState {
  const angle = A.MoonPhase(at);
  const illumination = A.Illumination(A.Body.Moon, at).phase_fraction;
  const prevNew = A.SearchMoonPhase(0, new Date(at.getTime() - 30 * DAY), 30);
  const age = prevNew ? (at.getTime() - prevNew.date.getTime()) / DAY : (angle / 360) * 29.530589;
  // Exact phases are named for about a day either side; the rest by quarter.
  const near = (x: number) => Math.abs(signedDiff(angle, x)) < 12;
  const phase: MoonPhaseName = near(0)
    ? "new"
    : near(90)
      ? "first-quarter"
      : near(180)
        ? "full"
        : near(270)
          ? "last-quarter"
          : angle < 90
            ? "waxing-crescent"
            : angle < 180
              ? "waxing-gibbous"
              : angle < 270
                ? "waning-gibbous"
                : "waning-crescent";
  return { angle, illumination, age, phase, waxing: angle < 180, longitude: westernLongitude("moon", at) };
}

export interface MoonQuarter {
  quarter: 0 | 1 | 2 | 3;
  at: string;
  /** Tropical sign of the Moon at that moment. */
  sign: number;
}

/** The next `count` principal phases (new, first quarter, full, last quarter) from a date. */
export function moonQuarters(from: Date, count: number): MoonQuarter[] {
  const out: MoonQuarter[] = [];
  let q = A.SearchMoonQuarter(from);
  for (let i = 0; i < count; i++) {
    out.push({ quarter: q.quarter as 0 | 1 | 2 | 3, at: q.time.date.toISOString(), sign: Math.floor(westernLongitude("moon", q.time.date) / 30) });
    q = A.NextMoonQuarter(q);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Chinese New Year                                                    */
/* ------------------------------------------------------------------ */

/**
 * Chinese New Year falls on the new moon between 21 January and 20 February,
 * counted in China Standard Time (UTC+8). Returns YYYY-MM-DD.
 */
export function chineseNewYear(year: number): string {
  const start = new Date(Date.UTC(year, 0, 20, 16)); // 21 Jan 00:00 CST
  const nm = A.SearchMoonPhase(0, start, 35)!;
  return new Date(nm.date.getTime() + 8 * 3600000).toISOString().slice(0, 10);
}

/** Animal (0 Rat … 11 Pig), element and polarity for a birth date (YYYY-MM-DD). */
export function chineseSign(date: string): { year: number; animal: number; element: "wood" | "fire" | "earth" | "metal" | "water"; yang: boolean; newYear: string } {
  let year = Number(date.slice(0, 4));
  let newYear = chineseNewYear(year);
  if (date < newYear) {
    year -= 1;
    newYear = chineseNewYear(year);
  }
  const stem = (((year - 4) % 10) + 10) % 10;
  const elements = ["wood", "fire", "earth", "metal", "water"] as const;
  return { year, animal: (((year - 4) % 12) + 12) % 12, element: elements[Math.floor(stem / 2)]!, yang: stem % 2 === 0, newYear };
}

/* ------------------------------------------------------------------ */
/* Human Design                                                        */
/* ------------------------------------------------------------------ */

/** The 64 gates around the wheel, starting with Gate 41 at 2° Aquarius (302° tropical). */
export const HD_WHEEL = [
  41, 19, 13, 49, 30, 55, 37, 63, 22, 36, 25, 17, 21, 51, 42, 3, 27, 24, 2, 23, 8, 20, 16, 35, 45, 12, 15, 52, 39, 53, 62, 56, 31, 33, 7, 4, 29, 59, 40, 64, 47, 6, 46, 18, 48, 57, 32, 50, 28, 44, 1, 43, 14, 34, 9, 5, 26, 11, 10, 58, 38, 54, 61, 60,
];

export type HdCenter = "head" | "ajna" | "throat" | "g" | "heart" | "sacral" | "solar-plexus" | "spleen" | "root";
export const HD_CENTERS: HdCenter[] = ["head", "ajna", "throat", "g", "heart", "sacral", "solar-plexus", "spleen", "root"];
const MOTORS: HdCenter[] = ["heart", "sacral", "solar-plexus", "root"];

/** The 36 channels: [gate, gate, center of first gate, center of second gate]. */
export const HD_CHANNELS: Array<[number, number, HdCenter, HdCenter]> = [
  [1, 8, "g", "throat"], [2, 14, "g", "sacral"], [3, 60, "sacral", "root"], [4, 63, "ajna", "head"], [5, 15, "sacral", "g"], [6, 59, "solar-plexus", "sacral"],
  [7, 31, "g", "throat"], [9, 52, "sacral", "root"], [10, 20, "g", "throat"], [10, 34, "g", "sacral"], [10, 57, "g", "spleen"], [11, 56, "ajna", "throat"],
  [12, 22, "throat", "solar-plexus"], [13, 33, "g", "throat"], [16, 48, "throat", "spleen"], [17, 62, "ajna", "throat"], [18, 58, "spleen", "root"], [19, 49, "root", "solar-plexus"],
  [20, 34, "throat", "sacral"], [20, 57, "throat", "spleen"], [21, 45, "heart", "throat"], [23, 43, "throat", "ajna"], [24, 61, "ajna", "head"], [25, 51, "g", "heart"],
  [26, 44, "heart", "spleen"], [27, 50, "sacral", "spleen"], [28, 38, "spleen", "root"], [29, 46, "sacral", "g"], [30, 41, "solar-plexus", "root"], [32, 54, "spleen", "root"],
  [34, 57, "sacral", "spleen"], [35, 36, "throat", "solar-plexus"], [37, 40, "solar-plexus", "heart"], [39, 55, "root", "solar-plexus"], [42, 53, "sacral", "root"], [47, 64, "ajna", "head"],
];

export const HD_GATE_CENTER: Record<number, HdCenter> = Object.fromEntries(HD_CHANNELS.flatMap(([a, b, ca, cb]) => [[a, ca], [b, cb]]));

export function hdGate(longitude: number): { gate: number; line: number } {
  const off = norm360(longitude - 302);
  const idx = Math.floor(off / 5.625);
  return { gate: HD_WHEEL[idx]!, line: Math.floor((off - idx * 5.625) / 0.9375) + 1 };
}

export type HdBody = "sun" | "earth" | "moon" | "north-node" | "south-node" | "mercury" | "venus" | "mars" | "jupiter" | "saturn" | "uranus" | "neptune" | "pluto";
export const HD_BODIES: HdBody[] = ["sun", "earth", "moon", "north-node", "south-node", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"];

export interface HdActivation {
  body: HdBody;
  gate: number;
  line: number;
  side: "personality" | "design";
}

export type HdType = "generator" | "manifesting-generator" | "manifestor" | "projector" | "reflector";
export type HdAuthority = "emotional" | "sacral" | "splenic" | "ego" | "self-projected" | "mental" | "lunar";

export interface HumanDesign {
  designUtc: string;
  activations: HdActivation[];
  channels: Array<[number, number]>;
  definedCenters: HdCenter[];
  type: HdType;
  authority: HdAuthority;
  profile: string;
  definition: "none" | "single" | "split" | "triple-split" | "quadruple-split";
  crossGates: [number, number, number, number];
}

function hdActivations(utc: Date, side: HdActivation["side"]): HdActivation[] {
  return HD_BODIES.map((body) => {
    const lon =
      body === "earth"
        ? norm360(westernLongitude("sun", utc) + 180)
        : body === "north-node"
          ? westernLongitude("node", utc)
          : body === "south-node"
            ? norm360(westernLongitude("node", utc) + 180)
            : westernLongitude(body as WesternBody, utc);
    return { body, side, ...hdGate(lon) };
  });
}

/** A Human Design chart: the design moment is when the Sun stood 88° before its birth position. */
export function humanDesign(birthUtc: Date): HumanDesign {
  const target = norm360(westernLongitude("sun", birthUtc) - 88);
  const design = longitudeCrossings("sun", target, new Date(birthUtc.getTime() - 96 * DAY), new Date(birthUtc.getTime() - 80 * DAY), 0.5)[0] ?? new Date(birthUtc.getTime() - 88.5 * DAY);
  const activations = [...hdActivations(birthUtc, "personality"), ...hdActivations(design, "design")];
  const gates = new Set(activations.map((a) => a.gate));
  const channels = HD_CHANNELS.filter(([a, b]) => gates.has(a) && gates.has(b));
  const defined = new Set<HdCenter>(channels.flatMap(([, , ca, cb]) => [ca, cb]));
  // Connectivity between centers through defined channels.
  const adj = new Map<HdCenter, Set<HdCenter>>();
  for (const [, , ca, cb] of channels) {
    if (!adj.has(ca)) adj.set(ca, new Set());
    if (!adj.has(cb)) adj.set(cb, new Set());
    adj.get(ca)!.add(cb);
    adj.get(cb)!.add(ca);
  }
  const reach = (start: HdCenter) => {
    const seen = new Set<HdCenter>([start]);
    const stack = [start];
    while (stack.length) for (const n of adj.get(stack.pop()!) ?? []) if (!seen.has(n)) seen.add(n) && stack.push(n);
    return seen;
  };
  const throatReach = defined.has("throat") ? reach("throat") : new Set<HdCenter>();
  const motorToThroat = MOTORS.some((m) => throatReach.has(m));
  const type: HdType = defined.size === 0 ? "reflector" : defined.has("sacral") ? (motorToThroat ? "manifesting-generator" : "generator") : motorToThroat ? "manifestor" : "projector";
  const authority: HdAuthority = defined.has("solar-plexus")
    ? "emotional"
    : defined.has("sacral")
      ? "sacral"
      : defined.has("spleen")
        ? "splenic"
        : defined.has("heart")
          ? "ego"
          : defined.has("g")
            ? "self-projected"
            : type === "reflector"
              ? "lunar"
              : "mental";
  const groups = new Set<string>();
  for (const c of defined) groups.add([...reach(c)].sort().join());
  const definition = (["none", "single", "split", "triple-split", "quadruple-split"] as const)[Math.min(groups.size, 4)]!;
  const pSun = activations.find((a) => a.side === "personality" && a.body === "sun")!;
  const dSun = activations.find((a) => a.side === "design" && a.body === "sun")!;
  const pEarth = activations.find((a) => a.side === "personality" && a.body === "earth")!;
  const dEarth = activations.find((a) => a.side === "design" && a.body === "earth")!;
  return {
    designUtc: design.toISOString(),
    activations,
    channels: channels.map(([a, b]) => [a, b]),
    definedCenters: HD_CENTERS.filter((c) => defined.has(c)),
    type,
    authority,
    profile: `${pSun.line}/${dSun.line}`,
    definition,
    crossGates: [pSun.gate, pEarth.gate, dSun.gate, dEarth.gate],
  };
}
