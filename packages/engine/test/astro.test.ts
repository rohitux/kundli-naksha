import { describe, expect, it } from "vitest";
import fixture from "./fixtures-swisseph.json";
import { ascendantAndMc, meanAyanamsha, norm360, planetPositions, siderealAscendant, Astronomy } from "../src/astro";
import { PLANETS } from "../src/constants";

type Case = (typeof fixture.cases)[number];
const utcOf = (c: Case) => {
  const [y, m, d, h] = c.utc as [number, number, number, number];
  return new Date(Date.UTC(y, m - 1, d) + h * 3600_000);
};
const diff = (a: number, b: number) => {
  const x = Math.abs(norm360(a - b));
  return Math.min(x, 360 - x);
};
const stats: Record<string, number> = {};
const track = (k: string, v: number) => (stats[k] = Math.max(stats[k] ?? 0, v));

describe("against Swiss Ephemeris (Moshier) with Lahiri", () => {
  it("matches mean ayanamsha within 0.5″", () => {
    for (const c of fixture.cases) {
      const d = Math.abs(meanAyanamsha(Astronomy.MakeTime(utcOf(c)), "lahiri") - c.ayanamsa) * 3600;
      track("ayanamsha″", d);
      expect(d).toBeLessThan(0.5);
    }
  });
  it("matches sidereal planet longitudes", () => {
    for (const c of fixture.cases) {
      for (const node of ["mean", "true"] as const) {
        const { positions } = planetPositions(utcOf(c), "lahiri", node, PLANETS);
        for (const p of positions) {
          if (p.id === "ketu") continue;
          const key = p.id === "rahu" ? (node === "mean" ? "rahuMean" : "rahuTrue") : p.id;
          if (p.id !== "rahu" && node === "true") continue;
          const ref = (c.sid as Record<string, number>)[key]!;
          const d = diff(p.sidereal, ref) * 60; // arcminutes
          track(`${key}′`, d);
          expect(d, `${key} ${c.utc}`).toBeLessThan(key === "rahuTrue" ? 1 : 0.5);
          if (key !== "rahuMean" && key !== "rahuTrue") {
            const refSpeed = (c.speed as Record<string, number>)[key]!;
            expect(Math.sign(p.speed) === Math.sign(refSpeed) || Math.abs(refSpeed) < 0.02).toBe(true);
          }
        }
      }
    }
  });
  it("matches the ascendant", () => {
    for (const c of fixture.cases) {
      const asc = siderealAscendant(utcOf(c), c.lat, c.lon, "lahiri");
      const d = diff(asc, c.ascSid) * 60;
      track("ascendant′", d);
      expect(d).toBeLessThan(1);
      const { mc } = ascendantAndMc(utcOf(c), c.lat, c.lon);
      track("mc′", diff(mc, c.mcTrop) * 60);
    }
  });
  it("reports error budget", () => {
    console.log("Max error vs Swiss Ephemeris:", Object.fromEntries(Object.entries(stats).map(([k, v]) => [k, +v.toFixed(3)])));
  });
});
