import {
  type Ayanamsha,
  type NodeType,
  norm360,
  planetPositions,
  siderealAscendant,
} from "./astro";
import {
  COMBUSTION_ORB,
  EXALTATION,
  MOOLATRIKONA,
  NAKSHATRAS,
  NAKSHATRA_SPAN,
  OWN_SIGNS,
  PADA_SPAN,
  PLANETS,
  type PlanetId,
  SIGNS,
  naturalRelation,
} from "./constants";
import { localToUtc, parseDate, parseTime, type TimeAccuracy } from "./time";

export const ENGINE_NAME = "naksha-engine";
export const ENGINE_VERSION = "0.1.0";
export const EPHEMERIS = "Astronomy Engine 2.1.19 (VSOP87 / NOVAS C 3.1)";

export interface ChartConfig {
  ayanamsha: Ayanamsha;
  node: NodeType;
  houseSystem: "whole-sign";
  /** Days per Vimshottari year. 365.25 is the most common software default. */
  dashaYearDays: number;
}

export const DEFAULT_CONFIG: ChartConfig = {
  ayanamsha: "lahiri",
  node: "mean",
  houseSystem: "whole-sign",
  dashaYearDays: 365.25,
};

export interface BirthDetails {
  date: string; // YYYY-MM-DD, local
  time: string | null; // HH:MM[:SS], local; null when unknown
  timeAccuracy: TimeAccuracy;
  /** For approximate times: the ± window in minutes the person is unsure about. */
  approxWindowMinutes?: number;
  latitude: number;
  longitude: number;
  timeZone: string;
  placeName?: string;
  /** Manual UTC offset in minutes, overriding the time-zone database (e.g. Bombay Time before 1955). */
  utcOffsetOverrideMinutes?: number | null;
}

export type Dignity =
  | "exalted"
  | "moolatrikona"
  | "own"
  | "friendly"
  | "neutral"
  | "enemy"
  | "debilitated";

export interface Point {
  longitude: number; // sidereal, 0–360
  sign: number; // 0–11
  degreeInSign: number;
  nakshatra: number; // 0–26
  pada: number; // 1–4
}

export interface PlanetPlacement extends Point {
  id: PlanetId;
  speed: number;
  retrograde: boolean;
  /** House from the chart's reference point (Lagna, or Moon when birth time is unknown). */
  house: number;
  houseFromMoon: number;
  dignity: Dignity | null;
  combust: boolean;
}

export interface House {
  number: number;
  sign: number;
  lord: PlanetId;
  occupants: PlanetId[];
}

export interface ChartQuality {
  timeAccuracy: TimeAccuracy;
  /** Whether the Lagna sign is the same across the uncertainty window. null when time unknown. */
  lagnaSignStable: boolean | null;
  lagnaSignsPossible: number[];
  moonSignStable: boolean;
  moonNakshatraStable: boolean;
  moonNakshatrasPossible: number[];
  moonPadaStable: boolean;
  /** Minutes of clock time per Navamsa (D9) step of the Lagna, roughly. */
  notes: string[];
}

export interface Chart {
  engine: { name: string; version: string; ephemeris: string };
  config: ChartConfig;
  birth: BirthDetails;
  utc: string;
  offsetMinutes: number;
  timeStatus: "ok" | "ambiguous" | "nonexistent" | "manual-offset" | "unknown-time";
  ayanamshaValue: number;
  /** Null when the birth time is unknown. */
  lagna: Point | null;
  reference: "lagna" | "moon";
  planets: PlanetPlacement[];
  houses: House[];
  quality: ChartQuality;
  calculatedAt: string;
}

export function pointFromLongitude(longitude: number): Point {
  const lon = norm360(longitude);
  const sign = Math.floor(lon / 30) % 12;
  const nakshatra = Math.min(26, Math.floor(lon / NAKSHATRA_SPAN));
  const pada = Math.min(4, Math.floor((lon - nakshatra * NAKSHATRA_SPAN) / PADA_SPAN) + 1);
  return { longitude: lon, sign, degreeInSign: lon - sign * 30, nakshatra, pada };
}

