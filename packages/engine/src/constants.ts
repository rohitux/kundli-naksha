/**
 * Reference data for Parashari Jyotish.
 *
 * Every table here is a published, traditional convention. Where schools differ,
 * the variant used is named in docs/04-calculation-methodology.md.
 */

export type PlanetId =
  | "sun"
  | "moon"
  | "mars"
  | "mercury"
  | "jupiter"
  | "venus"
  | "saturn"
  | "rahu"
  | "ketu";

export const PLANETS: readonly PlanetId[] = [
  "sun",
  "moon",
  "mars",
  "mercury",
  "jupiter",
  "venus",
  "saturn",
  "rahu",
  "ketu",
];

/** The seven visible grahas (no nodes). */
export const SEVEN_GRAHAS: readonly PlanetId[] = PLANETS.slice(0, 7);

export interface PlanetInfo {
  id: PlanetId;
  en: string;
  sa: string;
  hi: string;
  abbr: { en: string; hi: string };
  /** Naisargika (natural) nature, as commonly taught. */
  nature: "benefic" | "malefic" | "variable";
}

export const PLANET_INFO: Record<PlanetId, PlanetInfo> = {
  sun: { id: "sun", en: "Sun", sa: "Surya", hi: "सूर्य", abbr: { en: "Su", hi: "सू" }, nature: "malefic" },
  moon: { id: "moon", en: "Moon", sa: "Chandra", hi: "चन्द्र", abbr: { en: "Mo", hi: "चं" }, nature: "variable" },
  mars: { id: "mars", en: "Mars", sa: "Mangala", hi: "मंगल", abbr: { en: "Ma", hi: "मं" }, nature: "malefic" },
  mercury: { id: "mercury", en: "Mercury", sa: "Budha", hi: "बुध", abbr: { en: "Me", hi: "बु" }, nature: "variable" },
  jupiter: { id: "jupiter", en: "Jupiter", sa: "Guru", hi: "गुरु", abbr: { en: "Ju", hi: "गु" }, nature: "benefic" },
  venus: { id: "venus", en: "Venus", sa: "Shukra", hi: "शुक्र", abbr: { en: "Ve", hi: "शु" }, nature: "benefic" },
  saturn: { id: "saturn", en: "Saturn", sa: "Shani", hi: "शनि", abbr: { en: "Sa", hi: "श" }, nature: "malefic" },
  rahu: { id: "rahu", en: "Rahu", sa: "Rahu", hi: "राहु", abbr: { en: "Ra", hi: "रा" }, nature: "malefic" },
  ketu: { id: "ketu", en: "Ketu", sa: "Ketu", hi: "केतु", abbr: { en: "Ke", hi: "के" }, nature: "malefic" },
};

export type Element = "fire" | "earth" | "air" | "water";
export type Modality = "movable" | "fixed" | "dual";

export interface SignInfo {
  index: number;
  en: string;
  sa: string;
  hi: string;
  lord: PlanetId;
  element: Element;
  modality: Modality;
  /** Odd (vishama) signs are Aries, Gemini, Leo... */
  odd: boolean;
}

const SIGN_ROWS: Array<[string, string, string, PlanetId]> = [
  ["Aries", "Mesha", "मेष", "mars"],
  ["Taurus", "Vrishabha", "वृषभ", "venus"],
  ["Gemini", "Mithuna", "मिथुन", "mercury"],
  ["Cancer", "Karka", "कर्क", "moon"],
  ["Leo", "Simha", "सिंह", "sun"],
  ["Virgo", "Kanya", "कन्या", "mercury"],
  ["Libra", "Tula", "तुला", "venus"],
  ["Scorpio", "Vrishchika", "वृश्चिक", "mars"],
  ["Sagittarius", "Dhanu", "धनु", "jupiter"],
  ["Capricorn", "Makara", "मकर", "saturn"],
  ["Aquarius", "Kumbha", "कुम्भ", "saturn"],
  ["Pisces", "Meena", "मीन", "jupiter"],
];

const ELEMENTS: Element[] = ["fire", "earth", "air", "water"];
const MODALITIES: Modality[] = ["movable", "fixed", "dual"];

export const SIGNS: readonly SignInfo[] = SIGN_ROWS.map(([en, sa, hi, lord], index) => ({
  index,
  en,
  sa,
  hi,
  lord,
  element: ELEMENTS[index % 4]!,
  modality: MODALITIES[index % 3]!,
  odd: index % 2 === 0,
}));

