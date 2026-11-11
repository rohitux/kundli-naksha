import { describe, expect, it } from "vitest";
import { dayDetails, festivalsBetween, lunarMonthAt } from "../src/index";

const DELHI = [28.6139, 77.209, "Asia/Kolkata"] as const;
const ms = (iso: string | null | undefined) => Date.parse(iso!);

describe("day details", () => {
  // 2026-11-11 is a Wednesday, Kartika Shukla.
  const d = dayDetails("2026-11-11", ...DELHI);
  const rise = ms(d.panchang.sunrise);
  const set = ms(d.panchang.sunset);
  const eighth = (set - rise) / 8;

  it("places the weekday windows in the right eighths", () => {
    expect(ms(d.windows.rahuKaal?.start) - rise).toBeCloseTo(4 * eighth, -4); // Wednesday: 5th part
    expect(ms(d.windows.yamaganda?.start) - rise).toBeCloseTo(1 * eighth, -4);
    expect(ms(d.windows.gulikaKaal?.start) - rise).toBeCloseTo(3 * eighth, -4);
  });

  it("puts Brahma muhurta one muhurta before sunrise", () => {
    const end = ms(d.windows.brahmaMuhurta?.end);
    expect(rise - end).toBeGreaterThan(40 * 60000);
    expect(rise - end).toBeLessThan(60 * 60000);
  });

  it("follows the Wednesday Choghadiya sequence", () => {
    expect(d.choghadiya.day.map((c) => c.name)).toEqual(["Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Char", "Labh"]);
    expect(d.choghadiya.night.map((c) => c.name)).toEqual(["Udveg", "Shubh", "Amrit", "Char", "Rog", "Kaal", "Labh", "Udveg"]);
  });

  it("starts the Hora with the weekday lord and covers the whole day", () => {
    expect(d.hora).toHaveLength(24);
    expect(d.hora[0]!.lord).toBe("mercury");
    expect(d.hora[1]!.lord).toBe("moon");
    for (let i = 1; i < 24; i++) expect(Math.abs(ms(d.hora[i]!.start) - ms(d.hora[i - 1]!.end))).toBeLessThan(2000);
    expect(ms(d.hora[23]!.end)).toBe(ms(d.nextSunrise));
  });

  it("knows the calendar frame", () => {
    expect(d.calendar.amantaMonth).toBe(7); // Kartika
    expect(d.calendar.adhika).toBe(false);
    expect(d.calendar.vikramSamvat).toBe(2083);
    expect(d.calendar.shakaSamvat).toBe(1948);
    expect(d.calendar.ayana).toBe("dakshinayana");
  });

  it("detects Adhik Jyeshtha in 2026", () => {
    const m = lunarMonthAt(new Date("2026-06-01T06:00:00Z"));
    expect(m.month).toBe(2);
    expect(m.adhika).toBe(true);
    expect(lunarMonthAt(new Date("2026-07-01T06:00:00Z")).adhika).toBe(false);
  });
});

describe("festival calendar", () => {
  const y2026 = festivalsBetween("2026-01-01", "2026-12-31", ...DELHI);
  const y2025 = festivalsBetween("2025-01-01", "2025-12-31", ...DELHI);
  const on = (list: typeof y2026, id: string) => list.filter((e) => e.id === id).map((e) => e.date);

  it.each([
    ["makar-sankranti", "2026-01-14"],
    ["maha-shivaratri", "2026-02-15"],
    ["holika-dahan", "2026-03-03"], // Bhadra covers the night of Mar 2
    ["holi", "2026-03-04"],
    ["chaitra-navratri", "2026-03-19"], // Pratipada never touches a sunrise
    ["raksha-bandhan", "2026-08-28"], // Bhadra covers the afternoon of Aug 27
    ["janmashtami", "2026-09-04"],
    ["ganesh-chaturthi", "2026-09-14"],
    ["sharad-navratri", "2026-10-11"],
    ["dussehra", "2026-10-20"],
    ["karva-chauth", "2026-10-29"],
    ["diwali", "2026-11-08"],
  ])("2026 %s on %s", (id, date) => {
    expect(on(y2026, id)).toEqual([date]);
  });

  it.each([
    ["holika-dahan", "2025-03-13"],
    ["holi", "2025-03-14"],
    ["raksha-bandhan", "2025-08-09"],
    ["karva-chauth", "2025-10-10"], // Chaturthi misses both moonrises: the day it holds at sunrise
    ["diwali", "2025-10-20"],
  ])("2025 %s on %s", (id, date) => {
    expect(on(y2025, id)).toEqual([date]);
  });

  it("names the Adhik month Ekadashis", () => {
    expect(y2026.find((e) => e.date === "2026-05-26")?.name.en).toBe("Padmini Ekadashi");
    expect(y2026.find((e) => e.date === "2026-06-11")?.name.en).toBe("Parama Ekadashi");
  });

  it("gives every Ekadashi a parana window on the next day", () => {
    const ek = y2026.filter((e) => e.kind === "ekadashi");
    expect(ek.length).toBeGreaterThanOrEqual(24);
    for (const e of ek) {
      expect(e.window).toBeDefined();
      expect(ms(e.window!.end)).toBeGreaterThan(ms(e.window!.start));
    }
  });

  it("returns events sorted and inside the range", () => {
    const dates = y2026.map((e) => e.date);
    expect([...dates].sort()).toEqual(dates);
    expect(dates[0]! >= "2026-01-01" && dates[dates.length - 1]! <= "2026-12-31").toBe(true);
  });
});
