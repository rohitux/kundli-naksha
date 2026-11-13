/**
 * A curated set of classical yogas with explicit, checkable rules.
 * Each result carries the rule text and the placements that triggered it,
 * so the interface can always show why a yoga appears.
 */
import { type Chart, houseFrom, planet } from "./chart";
import {
  KENDRAS,
  type PlanetId,
  SEVEN_GRAHAS,
  SIGNS,
  SPECIAL_ASPECTS,
  TRIKONAS,
} from "./constants";

export type YogaCategory = "lunar" | "solar" | "mahapurusha" | "raja" | "dhana" | "other";

export interface YogaResult {
  id: string;
  name: string;
  category: YogaCategory;
  present: boolean;
  /** For yogas with classical cancellation conditions. */
  cancelled?: boolean;
  requiresLagna: boolean;
  planets: PlanetId[];
  rule: string;
  /** What specifically in this chart satisfied (or failed) the rule. */
  evidence: string;
  source: string;
  caveat?: string;
}

const P = (id: PlanetId) => id.charAt(0).toUpperCase() + id.slice(1);
const signName = (s: number) => SIGNS[s]!.en;

/** Does a planet in `fromSign` cast a Parashari aspect on `targetSign`? */
export function aspects(id: PlanetId, fromSign: number, targetSign: number): boolean {
  if (id === "rahu" || id === "ketu") return false; // node aspects differ by school; not used
  const h = houseFrom(fromSign, targetSign);
  return h === 7 || (SPECIAL_ASPECTS[id] ?? []).includes(h);
}

export function lordOfHouse(chart: Chart, house: number): PlanetId {
  return chart.houses[house - 1]!.lord;
}