/** Signs owned by each graha (nodes have no ownership in this convention). */
export const OWN_SIGNS: Record<PlanetId, number[]> = {
  sun: [4],
  moon: [3],
  mars: [0, 7],
  mercury: [2, 5],
  jupiter: [8, 11],
  venus: [1, 6],
  saturn: [9, 10],
  rahu: [],
  ketu: [],
};

/** Exaltation sign and deepest degree (BPHS). Nodes omitted: schools differ. */
export const EXALTATION: Partial<Record<PlanetId, { sign: number; degree: number }>> = {
  sun: { sign: 0, degree: 10 },
  moon: { sign: 1, degree: 3 },
  mars: { sign: 9, degree: 28 },
  mercury: { sign: 5, degree: 15 },
  jupiter: { sign: 3, degree: 5 },
  venus: { sign: 11, degree: 27 },
  saturn: { sign: 6, degree: 20 },
};

/** Moolatrikona ranges (BPHS): sign index and degree span. */
export const MOOLATRIKONA: Partial<Record<PlanetId, { sign: number; from: number; to: number }>> = {
  sun: { sign: 4, from: 0, to: 20 },
  moon: { sign: 1, from: 3, to: 30 },
  mars: { sign: 0, from: 0, to: 12 },
  mercury: { sign: 5, from: 15, to: 20 },
  jupiter: { sign: 8, from: 0, to: 10 },
  venus: { sign: 6, from: 0, to: 15 },
  saturn: { sign: 10, from: 0, to: 20 },
};

export type Relation = "friend" | "neutral" | "enemy";

/** Naisargika maitri: natural planetary relationships (BPHS). */
export const NATURAL_RELATIONS: Record<
  Exclude<PlanetId, "rahu" | "ketu">,
  { friend: PlanetId[]; neutral: PlanetId[]; enemy: PlanetId[] }
> = {
  sun: { friend: ["moon", "mars", "jupiter"], neutral: ["mercury"], enemy: ["venus", "saturn"] },
  moon: { friend: ["sun", "mercury"], neutral: ["mars", "jupiter", "venus", "saturn"], enemy: [] },
  mars: { friend: ["sun", "moon", "jupiter"], neutral: ["venus", "saturn"], enemy: ["mercury"] },
  mercury: { friend: ["sun", "venus"], neutral: ["mars", "jupiter", "saturn"], enemy: ["moon"] },
  jupiter: { friend: ["sun", "moon", "mars"], neutral: ["saturn"], enemy: ["mercury", "venus"] },
  venus: { friend: ["mercury", "saturn"], neutral: ["mars", "jupiter"], enemy: ["sun", "moon"] },
  saturn: { friend: ["mercury", "venus"], neutral: ["jupiter"], enemy: ["sun", "moon", "mars"] },
};

export function naturalRelation(of: PlanetId, toward: PlanetId): Relation {
  if (of === "rahu" || of === "ketu") return "neutral";
  const r = NATURAL_RELATIONS[of];
  if (r.friend.includes(toward)) return "friend";
  if (r.enemy.includes(toward)) return "enemy";
  return "neutral";
}

/**
 * Combustion (asta) orbs in degrees from the Sun, as commonly cited from
 * Surya Siddhanta. Mercury and Venus use a smaller orb when retrograde.
 */
export const COMBUSTION_ORB: Partial<Record<PlanetId, { direct: number; retrograde: number }>> = {
  moon: { direct: 12, retrograde: 12 },
  mars: { direct: 17, retrograde: 17 },
  mercury: { direct: 14, retrograde: 12 },
  jupiter: { direct: 11, retrograde: 11 },
  venus: { direct: 10, retrograde: 8 },
  saturn: { direct: 15, retrograde: 15 },
};

/** Special Parashari aspects (houses counted from the planet, inclusive). All grahas aspect the 7th. */
export const SPECIAL_ASPECTS: Partial<Record<PlanetId, number[]>> = {
  mars: [4, 8],
  jupiter: [5, 9],
  saturn: [3, 10],
};

export type Gana = "deva" | "manushya" | "rakshasa";
export type Nadi = "adi" | "madhya" | "antya";
export type Yoni =
  | "horse"
  | "elephant"
  | "sheep"
  | "serpent"
  | "dog"
  | "cat"
  | "rat"
  | "cow"
  | "buffalo"
  | "tiger"
  | "deer"
  | "monkey"
  | "mongoose"
  | "lion";

