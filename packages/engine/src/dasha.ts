/** Vimshottari dasha: mahadasha, antardasha and pratyantardasha. */
import { DASHA_ORDER, DASHA_YEARS, NAKSHATRAS, NAKSHATRA_SPAN, type PlanetId } from "./constants";

export interface DashaPeriod {
  lord: PlanetId;
  level: 1 | 2 | 3;
  start: string; // ISO
  end: string; // ISO
  /** Lords of the enclosing periods, outermost first. */
  path: PlanetId[];
  children?: DashaPeriod[];
}

export interface VimshottariResult {
  startingLord: PlanetId;
  /** Fraction of the birth nakshatra already traversed at birth. */
  elapsedFraction: number;
  balanceYears: number;
  yearDays: number;
  mahadashas: DashaPeriod[];
}

const MS_PER_DAY = 86400000;

function subdivide(lord: PlanetId, startMs: number, durationMs: number, level: 2 | 3, path: PlanetId[], depth: number): DashaPeriod[] {
  const out: DashaPeriod[] = [];
  const startIndex = DASHA_ORDER.indexOf(lord);
  let cursor = startMs;
  for (let i = 0; i < 9; i++) {
    const sub = DASHA_ORDER[(startIndex + i) % 9]!;
    const len = (durationMs * DASHA_YEARS[sub]) / 120;
    const period: DashaPeriod = {
      lord: sub,
      level,
      start: new Date(cursor).toISOString(),
      end: new Date(cursor + len).toISOString(),
      path: [...path, sub],
    };
    if (depth > level) period.children = subdivide(sub, cursor, len, 3, [...path, sub], depth);
    out.push(period);
    cursor += len;
  }
  return out;
}

/**
 * @param moonLongitude sidereal longitude of the Moon at birth
 * @param birthUtc birth instant
 * @param yearDays days per dasha year (365.25 default)
 * @param depth 1 = mahadasha only, 2 = with antardasha, 3 = with pratyantardasha
 */
export function vimshottari(moonLongitude: number, birthUtc: Date, yearDays = 365.25, depth: 1 | 2 | 3 = 3): VimshottariResult {
  const lon = ((moonLongitude % 360) + 360) % 360;
  const nak = Math.min(26, Math.floor(lon / NAKSHATRA_SPAN));
  const elapsedFraction = (lon - nak * NAKSHATRA_SPAN) / NAKSHATRA_SPAN;
  const startingLord = NAKSHATRAS[nak]!.lord;
  const yearMs = yearDays * MS_PER_DAY;
  const birthMs = birthUtc.getTime();
  // The first mahadasha began before birth; that is what makes the sub-periods line up.
  let cursor = birthMs - elapsedFraction * DASHA_YEARS[startingLord] * yearMs;
  const horizon = birthMs + 120 * yearMs;
  const startIndex = DASHA_ORDER.indexOf(startingLord);
  const mahadashas: DashaPeriod[] = [];
  for (let i = 0; cursor < horizon; i++) {
    const lord = DASHA_ORDER[(startIndex + i) % 9]!;
    const len = DASHA_YEARS[lord] * yearMs;
    const md: DashaPeriod = {
      lord,
      level: 1,
      start: new Date(cursor).toISOString(),
      end: new Date(cursor + len).toISOString(),
      path: [lord],
    };
    if (depth >= 2) md.children = subdivide(lord, cursor, len, 2, [lord], depth);
    mahadashas.push(md);
    cursor += len;
  }
  return {
    startingLord,
    elapsedFraction,
    balanceYears: (1 - elapsedFraction) * DASHA_YEARS[startingLord],
    yearDays,
    mahadashas,
  };
}

export interface CurrentDasha {
  mahadasha: DashaPeriod;
  antardasha: DashaPeriod | null;
  pratyantardasha: DashaPeriod | null;
}

export function currentDasha(result: VimshottariResult, at: Date): CurrentDasha | null {
  const t = at.toISOString();
  const within = (p: DashaPeriod) => p.start <= t && t < p.end;
  const md = result.mahadashas.find(within);
  if (!md) return null;
  const ad = md.children?.find(within) ?? null;
  const pd = ad?.children?.find(within) ?? null;
  return { mahadasha: md, antardasha: ad, pratyantardasha: pd };
}

/** Progress (0–1) through a period at a given instant. */
export function periodProgress(p: DashaPeriod, at: Date): number {
  const s = Date.parse(p.start);
  const e = Date.parse(p.end);
  return Math.max(0, Math.min(1, (at.getTime() - s) / (e - s)));
}