export function computeYogas(chart: Chart): YogaResult[] {
  const out: YogaResult[] = [];
  const hasLagna = chart.lagna !== null;
  const moon = planet(chart, "moon");
  const sun = planet(chart, "sun");
  const fromMoon = (id: PlanetId) => houseFrom(moon.sign, planet(chart, id).sign);
  const fromSun = (id: PlanetId) => houseFrom(sun.sign, planet(chart, id).sign);

  // Gajakesari
  {
    const jup = planet(chart, "jupiter");
    const h = fromMoon("jupiter");
    const present = KENDRAS.includes(h);
    const weak: string[] = [];
    if (jup.dignity === "debilitated") weak.push("Jupiter is debilitated");
    if (jup.combust) weak.push("Jupiter is combust");
    if (jup.dignity === "enemy") weak.push("Jupiter is in an enemy's sign");
    out.push({
      id: "gajakesari",
      name: "Gajakesari Yoga",
      category: "lunar",
      present,
      requiresLagna: false,
      planets: ["jupiter", "moon"],
      rule: "Jupiter in a kendra (1st, 4th, 7th or 10th house) counted from the Moon.",
      evidence: `Jupiter is in house ${h} from the Moon.`,
      source: "Brihat Parashara Hora Shastra; Phaladeepika",
      caveat: present && weak.length ? `Traditional texts say the yoga is weaker when ${weak.join(" and ")}.` : undefined,
    });
  }

  // Budhaditya
  {
    const present = planet(chart, "mercury").sign === sun.sign;
    out.push({
      id: "budhaditya",
      name: "Budhaditya Yoga",
      category: "solar",
      present,
      requiresLagna: false,
      planets: ["sun", "mercury"],
      rule: "Sun and Mercury in the same sign.",
      evidence: present ? `Both are in ${signName(sun.sign)}.` : "Sun and Mercury are in different signs.",
      source: "Popular Parashari tradition",
      caveat: present
        ? "Mercury never strays far from the Sun, so this combination is common. Many astrologers give it weight only when Mercury is not combust."
        : undefined,
    });
  }

  // Chandra–Mangala
  {
    const present = planet(chart, "mars").sign === moon.sign;
    out.push({
      id: "chandra-mangala",
      name: "Chandra-Mangala Yoga",
      category: "lunar",
      present,
      requiresLagna: false,
      planets: ["moon", "mars"],
      rule: "Moon and Mars in the same sign.",
      evidence: present ? `Both are in ${signName(moon.sign)}.` : "Moon and Mars are in different signs.",
      source: "Phaladeepika",
    });
  }

  // Sunapha / Anapha / Durudhara / Kemadruma (planets other than Sun, Rahu, Ketu around the Moon)
  {
    const others = SEVEN_GRAHAS.filter((id) => id !== "sun" && id !== "moon");
    const in2 = others.filter((id) => fromMoon(id) === 2);
    const in12 = others.filter((id) => fromMoon(id) === 12);
    const names = (xs: PlanetId[]) => xs.map(P).join(", ");
    out.push({
      id: "sunapha",
      name: "Sunapha Yoga",
      category: "lunar",
      present: in2.length > 0 && in12.length === 0,
      requiresLagna: false,
      planets: ["moon", ...in2],
      rule: "One or more planets (not the Sun, Rahu or Ketu) in the 2nd house from the Moon, and none in the 12th.",
      evidence: in2.length ? `In the 2nd from the Moon: ${names(in2)}.` : "No planet in the 2nd from the Moon.",
      source: "Brihat Parashara Hora Shastra",
    });
    out.push({
      id: "anapha",
      name: "Anapha Yoga",
      category: "lunar",
      present: in12.length > 0 && in2.length === 0,
      requiresLagna: false,
      planets: ["moon", ...in12],
      rule: "One or more planets (not the Sun, Rahu or Ketu) in the 12th house from the Moon, and none in the 2nd.",
      evidence: in12.length ? `In the 12th from the Moon: ${names(in12)}.` : "No planet in the 12th from the Moon.",
      source: "Brihat Parashara Hora Shastra",
    });
    out.push({
      id: "durudhara",
      name: "Durudhara Yoga",
      category: "lunar",
      present: in2.length > 0 && in12.length > 0,
      requiresLagna: false,
      planets: ["moon", ...in2, ...in12],
      rule: "Planets (not the Sun, Rahu or Ketu) on both sides of the Moon: the 2nd and the 12th houses from it.",
      evidence: `2nd from the Moon: ${in2.length ? names(in2) : "none"}; 12th: ${in12.length ? names(in12) : "none"}.`,
      source: "Brihat Parashara Hora Shastra",
    });

    const basic = in2.length === 0 && in12.length === 0;
    const cancels: string[] = [];
    if (basic) {
      const conjunct = others.filter((id) => planet(chart, id).sign === moon.sign);
      if (conjunct.length) cancels.push(`${names(conjunct)} with the Moon`);
      const kendraFromMoon = others.filter((id) => [4, 7, 10].includes(fromMoon(id)));
      if (kendraFromMoon.length) cancels.push(`${names(kendraFromMoon)} in a kendra from the Moon`);
      if (hasLagna) {
        const kendraFromLagna = SEVEN_GRAHAS.filter((id) => KENDRAS.includes(planet(chart, id).house) && id !== "sun");
        if (kendraFromLagna.length) cancels.push(`${names(kendraFromLagna)} in a kendra from the Lagna`);
      }
    }
    out.push({
      id: "kemadruma",
      name: "Kemadruma Yoga",
      category: "lunar",
      present: basic,
      cancelled: basic && cancels.length > 0,
      requiresLagna: false,
      planets: ["moon"],
      rule: "No planet (other than the Sun, Rahu or Ketu) in the 2nd or 12th house from the Moon.",
      evidence: basic
        ? cancels.length
          ? `The basic condition is met, and commonly cited cancelling factors are present: ${cancels.join("; ")}.`
          : "The basic condition is met and no commonly cited cancelling factor was found."
        : "Planets are present next to the Moon, so this yoga does not form.",
      source: "Brihat Parashara Hora Shastra; cancellations as listed in Phaladeepika",
      caveat: basic
        ? "Texts list many cancellation conditions, and astrologers weigh them differently. This combination describes emotional self-reliance as often as difficulty."
        : undefined,
    });
  }

  // Vesi / Vasi / Ubhayachari (planets other than Moon, Rahu, Ketu around the Sun)
  {
    const others = SEVEN_GRAHAS.filter((id) => id !== "sun" && id !== "moon");
    const in2 = others.filter((id) => fromSun(id) === 2);
    const in12 = others.filter((id) => fromSun(id) === 12);
    const names = (xs: PlanetId[]) => xs.map(P).join(", ");
    const add = (id: string, name: string, present: boolean, rule: string) =>
      out.push({
        id,
        name,
        category: "solar",
        present,
        requiresLagna: false,
        planets: ["sun", ...in2, ...in12],
        rule,
        evidence: `2nd from the Sun: ${in2.length ? names(in2) : "none"}; 12th: ${in12.length ? names(in12) : "none"}.`,
        source: "Brihat Parashara Hora Shastra",
      });
    add("vesi", "Vesi Yoga", in2.length > 0 && in12.length === 0, "Planets (not the Moon, Rahu or Ketu) in the 2nd house from the Sun only.");
    add("vasi", "Vasi Yoga", in12.length > 0 && in2.length === 0, "Planets (not the Moon, Rahu or Ketu) in the 12th house from the Sun only.");
    add("ubhayachari", "Ubhayachari Yoga", in2.length > 0 && in12.length > 0, "Planets (not the Moon, Rahu or Ketu) in both the 2nd and 12th houses from the Sun.");
  }

  if (!hasLagna) return out;

  // Pancha Mahapurusha
  const mp: Array<[PlanetId, string, string]> = [
    ["mars", "ruchaka", "Ruchaka Yoga"],
    ["mercury", "bhadra", "Bhadra Yoga"],
    ["jupiter", "hamsa", "Hamsa Yoga"],
    ["venus", "malavya", "Malavya Yoga"],
    ["saturn", "shasha", "Shasha Yoga"],
  ];
  for (const [id, key, name] of mp) {
    const p = planet(chart, id);
    const strong = p.dignity === "own" || p.dignity === "moolatrikona" || p.dignity === "exalted";
    const inKendra = KENDRAS.includes(p.house);
    out.push({
      id: key,
      name,
      category: "mahapurusha",
      present: strong && inKendra,
      requiresLagna: true,
      planets: [id],
      rule: `${P(id)} in its own or exaltation sign, and in a kendra (1st, 4th, 7th or 10th) from the Lagna.`,
      evidence: `${P(id)} is in ${signName(p.sign)} (${p.dignity ?? "unassessed"}), house ${p.house}.`,
      source: "Brihat Parashara Hora Shastra (Pancha Mahapurusha)",
    });
  }

  // Yogakaraka: one planet owning both a kendra (4/7/10) and a trikona (5/9)
  {
    const owners = new Map<PlanetId, number[]>();
    chart.houses.forEach((h) => owners.set(h.lord, [...(owners.get(h.lord) ?? []), h.number]));
    for (const [id, hs] of owners) {
      const k = hs.filter((h) => [4, 7, 10].includes(h));
      const t = hs.filter((h) => [5, 9].includes(h));
      if (k.length && t.length) {
        out.push({
          id: `yogakaraka-${id}`,
          name: `${P(id)} as Yogakaraka`,
          category: "raja",
          present: true,
          requiresLagna: true,
          planets: [id],
          rule: "A single planet that rules both a kendra (4th, 7th or 10th) and a trikona (5th or 9th) from the Lagna.",
          evidence: `${P(id)} rules houses ${hs.join(" and ")} for ${/^[AEIOU]/.test(signName(chart.lagna!.sign)) ? "an" : "a"} ${signName(chart.lagna!.sign)} Lagna.`,
          source: "Brihat Parashara Hora Shastra",
        });
      }
    }
  }

  // Kendra–trikona raja yoga: conjunction, mutual aspect, or exchange of a kendra lord and a trikona lord
  {
    const found: string[] = [];
    const involved = new Set<PlanetId>();
    const seen = new Set<string>();
    for (const k of KENDRAS) {
      for (const t of TRIKONAS) {
        if (k === 1 && t === 1) continue;
        const a = lordOfHouse(chart, k);
        const b = lordOfHouse(chart, t);
        if (a === b) continue;
        const key = [a, b].sort().join("-");
        if (seen.has(key)) continue;
        const pa = planet(chart, a);
        const pb = planet(chart, b);
        let how = "";
        if (pa.sign === pb.sign) how = `together in ${signName(pa.sign)}`;
        else if (aspects(a, pa.sign, pb.sign) && aspects(b, pb.sign, pa.sign)) how = "in mutual aspect";
        else if (SIGNS[pa.sign]!.lord === b && SIGNS[pb.sign]!.lord === a) how = "exchanging signs";
        if (how) {
          seen.add(key);
          involved.add(a).add(b);
          found.push(`${P(a)} (lord of ${k}) and ${P(b)} (lord of ${t}) ${how}`);
        }
      }
    }
    out.push({
      id: "raja-kendra-trikona",
      name: "Raja Yoga (kendra–trikona)",
      category: "raja",
      present: found.length > 0,
      requiresLagna: true,
      planets: [...involved],
      rule: "A lord of a kendra (1, 4, 7, 10) associated with a lord of a trikona (1, 5, 9) by conjunction, mutual aspect or sign exchange.",
      evidence: found.length ? found.join("; ") + "." : "No such association found.",
      source: "Brihat Parashara Hora Shastra",
      caveat: found.length
        ? "Some form of this yoga appears in many charts. Its results are traditionally linked to the dashas of the planets involved."
        : undefined,
    });
  }

  // Viparita raja yoga: lords of 6, 8, 12 placed in 6, 8 or 12
  {
    const names: Record<number, [string, string]> = { 6: ["harsha", "Harsha"], 8: ["sarala", "Sarala"], 12: ["vimala", "Vimala"] };
    for (const h of [6, 8, 12]) {
      const lord = lordOfHouse(chart, h);
      const p = planet(chart, lord);
      const present = [6, 8, 12].includes(p.house);
      out.push({
        id: `viparita-${names[h]![0]}`,
        name: `${names[h]![1]} Yoga (Viparita Raja)`,
        category: "raja",
        present,
        requiresLagna: true,
        planets: [lord],
        rule: `The lord of the ${h}th house placed in the 6th, 8th or 12th house.`,
        evidence: `${P(lord)}, lord of the ${h}th, is in house ${p.house}.`,
        source: "Brihat Parashara Hora Shastra; Uttara Kalamrita",
      });
    }
  }

  // Dhana yoga: lord of 2 or 11 together with lord of 1, 5 or 9
  {
    const found: string[] = [];
    const involved = new Set<PlanetId>();
    for (const w of [2, 11]) {
      for (const t of [1, 5, 9]) {
        const a = lordOfHouse(chart, w);
        const b = lordOfHouse(chart, t);
        if (a === b) continue;
        if (planet(chart, a).sign === planet(chart, b).sign) {
          found.push(`${P(a)} (lord of ${w}) with ${P(b)} (lord of ${t})`);
          involved.add(a).add(b);
        }
      }
    }
    out.push({
      id: "dhana",
      name: "Dhana Yoga",
      category: "dhana",
      present: found.length > 0,
      requiresLagna: true,
      planets: [...involved],
      rule: "The lord of the 2nd or 11th house in the same sign as the lord of the 1st, 5th or 9th house.",
      evidence: found.length ? Array.from(new Set(found)).join("; ") + "." : "No such conjunction found.",
      source: "Brihat Parashara Hora Shastra (Dhana Yoga chapter, simplified to conjunction)",
      caveat: "Classical texts describe many dhana yogas; this checks the most common one only.",
    });
  }

  // Parivartana: two planets in each other's signs
  {
    const pairs: string[] = [];
    const involved = new Set<PlanetId>();
    for (let i = 0; i < 7; i++) {
      for (let j = i + 1; j < 7; j++) {
        const a = SEVEN_GRAHAS[i]!;
        const b = SEVEN_GRAHAS[j]!;
        const pa = planet(chart, a);
        const pb = planet(chart, b);
        if (SIGNS[pa.sign]!.lord === b && SIGNS[pb.sign]!.lord === a) {
          pairs.push(`${P(a)} in ${signName(pa.sign)} and ${P(b)} in ${signName(pb.sign)}`);
          involved.add(a).add(b);
        }
      }
    }
    out.push({
      id: "parivartana",
      name: "Parivartana Yoga (sign exchange)",
      category: "other",
      present: pairs.length > 0,
      requiresLagna: true,
      planets: [...involved],
      rule: "Two planets each occupying a sign ruled by the other.",
      evidence: pairs.length ? pairs.join("; ") + "." : "No sign exchange found.",
      source: "Brihat Parashara Hora Shastra; Phaladeepika",
    });
  }

  return out;
}
