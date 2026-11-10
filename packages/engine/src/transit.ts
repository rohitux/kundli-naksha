/** Gochar: current planetary positions read against a natal chart. */
import * as A from "astronomy-engine";
import { type Ayanamsha, type NodeType, norm360, planetPositions, trueAyanamsha, tropicalLongitude, nodeLongitude } from "./astro";
import { type Chart, houseFrom, planet, pointFromLongitude, type Point } from "./chart";
import { NAKSHATRAS, PLANETS, type PlanetId } from "./constants";

export interface TransitPlacement extends Point {
  id: PlanetId;
  retrograde: boolean;
  /** House counted from the natal Lagna (null if no Lagna). */
  houseFromLagna: number | null;
  houseFromMoon: number;
  /** Next sign change (UTC ISO) for slow movers, if found within the search window. */
  nextIngress: { at: string; sign: number } | null;
}

export const TARA_NAMES = [
  "Janma",
  "Sampat",
  "Vipat",
  "Kshema",
  "Pratyari",
  "Sadhaka",
  "Vadha",
  "Mitra",
  "Ati-mitra",
] as const;

export interface Tarabala {
  /** 1–9 */
  tara: number;
  name: (typeof TARA_NAMES)[number];
  /** Traditionally favourable taras: Sampat, Kshema, Sadhaka, Mitra, Ati-mitra. Janma is mixed. */
  quality: "favourable" | "mixed" | "challenging";
  transitNakshatra: number;
  birthNakshatra: number;
}

export function tarabala(birthNakshatra: number, transitNakshatra: number): Tarabala {
  const count = ((transitNakshatra - birthNakshatra + 27) % 27) + 1;
  const tara = ((count - 1) % 9) + 1;
  const quality = [3, 5, 7].includes(tara) ? "challenging" : tara === 1 ? "mixed" : "favourable";
  return { tara, name: TARA_NAMES[tara - 1]!, quality, transitNakshatra, birthNakshatra };
}

/** Chandrabala: houses from the natal Moon traditionally considered supportive for the transiting Moon. */
export const CHANDRABALA_GOOD = [1, 3, 6, 7, 10, 11];

function lonOf(id: PlanetId, t: A.AstroTime, ay: Ayanamsha, node: NodeType): number {
  const trop =
    id === "rahu" ? nodeLongitude(t, node) : id === "ketu" ? norm360(nodeLongitude(t, node) + 180) : tropicalLongitude(id, t);
  return norm360(trop - trueAyanamsha(t, ay));
}

export function nextIngress(id: PlanetId, from: Date, ay: Ayanamsha, node: NodeType, maxDays: number): { at: string; sign: number } | null {
  const signAt = (ms: number) => Math.floor(lonOf(id, A.MakeTime(new Date(ms)), ay, node) / 30);
  const step = id === "moon" ? 3600000 * 2 : 86400000;
  const start = from.getTime();
  const s0 = signAt(start);
  for (let t = start + step; t <= start + maxDays * 86400000; t += step) {
    const s = signAt(t);
    if (s !== s0) {
      let lo = t - step;
      let hi = t;
      while (hi - lo > 60000) {
        const m = (lo + hi) / 2;
        if (signAt(m) === s0) lo = m;
        else hi = m;
      }
      return { at: new Date(hi).toISOString(), sign: s };
    }
  }
  return null;
}

const INGRESS_WINDOW: Partial<Record<PlanetId, number>> = {
  moon: 4,
  sun: 40,
  mercury: 120,
  venus: 160,
  mars: 240,
  jupiter: 420,
  saturn: 1100,
  rahu: 620,
  ketu: 620,
};

export function computeTransits(natal: Chart, at: Date): TransitPlacement[] {
  const { positions } = planetPositions(at, natal.config.ayanamsha, natal.config.node, PLANETS);
  const moon = planet(natal, "moon");
  return positions.map((p) => {
    const pt = pointFromLongitude(p.sidereal);
    return {
      id: p.id,
      ...pt,
      retrograde: p.id === "rahu" || p.id === "ketu" ? true : p.speed < 0,
      houseFromLagna: natal.lagna ? houseFrom(natal.lagna.sign, pt.sign) : null,
      houseFromMoon: houseFrom(moon.sign, pt.sign),
      nextIngress: nextIngress(p.id, at, natal.config.ayanamsha, natal.config.node, INGRESS_WINDOW[p.id] ?? 400),
    };
  });
}

export function moonNakshatraName(index: number) {
  return NAKSHATRAS[index]!.sa;
}
