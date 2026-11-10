import { describe, expect, it } from "vitest";
import {
  computeChart, vimshottari, currentDasha, vargaSign, computeYogas, mangalDosha, kaalSarp,
  ashtakoota, YONI_TABLE, localToUtc, computePanchang, saturnPhases, tarabala, DASHA_YEARS,
  NAKSHATRAS, computeTransits, chartCacheKey, DEFAULT_CONFIG, type BirthDetails,
} from "../src/index";

const delhi: BirthDetails = {
  date: "1990-08-15", time: "06:30", timeAccuracy: "exact",
  latitude: 28.6139, longitude: 77.209, timeZone: "Asia/Kolkata", placeName: "New Delhi",
};

describe("time zones", () => {
  it("applies IST", () => {
    const r = localToUtc({ year: 1990, month: 8, day: 15, hour: 6, minute: 30, second: 0 }, "Asia/Kolkata");
    expect(r.offsetMinutes).toBe(330);
    expect(r.utc.toISOString()).toBe("1990-08-15T01:00:00.000Z");
  });
  it("knows Indian war time (+6:30) in 1943", () => {
    const r = localToUtc({ year: 1943, month: 6, day: 1, hour: 12, minute: 0, second: 0 }, "Asia/Kolkata");
    expect(r.offsetMinutes).toBe(390);
  });
  it("flags a time skipped by daylight saving", () => {
    const r = localToUtc({ year: 2024, month: 3, day: 10, hour: 2, minute: 30, second: 0 }, "America/New_York");
    expect(r.status).toBe("nonexistent");
  });
  it("flags a time that happened twice", () => {
    const r = localToUtc({ year: 2024, month: 11, day: 3, hour: 1, minute: 30, second: 0 }, "America/New_York");
    expect(r.status).toBe("ambiguous");
    expect(r.offsetMinutes).toBe(-240);
    expect(r.alternative?.toISOString()).toBe("2024-11-03T06:30:00.000Z");
  });
  it("honours a manual offset", () => {
    const r = localToUtc({ year: 1950, month: 1, day: 1, hour: 10, minute: 0, second: 0 }, "Asia/Kolkata", 291);
    expect(r.status).toBe("manual-offset");
    expect(r.utc.toISOString()).toBe("1950-01-01T05:09:00.000Z");
  });
});

describe("chart", () => {
  const chart = computeChart(delhi);
  it("is deterministic", () => {
    const again = computeChart(delhi, DEFAULT_CONFIG, new Date(chart.calculatedAt));
    expect(again).toEqual(chart);
    expect(chartCacheKey(delhi, DEFAULT_CONFIG)).toBe(chartCacheKey({ ...delhi }, { ...DEFAULT_CONFIG }));
  });
  it("has nine planets, twelve houses, Rahu and Ketu opposite", () => {
    expect(chart.planets).toHaveLength(9);
    expect(chart.houses).toHaveLength(12);
    const ra = chart.planets.find((p) => p.id === "rahu")!.longitude;
    const ke = chart.planets.find((p) => p.id === "ketu")!.longitude;
    expect(Math.abs(((ke - ra + 360) % 360) - 180)).toBeLessThan(1e-9);
  });
  it("puts the Sun in Cancer for mid-August (sidereal)", () => {
    expect(chart.planets.find((p) => p.id === "sun")!.sign).toBe(3);
  });
  it("places every planet in the house matching its sign", () => {
    for (const p of chart.planets) expect(chart.houses[p.house - 1]!.sign).toBe(p.sign);
  });
  it("refuses to invent a Lagna when time is unknown", () => {
    const c = computeChart({ ...delhi, time: null, timeAccuracy: "unknown" });
    expect(c.lagna).toBeNull();
    expect(c.reference).toBe("moon");
    expect(c.timeStatus).toBe("unknown-time");
    expect(c.quality.notes.join(" ")).toMatch(/unknown/i);
  });
  it("reports Lagna uncertainty for approximate times", () => {
    const c = computeChart({ ...delhi, timeAccuracy: "approximate", approxWindowMinutes: 120 });
    expect(c.quality.lagnaSignStable).toBe(false);
    expect(c.quality.lagnaSignsPossible.length).toBeGreaterThan(1);
  });
});

