import type { GlassIconName } from "@naksha/core/types";

export type WorldGroup = "tarot" | "western" | "numbers";

export interface WorldTool {
  href: string;
  title: string;
  /** Two-word label for the passport grid. */
  short: string;
  /** Icon file name in /public/icons/world. */
  art: string;
  body: string;
  icon: GlassIconName;
  group: WorldGroup;
}

/** The 20 world tools, in the order the passport and menus show them. */
export const WORLD_TOOLS: WorldTool[] = [
  { href: "/tarot-reading", title: "Tarot Reading", short: "Tarot", art: "tarot", body: "Shuffle, pick your cards and read a one-, three-card, love or career spread.", icon: "insight", group: "tarot" },
  { href: "/yes-or-no-tarot", title: "Yes or No Tarot", short: "Yes / No", art: "yesno", body: "Ask one question, draw one card and get a clear yes, no or maybe.", icon: "ask", group: "tarot" },
  { href: "/angel-numbers", title: "Angel Numbers", short: "Angel no.", art: "angel", body: "What 111, 444, 1111 or any repeating number means for love and work.", icon: "insight", group: "tarot" },
  { href: "/dream-meaning", title: "Dream Meanings", short: "Dreams", art: "dream", body: "Look up snakes, falling, teeth and 30+ dream symbols, with traditional Indian readings.", icon: "learn", group: "tarot" },
  { href: "/palm-reading", title: "Palm Reading", short: "Palm", art: "palm", body: "A guided palm reading: hand shape and the heart, head, life and fate lines.", icon: "profile", group: "tarot" },
  { href: "/horoscope", title: "Daily Horoscope", short: "Horoscope", art: "horoscope", body: "Today's Western horoscope for all 12 Sun signs, from the real sky.", icon: "today", group: "western" },
  { href: "/birth-chart-calculator", title: "Birth Chart Calculator", short: "Birth chart", art: "chart", body: "Your Western natal chart wheel with planets, houses and aspects.", icon: "kundli", group: "western" },
  { href: "/rising-sign-calculator", title: "Rising Sign (Big Three)", short: "Big three", art: "rising", body: "Find your Sun, Moon and Rising signs in seconds.", icon: "nakshatra", group: "western" },
  { href: "/zodiac-compatibility", title: "Zodiac Compatibility", short: "Love match", art: "compat", body: "How any two Sun signs get on in love, friendship and work.", icon: "match", group: "western" },
  { href: "/synastry-chart", title: "Synastry Chart", short: "Synastry", art: "synastry", body: "Compare two birth charts planet by planet for a deeper love match.", icon: "match", group: "western" },
  { href: "/venus-sign-calculator", title: "Venus, Mars and Lilith Signs", short: "Love planets", art: "venus", body: "How you love (Venus), what drives you (Mars) and your wild side (Lilith).", icon: "match", group: "western" },
  { href: "/moon-phase-today", title: "Moon Phase Today", short: "Moon phase", art: "moon", body: "Tonight's Moon, the next full moon and a moon calendar you can scrub.", icon: "panchang", group: "western" },
  { href: "/mercury-retrograde", title: "Mercury Retrograde", short: "Mercury Rx", art: "mercury", body: "Is Mercury retrograde right now? Every date for 2026–2028 with shadows.", icon: "transit", group: "western" },
  { href: "/saturn-return-calculator", title: "Saturn Return Calculator", short: "Saturn return", art: "saturn", body: "When your Saturn return begins, peaks and ends, around ages 29 and 58.", icon: "dasha", group: "western" },
  { href: "/solar-return-chart", title: "Solar Return Chart", short: "Solar return", art: "solar", body: "Your birthday chart: the themes of your year ahead.", icon: "today", group: "western" },
  { href: "/human-design-chart", title: "Human Design Chart", short: "Human Design", art: "hd", body: "Your type, strategy, authority, profile and bodygraph.", icon: "yoga", group: "western" },
  { href: "/life-path-number-calculator", title: "Life Path Number", short: "Life path", art: "lifepath", body: "Your life path, expression, soul urge and personal year numbers.", icon: "insight", group: "numbers" },
  { href: "/name-numerology-calculator", title: "Name Numerology", short: "Name number", art: "name", body: "Pythagorean and Chaldean name numbers, letter by letter. Compare spellings.", icon: "profile", group: "numbers" },
  { href: "/lo-shu-grid-calculator", title: "Lo Shu Grid", short: "Lo Shu", art: "loshu", body: "Your Lo Shu grid, missing numbers, planes and Kua number.", icon: "yoga", group: "numbers" },
  { href: "/chinese-zodiac", title: "Chinese Zodiac", short: "Chinese sign", art: "chinese", body: "Your animal and element by exact Lunar New Year, plus best matches.", icon: "nakshatra", group: "numbers" },
];

export const WORLD_GROUPS: Array<{ id: WorldGroup; title: string; body: string }> = [
  { id: "western", title: "Western astrology", body: "Horoscopes, birth charts, compatibility and the sky right now." },
  { id: "tarot", title: "Tarot and the mystic arts", body: "Tarot, angel numbers, dreams and palmistry." },
  { id: "numbers", title: "Numerology and Chinese zodiac", body: "Life path, name numbers, Lo Shu and your Chinese sign." },
];
