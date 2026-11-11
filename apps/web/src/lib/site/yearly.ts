/**
 * Yearly rashifal: the slow-planet transits of a year for each Moon sign, a
 * month-by-month score from the medium and slow planets (Sun to Saturn and
 * Rahu, Moon excluded), and the dates when Jupiter, Saturn and Rahu change sign.
 * Deterministic for a given year, so the pages are fully static.
 */
import { gocharEvents, type PlanetId, skyAt } from "@naksha/engine";
import { GOCHARA_GOOD } from "@naksha/core/rashifal";

export const YEARLY_YEAR = 2027;
const MONTHLY: PlanetId[] = ["sun", "mars", "mercury", "jupiter", "venus", "saturn", "rahu"];
const WEIGHT: Partial<Record<PlanetId, number>> = { jupiter: 3, saturn: 3, rahu: 2, sun: 1, mars: 1, mercury: 1, venus: 1 };

export interface SlowSpan {
  planet: PlanetId;
  sign: number;
  /** House from the reader's Moon sign. */
  house: number;
  good: boolean;
  from: string;
  to: string;
}

export interface YearOutlook {
  sign: number;
  year: number;
  months: Array<{ month: number; score: number; good: PlanetId[]; hard: PlanetId[] }>;
  slow: SlowSpan[];
  sadeSati: boolean;
  best: number[];
  careful: number[];
}

const cache = new Map<number, ReturnType<typeof yearSky>>();

function yearSky(year: number) {
  const mid = Array.from({ length: 12 }, (_, m) => skyAt(new Date(Date.UTC(year, m, 15, 6, 30))));
  const from = new Date(Date.UTC(year, 0, 1));
  const to = new Date(Date.UTC(year + 1, 0, 1));
  const ingresses = gocharEvents(from, to, "lahiri", "mean", ["jupiter", "saturn", "rahu"]).filter((e) => e.kind === "ingress");
  const start = skyAt(from);
  return { mid, ingresses, start, from: from.toISOString(), to: to.toISOString() };
}

function sky(year: number) {
  let s = cache.get(year);
  if (!s) {
    s = yearSky(year);
    cache.set(year, s);
  }
  return s;
}

export function yearOutlook(sign: number, year = YEARLY_YEAR): YearOutlook {
  const s = sky(year);
  const house = (planetSign: number) => ((planetSign - sign + 12) % 12) + 1;
  const months = s.mid.map((planets, month) => {
    let total = 0;
    let max = 0;
    const good: PlanetId[] = [];
    const hard: PlanetId[] = [];
    for (const id of MONTHLY) {
      const p = planets.find((x) => x.id === id)!;
      const w = WEIGHT[id] ?? 1;
      max += w;
      if (GOCHARA_GOOD[id].includes(house(p.sign))) {
        total += w;
        good.push(id);
      } else if (w >= 2) hard.push(id);
    }
    return { month, score: Math.round(30 + (65 * total) / max), good, hard };
  });
  // Slow-planet spans through the year.
  const slow: SlowSpan[] = [];
  for (const id of ["jupiter", "saturn", "rahu"] as PlanetId[]) {
    let cur = s.start.find((p) => p.id === id)!.sign;
    let since = s.from;
    for (const e of s.ingresses.filter((x) => x.planet === id)) {
      slow.push({ planet: id, sign: cur, house: house(cur), good: GOCHARA_GOOD[id].includes(house(cur)), from: since, to: e.at });
      cur = e.sign;
      since = e.at;
    }
    slow.push({ planet: id, sign: cur, house: house(cur), good: GOCHARA_GOOD[id].includes(house(cur)), from: since, to: s.to });
  }
  const sat = s.mid.map((m) => house(m.find((p) => p.id === "saturn")!.sign));
  const ranked = [...months].sort((a, b) => b.score - a.score);
  return {
    sign,
    year,
    months,
    slow: slow.filter((x) => Date.parse(x.to) - Date.parse(x.from) > 5 * 86400000),
    sadeSati: sat.some((h) => h === 12 || h === 1 || h === 2),
    best: ranked.slice(0, 3).map((m) => m.month).sort((a, b) => a - b),
    careful: ranked.slice(-2).map((m) => m.month).sort((a, b) => a - b),
  };
}