export interface NakshatraInfo {
  index: number;
  sa: string;
  hi: string;
  lord: PlanetId;
  deity: string;
  symbol: string;
  gana: Gana;
  yoni: Yoni;
  nadi: Nadi;
}

const NAK_ROWS: Array<[string, string, string, string, Gana, Yoni]> = [
  ["Ashwini", "अश्विनी", "Ashwini Kumaras", "Horse's head", "deva", "horse"],
  ["Bharani", "भरणी", "Yama", "Yoni (womb)", "manushya", "elephant"],
  ["Krittika", "कृत्तिका", "Agni", "Razor or flame", "rakshasa", "sheep"],
  ["Rohini", "रोहिणी", "Brahma (Prajapati)", "Ox cart", "manushya", "serpent"],
  ["Mrigashira", "मृगशिरा", "Soma", "Deer's head", "deva", "serpent"],
  ["Ardra", "आर्द्रा", "Rudra", "Teardrop", "manushya", "dog"],
  ["Punarvasu", "पुनर्वसु", "Aditi", "Quiver of arrows", "deva", "cat"],
  ["Pushya", "पुष्य", "Brihaspati", "Cow's udder", "deva", "sheep"],
  ["Ashlesha", "आश्लेषा", "Nagas", "Coiled serpent", "rakshasa", "cat"],
  ["Magha", "मघा", "Pitris (ancestors)", "Royal throne", "rakshasa", "rat"],
  ["Purva Phalguni", "पूर्व फाल्गुनी", "Bhaga", "Front legs of a bed", "manushya", "rat"],
  ["Uttara Phalguni", "उत्तर फाल्गुनी", "Aryaman", "Back legs of a bed", "manushya", "cow"],
  ["Hasta", "हस्त", "Savitr", "Hand", "deva", "buffalo"],
  ["Chitra", "चित्रा", "Tvashtr (Vishvakarma)", "Bright jewel", "rakshasa", "tiger"],
  ["Swati", "स्वाति", "Vayu", "Young sprout in the wind", "deva", "buffalo"],
  ["Vishakha", "विशाखा", "Indra and Agni", "Triumphal arch", "rakshasa", "tiger"],
  ["Anuradha", "अनुराधा", "Mitra", "Lotus", "deva", "deer"],
  ["Jyeshtha", "ज्येष्ठा", "Indra", "Circular amulet", "rakshasa", "deer"],
  ["Mula", "मूल", "Nirriti", "Bundle of roots", "rakshasa", "dog"],
  ["Purva Ashadha", "पूर्वाषाढ़ा", "Apas (waters)", "Winnowing fan", "manushya", "monkey"],
  ["Uttara Ashadha", "उत्तराषाढ़ा", "Vishvedevas", "Elephant tusk", "manushya", "mongoose"],
  ["Shravana", "श्रवण", "Vishnu", "Ear", "deva", "monkey"],
  ["Dhanishta", "धनिष्ठा", "Eight Vasus", "Drum (mridanga)", "rakshasa", "lion"],
  ["Shatabhisha", "शतभिषा", "Varuna", "Empty circle", "rakshasa", "horse"],
  ["Purva Bhadrapada", "पूर्व भाद्रपद", "Aja Ekapada", "Front legs of a funeral cot", "manushya", "lion"],
  ["Uttara Bhadrapada", "उत्तर भाद्रपद", "Ahir Budhnya", "Back legs of a funeral cot", "manushya", "cow"],
  ["Revati", "रेवती", "Pushan", "Fish", "deva", "elephant"],
];

/** Vimshottari lord sequence, starting from Ashwini. */
export const DASHA_ORDER: readonly PlanetId[] = [
  "ketu",
  "venus",
  "sun",
  "moon",
  "mars",
  "rahu",
  "jupiter",
  "saturn",
  "mercury",
];

/** Vimshottari mahadasha lengths in years (total 120). */
export const DASHA_YEARS: Record<PlanetId, number> = {
  ketu: 7,
  venus: 20,
  sun: 6,
  moon: 10,
  mars: 7,
  rahu: 18,
  jupiter: 16,
  saturn: 19,
  mercury: 17,
};

