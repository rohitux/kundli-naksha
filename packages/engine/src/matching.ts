/**
 * Ashtakoota (Guna Milan), North Indian convention, 36 points.
 *
 * The traditional tables assign roles: "bride" (kanya) and "groom" (vara).
 * Varna, Vashya, Gana and Graha Maitri tables are not symmetric, so the role
 * assignment matters and is shown to the user. Tables follow the version
 * printed in widely used North Indian almanacs; they are flagged for
 * astrologer review in docs/04-calculation-methodology.md.
 */
import { type Chart, planet } from "./chart";
import { NAKSHATRAS, type PlanetId, SIGNS, type Yoni, naturalRelation } from "./constants";
import { mangalDosha, type MangalDoshaResult } from "./dosha";

export type Role = "bride" | "groom";

export interface MoonFacts {
  sign: number;
  nakshatra: number;
  pada: number;
  longitude: number;
}

export interface KootaResult {
  id: "varna" | "vashya" | "tara" | "yoni" | "graha-maitri" | "gana" | "bhakoot" | "nadi";
  name: string;
  max: number;
  score: number;
  /** Plain description of what this koota compares. */
  compares: string;
  bride: string;
  groom: string;
  explanation: string;
}

export interface MatchResult {
  total: number;
  max: 36;
  kootas: KootaResult[];
  nadiDosha: { present: boolean; exceptions: string[] };
  bhakootDosha: { present: boolean; kind: string | null; exceptions: string[] };
  mangal: { bride: MangalDoshaResult; groom: MangalDoshaResult; note: string };
  method: string;
}

// ---------- Varna ----------
const VARNA_NAMES = ["Shudra", "Vaishya", "Kshatriya", "Brahmin"] as const;
/** Varna rank by Moon sign element: water 3 (Brahmin), fire 2 (Kshatriya), earth 1 (Vaishya), air 0 (Shudra). */
function varnaOf(sign: number): number {
  return [2, 1, 0, 3][sign % 4]!;
}

// ---------- Vashya ----------
type VashyaGroup = "chatushpada" | "manava" | "jalachara" | "vanachara" | "keeta";
const VASHYA_LABEL: Record<VashyaGroup, string> = {
  chatushpada: "Chatushpada (quadruped)",
  manava: "Manava (human)",
  jalachara: "Jalachara (water-dwelling)",
  vanachara: "Vanachara (wild)",
  keeta: "Keeta (insect)",
};
function vashyaOf(m: MoonFacts): VashyaGroup {
  const deg = m.longitude - m.sign * 30;
  switch (m.sign) {
    case 0:
    case 1:
      return "chatushpada";
    case 2:
    case 5:
    case 6:
    case 10:
      return "manava";
    case 3:
    case 11:
      return "jalachara";
    case 4:
      return "vanachara";
    case 7:
      return "keeta";
    case 8:
      return deg < 15 ? "manava" : "chatushpada";
    case 9:
      return deg < 15 ? "chatushpada" : "jalachara";
    default:
      return "manava";
  }
}
const VASHYA_ORDER: VashyaGroup[] = ["chatushpada", "manava", "jalachara", "vanachara", "keeta"];
/** Rows: groom; columns: bride. */
const VASHYA_TABLE = [
  [2, 1, 1, 0.5, 1],
  [1, 2, 0.5, 0, 1],
  [1, 0.5, 2, 1, 1],
  [0.5, 0, 1, 2, 0],
  [1, 1, 1, 0, 2],
];

// ---------- Yoni ----------
const YONI_ORDER: Yoni[] = [
  "horse",
  "elephant",
  "sheep",
  "serpent",
  "dog",
  "cat",
  "rat",
  "cow",
  "buffalo",
  "tiger",
  "deer",
  "monkey",
  "mongoose",
  "lion",
];
export const YONI_TABLE = [
  //Hor Ele She Ser Dog Cat Rat Cow Buf Tig Dee Mon Mgo Lio
  [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 3, 3, 2, 1], // horse
  [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0], // elephant
  [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1], // sheep
  [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2], // serpent
  [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1], // dog
  [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1], // cat
  [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2], // rat
  [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1], // cow
  [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1], // buffalo
  [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1], // tiger
  [3, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1], // deer
  [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2], // monkey
  [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2], // mongoose
  [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4], // lion
];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// ---------- Gana ----------
const GANA_ORDER = ["deva", "manushya", "rakshasa"] as const;
/** Rows: groom; columns: bride. */
const GANA_TABLE = [
  [6, 6, 1],
  [5, 6, 0],
  [1, 0, 6],
];

