/**
 * The report store catalogue: five detailed personal reports.
 * Plain module (no "use client") so server pages and client components share it.
 */

export type ReportKind = "marriage" | "career" | "year-2027" | "baby-name" | "wedding-muhurat";

export interface ReportInfo {
  kind: ReportKind;
  slug: string;
  title: string;
  /** The document title in Hindi, used on the /hi routes. */
  titleHi: string;
  short: string;
  /** The short name in Hindi, for the /hi routes. */
  shortHi: string;
  price: number;
  icon: string;
  tone: string;
  pages: string;
  tagline: string;
  /** What the buyer gets, in order. */
  inside: Array<{ title: string; body: string }>;
  needs: string;
  seoTitle: string;
  seoDescription: string;
  faqs: Array<{ q: string; a: string }>;
}

export const BUNDLE = { price: 899, kinds: ["marriage", "career", "year-2027"] as ReportKind[] };

export const REPORTS: ReportInfo[] = [
  {
    kind: "marriage",
    slug: "marriage-report",
    title: "Marriage and Compatibility Report",
    titleHi: "विवाह एवं गुण मिलान पत्रिका",
    short: "Marriage report",
    shortHi: "विवाह रिपोर्ट",
    price: 399,
    icon: "report-marriage",
    tone: "var(--rose)",
    pages: "11 sections · 18–25 printed pages",
    tagline: "When marriage themes are strongest in your chart, what your partner may be like, and how to build a happy bond.",
    inside: [
      { title: "Your 7th house, decoded", body: "The sign, its lord and every planet influencing marriage, explained in plain words." },
      { title: "Venus and Jupiter", body: "The two classical significators of love and spouse, their strength and what they promise." },
      { title: "Portrait of your future partner", body: "Built from the 7th house, its lord and the Darakaraka of Jaimini astrology." },
      { title: "Navamsa (D9) analysis", body: "The marriage chart: its Lagna, 7th house, Venus and vargottama planets, with the chart drawn." },
      { title: "Mangal dosha, honestly", body: "Checked from the Lagna, the Moon and Venus, with the commonly cited cancellations shown and the rules we tested named." },
      { title: "Marriage timing windows", body: "The next 15 years of dashas and Jupiter transits, ranked into clear windows." },
      { title: "Love or arranged?", body: "The 5th–7th house links that tradition reads for love marriage." },
      { title: "Compatibility with your partner", body: "Add your partner for full 36-guna Ashtakoota, Nadi, Bhakoot, Porutham and Mangal comparison." },
      { title: "Strengths, care points and guidance", body: "What helps your marriage thrive, with no fear and no remedy selling." },
    ],
    needs: "Your birth date, time and place. Optionally your partner's details for the compatibility section.",
    seoTitle: "Marriage Report: Timing, Your Partner and Compatibility",
    seoDescription: "Detailed Vedic marriage report from your chart: 7th house, Venus, Navamsa D9, your partner's portrait, Mangal dosha and marriage timing windows.",
    faqs: [
      { q: "What does the marriage report cover?", a: "Your 7th house and its lord, Venus and Jupiter, a portrait of your future partner, the Navamsa (D9) chart, Mangal dosha with cancellations, marriage timing windows for the next 15 years, love-marriage indicators and, if you add your partner, full Guna Milan and Porutham." },
      { q: "Can the report predict my exact marriage date?", a: "No honest report can. It shows the periods when marriage themes are most active in your chart, ranked by strength, so you can plan with awareness." },
      { q: "Do I need my exact birth time?", a: "For the 7th house, Navamsa and timing, yes. Without it the report counts houses from the Moon and some sections are less precise; the report says so where it matters." },
      { q: "Will it recommend gemstones or pujas?", a: "No. Kundli Naksha does not sell remedies. The guidance is practical and calm." },
      { q: "How do I get the report?", a: "Enter your details to see a free preview instantly. After payment the full report opens in your browser and can be saved as a PDF." },
    ],
  },
  {
    kind: "career",
    slug: "career-report",
    title: "Career and Money Report",
    titleHi: "आजीविका एवं धन पत्रिका",
    short: "Career report",
    shortHi: "आजीविका रिपोर्ट",
    price: 399,
    icon: "report-career",
    tone: "var(--blue)",
    pages: "11 sections · 18–25 printed pages",
    tagline: "The fields that suit you, job or business, wealth yogas, and the career timeline of your next 15 years.",
    inside: [
      { title: "Your 10th house of career", body: "The sign, its lord and the planets shaping your work and reputation." },
      { title: "Career planet strengths", body: "Sun, Saturn, Mercury, Jupiter and Mars rated, with what each means for you." },
      { title: "Best-suited fields, ranked", body: "Career areas scored from your 10th house, its lord and the Amatyakaraka." },
      { title: "Job or business?", body: "The classical indicators for employment and entrepreneurship, weighed for you." },
      { title: "Dashamsha (D10) chart", body: "The divisional chart of career, drawn and interpreted." },
      { title: "Wealth: 2nd and 11th houses", body: "Your income houses, Dhana and Raja yogas, and Ashtakavarga strength." },
      { title: "15-year career timeline", body: "Every dasha and sub-period rated for career, with themes and dates." },
      { title: "Saturn and Jupiter transits", body: "Sade Sati and Jupiter's growth years for your Moon sign, with exact dates." },
      { title: "Guidance", body: "Practical next steps to use your strongest periods well." },
    ],
    needs: "Your birth date, time and place.",
    seoTitle: "Career Report: Best Fields, Job or Business and Timing",
    seoDescription: "Detailed Vedic career and money report: 10th house, D10 chart, best fields ranked, job or business, wealth yogas and a 15-year timeline.",
    faqs: [
      { q: "What does the career report include?", a: "Your 10th house and its lord, career planets rated, the best fields for you ranked, job versus business indicators, the D10 chart, wealth houses and yogas, Ashtakavarga, a 15-year dasha timeline and Saturn and Jupiter transit periods." },
      { q: "Can it tell me which job to take?", a: "It shows the fields and periods your chart supports. Combine it with your skills, interests and the job market; astrology is a lens, not a replacement for judgement." },
      { q: "Is the timeline accurate?", a: "Dasha dates are calculated precisely with the Vimshottari system (Lahiri ayanamsha). How each period feels depends on your whole chart and your choices." },
      { q: "Do I need my birth time?", a: "Yes, for the 10th house and the D10 chart. Without it, houses are counted from the Moon and the report notes the limits." },
    ],
  },
  {
    kind: "year-2027",
    slug: "year-ahead-2027",
    title: "Year Ahead 2027 Report",
    titleHi: "वर्षफल 2027 पत्रिका",
    short: "2027 report",
    shortHi: "वर्षफल 2027",
    price: 299,
    icon: "report-year",
    tone: "var(--sun)",
    pages: "9 sections · 14–20 printed pages",
    tagline: "Your personal 2027: Varshphal chart, dashas, big transits and a month-by-month guide with your best months.",
    inside: [
      { title: "Your 2027 Varshphal chart", body: "The annual chart (Tajik): year Lagna, Muntha and the lord of the year." },
      { title: "Your dashas in 2027", body: "The Mahadasha, Antardasha and Pratyantardasha running through the year, with dates." },
      { title: "The big transits for you", body: "Saturn into Aries, Jupiter's return to Cancer and move into Leo, and the Rahu–Ketu axis, read for your chart." },
      { title: "Sade Sati status", body: "Exactly where Saturn stands for your Moon sign in 2027." },
      { title: "Month by month", body: "All 12 months scored for career, money, love and health, with a headline for each." },
      { title: "Mudda dasha", body: "The annual planetary periods inside your year, with dates." },
      { title: "Best months planner", body: "When to push, sign, travel or rest in 2027." },
    ],
    needs: "Your birth date, time and place.",
    seoTitle: "2027 Horoscope Report: Your Personal Varshphal",
    seoDescription: "Your personal 2027 report: Varshphal chart, Muntha, your dashas, Saturn and Jupiter transits for your chart, and a month-by-month guide.",
    faqs: [
      { q: "How is this different from Rashifal 2027?", a: "Rashifal 2027 is the same for everyone with your Moon sign. This report uses your full birth chart: your Varshphal, your running dashas and transits counted from your own Lagna and Moon." },
      { q: "What is Varshphal?", a: "The annual chart cast for the moment the Sun returns to its birth position each year, read with Tajik techniques such as Muntha and Mudda dasha." },
      { q: "When should I buy it?", a: "Any time; it covers January to December 2027 and is most useful before the year begins." },
    ],
  },
  {
    kind: "baby-name",
    slug: "baby-name-report",
    title: "Baby Name Report by Nakshatra",
    titleHi: "नक्षत्र अनुसार नामकरण पत्रिका",
    short: "Baby name report",
    shortHi: "नामकरण रिपोर्ट",
    price: 199,
    icon: "report-baby",
    tone: "var(--mint)",
    pages: "8 sections · 10–16 printed pages",
    tagline: "Your baby's birth star, lucky syllables, a shortlist of meaningful names scored by numerology, and the best naming-ceremony dates.",
    inside: [
      { title: "Your baby's birth star", body: "Nakshatra, pada, rashi, ruling planet, deity, gana and nature." },
      { title: "The lucky first syllable", body: "The namakshar for your baby's pada, plus the syllables of the other padas." },
      { title: "Names with meanings", body: "Every matching name from our list of 570+ Hindu names, each with its meaning and number." },
      { title: "Top picks", body: "Up to ten names, led by your baby's own pada syllable, ranked for numerological harmony with the birth date." },
      { title: "Numerology", body: "Your baby's Moolank and Bhagyank, lucky numbers, days and colours." },
      { title: "Namkaran muhurat", body: "The best dates and times for the naming ceremony in your city." },
    ],
    needs: "Your baby's birth date, time and place, and boy or girl names.",
    seoTitle: "Baby Name Report by Nakshatra and Namkaran Muhurat",
    seoDescription: "Personal baby name report: birth nakshatra and pada, lucky syllables, Hindu names with meanings scored by numerology, and Namkaran muhurat dates.",
    faqs: [
      { q: "How are the names chosen?", a: "From your baby's birth nakshatra and pada: each pada has a traditional first syllable (namakshar). We list names starting with it, then score each by Chaldean numerology against your baby's birth date." },
      { q: "Do I need the exact birth time?", a: "Yes. The Moon moves through a pada in about six hours, so the time decides the syllable." },
      { q: "Does it include the naming ceremony date?", a: "Yes: the best Namkaran muhurat dates and time windows in your city over the following weeks." },
    ],
  },
  {
    kind: "wedding-muhurat",
    slug: "wedding-muhurat-report",
    title: "Wedding Muhurat Report",
    titleHi: "विवाह मुहूर्त पत्रिका",
    short: "Wedding muhurat",
    shortHi: "विवाह मुहूर्त",
    price: 499,
    icon: "report-wedding",
    tone: "var(--coral)",
    pages: "8 sections · 12–18 printed pages",
    tagline: "The most auspicious wedding dates and times for the two of you, in your city, checked against both birth stars.",
    inside: [
      { title: "The couple at a glance", body: "Both Moon signs and stars, and your Guna Milan score." },
      { title: "Your best wedding dates", body: "Up to ten dates ranked for both of you, with time windows, tithi, nakshatra and the reasons behind each." },
      { title: "Every good date, month by month", body: "A calendar of all usable dates across your chosen months." },
      { title: "Periods to avoid", body: "Kharmas, Chaturmas, combust Venus or Jupiter and other traditional bars, with dates." },
      { title: "Compatibility summary", body: "Ashtakoota, Nadi, Bhakoot and Mangal for the couple." },
      { title: "Engagement and griha pravesh", body: "Good dates for the engagement before and moving in after." },
      { title: "Planning checklist", body: "A calm, practical timeline for the months ahead." },
    ],
    needs: "Both partners' birth dates (time and place help), the wedding city and the months you are considering.",
    seoTitle: "Wedding Muhurat Report: Best Marriage Dates for You",
    seoDescription: "Personal wedding muhurat report: the best marriage dates and times in your city for both birth stars, with a calendar and what to avoid.",
    faqs: [
      { q: "How are wedding dates chosen?", a: "Each day is scored with the classical rules for vivah muhurat: tithi, nakshatra, weekday, yoga and karana, the seasonal bars (Kharmas, Chaturmas, combust Venus or Jupiter), and Tarabala and Chandrabala for both partners' birth stars." },
      { q: "Is it different from the free muhurat tool?", a: "Yes. The free tool lists generally good days. The report checks each date against both partners' charts, ranks them for the couple and adds time windows, a calendar and related ceremonies." },
      { q: "How far ahead can I plan?", a: "Up to 12 months from the month you choose." },
    ],
  },
];

export const reportBySlug = (slug: string) => REPORTS.find((r) => r.slug === slug);
export const reportByKind = (kind: ReportKind) => REPORTS.find((r) => r.kind === kind)!;
