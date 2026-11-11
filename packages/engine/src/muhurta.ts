/**
 * Muhurta finder: screens days for an activity with the classical rules for
 * tithi, weekday, nakshatra, yoga and karana, personal Tarabala and
 * Chandrabala, and seasonal bars (Kharmas, Chaturmas, Adhika maas, combust
 * Venus or Jupiter for marriage). Then picks clean daytime windows that avoid
 * Rahu Kaal, Yamaganda, Gulika, Durmuhurta and Varjyam and fall in a good
 * Choghadiya. A screening aid, not a replacement for an astrologer's muhurta.
 */
import { type Ayanamsha, planetPositions } from "./astro";
import { NAKSHATRAS, WEEKDAYS, YOGA_NAMES } from "./constants";
import { type DayDetails, dayDetails, type TimeWindow } from "./day";
import { tarabala } from "./transit";

export type MuhurtaActivity = "marriage" | "griha-pravesh" | "vehicle" | "property" | "business" | "travel" | "naming" | "mundan" | "education" | "general";

interface ActivityRule {
  en: string;
  hi: string;
  /** 1-based nakshatra numbers considered suitable. */
  nakshatras: number[];
  /** Weekdays (0 = Sunday) considered suitable. */
  weekdays: number[];
  /** Avoid during Kharmas, Chaturmas and Adhika maas (samskaras and big beginnings). */
  seasonal: boolean;
}

export const MUHURTA_ACTIVITIES: Record<MuhurtaActivity, ActivityRule> = {
  marriage: { en: "Marriage", hi: "विवाह", nakshatras: [4, 5, 10, 12, 13, 15, 17, 19, 21, 26, 27], weekdays: [1, 3, 4, 5], seasonal: true },
  "griha-pravesh": { en: "Moving into a home", hi: "गृह प्रवेश", nakshatras: [4, 5, 12, 14, 17, 21, 26, 27], weekdays: [1, 3, 4, 5], seasonal: true },
  vehicle: { en: "Buying a vehicle", hi: "वाहन खरीद", nakshatras: [1, 5, 7, 8, 13, 14, 15, 17, 22, 23, 24, 27], weekdays: [1, 3, 4, 5], seasonal: false },
  property: { en: "Buying property", hi: "संपत्ति खरीद", nakshatras: [5, 7, 8, 12, 13, 16, 17, 19, 21, 26, 27], weekdays: [1, 4, 5], seasonal: false },
  business: { en: "Starting a business", hi: "व्यापार आरंभ", nakshatras: [1, 4, 8, 12, 13, 14, 17, 21, 22, 26, 27], weekdays: [1, 3, 4, 5], seasonal: false },
  travel: { en: "Travel", hi: "यात्रा", nakshatras: [1, 5, 7, 8, 13, 17, 22, 23, 27], weekdays: [1, 3, 4, 5], seasonal: false },
  naming: { en: "Naming ceremony", hi: "नामकरण", nakshatras: [1, 4, 5, 7, 8, 12, 13, 14, 15, 17, 21, 22, 23, 24, 26, 27], weekdays: [1, 3, 4, 5], seasonal: true },
  mundan: { en: "Mundan (first haircut)", hi: "मुंडन", nakshatras: [1, 5, 7, 8, 13, 14, 15, 18, 22, 23, 24, 27], weekdays: [1, 3, 4, 5], seasonal: true },
  education: { en: "Starting studies", hi: "विद्यारंभ", nakshatras: [1, 5, 7, 8, 13, 14, 15, 22, 23, 24, 27], weekdays: [0, 3, 4, 5], seasonal: false },
  general: { en: "Any auspicious start", hi: "शुभ कार्य", nakshatras: [1, 4, 5, 7, 8, 12, 13, 14, 15, 17, 21, 22, 23, 24, 26, 27], weekdays: [1, 3, 4, 5], seasonal: false },
};

const BAD_YOGAS = new Set([0, 5, 8, 9, 12, 14, 16, 18, 26]);
const RIKTA = new Set([4, 9, 14]);

export interface MuhurtaDay {
  date: string;
  score: number;
  grade: "excellent" | "good" | "fair" | "avoid";
  good: string[];
  bad: string[];
  /** Clean windows, longest first (at most three). */
  windows: Array<TimeWindow & { abhijit: boolean }>;
  tithi: string;
  nakshatra: string;
  weekday: string;
}

