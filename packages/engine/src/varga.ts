/**
 * Divisional charts (vargas) per Brihat Parashara Hora Shastra, as implemented
 * in mainstream Parashari software. Every rule is listed in the methodology doc.
 */
import type { Chart } from "./chart";
import type { PlanetId } from "./constants";

export type VargaId = 1 | 2 | 3 | 4 | 7 | 9 | 10 | 12 | 16 | 20 | 24 | 27 | 30 | 40 | 45 | 60;

export const VARGAS: Array<{ id: VargaId; code: string; sa: string; theme: string }> = [
  { id: 1, code: "D1", sa: "Rashi", theme: "The whole life; the main birth chart" },
  { id: 2, code: "D2", sa: "Hora", theme: "Wealth and resources" },
  { id: 3, code: "D3", sa: "Drekkana", theme: "Siblings, courage and initiative" },
  { id: 4, code: "D4", sa: "Chaturthamsha", theme: "Home, property and fixed assets" },
  { id: 7, code: "D7", sa: "Saptamsha", theme: "Children and creativity" },
  { id: 9, code: "D9", sa: "Navamsha", theme: "Marriage, dharma and the inner strength of planets" },
  { id: 10, code: "D10", sa: "Dashamsha", theme: "Career and public life" },
  { id: 12, code: "D12", sa: "Dwadashamsha", theme: "Parents and lineage" },
  { id: 16, code: "D16", sa: "Shodashamsha", theme: "Vehicles, comforts and happiness" },
  { id: 20, code: "D20", sa: "Vimshamsha", theme: "Spiritual practice" },
  { id: 24, code: "D24", sa: "Chaturvimshamsha", theme: "Education and learning" },
  { id: 27, code: "D27", sa: "Bhamsha", theme: "Strengths and weaknesses" },
  { id: 30, code: "D30", sa: "Trimshamsha", theme: "Difficulties and how they arise" },
  { id: 40, code: "D40", sa: "Khavedamsha", theme: "Maternal legacy" },
  { id: 45, code: "D45", sa: "Akshavedamsha", theme: "Paternal legacy and character" },
  { id: 60, code: "D60", sa: "Shashtiamsha", theme: "Past karma; needs a very exact birth time" },
];

function part(deg: number, n: number): number {
  return Math.min(n - 1, Math.floor((deg * n) / 30 + 1e-9));
}

/** Sign (0–11) that a sidereal longitude falls in, in divisional chart D`d`. */
export function vargaSign(d: VargaId, longitude: number): number {
  const lon = ((longitude % 360) + 360) % 360;
  const sign = Math.floor(lon / 30) % 12;
  const deg = lon - sign * 30;
  const odd = sign % 2 === 0; // Aries (index 0) is an odd sign
  const mod = sign % 3; // 0 movable, 1 fixed, 2 dual
  const wrap = (s: number) => ((s % 12) + 12) % 12;

  switch (d) {
    case 1:
      return sign;
    case 2: // Parashari hora: odd signs Leo then Cancer; even signs Cancer then Leo
      return odd ? (deg < 15 ? 4 : 3) : deg < 15 ? 3 : 4;
    case 3:
      return wrap(sign + [0, 4, 8][part(deg, 3)]!);
    case 4:
      return wrap(sign + [0, 3, 6, 9][part(deg, 4)]!);
    case 7:
      return wrap(sign + (odd ? 0 : 6) + part(deg, 7));
    case 9:
      return wrap(Math.floor((lon * 9) / 30 + 1e-9));
    case 10:
      return wrap(sign + (odd ? 0 : 8) + part(deg, 10));
    case 12:
      return wrap(sign + part(deg, 12));
    case 16:
      return wrap([0, 4, 8][mod]! + part(deg, 16));
    case 20:
      return wrap([0, 8, 4][mod]! + part(deg, 20));
    case 24:
      return wrap((odd ? 4 : 3) + part(deg, 24));
    case 27:
      return wrap([0, 3, 6, 9][sign % 4]! + part(deg, 27));
    case 30:
      if (odd) return deg < 5 ? 0 : deg < 10 ? 10 : deg < 18 ? 8 : deg < 25 ? 2 : 6;
      return deg < 5 ? 1 : deg < 12 ? 5 : deg < 20 ? 11 : deg < 25 ? 9 : 7;
    case 40:
      return wrap((odd ? 0 : 6) + part(deg, 40));
    case 45:
      return wrap([0, 4, 8][mod]! + part(deg, 45));
    case 60:
      return wrap(sign + part(deg, 60));
  }
}

export interface VargaChart {
  id: VargaId;
  code: string;
  sa: string;
  theme: string;
  lagnaSign: number | null;
  placements: Array<{ id: PlanetId; sign: number }>;
  /** Approximate clock minutes for the Lagna to move one division. Smaller means more time-sensitive. */
  minutesPerDivision: number;
}

export function computeVarga(chart: Chart, d: VargaId): VargaChart {
  const meta = VARGAS.find((v) => v.id === d)!;
  return {
    ...meta,
    lagnaSign: chart.lagna ? vargaSign(d, chart.lagna.longitude) : null,
    placements: chart.planets.map((p) => ({ id: p.id, sign: vargaSign(d, p.longitude) })),
    // The Lagna moves ~1° every 4 minutes on average.
    minutesPerDivision: Math.round((30 / d) * 4),
  };
}