export const houseFrom = (fromSign: number, sign: number): number => ((sign - fromSign + 12) % 12) + 1;

export function dignityOf(id: PlanetId, longitude: number): Dignity | null {
  if (id === "rahu" || id === "ketu") return null;
  const { sign, degreeInSign } = pointFromLongitude(longitude);
  const ex = EXALTATION[id];
  if (ex && ex.sign === sign) return "exalted";
  if (ex && (ex.sign + 6) % 12 === sign) return "debilitated";
  const mt = MOOLATRIKONA[id];
  if (mt && mt.sign === sign && degreeInSign >= mt.from && degreeInSign < mt.to) return "moolatrikona";
  if (OWN_SIGNS[id].includes(sign)) return "own";
  const rel = naturalRelation(id, SIGNS[sign]!.lord);
  return rel === "friend" ? "friendly" : rel === "enemy" ? "enemy" : "neutral";
}

function angularDistance(a: number, b: number): number {
  const d = Math.abs(norm360(a - b));
  return Math.min(d, 360 - d);
}

function resolveUtc(birth: BirthDetails, timeOverride?: string) {
  const { year, month, day } = parseDate(birth.date);
  const t = timeOverride ?? birth.time ?? "12:00";
  const { hour, minute, second } = parseTime(t);
  return localToUtc({ year, month, day, hour, minute, second }, birth.timeZone, birth.utcOffsetOverrideMinutes);
}

