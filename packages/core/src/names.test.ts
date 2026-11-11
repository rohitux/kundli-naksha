import { describe, expect, it } from "vitest";
import { NAMAKSHAR, namaksharFor, namesFor, nakshatrasForName, openingSyllable } from "./names";

describe("namakshar", () => {
  it("has four syllables for each of the 27 nakshatras", () => {
    expect(NAMAKSHAR).toHaveLength(27);
    for (const n of NAMAKSHAR) expect(n).toHaveLength(4);
  });
  it("gives the syllable for a pada", () => {
    expect(namaksharFor(0, 1).en).toBe("Chu");
    expect(namaksharFor(26, 4).en).toBe("Chi");
  });
  it("normalises vowels and conjuncts", () => {
    expect(openingSyllable("कीर्ति")).toEqual(["क", "ी"]);
    expect(openingSyllable("किशन")).toEqual(["क", "ी"]);
    expect(openingSyllable("प्रिया")).toEqual(["प", "ी"]);
    expect(openingSyllable("आरव")).toEqual(["अ", ""]);
  });
  it("finds names for a nakshatra", () => {
    const magha = namesFor(9).map((n) => n.en);
    expect(magha).toContain("Meera");
    expect(magha).toContain("Manav");
    expect(namesFor(9, 1).every((n) => n.syllable === "Ma")).toBe(true);
    expect(namesFor(2, undefined, "f").every((n) => n.gender === "f")).toBe(true);
  });
  it("maps a name back to its nakshatra pada", () => {
    expect(nakshatrasForName("राधा")).toEqual([{ nakshatra: 13, pada: 3 }]);
  });
});

import { rashiFromName, rashiOfPada } from "./names";
import { numerology } from "./numerology";
import { rashifal } from "./rashifal";

describe("rashi by name", () => {
  it("maps padas to signs (nine per sign)", () => {
    expect(rashiOfPada(0, 1)).toBe(0); // Ashwini 1 → Mesha
    expect(rashiOfPada(2, 1)).toBe(0); // Krittika 1 → Mesha
    expect(rashiOfPada(2, 2)).toBe(1); // Krittika 2 → Vrishabha
    expect(rashiOfPada(26, 4)).toBe(11); // Revati 4 → Meena
  });
  it("finds the rashi from an English or Hindi name", () => {
    expect(rashiFromName("Rohit").map((r) => r.rashi)).toContain(6); // "Ro" Swati → Tula
    expect(rashiFromName("राधा")[0]!.rashi).toBe(6); // "रा" Chitra 3 → Tula
    expect(rashiFromName("Meera")[0]!.rashi).toBe(4); // "Mi" Magha → Simha
  });
});

describe("numerology", () => {
  it("computes moolank, bhagyank and the Chaldean name number", () => {
    const r = numerology("1990-08-15", "Ananya");
    expect(r.moolank).toBe(6); // 1 + 5
    expect(r.bhagyank).toBe(6); // 1+9+9+0+0+8+1+5 = 33 → 6
    expect(r.nameNumber).toBe(5); // A1 N5 A1 N5 Y1 A1 = 14 → 5
  });
});

describe("rashifal", () => {
  it("scores every sign and flags Chandrashtama", () => {
    const signs = { sun: 6, moon: 7, mars: 4, mercury: 6, jupiter: 3, venus: 5, saturn: 11, rahu: 9, ketu: 3 } as const;
    const aries = rashifal(0, signs, 3);
    expect(aries.moonHouse).toBe(8);
    expect(aries.tone).not.toBe("good");
    expect(aries.headline.en).toMatch(/Chandrashtama/);
    expect(rashifal(11, signs, 3).sadeSati).toBe(true); // Saturn in Pisces for Pisces
    for (let s = 0; s < 12; s++) {
      const f = rashifal(s, signs, 3);
      expect(f.score).toBeGreaterThanOrEqual(20);
      expect(f.score).toBeLessThanOrEqual(95);
    }
  });
});
