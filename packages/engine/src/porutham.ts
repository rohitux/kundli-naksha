/**
 * Dasha Porutham (South Indian ten-point matching) and Papasamya (balance of
 * malefic influence). Counts run from the bride's nakshatra or sign to the
 * groom's, as in Tamil and Kerala practice. Rajju and Vedha are treated as
 * essential. Tables are listed in docs/04-calculation-methodology.md.
 */
import { type Chart, planet } from "./chart";
import { NAKSHATRAS, type PlanetId, SIGNS, naturalRelation } from "./constants";
import { type MoonFacts, YONI_TABLE } from "./matching";

export type PoruthamId = "dina" | "gana" | "mahendra" | "stree-deergha" | "yoni" | "rasi" | "rasi-adhipathi" | "vasya" | "rajju" | "vedha";
export type PoruthamGrade = "good" | "average" | "poor";

export interface PoruthamItem {
  id: PoruthamId;
  name: string;
  grade: PoruthamGrade;
  essential: boolean;
  explanation: string;
}

export interface PoruthamResult {
  items: PoruthamItem[];
  matched: number;
  /** False when Rajju or Vedha fails. */
  essentialsOk: boolean;
  method: string;
}

const RAJJU = ["Paada (feet)", "Kati (waist)", "Nabhi (navel)", "Kanta (neck)", "Siro (head)", "Kanta (neck)", "Nabhi (navel)", "Kati (waist)", "Paada (feet)"];
const rajjuOf = (nak: number) => RAJJU[nak % 9]!;

/** Vedha pairs by 1-based nakshatra number; Mrigashira, Chitra and Dhanishta obstruct one another. */
function vedha(a: number, b: number): boolean {
  const x = a + 1;
  const y = b + 1;
  const trio = [5, 14, 23];
  if (trio.includes(x) && trio.includes(y) && x !== y) return true;
  const s = x + y;
  if (x === y) return false;
  if (s === 19 && Math.max(x, y) <= 18) return true;
  if (s === 28 && Math.min(x, y) >= 6 && Math.min(x, y) <= 9) return true;
  if (s === 37 && Math.min(x, y) >= 10 && Math.min(x, y) <= 13) return true;
  return false;
}

/** Vasya: signs each sign attracts (index 0 = Mesha). */
const VASYA: number[][] = [[4, 7], [3, 6], [5], [7, 8], [6], [2, 11], [9, 5], [3], [11], [0, 10], [0], [9]];

const count = (from: number, to: number, n: number) => ((to - from + n) % n) + 1;

export function porutham(bride: MoonFacts, groom: MoonFacts): PoruthamResult {
  const items: PoruthamItem[] = [];
  const n = count(bride.nakshatra, groom.nakshatra, 27);
  const nb = NAKSHATRAS[bride.nakshatra]!;
  const ng = NAKSHATRAS[groom.nakshatra]!;

  {
    const r = n % 9;
    const good = [2, 4, 6, 8, 0].includes(r);
    items.push({ id: "dina", name: "Dina", grade: good ? "good" : "poor", essential: false, explanation: `The groom's star is ${n} from the bride's; remainders 2, 4, 6, 8 or 0 after dividing by 9 are favourable (here ${r}).` });
  }
  {
    const same = nb.gana === ng.gana;
    const mixed = nb.gana !== "rakshasa" && ng.gana !== "rakshasa";
    items.push({ id: "gana", name: "Gana", grade: same ? "good" : mixed ? "average" : "poor", essential: false, explanation: `Bride ${nb.gana}, groom ${ng.gana}. Same gana is best; Deva with Manushya is acceptable; Rakshasa with another gana is not.` });
  }
  {
    const good = [4, 7, 10, 13, 16, 19, 22, 25].includes(n);
    items.push({ id: "mahendra", name: "Mahendra", grade: good ? "good" : "poor", essential: false, explanation: `Favourable when the groom's star is 4, 7, 10 … 25 from the bride's (here ${n}). Associated with prosperity and children.` });
  }
  {
    items.push({ id: "stree-deergha", name: "Stree Deergha", grade: n >= 13 ? "good" : n >= 7 ? "average" : "poor", essential: false, explanation: `The groom's star should be well ahead of the bride's: 13 or more is good, 7–12 acceptable (here ${n}).` });
  }
  {
    const s = YONI_TABLE[YONI_INDEX(nb.yoni)]![YONI_INDEX(ng.yoni)]!;
    items.push({ id: "yoni", name: "Yoni", grade: s >= 3 ? "good" : s === 2 ? "average" : "poor", essential: false, explanation: `Bride ${nb.yoni}, groom ${ng.yoni}. Same or friendly animals agree; hostile pairs do not.` });
  }
  {
    const r = count(bride.sign, groom.sign, 12);
    const same = r === 1 && bride.nakshatra !== groom.nakshatra;
    const good = same || [7, 9, 10, 11].includes(r);
    items.push({ id: "rasi", name: "Rasi", grade: good ? "good" : r === 1 ? "average" : "poor", essential: false, explanation: `The groom's Moon sign is ${r} from the bride's. The 7th is best; 9th, 10th and 11th are good; 2nd to 6th, 8th and 12th are not.` });
  }
  {
    const lb = SIGNS[bride.sign]!.lord;
    const lg = SIGNS[groom.sign]!.lord;
    const a = naturalRelation(lb, lg);
    const b = naturalRelation(lg, lb);
    const grade: PoruthamGrade = lb === lg || (a === "friend" && b === "friend") ? "good" : a === "enemy" || b === "enemy" ? "poor" : "average";
    items.push({ id: "rasi-adhipathi", name: "Rasi Adhipathi", grade, essential: false, explanation: `Sign lords ${cap(lb)} and ${cap(lg)}: friends or the same lord agree; enemies do not.` });
  }
  {
    const good = VASYA[bride.sign]!.includes(groom.sign) || VASYA[groom.sign]!.includes(bride.sign);
    items.push({ id: "vasya", name: "Vasya", grade: good ? "good" : "poor", essential: false, explanation: "Mutual attraction: present when one Moon sign is traditionally drawn to the other." });
  }
  {
    const rb = rajjuOf(bride.nakshatra);
    const rg = rajjuOf(groom.nakshatra);
    const ok = rb !== rg;
    items.push({ id: "rajju", name: "Rajju", grade: ok ? "good" : "poor", essential: true, explanation: ok ? `Different rajju (${rb} and ${rg}).` : `Both stars fall in the same rajju (${rb}). Most traditions treat this as a serious mismatch.` });
  }
  {
    const v = vedha(bride.nakshatra, groom.nakshatra);
    items.push({ id: "vedha", name: "Vedha", grade: v ? "poor" : "good", essential: true, explanation: v ? `${nb.sa} and ${ng.sa} obstruct each other (vedha pair).` : "The two stars are not a vedha (obstructing) pair." });
  }

  const matched = items.filter((i) => i.grade !== "poor").length;
  return {
    items,
    matched,
    essentialsOk: items.filter((i) => i.essential).every((i) => i.grade !== "poor"),
    method: "Dasha Porutham, counted from the bride's star to the groom's. Rajju and Vedha are essential.",
  };
}