// ---------- Graha Maitri ----------
function maitriScore(a: PlanetId, b: PlanetId): number {
  if (a === b) return 5;
  const r1 = naturalRelation(a, b);
  const r2 = naturalRelation(b, a);
  const set = [r1, r2].sort().join("+");
  switch (set) {
    case "friend+friend":
      return 5;
    case "friend+neutral":
      return 4;
    case "neutral+neutral":
      return 3;
    case "enemy+friend":
      return 1;
    case "enemy+neutral":
      return 0.5;
    default:
      return 0;
  }
}

export function moonFacts(chart: Chart): MoonFacts {
  const m = planet(chart, "moon");
  return { sign: m.sign, nakshatra: m.nakshatra, pada: m.pada, longitude: m.longitude };
}

export function ashtakoota(bride: MoonFacts, groom: MoonFacts): Omit<MatchResult, "mangal"> {
  const kootas: KootaResult[] = [];
  const nakB = NAKSHATRAS[bride.nakshatra]!;
  const nakG = NAKSHATRAS[groom.nakshatra]!;

  // 1. Varna (1)
  {
    const vb = varnaOf(bride.sign);
    const vg = varnaOf(groom.sign);
    kootas.push({
      id: "varna",
      name: "Varna",
      max: 1,
      score: vg >= vb ? 1 : 0,
      compares: "Temperament and approach to work, from the Moon sign's element.",
      bride: VARNA_NAMES[vb]!,
      groom: VARNA_NAMES[vg]!,
      explanation: "The point is given when the groom's varna is the same as or higher than the bride's in the traditional order.",
    });
  }
  // 2. Vashya (2)
  {
    const gb = vashyaOf(bride);
    const gg = vashyaOf(groom);
    kootas.push({
      id: "vashya",
      name: "Vashya",
      max: 2,
      score: VASHYA_TABLE[VASHYA_ORDER.indexOf(gg)]![VASHYA_ORDER.indexOf(gb)]!,
      compares: "Mutual influence and attraction, from the Moon sign's nature.",
      bride: VASHYA_LABEL[gb],
      groom: VASHYA_LABEL[gg],
      explanation: "Same group scores highest; groups traditionally considered natural adversaries score lowest.",
    });
  }
  // 3. Tara (3)
  {
    const count = (from: number, to: number) => ((to - from + 27) % 27) + 1;
    const good = (n: number) => ![3, 5, 7].includes(n % 9 === 0 ? 9 : n % 9);
    const fromBride = count(bride.nakshatra, groom.nakshatra);
    const fromGroom = count(groom.nakshatra, bride.nakshatra);
    const score = (good(fromBride) ? 1.5 : 0) + (good(fromGroom) ? 1.5 : 0);
    kootas.push({
      id: "tara",
      name: "Tara",
      max: 3,
      score,
      compares: "Wellbeing and fortune, by counting nakshatras from each person to the other.",
      bride: nakB.sa,
      groom: nakG.sa,
      explanation: `Counting from the bride gives ${fromBride}, from the groom ${fromGroom}. Remainders of 3, 5 or 7 after dividing by 9 are traditionally unfavourable; each favourable direction gives 1.5.`,
    });
  }
  // 4. Yoni (4)
  {
    const yb = nakB.yoni;
    const yg = nakG.yoni;
    kootas.push({
      id: "yoni",
      name: "Yoni",
      max: 4,
      score: YONI_TABLE[YONI_ORDER.indexOf(yg)]![YONI_ORDER.indexOf(yb)]!,
      compares: "Physical and instinctive compatibility, from each nakshatra's animal symbol.",
      bride: cap(yb),
      groom: cap(yg),
      explanation: "Same animal scores 4; animals traditionally described as natural enemies score 0.",
    });
  }
  // 5. Graha Maitri (5)
  {
    const lb = SIGNS[bride.sign]!.lord;
    const lg = SIGNS[groom.sign]!.lord;
    kootas.push({
      id: "graha-maitri",
      name: "Graha Maitri",
      max: 5,
      score: maitriScore(lg, lb),
      compares: "Mental affinity and friendship, from the lords of the two Moon signs.",
      bride: `${cap(lb)} (lord of ${SIGNS[bride.sign]!.en})`,
      groom: `${cap(lg)} (lord of ${SIGNS[groom.sign]!.en})`,
      explanation: "Based on the natural friendship between the two sign lords: mutual friends score 5, mutual enemies 0.",
    });
  }
  // 6. Gana (6)
  {
    const gb = nakB.gana;
    const gg = nakG.gana;
    kootas.push({
      id: "gana",
      name: "Gana",
      max: 6,
      score: GANA_TABLE[GANA_ORDER.indexOf(gg)]![GANA_ORDER.indexOf(gb)]!,
      compares: "Temperament, from each nakshatra's gana: Deva, Manushya or Rakshasa.",
      bride: cap(gb),
      groom: cap(gg),
      explanation: "Same gana scores 6. Deva with Rakshasa, or Manushya with Rakshasa, scores low in the traditional table.",
    });
  }
  // 7. Bhakoot (7)
  const bFromB = ((groom.sign - bride.sign + 12) % 12) + 1;
  const bFromG = ((bride.sign - groom.sign + 12) % 12) + 1;
  const pair = [bFromB, bFromG].sort((a, b) => a - b).join("/");
  const bhakootBad: Record<string, string> = { "2/12": "Dwi-dwadasha (2/12)", "5/9": "Nava-panchama (5/9)", "6/8": "Shadashtaka (6/8)" };
  const bhakootKind = bhakootBad[pair] ?? null;
  kootas.push({
    id: "bhakoot",
    name: "Bhakoot",
    max: 7,
    score: bhakootKind ? 0 : 7,
    compares: "Family welfare and shared prosperity, from the distance between the two Moon signs.",
    bride: SIGNS[bride.sign]!.en,
    groom: SIGNS[groom.sign]!.en,
    explanation: bhakootKind
      ? `The Moon signs are in a ${bhakootKind} relationship, which the tradition scores 0.`
      : `The Moon signs are ${pair} apart, which the tradition scores in full.`,
  });
  // 8. Nadi (8)
  const nadiSame = nakB.nadi === nakG.nadi;
  kootas.push({
    id: "nadi",
    name: "Nadi",
    max: 8,
    score: nadiSame ? 0 : 8,
    compares: "Constitution (Adi, Madhya, Antya nadi), from the nakshatras.",
    bride: cap(nakB.nadi),
    groom: cap(nakG.nadi),
    explanation: nadiSame ? "Both share the same nadi, which the tradition scores 0." : "The nadis differ, which the tradition scores in full.",
  });

  const nadiExceptions: string[] = [];
  if (nadiSame) {
    if (bride.nakshatra === groom.nakshatra && bride.pada !== groom.pada) nadiExceptions.push("Same nakshatra but different padas.");
    if (bride.sign === groom.sign && bride.nakshatra !== groom.nakshatra) nadiExceptions.push("Same Moon sign but different nakshatras.");
    if (bride.nakshatra === groom.nakshatra && bride.sign !== groom.sign) nadiExceptions.push("Same nakshatra but different Moon signs.");
  }
  const bhakootExceptions: string[] = [];
  if (bhakootKind) {
    const lb = SIGNS[bride.sign]!.lord;
    const lg = SIGNS[groom.sign]!.lord;
    if (lb === lg) bhakootExceptions.push(`Both Moon signs are ruled by ${cap(lb)}.`);
    else if (naturalRelation(lb, lg) === "friend" && naturalRelation(lg, lb) === "friend")
      bhakootExceptions.push(`The sign lords ${cap(lb)} and ${cap(lg)} are natural friends.`);
  }

  return {
    total: kootas.reduce((s, k) => s + k.score, 0),
    max: 36,
    kootas,
    nadiDosha: { present: nadiSame, exceptions: nadiExceptions },
    bhakootDosha: { present: bhakootKind !== null, kind: bhakootKind, exceptions: bhakootExceptions },
    method: "Ashtakoota, North Indian convention, Moon-based, roles as assigned by the user. Exceptions are reported, not added back to the score.",
  };
}

export function matchCharts(brideChart: Chart, groomChart: Chart): MatchResult {
  const base = ashtakoota(moonFacts(brideChart), moonFacts(groomChart));
  const bride = mangalDosha(brideChart);
  const groom = mangalDosha(groomChart);
  let note: string;
  if (bride.effective && groom.effective) note = "Both charts show Mangal dosha. Many traditions consider this mutually balancing.";
  else if (!bride.effective && !groom.effective) note = "Neither chart shows Mangal dosha after commonly cited cancellations.";
  else note = "One chart shows Mangal dosha and the other does not. Traditions differ on how much weight to give this; discuss it with an astrologer you trust if it matters to your family.";
  return { ...base, mangal: { bride, groom, note } };
}