describe("vimshottari", () => {
  const birth = new Date("2000-01-01T00:00:00Z");
  it("starts at the nakshatra lord with the correct balance", () => {
    // Moon at 0°: start of Ashwini (Ketu), full 7 years remaining
    const r = vimshottari(0, birth);
    expect(r.startingLord).toBe("ketu");
    expect(r.balanceYears).toBeCloseTo(7, 9);
    // Moon halfway through Bharani (Venus): 10 years left
    const r2 = vimshottari(13 + 1 / 3 + 20 / 3, birth);
    expect(r2.startingLord).toBe("venus");
    expect(r2.balanceYears).toBeCloseTo(10, 6);
  });
  it("sums to 120 years per cycle and nests correctly", () => {
    const r = vimshottari(100, birth);
    const first9 = r.mahadashas.slice(0, 9);
    const years = first9.reduce((s, m) => s + (Date.parse(m.end) - Date.parse(m.start)) / (365.25 * 86400000), 0);
    expect(years).toBeCloseTo(120, 6);
    for (const md of r.mahadashas) {
      expect(md.children![0]!.lord).toBe(md.lord);
      expect(md.children![0]!.start).toBe(md.start);
      expect(Math.abs(Date.parse(md.children![8]!.end) - Date.parse(md.end))).toBeLessThan(5);
      const ad = md.children![3]!;
      expect(ad.children![0]!.lord).toBe(ad.lord);
    }
    expect(Object.values(DASHA_YEARS).reduce((a, b) => a + b, 0)).toBe(120);
  });
  it("finds the running periods", () => {
    const r = vimshottari(100, birth);
    const cur = currentDasha(r, new Date("2026-11-10T00:00:00Z"))!;
    expect(cur.mahadasha).toBeTruthy();
    expect(cur.antardasha!.path[0]).toBe(cur.mahadasha.lord);
    expect(cur.pratyantardasha!.path.slice(0, 2)).toEqual([cur.mahadasha.lord, cur.antardasha!.lord]);
  });
});

describe("divisional charts", () => {
  it("navamsha follows movable/fixed/dual starts", () => {
    expect(vargaSign(9, 0.5)).toBe(0); // Aries starts from Aries
    expect(vargaSign(9, 30.5)).toBe(9); // Taurus (fixed) starts from Capricorn
    expect(vargaSign(9, 60.5)).toBe(6); // Gemini (dual) starts from Libra
    expect(vargaSign(9, 29.9)).toBe(8); // last navamsha of Aries is Sagittarius
  });
  it("hora uses Leo/Cancer", () => {
    expect(vargaSign(2, 5)).toBe(4);
    expect(vargaSign(2, 20)).toBe(3);
    expect(vargaSign(2, 35)).toBe(3);
    expect(vargaSign(2, 50)).toBe(4);
  });
  it("dashamsha: even signs start from the 9th", () => {
    expect(vargaSign(10, 30.1)).toBe(9); // Taurus → Capricorn
    expect(vargaSign(10, 0.1)).toBe(0);
  });
  it("trimshamsha uses unequal Parashari spans", () => {
    expect(vargaSign(30, 4)).toBe(0);
    expect(vargaSign(30, 17)).toBe(8);
    expect(vargaSign(30, 30 + 4)).toBe(1);
    expect(vargaSign(30, 30 + 26)).toBe(7);
  });
  it("every varga returns a valid sign for every degree", () => {
    for (const d of [1, 2, 3, 4, 7, 9, 10, 12, 16, 20, 24, 27, 30, 40, 45, 60] as const) {
      for (let lon = 0; lon < 360; lon += 0.37) {
        const s = vargaSign(d, lon);
        expect(s).toBeGreaterThanOrEqual(0);
        expect(s).toBeLessThan(12);
      }
    }
  });
});

