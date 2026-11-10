/**
 * Chart facts for grounding. The same object feeds the on-device interpreter
 * and the language model, so both answer from identical, calculated data.
 * Contains no name, birth date, time or place.
 */
import {
  type Chart,
  computeTransits,
  computeVarga,
  computeYogas,
  currentDasha,
  kaalSarp,
  mangalDosha,
  NAKSHATRAS,
  type PlanetId,
  SIGNS,
  vimshottari,
} from "@naksha/engine";

export interface ChartFacts {
  reference: "lagna" | "moon";
  timeAccuracy: string;
  qualityNotes: string[];
  calculation: { ayanamsha: string; node: string; houses: string; engine: string };
  lagna: { sign: string; degree: number; nakshatra: string } | null;
  planets: Array<{
    planet: PlanetId;
    sign: string;
    degree: number;
    house: number;
    houseFromMoon: number;
    nakshatra: string;
    pada: number;
    dignity: string | null;
    retrograde: boolean;
    combust: boolean;
    rulesHouses: number[];
  }>;
  houses: Array<{ house: number; sign: string; lord: PlanetId; occupants: PlanetId[] }>;
  dasha: { mahadasha: { lord: PlanetId; start: string; end: string }; antardasha: { lord: PlanetId; start: string; end: string } | null; pratyantardasha: { lord: PlanetId; end: string } | null } | null;
  upcomingMahadashas: Array<{ lord: PlanetId; start: string; end: string }>;
  yogasPresent: Array<{ name: string; rule: string; evidence: string; cancelled?: boolean }>;
  doshas: { mangal: { present: boolean; effective: boolean; checks: string[]; cancellations: string[] }; kaalSarp: boolean };
  navamsa: { lagnaSign: string | null; placements: Array<{ planet: PlanetId; sign: string }> };
  dashamsa: { lagnaSign: string | null; placements: Array<{ planet: PlanetId; sign: string }> };
  transits: Array<{ planet: PlanetId; sign: string; degree: number; houseFromLagna: number | null; houseFromMoon: number; retrograde: boolean; nextSignChange: string | null }>;
  now: string;
}

const r1 = (n: number) => Math.round(n * 100) / 100;

export function buildFacts(chart: Chart, now: Date): ChartFacts {
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const dashas = vimshottari(moon.longitude, new Date(chart.utc), chart.config.dashaYearDays, 3);
  const cur = currentDasha(dashas, now);
  const mangal = mangalDosha(chart);
  const d9 = computeVarga(chart, 9);
  const d10 = computeVarga(chart, 10);
  const transits = computeTransits(chart, now);
  return {
    reference: chart.reference,
    timeAccuracy: chart.quality.timeAccuracy,
    qualityNotes: chart.quality.notes,
    calculation: {
      ayanamsha: chart.config.ayanamsha,
      node: chart.config.node,
      houses: "whole-sign from " + (chart.lagna ? "Lagna" : "Moon (birth time unknown)"),
      engine: `${chart.engine.name} ${chart.engine.version}`,
    },
    lagna: chart.lagna ? { sign: SIGNS[chart.lagna.sign]!.en, degree: r1(chart.lagna.degreeInSign), nakshatra: NAKSHATRAS[chart.lagna.nakshatra]!.sa } : null,
    planets: chart.planets.map((p) => ({
      planet: p.id,
      sign: SIGNS[p.sign]!.en,
      degree: r1(p.degreeInSign),
      house: p.house,
      houseFromMoon: p.houseFromMoon,
      nakshatra: NAKSHATRAS[p.nakshatra]!.sa,
      pada: p.pada,
      dignity: p.dignity,
      retrograde: p.id === "rahu" || p.id === "ketu" ? false : p.retrograde,
      combust: p.combust,
      rulesHouses: chart.houses.filter((h) => h.lord === p.id).map((h) => h.number),
    })),
    houses: chart.houses.map((h) => ({ house: h.number, sign: SIGNS[h.sign]!.en, lord: h.lord, occupants: h.occupants })),
    dasha: cur
      ? {
          mahadasha: { lord: cur.mahadasha.lord, start: cur.mahadasha.start.slice(0, 10), end: cur.mahadasha.end.slice(0, 10) },
          antardasha: cur.antardasha ? { lord: cur.antardasha.lord, start: cur.antardasha.start.slice(0, 10), end: cur.antardasha.end.slice(0, 10) } : null,
          pratyantardasha: cur.pratyantardasha ? { lord: cur.pratyantardasha.lord, end: cur.pratyantardasha.end.slice(0, 10) } : null,
        }
      : null,
    upcomingMahadashas: dashas.mahadashas.filter((m) => m.end > now.toISOString()).slice(0, 4).map((m) => ({ lord: m.lord, start: m.start.slice(0, 10), end: m.end.slice(0, 10) })),
    yogasPresent: computeYogas(chart)
      .filter((y) => y.present)
      .map((y) => ({ name: y.name, rule: y.rule, evidence: y.evidence, cancelled: y.cancelled })),
    doshas: {
      mangal: { present: mangal.present, effective: mangal.effective, checks: mangal.checks.map((c) => `from ${c.from}: house ${c.house}${c.present ? " (counts)" : ""}`), cancellations: mangal.cancellations },
      kaalSarp: kaalSarp(chart).present,
    },
    navamsa: { lagnaSign: d9.lagnaSign !== null ? SIGNS[d9.lagnaSign]!.en : null, placements: d9.placements.map((p) => ({ planet: p.id, sign: SIGNS[p.sign]!.en })) },
    dashamsa: { lagnaSign: d10.lagnaSign !== null ? SIGNS[d10.lagnaSign]!.en : null, placements: d10.placements.map((p) => ({ planet: p.id, sign: SIGNS[p.sign]!.en })) },
    transits: transits.map((p) => ({
      planet: p.id,
      sign: SIGNS[p.sign]!.en,
      degree: r1(p.degreeInSign),
      houseFromLagna: p.houseFromLagna,
      houseFromMoon: p.houseFromMoon,
      retrograde: p.id === "rahu" || p.id === "ketu" ? false : p.retrograde,
      nextSignChange: p.nextIngress ? p.nextIngress.at.slice(0, 10) : null,
    })),
    now: now.toISOString().slice(0, 16),
  };
}
