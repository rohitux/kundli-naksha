/** Blog topic clusters. Each one has a hub page at /blog/category/<id>. */
export const CATEGORIES = [
  { id: "kundli-basics", name: "Kundli basics", blurb: "What a Janam Kundli is, how it is calculated and how to read one, step by step.", tool: "/free-kundli" },
  { id: "kundli-matching", name: "Kundli matching", blurb: "Guna Milan, the eight kootas, Nadi and Bhakoot dosha and what a score really tells you.", tool: "/kundli-matching" },
  { id: "planets-and-houses", name: "Planets and houses", blurb: "The nine grahas, the twelve bhavas and what each placement means in a chart.", tool: "/free-kundli" },
  { id: "nakshatras", name: "Nakshatras", blurb: "The 27 lunar mansions: meaning, deity, ruling planet, padas and how to find yours.", tool: "/nakshatra-calculator" },
  { id: "dasha", name: "Dasha and timing", blurb: "Vimshottari Mahadasha and Antardasha, and how traditional astrology times life chapters.", tool: "/dasha-calculator" },
  { id: "yogas-and-doshas", name: "Yogas and doshas", blurb: "Raj yoga, Dhan yoga, Mangal dosha, Kaal Sarp and Sade Sati, explained without fear.", tool: "/mangal-dosha-calculator" },
  { id: "life-questions", name: "Career, marriage and life", blurb: "What a Kundli traditionally says about career, marriage, money and family, and its limits.", tool: "/free-kundli" },
  { id: "vedic-astrology-basics", name: "Vedic astrology basics", blurb: "Core ideas of Jyotish: sidereal zodiac, ayanamsha, Lagna, Rashi and divisional charts.", tool: "/tools" },
  { id: "panchang-and-muhurat", name: "Panchang and muhurat", blurb: "Tithi, nakshatra, yoga, karana, Rahu Kaal and choosing an auspicious time.", tool: "/panchang" },
  { id: "festivals-and-puja", name: "Festivals and puja", blurb: "The stories, meaning and step-by-step puja vidhi behind India's festivals and vrats.", tool: "/festivals/2026" },
  { id: "mantras", name: "Mantras", blurb: "Mantras explained word by word: meaning, origin, how and when they are traditionally chanted.", tool: "/panchang" },
  { id: "deities-and-stories", name: "Deities and stories", blurb: "Who the gods and goddesses are, what they symbolise, and the stories told about them.", tool: "/festivals/2026" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];
export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id);