/** Nadi pattern repeats every six nakshatras: Adi, Madhya, Antya, Antya, Madhya, Adi. */
const NADI_PATTERN: Nadi[] = ["adi", "madhya", "antya", "antya", "madhya", "adi"];

export const NAKSHATRAS: readonly NakshatraInfo[] = NAK_ROWS.map(([sa, hi, deity, symbol, gana, yoni], index) => ({
  index,
  sa,
  hi,
  deity,
  symbol,
  gana,
  yoni,
  lord: DASHA_ORDER[index % 9]!,
  nadi: NADI_PATTERN[index % 6]!,
}));

export interface HouseInfo {
  number: number;
  sa: string;
  hi: string;
  /** Short, commonly taught significations (bhava karakatva). */
  themes: string[];
}

export const HOUSES: readonly HouseInfo[] = [
  { number: 1, sa: "Tanu", hi: "तनु", themes: ["self", "body", "temperament", "overall direction"] },
  { number: 2, sa: "Dhana", hi: "धन", themes: ["wealth", "family", "speech", "food"] },
  { number: 3, sa: "Sahaja", hi: "सहज", themes: ["courage", "siblings", "communication", "short travel"] },
  { number: 4, sa: "Sukha", hi: "सुख", themes: ["home", "mother", "inner peace", "property"] },
  { number: 5, sa: "Putra", hi: "पुत्र", themes: ["children", "intellect", "creativity", "past merit"] },
  { number: 6, sa: "Ari", hi: "अरि", themes: ["obstacles", "health routines", "service", "debts"] },
  { number: 7, sa: "Yuvati", hi: "युवती", themes: ["marriage", "partnerships", "contracts", "public dealings"] },
  { number: 8, sa: "Randhra", hi: "रन्ध्र", themes: ["transformation", "longevity", "hidden matters", "inheritance"] },
  { number: 9, sa: "Dharma", hi: "धर्म", themes: ["fortune", "father", "higher learning", "beliefs"] },
  { number: 10, sa: "Karma", hi: "कर्म", themes: ["career", "public role", "actions", "status"] },
  { number: 11, sa: "Labha", hi: "लाभ", themes: ["gains", "friends", "aspirations", "networks"] },
  { number: 12, sa: "Vyaya", hi: "व्यय", themes: ["expenses", "foreign lands", "rest", "letting go"] },
];

export const KENDRAS = [1, 4, 7, 10];
export const TRIKONAS = [1, 5, 9];
export const DUSTHANAS = [6, 8, 12];

export const TITHI_NAMES = [
  "Pratipada",
  "Dwitiya",
  "Tritiya",
  "Chaturthi",
  "Panchami",
  "Shashthi",
  "Saptami",
  "Ashtami",
  "Navami",
  "Dashami",
  "Ekadashi",
  "Dwadashi",
  "Trayodashi",
  "Chaturdashi",
] as const;

export const YOGA_NAMES = [
  "Vishkambha",
  "Priti",
  "Ayushman",
  "Saubhagya",
  "Shobhana",
  "Atiganda",
  "Sukarma",
  "Dhriti",
  "Shula",
  "Ganda",
  "Vriddhi",
  "Dhruva",
  "Vyaghata",
  "Harshana",
  "Vajra",
  "Siddhi",
  "Vyatipata",
  "Variyana",
  "Parigha",
  "Shiva",
  "Siddha",
  "Sadhya",
  "Shubha",
  "Shukla",
  "Brahma",
  "Indra",
  "Vaidhriti",
] as const;

export const MOVABLE_KARANAS = ["Bava", "Balava", "Kaulava", "Taitila", "Garaja", "Vanija", "Vishti"] as const;

export const WEEKDAYS = [
  { en: "Sunday", sa: "Ravivara", lord: "sun" as PlanetId },
  { en: "Monday", sa: "Somavara", lord: "moon" as PlanetId },
  { en: "Tuesday", sa: "Mangalavara", lord: "mars" as PlanetId },
  { en: "Wednesday", sa: "Budhavara", lord: "mercury" as PlanetId },
  { en: "Thursday", sa: "Guruvara", lord: "jupiter" as PlanetId },
  { en: "Friday", sa: "Shukravara", lord: "venus" as PlanetId },
  { en: "Saturday", sa: "Shanivara", lord: "saturn" as PlanetId },
];

export const NAKSHATRA_SPAN = 360 / 27; // 13°20′
export const PADA_SPAN = NAKSHATRA_SPAN / 4; // 3°20′