export interface MuhurtaOptions {
  ayanamsha?: Ayanamsha;
  /** Natal Moon nakshatra (0–26) for Tarabala. */
  birthNakshatra?: number;
  /** Natal Moon sign (0–11) for Chandrabala. */
  birthMoonSign?: number;
}

const ms = (iso: string) => Date.parse(iso);

function subtract(base: Array<[number, number]>, cut: Array<[number, number]>): Array<[number, number]> {
  let out = base;
  for (const [cs, ce] of cut) {
    const next: Array<[number, number]> = [];
    for (const [s, e] of out) {
      if (ce <= s || cs >= e) next.push([s, e]);
      else {
        if (cs > s) next.push([s, cs]);
        if (ce < e) next.push([ce, e]);
      }
    }
    out = next;
  }
  return out;
}

export function scoreMuhurtaDay(activity: MuhurtaActivity, d: DayDetails, opts: MuhurtaOptions = {}): MuhurtaDay {
  const rule = MUHURTA_ACTIVITIES[activity];
  const p = d.panchang;
  const ay = opts.ayanamsha ?? "lahiri";
  const good: string[] = [];
  const bad: string[] = [];
  let score = 50;

  const t = p.tithi.number;
  const tithiName = `${p.tithi.paksha === "shukla" ? "Shukla" : "Krishna"} ${p.tithi.name}`;
  if (p.tithi.paksha === "krishna" && t === 15) {
    score -= 40;
    bad.push("Amavasya (new moon)");
  } else if (RIKTA.has(t)) {
    score -= 25;
    bad.push(`${p.tithi.name} is a Rikta (empty) tithi`);
  } else {
    score += 12;
    good.push(`${tithiName} is a usable tithi`);
  }
  if (activity === "marriage" && p.tithi.paksha === "krishna" && t >= 11) {
    score -= 8;
    bad.push("Late Krishna paksha (waning Moon)");
  }

  const wd = p.vara.index;
  if (rule.weekdays.includes(wd)) {
    score += 12;
    good.push(`${WEEKDAYS[wd]!.en} suits this`);
  } else {
    score -= 10;
    bad.push(`${WEEKDAYS[wd]!.en} is not preferred for this`);
  }

  // Nakshatra: the one at sunrise, or the next if the sunrise one ends within three hours.
  const rise = p.sunrise ? ms(p.sunrise) : null;
  let nak = p.nakshatra.index;
  if (rise && p.nakshatra.endsAt && ms(p.nakshatra.endsAt) - rise < 3 * 3600000) nak = (nak + 1) % 27;
  const nakName = NAKSHATRAS[nak]!.sa;
  if (rule.nakshatras.includes(nak + 1)) {
    score += 25;
    good.push(`${nakName} nakshatra is recommended`);
  } else {
    score -= activity === "marriage" ? 25 : 12;
    bad.push(`${nakName} nakshatra is not among the recommended ones`);
  }

  if (BAD_YOGAS.has(p.yoga.index)) {
    const heavy = p.yoga.index === 16 || p.yoga.index === 26;
    score -= heavy ? 22 : 12;
    bad.push(`${YOGA_NAMES[p.yoga.index]} yoga`);
  }
  if (p.karana.name === "Vishti") {
    score -= 18;
    bad.push("Vishti (Bhadra) karana at sunrise");
  }

  if (opts.birthNakshatra !== undefined) {
    const tb = tarabala(opts.birthNakshatra, nak);
    if (tb.quality === "favourable") {
      score += 8;
      good.push(`${tb.name} tara for you`);
    } else if (tb.quality === "challenging") {
      score -= 14;
      bad.push(`${tb.name} tara for you`);
    }
  }
  if (opts.birthMoonSign !== undefined) {
    const h = ((p.moonSign - opts.birthMoonSign + 12) % 12) + 1;
    if (h === 8) {
      score -= 20;
      bad.push("Chandrashtama: the Moon transits your 8th");
    } else if ([1, 3, 6, 7, 10, 11].includes(h)) {
      score += 8;
      good.push(`Chandrabala: the Moon in your ${h}${h === 1 ? "st" : h === 3 ? "rd" : "th"}`);
    }
  }

  if (rule.seasonal) {
    const m = d.calendar.amantaMonth;
    const tIndex = (p.tithi.paksha === "shukla" ? 0 : 15) + t - 1;
    const sunSign = p.sunSign;
    if (d.calendar.adhika) {
      score -= 40;
      bad.push("Adhika (Purushottam) maas");
    }
    if (sunSign === 8 || sunSign === 11) {
      score -= 35;
      bad.push("Kharmas (Sun in Dhanu or Meena)");
    }
    const chaturmas = (m === 3 && tIndex >= 10) || m === 4 || m === 5 || m === 6 || (m === 7 && tIndex < 10);
    if (chaturmas && !d.calendar.adhika) {
      score -= activity === "marriage" ? 40 : 25;
      bad.push("Chaturmas (Devshayani to Devutthana Ekadashi)");
    }
  }
  if (activity === "marriage" && rise) {
    const { positions } = planetPositions(new Date(rise), ay, "mean", ["sun", "venus", "jupiter"]);
    const [sun, venus, jupiter] = positions as [(typeof positions)[0], (typeof positions)[0], (typeof positions)[0]];
    const dist = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));
    if (dist(venus.sidereal, sun.sidereal) < (venus.speed < 0 ? 8 : 10)) {
      score -= 40;
      bad.push("Venus is combust (Shukra asta)");
    }
    if (dist(jupiter.sidereal, sun.sidereal) < 11) {
      score -= 40;
      bad.push("Jupiter is combust (Guru asta)");
    }
  }

  // Clean windows: daytime minus the inauspicious windows, inside a good Choghadiya.
  const windows: MuhurtaDay["windows"] = [];
  if (rise && p.sunset) {
    const w = d.windows;
    const cuts = [w.rahuKaal, w.yamaganda, w.gulikaKaal, ...w.durmuhurta, ...w.varjyam]
      .filter((x): x is TimeWindow => !!x)
      .map((x): [number, number] => [ms(x.start), ms(x.end)]);
    const okNames = activity === "travel" || activity === "vehicle" ? ["Amrit", "Shubh", "Labh", "Char"] : ["Amrit", "Shubh", "Labh"];
    const base = d.choghadiya.day.filter((c) => okNames.includes(c.name)).map((c): [number, number] => [ms(c.start), ms(c.end)]);
    // Merge touching Choghadiya slots first.
    const merged: Array<[number, number]> = [];
    for (const b of base.sort((a, b) => a[0] - b[0])) {
      const last = merged[merged.length - 1];
      if (last && b[0] - last[1] < 2000) last[1] = b[1];
      else merged.push([...b]);
    }
    const ab: [number, number] | null = w.abhijit && wd !== 3 ? [ms(w.abhijit.start), ms(w.abhijit.end)] : null;
    for (const [s, e] of subtract(merged, cuts).filter(([s, e]) => e - s >= 24 * 60000)) {
      windows.push({ start: new Date(s).toISOString(), end: new Date(e).toISOString(), abhijit: !!ab && s < ab[1] && e > ab[0] });
    }
    windows.sort((a, b) => ms(b.end) - ms(b.start) - (ms(a.end) - ms(a.start)));
    windows.splice(3);
    if (!windows.length) {
      score -= 10;
      bad.push("No clean daytime window");
    }
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  return {
    date: p.date,
    score,
    grade: score >= 80 ? "excellent" : score >= 65 ? "good" : score >= 50 ? "fair" : "avoid",
    good,
    bad,
    windows,
    tithi: tithiName,
    nakshatra: nakName,
    weekday: WEEKDAYS[wd]!.en,
  };
}

/** Score each day from `startDate` for `days` days. */
export function findMuhurtas(activity: MuhurtaActivity, startDate: string, days: number, latitude: number, longitude: number, timeZone: string, opts: MuhurtaOptions = {}): MuhurtaDay[] {
  const out: MuhurtaDay[] = [];
  for (let i = 0; i < days; i++) {
    const date = new Date(Date.parse(startDate + "T00:00:00Z") + i * 86400000).toISOString().slice(0, 10);
    out.push(scoreMuhurtaDay(activity, dayDetails(date, latitude, longitude, timeZone, opts.ayanamsha ?? "lahiri"), opts));
  }
  return out;
}

