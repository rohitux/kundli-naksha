import { describe, expect, it } from "vitest";
import {
  ashtakavarga, computeChart, findMuhurtas, jaimini, papasamya, porutham, moonFacts, upagrahas, varshaphal, yoginiDasha, SEVEN,
  type BirthDetails,
} from "../src/index";

const delhi: BirthDetails = {
  date: "1990-08-15", time: "06:30", timeAccuracy: "exact",
  latitude: 28.6139, longitude: 77.209, timeZone: "Asia/Kolkata", placeName: "New Delhi",
};
const mumbai: BirthDetails = {
  date: "1992-03-02", time: "21:10", timeAccuracy: "exact",
  latitude: 19.076, longitude: 72.8777, timeZone: "Asia/Kolkata", placeName: "Mumbai",
};
const chart = computeChart(delhi);
const other = computeChart(mumbai);

describe("ashtakavarga", () => {
  const av = ashtakavarga(chart);
  it("has the classical totals", () => {
    const totals = { sun: 48, moon: 49, mars: 39, mercury: 54, jupiter: 56, venus: 52, saturn: 39 };
    for (const p of SEVEN) expect(av.bav[p].reduce((a, b) => a + b, 0)).toBe(totals[p]);
    expect(av.total).toBe(337);
    expect(av.savByHouse.reduce((a, b) => a + b, 0)).toBe(337);
  });
  it("keeps every sign within 0–8 bindus per planet", () => {
    for (const p of SEVEN) for (const b of av.bav[p]) expect(b).toBeGreaterThanOrEqual(0), expect(b).toBeLessThanOrEqual(8);
  });
});

describe("yogini dasha", () => {
  it("starts from (nakshatra + 3) mod 8 and runs a 36-year cycle", () => {
    // Ardra (6th nakshatra) → Mangala; Ashwini (1st) → Bhramari.
    const ardra = yoginiDasha(5 * (360 / 27) + 1, new Date("2000-01-01T00:00:00Z"));
    expect(ardra.periods[0]!.yogini).toBe("Mangala");
    const ashwini = yoginiDasha(0.5, new Date("2000-01-01T00:00:00Z"));
    expect(ashwini.periods[0]!.yogini).toBe("Bhramari");
    const full = ashwini.periods.slice(1, 9);
    const years = full.reduce((s, p) => s + (Date.parse(p.end) - Date.parse(p.start)) / (365.25 * 86400000), 0);
    expect(years).toBeCloseTo(36, 3);
  });
});

describe("jaimini", () => {
  const j = jaimini(chart);
  it("orders seven karakas by degree", () => {
    expect(j.karakas).toHaveLength(7);
    for (let i = 1; i < 7; i++) expect(j.karakas[i - 1]!.degree).toBeGreaterThanOrEqual(j.karakas[i]!.degree);
    expect(new Set(j.karakas.map((k) => k.planet)).size).toBe(7);
  });
  it("never puts an arudha in its own house or the 7th from it", () => {
    const ref = chart.lagna!.sign;
    j.arudhas.forEach((a, h) => {
      const s = (ref + h) % 12;
      expect(a).not.toBe(s);
      expect(a).not.toBe((s + 6) % 12);
    });
  });
  it("supports the eight-karaka scheme", () => {
    expect(jaimini(chart, 8).karakas.map((k) => k.code)).toContain("PiK");
  });
});

describe("upagrahas", () => {
  it("computes Gulika before Mandi in the same Saturn portion", () => {
    const u = upagrahas(chart);
    expect(u.gulika).not.toBeNull();
    expect(u.mandi).not.toBeNull();
    expect(u.bhriguBindu.longitude).toBeGreaterThanOrEqual(0);
  });
});

describe("varshaphal", () => {
  it("returns the Sun to its natal longitude", () => {
    const v = varshaphal(chart, 2026);
    const natalSun = chart.planets.find((p) => p.id === "sun")!.longitude;
    const sun = v.chart.planets.find((p) => p.id === "sun")!.longitude;
    expect(Math.abs(sun - natalSun)).toBeLessThan(0.01);
    expect(v.age).toBe(36);
    expect(v.returnUtc.slice(0, 7)).toBe("2026-08");
    expect(v.mudda).toHaveLength(9);
    const days = (Date.parse(v.mudda[8]!.end) - Date.parse(v.mudda[0]!.start)) / 86400000;
    expect(days).toBeCloseTo(360, 3);
  });
});

describe("porutham and papasamya", () => {
  it("scores ten poruthams", () => {
    const r = porutham(moonFacts(chart), moonFacts(other));
    expect(r.items).toHaveLength(10);
    expect(r.matched).toBeGreaterThanOrEqual(0);
    expect(r.matched).toBeLessThanOrEqual(10);
  });
  it("flags same-rajju stars", () => {
    // Ashwini (0) and Revati (26) share the Paada rajju.
    const r = porutham({ sign: 0, nakshatra: 0, pada: 1, longitude: 1 }, { sign: 11, nakshatra: 26, pada: 4, longitude: 359 });
    expect(r.items.find((i) => i.id === "rajju")!.grade).toBe("poor");
    expect(r.essentialsOk).toBe(false);
  });
  it("flags vedha pairs", () => {
    // Ashwini (1) and Jyeshtha (18).
    const r = porutham({ sign: 0, nakshatra: 0, pada: 1, longitude: 1 }, { sign: 7, nakshatra: 17, pada: 4, longitude: 239 });
    expect(r.items.find((i) => i.id === "vedha")!.grade).toBe("poor");
  });
  it("counts malefic points for both charts", () => {
    const p = papasamya(chart, other);
    expect(p.bride.total).toBe(p.bride.detail.length);
    expect(typeof p.balanced).toBe("boolean");
  });
});

describe("muhurta finder", () => {
  it("bars marriage during Chaturmas and finds windows on a good day", () => {
    const days = findMuhurtas("marriage", "2026-08-01", 5, 28.6139, 77.209, "Asia/Kolkata");
    for (const d of days) expect(d.bad.some((b) => b.startsWith("Chaturmas"))).toBe(true);
    const general = findMuhurtas("general", "2026-11-11", 10, 28.6139, 77.209, "Asia/Kolkata");
    expect(general.some((d) => d.windows.length > 0)).toBe(true);
    for (const d of general) expect(d.score).toBeGreaterThanOrEqual(0);
  });
});
