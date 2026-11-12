/**
 * Daily Western horoscope for the 12 Sun signs, built from today's tropical
 * sky with solar houses (houses counted from the Sun sign, as newspaper
 * horoscopes do). Every line names the transit behind it.
 */
import { moonState, retrogradePeriods, westernChart, type WesternBody } from "@naksha/engine";
import { hashString, seeded } from "./tarot";
import { WSIGNS } from "./zodiac";

const MOON_HOUSE: string[] = [
  "The Moon is in your sign, putting your feelings and needs centre stage. Trust your instincts and give yourself what you need.",
  "The Moon moves through your money zone. Comfort spending tempts; focus on what genuinely makes you feel secure.",
  "The Moon lights up your communication zone. Messages, quick errands and good conversations fill the day.",
  "The Moon settles in your home zone. A day to nest, rest and reconnect with family.",
  "The Moon brings playful energy to your romance and creativity zone. Make time for fun.",
  "The Moon moves through your routine and health zone. Tidy up, plan and look after your body.",
  "The Moon spotlights your relationships. Partners and close friends have a lot to say; listen well.",
  "The Moon dives into your zone of intimacy and shared resources. Feelings run deep; honest talks help.",
  "The Moon sparks your zone of adventure and learning. Broaden your horizons, even in small ways.",
  "The Moon climbs to your career zone. Your work is visible today; show what you can do.",
  "The Moon visits your friendship zone. Reach out, collaborate and enjoy your community.",
  "The Moon drifts through your quiet, private zone. Rest, reflect and recharge before the Moon enters your sign.",
];

type Area = "love" | "career" | "money" | "mood";
const AREA_BODIES: Record<Area, WesternBody[]> = { love: ["venus", "moon", "mars"], career: ["sun", "saturn", "mars"], money: ["jupiter", "venus", "saturn"], mood: ["moon", "sun", "mercury"] };
/** Solar houses where each body is traditionally easy to work with. */
const EASY: Partial<Record<WesternBody, number[]>> = {
  sun: [1, 5, 9, 10, 11],
  moon: [1, 3, 5, 7, 9, 11],
  mercury: [1, 3, 6, 9, 10, 11],
  venus: [1, 2, 5, 7, 9, 11],
  mars: [1, 3, 6, 10, 11],
  jupiter: [1, 2, 5, 7, 9, 10, 11],
  saturn: [3, 6, 10, 11],
};

const AREA_TEXT: Record<Area, [string, string, string]> = {
  love: ["Affection flows easily: a lovely day to show someone you care.", "Love is steady; small gestures matter more than grand ones.", "Patience in love today; listen before reacting."],
  career: ["Momentum at work: take the lead on what matters.", "Steady progress; finish what is already in hand.", "Work may feel slow; avoid power struggles and focus on details."],
  money: ["A good day for financial planning or a smart purchase.", "Money is stable; keep to your budget.", "Hold off on big spending decisions."],
  mood: ["Energy and optimism are high.", "A balanced, ordinary day; pace yourself.", "Take things gently and protect your energy."],
};

const COLOURS = ["Gold", "Silver", "Red", "Green", "Royal blue", "Rose pink", "Lavender", "Turquoise", "Coral", "Emerald", "Ivory", "Indigo"];

export interface WesternForecast {
  sign: number;
  score: number;
  tone: "good" | "mixed" | "careful";
  moonHouse: number;
  headline: string;
  areas: Record<Area, { score: number; text: string; why: Array<{ body: WesternBody; house: number; easy: boolean }> }>;
  luckyNumber: number;
  luckyColour: string;
}

export function westernHoroscope(sign: number, signs: Record<string, number>, date: string): WesternForecast {
  const house = (b: WesternBody) => ((signs[b]! - sign + 12) % 12) + 1;
  const easy = (b: WesternBody) => (EASY[b] ?? []).includes(house(b));
  const areas = {} as WesternForecast["areas"];
  for (const k of Object.keys(AREA_BODIES) as Area[]) {
    const why = AREA_BODIES[k].map((body) => ({ body, house: house(body), easy: easy(body) }));
    const n = why.filter((w) => w.easy).length;
    areas[k] = { score: Math.round(38 + (57 * n) / why.length), text: AREA_TEXT[k][n >= 2 ? 0 : n === 1 ? 1 : 2], why };
  }
  const mh = house("moon");
  let score = easy("moon") ? 70 : mh === 8 || mh === 12 ? 46 : 58;
  if (easy("jupiter")) score += 7;
  if (easy("venus")) score += 4;
  score = Math.max(25, Math.min(95, Math.round((score * 2 + Object.values(areas).reduce((s, a) => s + a.score, 0) / 4) / 3)));
  const rand = seeded(hashString(`${date}:${sign}`));
  return {
    sign, score, tone: score >= 66 ? "good" : score >= 52 ? "mixed" : "careful", moonHouse: mh, headline: MOON_HOUSE[mh - 1]!, areas,
    luckyNumber: 1 + Math.floor(rand() * 9) + (rand() < 0.3 ? 10 * (1 + Math.floor(rand() * 3)) : 0),
    luckyColour: COLOURS[Math.floor(rand() * COLOURS.length)]!,
  };
}

/** Today's sky (noon UTC) and all 12 forecasts. */
export function horoscopeFor(date: string) {
  const noon = new Date(`${date}T12:00:00Z`);
  const chart = westernChart(noon, 0, 0, false);
  const signs = Object.fromEntries(chart.points.map((p) => [p.id, p.sign]));
  const retro = chart.points.filter((p) => p.retrograde && !["node", "lilith", "sun", "moon"].includes(p.id)).map((p) => p.id);
  const mercury = retrogradePeriods("mercury", new Date(noon.getTime() - 40 * 86400000), new Date(noon.getTime() + 40 * 86400000));
  return {
    date,
    points: chart.points,
    moon: moonState(noon),
    retrograde: retro,
    aspects: chart.aspects.filter((a) => a.orb < 2 && a.a !== "node" && a.b !== "node").slice(0, 4),
    mercuryNext: mercury.find((p) => Date.parse(p.end) >= noon.getTime()) ?? null,
    forecasts: WSIGNS.map((_, s) => westernHoroscope(s, signs, date)),
  };
}
