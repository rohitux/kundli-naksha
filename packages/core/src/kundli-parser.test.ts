import { describe, expect, it } from "vitest";
import { parseKundliText } from "./kundli-parser";

const SAMPLE = `Basic Details
Name : Ananya Sharma
Date of Birth : 15/08/1990
Time of Birth : 06:30:00 AM
Place of Birth : New Delhi, Delhi, India
Latitude : 28:37 N   Longitude : 77:13 E
Ascendant : Leo
Planetary Positions
Planet  Sign  Degree  Nakshatra
Sun  Cancer  28:14:06  Ashlesha
Moon  Taurus  16:33:10  Rohini
Mars  Aries  27:23:28  Krittika
Mercury  Leo  10:02:55  Magha
Jupiter  Cancer  14:41:00  Pushya
Venus  Cancer  07:38:12  Pushya
Saturn (R)  Sagittarius  26:09:25  Purva Ashadha
Rahu  Capricorn  12:45:40  Shravana
Ketu  Cancer  12:45:40  Pushya`;

const HINDI = `नाम : अनन्या
जन्म तिथि : 15-08-1990
जन्म समय : 06:30 AM
जन्म स्थान : नई दिल्ली
लग्न : सिंह
सूर्य  कर्क  28:14
चंद्र  वृषभ  16:33
शनि  धनु  26:09`;

describe("kundli parser", () => {
  it("reads a typical English report", () => {
    const r = parseKundliText(SAMPLE);
    expect(r.name?.value).toBe("Ananya Sharma");
    expect(r.date?.value).toBe("1990-08-15");
    expect(r.time?.value).toBe("06:30");
    expect(r.time?.confidence).toBe("high");
    expect(r.place?.value).toMatch(/New Delhi/);
    expect(r.latitude?.value).toBeCloseTo(28.6167, 3);
    expect(r.longitude?.value).toBeCloseTo(77.2167, 3);
    expect(r.lagnaSign?.value).toBe(4);
    expect(r.planets.sun?.sign).toBe(3);
    expect(r.planets.moon?.sign).toBe(1);
    expect(r.planets.moon?.degree).toBeCloseTo(16.5528, 3);
    expect(r.planets.saturn?.sign).toBe(8);
    expect(r.planets.rahu?.sign).toBe(9);
    expect(Object.keys(r.planets)).toHaveLength(9);
  });
  it("reads a Hindi report", () => {
    const r = parseKundliText(HINDI);
    expect(r.date?.value).toBe("1990-08-15");
    expect(r.lagnaSign?.value).toBe(4);
    expect(r.planets.sun?.sign).toBe(3);
    expect(r.planets.moon?.sign).toBe(1);
    expect(r.planets.saturn?.sign).toBe(8);
    expect(r.language).toMatch(/Hindi/);
  });
  it("flags ambiguous dates and missing am/pm", () => {
    const r = parseKundliText("Date of Birth : 05/08/1990\nTime of Birth : 06:30");
    expect(r.date?.confidence).toBe("medium");
    expect(r.time?.confidence).toBe("medium");
    expect(r.warnings.length).toBe(2);
  });
});
