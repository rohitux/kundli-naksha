/** Offline place search over the bundled GeoNames table (English, Devanagari and old-name aliases). */

export type PlaceRow = [name: string, ascii: string, admin1: string, country: string, lat: number, lon: number, tz: string, pop: number, hi: string, aliases: string];

export interface PlaceResult {
  name: string;
  admin1: string;
  country: string;
  latitude: number;
  longitude: number;
  timeZone: string;
  population: number;
  hindiName: string | null;
}

/** Devanagari spelling variants: half nasal consonants and chandrabindu fold to anusvara; nukta is dropped. */
export const foldDeva = (s: string) =>
  s
    .normalize("NFC")
    .replace(/[\u0919\u091E\u0923\u0928\u092E]\u094D(?=[\u0915-\u0939])/g, "\u0902")
    .replace(/\u0901/g, "\u0902")
    .replace(/\u093C/g, "")
    .trim();

export const fold = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

export function createPlaceIndex(rows: PlaceRow[]) {
  const keys = rows.map((r) => [fold(r[0]), fold(r[1] || r[0]), r[8] ? r[8].split("|").map(foldDeva) : [], r[9] ? r[9].split("|").map(fold) : []] as const);
  return function search(q: string, limit = 8): PlaceResult[] {
    const folded = fold(q);
    const raw = foldDeva(q);
    if (folded.length < 2 && raw.length < 2) return [];
    const scored: Array<{ i: number; score: number; alias: number }> = [];
    const isDeva = /[\u0900-\u097F]/.test(raw);
    for (let i = 0; i < rows.length; i++) {
      const [name, ascii, his, aliases] = keys[i]!;
      let score = -1;
      let alias = 0;
      if (isDeva) {
        const exact = his.findIndex((h) => h === raw);
        const prefix = his.findIndex((h) => h.startsWith(raw));
        if (exact >= 0) {
          score = 3;
          alias = exact;
        } else if (prefix >= 0) {
          score = 2;
          alias = prefix;
        }
      } else if (name === folded || ascii === folded) score = 3;
      else if (name.startsWith(folded) || ascii.startsWith(folded)) score = 2;
      else if (folded.length >= 3 && aliases.some((a) => a.startsWith(folded))) score = 2;
      else if (folded.length >= 3 && (name.includes(" " + folded) || ascii.includes(" " + folded))) score = 1;
      if (score < 0) continue;
      const r = rows[i]!;
      // Prefer India, then population
      scored.push({ i, alias, score: score * 10 + (r[3] === "IN" ? 3 : 0) + Math.log10(r[7] + 10) });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map(({ i, alias }) => {
      const r = rows[i]!;
      const hiNames = r[8] ? r[8].split("|") : [];
      return { name: r[0], admin1: r[2], country: r[3], latitude: r[4], longitude: r[5], timeZone: r[6], population: r[7], hindiName: hiNames[alias] ?? hiNames[0] ?? null };
    });
  };
}