const YONIS = ["horse", "elephant", "sheep", "serpent", "dog", "cat", "rat", "cow", "buffalo", "tiger", "deer", "monkey", "mongoose", "lion"];
function YONI_INDEX(y: string): number {
  const i = YONIS.indexOf(y);
  return i < 0 ? 0 : i;
}

const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);

/* ------------------------------------------------------------------ */
/* Papasamya                                                           */
/* ------------------------------------------------------------------ */

const MALEFICS: PlanetId[] = ["mars", "saturn", "sun", "rahu", "ketu"];
const DOSHA_HOUSES = [1, 2, 4, 7, 8, 12];

export interface PapaPoints {
  total: number;
  fromLagna: number;
  fromMoon: number;
  fromVenus: number;
  detail: Array<{ planet: PlanetId; from: "lagna" | "moon" | "venus"; house: number }>;
}

/** Malefics (Mars, Saturn, Sun, Rahu, Ketu) in the 1st, 2nd, 4th, 7th, 8th or 12th from Lagna, Moon and Venus; one point each. */
export function papaPoints(chart: Chart): PapaPoints {
  const refs: Array<["lagna" | "moon" | "venus", number | null]> = [
    ["lagna", chart.lagna?.sign ?? null],
    ["moon", planet(chart, "moon").sign],
    ["venus", planet(chart, "venus").sign],
  ];
  const detail: PapaPoints["detail"] = [];
  for (const [from, ref] of refs) {
    if (ref === null) continue;
    for (const id of MALEFICS) {
      const house = ((planet(chart, id).sign - ref + 12) % 12) + 1;
      if (DOSHA_HOUSES.includes(house)) detail.push({ planet: id, from, house });
    }
  }
  const by = (f: string) => detail.filter((d) => d.from === f).length;
  return { total: detail.length, fromLagna: by("lagna"), fromMoon: by("moon"), fromVenus: by("venus"), detail };
}

export function papasamya(brideChart: Chart, groomChart: Chart): { bride: PapaPoints; groom: PapaPoints; balanced: boolean; note: string } {
  const bride = papaPoints(brideChart);
  const groom = papaPoints(groomChart);
  const balanced = groom.total >= bride.total;
  return {
    bride,
    groom,
    balanced,
    note: balanced
      ? `Balanced: the groom's malefic points (${groom.total}) are equal to or more than the bride's (${bride.total}).`
      : `The bride's malefic points (${bride.total}) exceed the groom's (${groom.total}); tradition prefers the groom's to be equal or higher.`,
  };
}
