/**
 * Heuristic reader for text-based Kundli PDFs (the kind most Indian astrology
 * software exports). It only reports what it can find, with a confidence level,
 * and never fills a gap with a guess. Every value goes to the person to confirm.
 */
import { type PlanetId, SIGNS } from "@naksha/engine";

export type Confidence = "high" | "medium" | "low";
export interface Val<T> {
  value: T;
  confidence: Confidence;
  raw: string;
}

export interface ExtractedKundli {
  source: "pdf-text" | "ai";
  name?: Val<string>;
  date?: Val<string>; // YYYY-MM-DD
  time?: Val<string>; // HH:MM (24h)
  place?: Val<string>;
  latitude?: Val<number>;
  longitude?: Val<number>;
  lagnaSign?: Val<number>;
  planets: Partial<Record<PlanetId, { sign: number; degree?: number; confidence: Confidence; raw: string }>>;
  language?: string;
  chartStyle?: string;
  warnings: string[];
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

const SIGN_ALIASES: Array<[number, string[]]> = SIGNS.map((s) => [
  s.index,
  [s.en, s.en.slice(0, 3), s.sa, s.hi, ...(s.index === 1 ? ["Vrishabh", "Vrushabh", "Brishabh"] : []), ...(s.index === 3 ? ["Kark", "Karkata"] : []), ...(s.index === 7 ? ["Vrischik", "Vrishchik", "Vrushchik"] : []), ...(s.index === 10 ? ["Kumbh"] : []), ...(s.index === 11 ? ["Meen", "Mina"] : []), ...(s.index === 8 ? ["Dhanus", "Dhanush"] : []), ...(s.index === 2 ? ["Mithun"] : []), ...(s.index === 4 ? ["Sinh", "Singh"] : []), ...(s.index === 9 ? ["Makar"] : []), ...(s.index === 6 ? ["Thula"] : []), ...(s.index === 0 ? ["Mesh"] : [])],
]);

const PLANET_ALIASES: Array<[PlanetId, string[]]> = [
  ["sun", ["Sun", "Surya", "Ravi", "सूर्य", "Su"]],
  ["moon", ["Moon", "Chandra", "Soma", "चंद्र", "चन्द्र", "Mo"]],
  ["mars", ["Mars", "Mangal", "Kuja", "Angarak", "मंगल", "Ma"]],
  ["mercury", ["Mercury", "Budh", "Budha", "बुध", "Me"]],
  ["jupiter", ["Jupiter", "Guru", "Brihaspati", "गुरु", "बृहस्पति", "Ju"]],
  ["venus", ["Venus", "Shukra", "Sukra", "शुक्र", "Ve"]],
  ["saturn", ["Saturn", "Shani", "Sani", "शनि", "Sa"]],
  ["rahu", ["Rahu", "राहु", "Ra"]],
  ["ketu", ["Ketu", "केतु", "Ke"]],
];

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const signPattern = SIGN_ALIASES.flatMap(([, a]) => a)
  .sort((a, b) => b.length - a.length)
  .map(esc)
  .join("|");

function signIndex(word: string): number | null {
  const w = word.toLowerCase();
  for (const [i, aliases] of SIGN_ALIASES) if (aliases.some((a) => a.toLowerCase() === w)) return i;
  return null;
}

/** 28:14:06, 28°14'06", 28-14-06, 28.23 */
function parseDegree(s: string): number | undefined {
  const m = /(\d{1,2})\s*[°:\-ºd]\s*(\d{1,2})(?:\s*['′:\-m]\s*(\d{1,2}(?:\.\d+)?))?/.exec(s);
  if (m) return Number(m[1]) + Number(m[2]) / 60 + (m[3] ? Number(m[3]) / 3600 : 0);
  const d = /\b(\d{1,2}\.\d+)\b/.exec(s);
  return d ? Number(d[1]) : undefined;
}

function field(text: string, labels: string[]): string | null {
  for (const label of labels) {
    const re = new RegExp(`${label}\\s*[:\\-–]?\\s*([^\\n]{1,60})`, "i");
    const m = re.exec(text);
    if (m) return m[1]!.trim();
  }
  return null;
}

function parseDateString(s: string): string | null {
  let m = /(\d{1,2})[\/\-. ](\d{1,2})[\/\-. ](\d{4})/.exec(s);
  if (m) {
    const d = Number(m[1]);
    const mo = Number(m[2]);
    if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) return `${m[3]}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }
  m = /(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/.exec(s);
  if (m) return `${m[1]}-${m[2]!.padStart(2, "0")}-${m[3]!.padStart(2, "0")}`;
  m = /(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})[,\s]+(\d{4})/.exec(s);
  if (m) {
    const mo = MONTHS.indexOf(m[2]!.slice(0, 3).toLowerCase());
    if (mo >= 0) return `${m[3]}-${String(mo + 1).padStart(2, "0")}-${m[1]!.padStart(2, "0")}`;
  }
  m = /([A-Za-z]{3,9})\s+(\d{1,2})(?:st|nd|rd|th)?[,\s]+(\d{4})/.exec(s);
  if (m) {
    const mo = MONTHS.indexOf(m[1]!.slice(0, 3).toLowerCase());
    if (mo >= 0) return `${m[3]}-${String(mo + 1).padStart(2, "0")}-${m[2]!.padStart(2, "0")}`;
  }
  return null;
}

function parseTimeString(s: string): { value: string; confidence: Confidence } | null {
  const m = /(\d{1,2})[:.](\d{2})(?:[:.](\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?/i.exec(s);
  if (!m) return null;
  let h = Number(m[1]);
  const mi = Number(m[2]);
  const ap = m[4]?.toLowerCase().replace(/\./g, "");
  if (ap === "pm" && h < 12) h += 12;
  if (ap === "am" && h === 12) h = 0;
  if (h > 23 || mi > 59) return null;
  // Without am/pm, a 12-hour time below 13 is ambiguous.
  const confidence: Confidence = ap || h >= 13 || /hrs|hours|ist/i.test(s) ? "high" : "medium";
  return { value: `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`, confidence };
}

function parseCoord(s: string, kind: "lat" | "lon"): number | null {
  // 28:38 N, 28N38, 28°38'N, 28.63
  let m = /(\d{1,3})\s*[°:]\s*(\d{1,2})(?:\s*['′:]\s*(\d{1,2}))?\s*['′"]*\s*([NSEW])/i.exec(s);
  if (!m) {
    const m2 = /(\d{1,3})\s*([NSEW])\s*(\d{1,2})/i.exec(s);
    if (m2) m = [m2[0], m2[1]!, m2[3]!, undefined as unknown as string, m2[2]!] as unknown as RegExpExecArray;
  }
  if (m) {
    let v = Number(m[1]) + Number(m[2]) / 60 + (m[3] ? Number(m[3]) / 3600 : 0);
    const dir = m[4]!.toUpperCase();
    if (dir === "S" || dir === "W") v = -v;
    if ((kind === "lat" && Math.abs(v) <= 90) || (kind === "lon" && Math.abs(v) <= 180)) return v;
  }
  const d = /(-?\d{1,3}\.\d+)/.exec(s);
  return d ? Number(d[1]) : null;
}

export function parseKundliText(text: string): ExtractedKundli {
  const t = text.replace(/ /g, " ").replace(/[ \t]+/g, " ");
  const out: ExtractedKundli = { source: "pdf-text", planets: {}, warnings: [] };
  out.language = /[ऀ-ॿ]/.test(t) ? (/[a-z]{4,}/i.test(t) ? "Hindi and English" : "Hindi") : "English";

  const name = field(t, ["Name", "नाम"]);
  if (name) out.name = { value: name.replace(/\s{2,}.*/, "").trim(), confidence: "medium", raw: name };

  const dateRaw = field(t, ["Date of Birth", "Birth Date", "DOB", "D\\.O\\.B\\.?", "जन्म तिथि", "जन्म दिनांक", "Date"]);
  const date = dateRaw ? parseDateString(dateRaw) : null;
  if (date) {
    const ambiguous = /^(\d{1,2})[\/\-.](\d{1,2})/.exec(dateRaw!);
    const amb = ambiguous && Number(ambiguous[1]) <= 12 && Number(ambiguous[2]) <= 12 && ambiguous[1] !== ambiguous[2];
    out.date = { value: date, confidence: amb ? "medium" : "high", raw: dateRaw! };
    if (amb) out.warnings.push("The date could be day/month or month/day. We read it as day/month, the Indian convention.");
  }

  const timeRaw = field(t, ["Time of Birth", "Birth Time", "TOB", "जन्म समय", "Time"]);
  const time = timeRaw ? parseTimeString(timeRaw) : null;
  if (time) {
    out.time = { value: time.value, confidence: time.confidence, raw: timeRaw! };
    if (time.confidence !== "high") out.warnings.push("The time has no AM/PM marker. Please check it.");
  }

  const placeRaw = field(t, ["Place of Birth", "Birth Place", "POB", "Place", "City", "जन्म स्थान", "स्थान"]);
  if (placeRaw) out.place = { value: placeRaw.split(/\s{2,}|lat|long|\(/i)[0]!.replace(/[,;]\s*$/, "").trim(), confidence: "medium", raw: placeRaw };

  const latRaw = field(t, ["Latitude", "Lat\\.?", "अक्षांश"]);
  const lonRaw = field(t, ["Longitude", "Long\\.?", "Lon\\.?", "देशांतर", "रेखांश"]);
  const lat = latRaw ? parseCoord(latRaw, "lat") : null;
  const lon = lonRaw ? parseCoord(lonRaw, "lon") : null;
  if (lat !== null) out.latitude = { value: lat, confidence: "high", raw: latRaw! };
  if (lon !== null) out.longitude = { value: lon, confidence: "high", raw: lonRaw! };

  const lagRaw = field(t, ["Ascendant", "Lagna", "Lagn", "लग्न"]);
  if (lagRaw) {
    const m = new RegExp(`(${signPattern})`, "i").exec(lagRaw);
    const idx = m ? signIndex(m[1]!) : null;
    if (idx !== null) out.lagnaSign = { value: idx, confidence: "medium", raw: lagRaw };
  }

  // Planet table rows: a planet name followed (within the same line) by a sign and an optional degree
  const lines = t.split(/\n/);
  for (const [id, aliases] of PLANET_ALIASES) {
    const found: Array<{ sign: number; degree?: number; raw: string }> = [];
    for (const line of lines) {
      const re = new RegExp(`(?:^|[\\s|,])(${aliases.map(esc).join("|")})(?:\\s*\\(R\\)|\\s*\\[R\\]|\\s*R\\b)?[\\s|:,\\-]+([^\\n]{0,60})`, "i");
      const m = re.exec(line);
      if (!m) continue;
      const short = m[1]!.length <= 2;
      const rest = m[2]!;
      const sm = new RegExp(`(?:^|[\\s|,])(${signPattern})(?=$|[\\s|,.:\\d])`, "i").exec(rest);
      if (!sm) continue;
      if (short && !/\d/.test(rest)) continue; // two-letter codes need a degree to be trusted
      const sign = signIndex(sm[1]!);
      if (sign === null) continue;
      found.push({ sign, degree: parseDegree(rest.slice(sm.index + sm[0].length)), raw: line.trim().slice(0, 90) });
    }
    if (found.length) {
      const signs = new Set(found.map((f) => f.sign));
      const f = found[0]!;
      out.planets[id] = { sign: f.sign, degree: f.degree, confidence: signs.size > 1 ? "low" : f.degree !== undefined ? "high" : "medium", raw: f.raw };
      if (signs.size > 1) out.warnings.push(`${id.charAt(0).toUpperCase() + id.slice(1)} appears with different signs in the document (perhaps a divisional chart). We used the first one.`);
    }
  }
  return out;
}
