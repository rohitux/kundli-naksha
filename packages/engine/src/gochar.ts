/**
 * Transit (gochar) calendar: sidereal sign changes of every graha and the
 * retrograde / direct stations of the five true planets, with exact moments.
 */
import { type Ayanamsha, type NodeType, planetPositions } from "./astro";
import type { PlanetId } from "./constants";

export interface GocharEvent {
  planet: PlanetId;
  kind: "ingress" | "retrograde" | "direct";
  /** UTC ISO moment. */
  at: string;
  /** Sign entered (ingress) or occupied (station). */
  sign: number;
  /** Sign left, for an ingress. */
  from?: number;
}

const STEP: Partial<Record<PlanetId, number>> = { moon: 0.25 };
const MOVERS: PlanetId[] = ["sun", "mercury", "venus", "mars", "jupiter", "saturn", "rahu", "ketu"];
const STATIONS: PlanetId[] = ["mercury", "venus", "mars", "jupiter", "saturn"];

function lonSpeed(id: PlanetId, ms: number, ay: Ayanamsha, node: NodeType) {
  const p = planetPositions(new Date(ms), ay, node, [id]).positions[0]!;
  return { lon: p.sidereal, speed: p.speed };
}

/** All sign changes and stations between two instants (Moon excluded: it changes sign every 2.5 days). */
export function gocharEvents(from: Date, to: Date, ayanamsha: Ayanamsha = "lahiri", node: NodeType = "mean", planets: PlanetId[] = MOVERS): GocharEvent[] {
  const out: GocharEvent[] = [];
  const day = 86400000;
  for (const id of planets) {
    const step = (STEP[id] ?? 1) * day;
    let t0 = from.getTime();
    let a = lonSpeed(id, t0, ayanamsha, node);
    for (let t1 = t0 + step; t0 < to.getTime(); t1 += step) {
      const b = lonSpeed(id, t1, ayanamsha, node);
      const s0 = Math.floor(a.lon / 30);
      const s1 = Math.floor(b.lon / 30);
      if (s0 !== s1) {
        let lo = t0;
        let hi = t1;
        while (hi - lo > 60000) {
          const mid = (lo + hi) / 2;
          if (Math.floor(lonSpeed(id, mid, ayanamsha, node).lon / 30) === s0) lo = mid;
          else hi = mid;
        }
        if (hi >= from.getTime() && hi <= to.getTime()) out.push({ planet: id, kind: "ingress", at: new Date(hi).toISOString(), sign: s1, from: s0 });
      }
      if (STATIONS.includes(id) && Math.sign(a.speed) !== Math.sign(b.speed) && a.speed !== 0) {
        let lo = t0;
        let hi = t1;
        const startSign = Math.sign(a.speed);
        while (hi - lo > 60000) {
          const mid = (lo + hi) / 2;
          if (Math.sign(lonSpeed(id, mid, ayanamsha, node).speed) === startSign) lo = mid;
          else hi = mid;
        }
        if (hi >= from.getTime() && hi <= to.getTime()) {
          out.push({ planet: id, kind: startSign > 0 ? "retrograde" : "direct", at: new Date(hi).toISOString(), sign: Math.floor(lonSpeed(id, hi, ayanamsha, node).lon / 30) });
        }
      }
      t0 = t1;
      a = b;
    }
  }
  return out.sort((x, y) => x.at.localeCompare(y.at));
}

/** Where every graha stands at a moment (sidereal sign, retrograde flag). */
export function skyAt(at: Date, ayanamsha: Ayanamsha = "lahiri", node: NodeType = "mean") {
  const ids: PlanetId[] = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "rahu", "ketu"];
  return planetPositions(at, ayanamsha, node, ids).positions.map((p) => ({
    id: p.id,
    longitude: p.sidereal,
    sign: Math.floor(p.sidereal / 30),
    retrograde: p.id === "rahu" || p.id === "ketu" ? true : p.speed < 0,
  }));
}