describe("matching tables", () => {
  it("yoni table is symmetric with 4 on the diagonal", () => {
    for (let i = 0; i < 14; i++) {
      expect(YONI_TABLE[i]![i]).toBe(4);
      for (let j = 0; j < 14; j++) expect(YONI_TABLE[i]![j]).toBe(YONI_TABLE[j]![i]);
    }
  });
  it("scores identical Moons: nadi 0, bhakoot full", () => {
    const m = { sign: 0, nakshatra: 0, pada: 1, longitude: 1 };
    const r = ashtakoota(m, m);
    expect(r.kootas.find((k) => k.id === "nadi")!.score).toBe(0);
    expect(r.kootas.find((k) => k.id === "bhakoot")!.score).toBe(7);
    expect(r.nadiDosha.present).toBe(true);
  });
  it("never exceeds 36 and each koota stays within its maximum", () => {
    for (let a = 0; a < 108; a += 5) {
      for (let b = 0; b < 108; b += 7) {
        const lonA = a * 3.3333 + 1, lonB = b * 3.3333 + 1;
        const f = (lon: number) => ({ sign: Math.floor(lon / 30), nakshatra: Math.floor(lon / (40 / 3)), pada: (Math.floor(lon / (10 / 3)) % 4) + 1, longitude: lon });
        const r = ashtakoota(f(lonA), f(lonB));
        expect(r.total).toBeLessThanOrEqual(36);
        for (const k of r.kootas) { expect(k.score).toBeGreaterThanOrEqual(0); expect(k.score).toBeLessThanOrEqual(k.max); }
      }
    }
  });
  it("flags 6/8 bhakoot", () => {
    const r = ashtakoota({ sign: 0, nakshatra: 0, pada: 1, longitude: 1 }, { sign: 7, nakshatra: 15, pada: 4, longitude: 211 });
    expect(r.bhakootDosha.kind).toMatch(/6\/8/);
  });
  it("gana and nadi lists match the classical groups", () => {
    expect(NAKSHATRAS.filter((n) => n.gana === "deva").map((n) => n.index)).toEqual([0, 4, 6, 7, 12, 14, 16, 21, 26]);
    expect(NAKSHATRAS.filter((n) => n.nadi === "adi").map((n) => n.index)).toEqual([0, 5, 6, 11, 12, 17, 18, 23, 24]);
  });
});

describe("yogas, doshas, transits", () => {
  const chart = computeChart(delhi);
  it("evaluates yogas with evidence", () => {
    const ys = computeYogas(chart);
    expect(ys.length).toBeGreaterThan(10);
    for (const y of ys) { expect(y.rule.length).toBeGreaterThan(10); expect(y.evidence.length).toBeGreaterThan(5); }
  });
  it("evaluates Mangal dosha from three references", () => {
    expect(mangalDosha(chart).checks).toHaveLength(3);
    expect(typeof kaalSarp(chart).present).toBe("boolean");
  });
  it("tarabala counts inclusively", () => {
    expect(tarabala(0, 0).name).toBe("Janma");
    expect(tarabala(0, 2).quality).toBe("challenging");
    expect(tarabala(26, 0).name).toBe("Sampat");
  });
  it("finds Sade Sati windows lasting roughly 7.5 years", () => {
    const phases = saturnPhases(0, new Date("1990-01-01"), new Date("2030-01-01"), "lahiri").filter((p) => p.kind === "sade-sati");
    expect(phases.length).toBeGreaterThan(0);
    for (const p of phases.filter((p) => p.start > "1990-06" && p.end < "2029-06")) {
      const yrs = (Date.parse(p.end) - Date.parse(p.start)) / (365.25 * 86400000);
      expect(yrs).toBeGreaterThan(6.5);
      expect(yrs).toBeLessThan(9);
    }
  });
  it("computes transits with houses and ingresses", () => {
    const t = computeTransits(chart, new Date("2026-11-10T06:00:00Z"));
    expect(t).toHaveLength(9);
    expect(t.find((p) => p.id === "moon")!.nextIngress).not.toBeNull();
  });
});

describe("panchang", () => {
  it("computes a sane panchang for Delhi", () => {
    const p = computePanchang("2026-11-10", 28.6139, 77.209, "Asia/Kolkata");
    expect(p.vara.name).toBe("Tuesday");
    expect(p.sunrise).not.toBeNull();
    const rise = new Date(p.sunrise!);
    const istHour = (rise.getUTCHours() + 5.5) % 24;
    expect(istHour).toBeGreaterThan(6);
    expect(istHour).toBeLessThan(7.2);
    expect(p.tithi.number).toBeGreaterThanOrEqual(1);
    expect(p.tithi.endsAt).not.toBeNull();
    expect(p.nakshatra.endsAt).not.toBeNull();
    expect(p.rahuKaal).not.toBeNull();
  });
});
