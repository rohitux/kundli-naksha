/**
 * Traditional names and wording used on a Janam Patri, so each section of a
 * report carries the term a Jyotishi would recognise alongside its English
 * title. Transliteration follows common usage rather than strict IAST, which
 * is how these words are printed in Indian almanacs and matrimonial ads.
 */

export interface Traditional {
  /** Devanagari, as printed on a traditional document. */
  hi: string;
  /** Roman transliteration shown beside it. */
  roman: string;
}

/** Section id (from build.ts) -> the traditional name for that section. */
export const SECTION_TERMS: Record<string, Traditional> = {
  glance: { hi: "जन्म कुंडली", roman: "Janma Kundali" },
  seventh: { hi: "सप्तम भाव", roman: "Saptama Bhava" },
  venus: { hi: "शुक्र एवं गुरु", roman: "Shukra evam Guru" },
  partner: { hi: "दारा विचार", roman: "Dara Vichara" },
  navamsa: { hi: "नवांश चक्र", roman: "Navamsha Chakra" },
  mangal: { hi: "मंगल दोष", roman: "Mangala Dosha" },
  timing: { hi: "विवाह काल", roman: "Vivaha Kala" },
  love: { hi: "प्रेम अथवा व्यवस्थित", roman: "Prema athava Vyavasthita" },
  match: { hi: "गुण मिलान", roman: "Guna Milana" },
  strengths: { hi: "फलादेश", roman: "Phaladesha" },
  tenth: { hi: "दशम भाव", roman: "Dashama Bhava" },
  planets: { hi: "ग्रह बल", roman: "Graha Bala" },
  fields: { hi: "आजीविका", roman: "Ajivika" },
  job: { hi: "सेवा अथवा व्यापार", roman: "Seva athava Vyapara" },
  d10: { hi: "दशमांश चक्र", roman: "Dashamsha Chakra" },
  wealth: { hi: "धन योग", roman: "Dhana Yoga" },
  timeline: { hi: "विंशोत्तरी दशा", roman: "Vimshottari Dasha" },
  transits: { hi: "गोचर", roman: "Gochara" },
  guidance: { hi: "मार्गदर्शन", roman: "Margadarshana" },
  varshphal: { hi: "वर्षफल", roman: "Varshaphala" },
  dashas: { hi: "दशा क्रम", roman: "Dasha Krama" },
  sadesati: { hi: "साढ़े साती", roman: "Sade Sati" },
  months: { hi: "मासिक फल", roman: "Masika Phala" },
  mudda: { hi: "मुद्दा दशा", roman: "Mudda Dasha" },
  planner: { hi: "शुभ काल", roman: "Shubha Kala" },
  star: { hi: "जन्म नक्षत्र", roman: "Janma Nakshatra" },
  syllable: { hi: "नामाक्षर", roman: "Namakshara" },
  top: { hi: "चयनित नाम", roman: "Chayanita Nama" },
  names: { hi: "नाम सूची", roman: "Nama Suchi" },
  rashi: { hi: "राशि अक्षर", roman: "Rashi Akshara" },
  numerology: { hi: "अंक ज्योतिष", roman: "Anka Jyotisha" },
  namkaran: { hi: "नामकरण मुहूर्त", roman: "Namakarana Muhurta" },
  couple: { hi: "वर-वधू", roman: "Vara-Vadhu" },
  calendar: { hi: "शुभ तिथियाँ", roman: "Shubha Tithi" },
  avoid: { hi: "वर्जित काल", roman: "Varjita Kala" },
  compat: { hi: "अष्टकूट", roman: "Ashtakoota" },
  related: { hi: "अन्य संस्कार", roman: "Anya Samskara" },
  checklist: { hi: "कार्य सूची", roman: "Karya Suchi" },
  method: { hi: "गणना विधि", roman: "Ganana Vidhi" },
};

/**
 * Overrides where two reports share a section id but not its meaning: the
 * baby-name report's "top" is chosen names, the wedding report's is dates.
 */
export const KIND_SECTION_TERMS: Record<string, Record<string, Traditional>> = {
  "wedding-muhurat": {
    top: { hi: "शुभ तिथि चयन", roman: "Shubha Tithi Chayana" },
  },
};

/** The traditional name for a section, given the report it belongs to. */
export const sectionTerm = (kind: string, id: string): Traditional | undefined => KIND_SECTION_TERMS[kind]?.[id] ?? SECTION_TERMS[id];

/**
 * The invocation that opens a traditional Janam Patri. Ganesha is invoked
 * before any new undertaking; this is the standard opening line, printed at
 * the head of the first page.
 */
export const INVOCATION = {
  hi: "॥ श्री गणेशाय नमः ॥",
  roman: "Shri Ganeshaya Namah",
  meaning: "Salutations to Shri Ganesha, invoked at the start of every new undertaking.",
};

/** Report kind -> the traditional name of that kind of reading. */
export const REPORT_TERMS: Record<string, Traditional> = {
  marriage: { hi: "विवाह पत्रिका", roman: "Vivaha Patrika" },
  career: { hi: "आजीविका पत्रिका", roman: "Ajivika Patrika" },
  "year-2027": { hi: "वर्षफल पत्रिका", roman: "Varshaphala Patrika" },
  "baby-name": { hi: "नामकरण पत्रिका", roman: "Namakarana Patrika" },
  "wedding-muhurat": { hi: "विवाह मुहूर्त पत्रिका", roman: "Vivaha Muhurta Patrika" },
};