function shiftTime(time: string, minutes: number): string {
  const { hour, minute, second } = parseTime(time);
  let total = hour * 60 + minute + minutes;
  total = Math.max(0, Math.min(23 * 60 + 59, total));
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}:${String(Math.floor(second)).padStart(2, "0")}`;
}

/** Compute a complete D1 chart. Deterministic for the same input and config. */
export function computeChart(birth: BirthDetails, config: ChartConfig = DEFAULT_CONFIG, now: Date = new Date()): Chart {
  if (!Number.isFinite(birth.latitude) || Math.abs(birth.latitude) > 90) throw new Error("Latitude must be between −90 and 90.");
  if (!Number.isFinite(birth.longitude) || Math.abs(birth.longitude) > 180) throw new Error("Longitude must be between −180 and 180.");
  if (Math.abs(birth.latitude) > 66) {
    throw new Error("Births above 66° latitude need a different house method; this is not supported yet.");
  }

  const timeKnown = birth.timeAccuracy !== "unknown" && birth.time !== null;
  const resolved = resolveUtc(birth);
  const utc = resolved.utc;
  const { positions, ayanamshaValue } = planetPositions(utc, config.ayanamsha, config.node, PLANETS);

  const lagna = timeKnown ? pointFromLongitude(siderealAscendant(utc, birth.latitude, birth.longitude, config.ayanamsha)) : null;
  const moonRaw = positions.find((p) => p.id === "moon")!;
  const sunRaw = positions.find((p) => p.id === "sun")!;
  const moonPoint = pointFromLongitude(moonRaw.sidereal);
  const refSign = lagna ? lagna.sign : moonPoint.sign;

  const planets: PlanetPlacement[] = positions.map((p) => {
    const pt = pointFromLongitude(p.sidereal);
    const orb = COMBUSTION_ORB[p.id];
    const retrograde = p.id === "rahu" || p.id === "ketu" ? true : p.speed < 0;
    const combust = orb ? angularDistance(p.sidereal, sunRaw.sidereal) < (retrograde ? orb.retrograde : orb.direct) : false;
    return {
      id: p.id,
      ...pt,
      speed: p.speed,
      retrograde,
      house: houseFrom(refSign, pt.sign),
      houseFromMoon: houseFrom(moonPoint.sign, pt.sign),
      dignity: dignityOf(p.id, p.sidereal),
      combust,
    };
  });

  const houses: House[] = Array.from({ length: 12 }, (_, i) => {
    const sign = (refSign + i) % 12;
    return {
      number: i + 1,
      sign,
      lord: SIGNS[sign]!.lord,
      occupants: planets.filter((p) => p.sign === sign).map((p) => p.id),
    };
  });

  const quality = assessQuality(birth, config, lagna, moonPoint);

  return {
    engine: { name: ENGINE_NAME, version: ENGINE_VERSION, ephemeris: EPHEMERIS },
    config,
    birth,
    utc: utc.toISOString(),
    offsetMinutes: resolved.offsetMinutes,
    timeStatus: timeKnown ? resolved.status : "unknown-time",
    ayanamshaValue,
    lagna,
    reference: lagna ? "lagna" : "moon",
    planets,
    houses,
    quality,
    calculatedAt: now.toISOString(),
  };
}

function assessQuality(birth: BirthDetails, config: ChartConfig, lagna: Point | null, moon: Point): ChartQuality {
  const notes: string[] = [];
  let lagnaSignStable: boolean | null = null;
  let lagnaSignsPossible: number[] = lagna ? [lagna.sign] : [];
  let moonEnds: Point[] = [moon];

  if (birth.timeAccuracy === "unknown" || birth.time === null) {
    // Bracket the whole local day.
    const startUtc = resolveUtc(birth, "00:00:00").utc;
    const endUtc = resolveUtc(birth, "23:59:59").utc;
    moonEnds = [startUtc, endUtc].map((d) => pointFromLongitude(planetPositions(d, config.ayanamsha, config.node, ["moon"]).positions[0]!.sidereal));
    notes.push("Birth time unknown: Lagna and houses are not calculated. Houses are counted from the Moon (Chandra Lagna).");
  } else if (birth.timeAccuracy === "approximate") {
    const w = birth.approxWindowMinutes ?? 30;
    const times = [shiftTime(birth.time, -w), shiftTime(birth.time, w)];
    const ends = times.map((t) => resolveUtc(birth, t).utc);
    const lagnas = ends.map((d) => pointFromLongitude(siderealAscendant(d, birth.latitude, birth.longitude, config.ayanamsha)));
    lagnaSignsPossible = Array.from(new Set([lagnas[0]!.sign, lagna!.sign, lagnas[1]!.sign]));
    lagnaSignStable = lagnaSignsPossible.length === 1;
    moonEnds = ends.map((d) => pointFromLongitude(planetPositions(d, config.ayanamsha, config.node, ["moon"]).positions[0]!.sidereal));
    notes.push(`Birth time approximate (±${w} min).`);
    if (!lagnaSignStable) notes.push("The Lagna sign changes within the uncertainty window. House-based readings may differ.");
  } else {
    lagnaSignStable = true;
  }

  const moonSigns = new Set([moon.sign, ...moonEnds.map((m) => m.sign)]);
  const moonNaks = Array.from(new Set([moon.nakshatra, ...moonEnds.map((m) => m.nakshatra)])).sort((a, b) => a - b);
  const moonPadas = new Set([`${moon.nakshatra}-${moon.pada}`, ...moonEnds.map((m) => `${m.nakshatra}-${m.pada}`)]);
  if (moonNaks.length > 1) notes.push("The Moon's nakshatra changes within the uncertainty window. Dasha dates are approximate.");

  return {
    timeAccuracy: birth.timeAccuracy,
    lagnaSignStable,
    lagnaSignsPossible,
    moonSignStable: moonSigns.size === 1,
    moonNakshatraStable: moonNaks.length === 1,
    moonNakshatrasPossible: moonNaks,
    moonPadaStable: moonPadas.size === 1,
    notes,
  };
}

export function planet(chart: Chart, id: PlanetId): PlanetPlacement {
  return chart.planets.find((p) => p.id === id)!;
}

export function nakshatraOf(point: Point) {
  return NAKSHATRAS[point.nakshatra]!;
}

/** Stable key for caching deterministic results. */
export function chartCacheKey(birth: BirthDetails, config: ChartConfig): string {
  return JSON.stringify([
    ENGINE_VERSION,
    birth.date,
    birth.time,
    birth.timeAccuracy,
    birth.approxWindowMinutes ?? null,
    birth.latitude.toFixed(5),
    birth.longitude.toFixed(5),
    birth.timeZone,
    birth.utcOffsetOverrideMinutes ?? null,
    config,
  ]);
}
