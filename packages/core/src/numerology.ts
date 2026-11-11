/**
 * Indian numerology (Ank Jyotish): Moolank (psychic number) from the birth day,
 * Bhagyank (destiny number) from the full date, and the name number in the
 * Chaldean system. Numbers map to grahas as commonly taught in India
 * (1 Sun, 2 Moon, 3 Jupiter, 4 Rahu, 5 Mercury, 6 Venus, 7 Ketu, 8 Saturn, 9 Mars).
 * A traditional system, presented as such.
 */
import type { PlanetId } from "@naksha/engine";

type L = { en: string; hi: string };

export const NUMBER_INFO: Record<number, { planet: PlanetId; traits: L; days: string; colours: string; friends: number[] }> = {
  1: { planet: "sun", traits: { en: "Leadership, independence, a strong sense of self and purpose.", hi: "नेतृत्व, आत्मनिर्भरता, स्पष्ट उद्देश्य।" }, days: "Sunday, Monday", colours: "Gold, orange, yellow", friends: [2, 3, 9] },
  2: { planet: "moon", traits: { en: "Sensitivity, imagination, diplomacy and care for others.", hi: "संवेदनशीलता, कल्पनाशीलता, कूटनीति और दूसरों की परवाह।" }, days: "Monday, Friday", colours: "White, cream, light green", friends: [1, 3, 7] },
  3: { planet: "jupiter", traits: { en: "Wisdom, optimism, teaching and a love of learning.", hi: "ज्ञान, आशावाद, शिक्षण और सीखने की लगन।" }, days: "Thursday", colours: "Yellow, purple", friends: [1, 2, 9] },
  4: { planet: "rahu", traits: { en: "Original thinking, hard work, a habit of questioning the usual way.", hi: "मौलिक सोच, परिश्रम, परंपरा पर प्रश्न।" }, days: "Saturday, Sunday", colours: "Blue, grey", friends: [1, 5, 6] },
  5: { planet: "mercury", traits: { en: "Quick mind, communication, trade and adaptability.", hi: "तेज़ बुद्धि, संवाद, व्यापार और अनुकूलन।" }, days: "Wednesday", colours: "Green, light grey", friends: [1, 4, 6] },
  6: { planet: "venus", traits: { en: "Harmony, beauty, family warmth and artistic taste.", hi: "सामंजस्य, सौंदर्य, पारिवारिक स्नेह और कला।" }, days: "Friday", colours: "Pink, white, light blue", friends: [3, 5, 9] },
  7: { planet: "ketu", traits: { en: "Introspection, intuition, research and spiritual interest.", hi: "आत्मचिंतन, अंतर्ज्ञान, शोध और आध्यात्मिक रुचि।" }, days: "Monday, Sunday", colours: "White, light green", friends: [2, 4, 6] },
  8: { planet: "saturn", traits: { en: "Patience, discipline, endurance and steady long-term effort.", hi: "धैर्य, अनुशासन, सहनशक्ति और दीर्घकालिक परिश्रम।" }, days: "Saturday", colours: "Dark blue, black", friends: [4, 5, 6] },
  9: { planet: "mars", traits: { en: "Energy, courage, drive and a protective nature.", hi: "ऊर्जा, साहस, लगन और रक्षक स्वभाव।" }, days: "Tuesday", colours: "Red, coral", friends: [1, 3, 6] },
};

/** Chaldean letter values (no 9: it is considered sacred in that system). */
const CHALDEAN: Record<string, number> = {
  a: 1, i: 1, j: 1, q: 1, y: 1,
  b: 2, k: 2, r: 2,
  c: 3, g: 3, l: 3, s: 3,
  d: 4, m: 4, t: 4,
  e: 5, h: 5, n: 5, x: 5,
  u: 6, v: 6, w: 6,
  o: 7, z: 7,
  f: 8, p: 8,
};

export function reduce(n: number): number {
  let x = Math.abs(Math.trunc(n));
  while (x > 9) x = String(x).split("").reduce((s, d) => s + Number(d), 0);
  return x;
}

export interface NumerologyResult {
  moolank: number;
  bhagyank: number;
  nameNumber: number | null;
  /** Compound (unreduced) name total, for those who read it. */
  nameCompound: number | null;
  compatible: boolean | null;
}

/** @param date YYYY-MM-DD */
export function numerology(date: string, name?: string): NumerologyResult {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  const moolank = reduce(d);
  const bhagyank = reduce(String(y).split("").reduce((s, c) => s + Number(c), 0) + reduce(m) + reduce(d));
  const letters = (name ?? "").toLowerCase().replace(/[^a-z]/g, "");
  const nameCompound = letters ? letters.split("").reduce((s, c) => s + (CHALDEAN[c] ?? 0), 0) : null;
  const nameNumber = nameCompound === null ? null : reduce(nameCompound);
  const compatible = nameNumber === null ? null : nameNumber === moolank || nameNumber === bhagyank || NUMBER_INFO[bhagyank]!.friends.includes(nameNumber);
  return { moolank, bhagyank, nameNumber, nameCompound, compatible };
}
