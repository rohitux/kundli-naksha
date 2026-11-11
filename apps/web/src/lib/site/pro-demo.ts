/**
 * Data for the Kundli Pro live demo: one sample person (not a real individual),
 * calculated by the same engine the dashboard uses. Static, so the page stays fast.
 * Every visible string comes out in English or Hindi.
 */
import {
  ashtakavarga, type BirthDetails, computeChart, computeVarga, computeYogas, currentDasha, jaimini, kaalSarp, mangalDosha, matchCharts, moonFacts, NAKSHATRAS,
  type PlanetId, porutham, SIGNS, varshaphal, vimshottari,
} from "@naksha/engine";
import { DEITY_HI, DIGNITY_HI, HOUSE_THEME_HI, KARAKA_HI, KOOTA_HI, mangalCancelHi, ordHi, PLANET_HI, YOGA_CATEGORY_HI, yogaEvidenceHi, yogaNameHi } from "./hi-data";

type Lang = "en" | "hi";

export const DEMO_NOW = new Date("2026-11-11T06:00:00Z");
export const DEMO_YEAR = 2027;

const SAMPLE: BirthDetails = { date: "1990-08-15", time: "06:30:00", timeAccuracy: "exact", latitude: 28.6139, longitude: 77.209, timeZone: "Asia/Kolkata", placeName: "New Delhi" };
const PARTNER: BirthDetails = { date: "1992-03-12", time: "08:15:00", timeAccuracy: "exact", latitude: 19.076, longitude: 72.8777, timeZone: "Asia/Kolkata", placeName: "Mumbai" };

const NAME_EN: Record<PlanetId, string> = { sun: "Sun", moon: "Moon", mars: "Mars", mercury: "Mercury", jupiter: "Jupiter", venus: "Venus", saturn: "Saturn", rahu: "Rahu", ketu: "Ketu" };
const HOUSE_THEME_EN = ["self and health", "money and family", "courage and siblings", "home and mother", "children and learning", "work routines and health", "marriage and partners", "change and research", "fortune and teachers", "career and status", "gains and friends", "rest, travel and spending"];
const ordEn = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th"}`;
const yr = (iso: string) => new Date(iso).getUTCFullYear();
const dm = (deg: number) => `${Math.floor(deg)}°${String(Math.floor((deg % 1) * 60)).padStart(2, "0")}′`;

export interface ProDemoData {
  lang: Lang;
  person: { name: string; born: string; place: string };
  d1: { lagnaSign: number; placements: Array<{ id: PlanetId; sign: number; retrograde?: boolean }> };
  d9: { lagnaSign: number | null; placements: Array<{ id: PlanetId; sign: number }> };
  big3: Array<{ label: string; value: string; detail: string; sign: number }>;
  dasha: { md: PlanetId; ad: PlanetId | null; mdFrom: string; mdTo: string; adTo: string | null; progress: number };
  highlights: string[];
  planets: Array<{ id: PlanetId; sign: string; house: number; degree: string; nakshatra: string; note: string }>;
  timeline: Array<{ lord: PlanetId; from: number; to: number; current: boolean; share: number }>;
  antar: Array<{ lord: PlanetId; from: string; to: string; current: boolean }>;
  sav: Array<{ house: number; points: number; theme: string }>;
  savBest: number[];
  savLow: number[];
  yogas: Array<{ name: string; category: string; evidence: string }>;
  doshas: Array<{ name: string; status: string; tone: "mint" | "sun" | "rose"; note: string }>;
  karakas: Array<{ code: string; planet: PlanetId; meaning: string }>;
  varsha: { year: number; age: number; yearLord: PlanetId; muntha: { sign: string; house: number }; mudda: Array<{ lord: PlanetId; from: string; to: string }> };
  ai: Array<{ q: string; a: string[] }>;
  match: { partner: string; total: number; kootas: Array<{ name: string; score: number; max: number }>; porutham: number; nadi: boolean; bhakoot: boolean };
}

const KARAKA_MEANING_EN: Record<string, string> = {
  AK: "the soul's main lesson",
  AmK: "career and how you serve",
  BK: "siblings and courage",
  MK: "mother and inner peace",
  PK: "children and creativity",
  GK: "rivals and obstacles",
  DK: "spouse and partnerships",
};

const WORK: Record<string, [string, string]> = {
  mercury: ["communication, analysis and trade", "संवाद, विश्लेषण और व्यापार"],
  venus: ["design, beauty, finance and people skills", "डिज़ाइन, सौंदर्य, वित्त और लोगों से जुड़ाव"],
  jupiter: ["teaching, advising, law or finance", "शिक्षण, सलाह, क़ानून या वित्त"],
  saturn: ["structure, operations, engineering and long projects", "व्यवस्था, संचालन, इंजीनियरिंग और लंबी परियोजनाएँ"],
  mars: ["technical skill, engineering, sport or leadership under pressure", "तकनीकी कौशल, इंजीनियरिंग, खेल या दबाव में नेतृत्व"],
  sun: ["authority, government or leadership roles", "अधिकार, सरकारी काम या नेतृत्व की भूमिकाएँ"],
  moon: ["care, public-facing and creative work", "देखभाल, जनता से जुड़ा और रचनात्मक काम"],
};

export function buildProDemo(lang: Lang = "en"): ProDemoData {
  const hi = lang === "hi";
  const N = (id: PlanetId) => (hi ? PLANET_HI[id] : NAME_EN[id]);
  const S = (i: number) => (hi ? SIGNS[i]!.hi : SIGNS[i]!.en);
  const theme = (house: number) => (hi ? HOUSE_THEME_HI : HOUSE_THEME_EN)[house - 1]!;
  const H = (n: number) => (hi ? ordHi(n) : ordEn(n));
  const my = (iso: string) => new Intl.DateTimeFormat(hi ? "hi-IN" : "en-IN", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

  const chart = computeChart(SAMPLE, undefined, DEMO_NOW);
  const p = (id: PlanetId) => chart.planets.find((x) => x.id === id)!;
  const moon = p("moon");
  const lagna = chart.lagna!;
  const nak = NAKSHATRAS[moon.nakshatra]!;
  const lagnaLord = SIGNS[lagna.sign]!.lord;

  const v = vimshottari(moon.longitude, new Date(chart.utc), 365.25, 2);
  const cur = currentDasha(v, DEMO_NOW)!;
  const mdStart = Date.parse(cur.mahadasha.start);
  const mdEnd = Date.parse(cur.mahadasha.end);
  const total = Date.parse(v.mahadashas.at(-1)!.end) - Date.parse(v.mahadashas[0]!.start);

  const av = ashtakavarga(chart);
  const sav = av.savByHouse.map((points, i) => ({ house: i + 1, points, theme: theme(i + 1) }));
  const ranked = [...sav].sort((a, b) => b.points - a.points);

  const yogas = computeYogas(chart)
    .filter((y) => y.present && !y.cancelled)
    .slice(0, 6)
    .map((y) => (hi ? { name: yogaNameHi(y.name), category: YOGA_CATEGORY_HI[y.category] ?? y.category, evidence: yogaEvidenceHi(y.evidence) } : { name: y.name, category: y.category, evidence: y.evidence }));

  const mangal = mangalDosha(chart);
  const ks = kaalSarp(chart);
  const jm = jaimini(chart, 7);
  const vp = varshaphal(chart, DEMO_YEAR);
  const d9 = computeVarga(chart, 9);

  const h10 = chart.houses[9]!;
  const l10 = p(h10.lord);
  const h7 = chart.houses[6]!;
  const l7 = p(h7.lord);
  const venus = p("venus");
  const amk = jm.karakas.find((k) => k.code === "AmK");
  const dk = jm.karakas.find((k) => k.code === "DK");
  const ll = p(lagnaLord);

  // Antardashas ahead that involve the 7th lord or Venus: the traditional marriage windows.
  const ahead = v.mahadashas.flatMap((m) => m.children ?? []).filter((c) => Date.parse(c.end) > DEMO_NOW.getTime());
  const marriageWindows = ahead.filter((c) => c.lord === h7.lord || c.lord === "venus" || c.lord === dk?.planet).slice(0, 2);

  const partnerChart = computeChart(PARTNER, undefined, DEMO_NOW);
  const m = matchCharts(partnerChart, chart);
  const po = porutham(moonFacts(partnerChart), moonFacts(chart));
  const work = amk ? (WORK[amk.planet] ?? WORK.moon!) : null;
  const tenthPoints = sav[9]!.points;

  const mangalStatus = mangal.effective ? (hi ? "है" : "Present") : mangal.present ? (hi ? "है, पर परिहार लागू" : "Present, cancelled") : hi ? "नहीं है" : "Not present";
  const mangalNote = mangal.cancellations[0] ? (hi ? mangalCancelHi(mangal.cancellations[0]) : mangal.cancellations[0]) : hi ? `लग्न से ${ordHi(p("mars").house)} भाव में मंगल।` : `Mars in the ${ordEn(p("mars").house)} house from the Lagna.`;

  const ai: ProDemoData["ai"] = hi
    ? [
        {
          q: "मेरे लिए कैसा करियर ठीक रहेगा?",
          a: [
            `करियर का भाव (दशम) ${S(h10.sign)} राशि का है, और दशमेश ${N(h10.lord)} आपके ${H(l10.house)} भाव (${theme(l10.house)}) में है।`,
            amk && work ? `आपका अमात्यकारक (जैमिनी ज्योतिष में करियर का कारक) ${N(amk.planet)} है, जो परंपरा में ऐसे काम की ओर इशारा करता है जिसमें ${work[1]} हो।` : "",
            `अष्टकवर्ग में आपके दशम भाव को ${tenthPoints} अंक मिले हैं (औसत 28), इसलिए करियर में की गई मेहनत ${tenthPoints >= 28 ? "का अच्छा फल मिलने के योग हैं" : "धैर्य और निरंतरता से ही रंग लाती है"}।`,
          ].filter(Boolean),
        },
        {
          q: "विवाह के लिए अच्छा समय कब है?",
          a: [
            `विवाह का भाव (सप्तम) ${S(h7.sign)} राशि का है और सप्तमेश ${N(h7.lord)} आपके ${H(l7.house)} भाव में है; विवाह का नैसर्गिक कारक शुक्र ${S(venus.sign)} राशि में है।`,
            marriageWindows.length
              ? `परंपरा में सप्तमेश, शुक्र या दाराकारक की दशा-अंतर्दशा विवाह के लिए अनुकूल मानी जाती है। आपकी कुंडली में ये समय हैं: ${marriageWindows.map((w) => `${N(w.lord)} अंतर्दशा (${my(w.start)} – ${my(w.end)})`).join(" और ")}।`
              : "जिन दशाओं में सप्तमेश और शुक्र सक्रिय हों, वही परंपरा में विवाह के योग का समय है; कुंडली प्रो इन्हें तारीख़ों के साथ बताता है।",
            "सबसे प्रबल समय बताने से पहले प्रो सप्तम भाव पर गुरु का गोचर और नवांश भी देखता है।",
          ],
        },
        {
          q: `${DEMO_YEAR} मेरे लिए कैसा रहेगा?`,
          a: [
            `${DEMO_YEAR} के आपके वर्षफल (आयु ${vp.age}) में वर्ष लग्न का स्वामी ${N(vp.yearLagnaLord)} है, और मुंथा आपके ${H(vp.muntha.house)} भाव (${theme(vp.muntha.house)}) में है।`,
            `आपकी ${N(cur.mahadasha.lord)} महादशा चल रही है${cur.antardasha ? `, और ${my(cur.antardasha.end)} तक ${N(cur.antardasha.lord)} की अंतर्दशा` : ""}, इसलिए इस वर्ष की घटनाएँ मुख्य रूप से ${N(cur.mahadasha.lord)} के भावों से जुड़ी रहेंगी।`,
            `वर्ष की मुद्दा दशा ${N(vp.mudda[0]!.lord)} से शुरू होकर ${my(vp.mudda[0]!.end)} तक चलेगी।`,
          ],
        },
        {
          q: "मेरी सबसे बड़ी ख़ूबियाँ क्या हैं?",
          a: [
            `${S(lagna.sign)} लग्न और ${nak.hi} नक्षत्र में चंद्रमा, यानी आपकी कुंडली में ${N(lagnaLord)} का तेज और ${N(nak.lord)} की सौम्यता, दोनों साथ हैं।`,
            `अष्टकवर्ग में सबसे अधिक अंक ${ordHi(ranked[0]!.house)} और ${ordHi(ranked[1]!.house)} भाव को मिले हैं, इसलिए ${ranked[0]!.theme} तथा ${ranked[1]!.theme} से जुड़े काम आपके लिए सहज रहते हैं।`,
            yogas[0] ? `${yogas[0].name}: ${yogas[0].evidence}` : "",
          ].filter(Boolean),
        },
      ]
    : [
        {
          q: "What kind of career suits me?",
          a: [
            `Your 10th house of career is ${S(h10.sign)}, and its lord ${N(h10.lord)} sits in your ${H(l10.house)} house of ${theme(l10.house)}.`,
            amk && work ? `Your Amatyakaraka (the career significator in Jaimini astrology) is ${N(amk.planet)}, which traditionally points to work that uses ${work[0]}.` : "",
            `Ashtakavarga gives your 10th house ${tenthPoints} points (28 is average), so career effort ${tenthPoints >= 28 ? "tends to be well supported" : "pays off best with patience and steady work"}.`,
          ].filter(Boolean),
        },
        {
          q: "When is a good time for marriage?",
          a: [
            `Your 7th house is ${S(h7.sign)}, ruled by ${N(h7.lord)} in your ${H(l7.house)} house; Venus, the natural significator of marriage, is in ${S(venus.sign)}.`,
            marriageWindows.length
              ? `Traditionally, periods of the 7th lord, Venus or the Darakaraka support marriage. In your timeline: ${marriageWindows.map((w) => `${N(w.lord)} antardasha (${my(w.start)} – ${my(w.end)})`).join(" and ")}.`
              : "The dasha periods that involve your 7th lord and Venus are the traditional windows; Kundli Pro lists them with dates.",
            "Pro also checks Jupiter's transit over your 7th house and the Navamsha before naming the strongest window.",
          ],
        },
        {
          q: `How will ${DEMO_YEAR} be for me?`,
          a: [
            `Your Varshaphal for ${DEMO_YEAR} (age ${vp.age}) has ${N(vp.yearLagnaLord)} as the year's Lagna lord, and the Muntha falls in your ${H(vp.muntha.house)} house of ${theme(vp.muntha.house)}.`,
            `You are in ${N(cur.mahadasha.lord)} Mahadasha${cur.antardasha ? ` with ${N(cur.antardasha.lord)} antardasha until ${my(cur.antardasha.end)}` : ""}, so the year's themes come through ${N(cur.mahadasha.lord)}'s houses.`,
            `Mudda dasha for the year starts with ${N(vp.mudda[0]!.lord)} until ${my(vp.mudda[0]!.end)}.`,
          ],
        },
        {
          q: "What are my natural strengths?",
          a: [
            `With ${S(lagna.sign)} rising and the Moon in ${nak.sa}, your chart combines ${N(lagnaLord)}'s drive with ${N(nak.lord)}'s nature.`,
            `Your highest-scoring houses are the ${H(ranked[0]!.house)} and ${H(ranked[1]!.house)}: ${ranked[0]!.theme} and ${ranked[1]!.theme} come more easily.`,
            yogas[0] ? `${yogas[0].name}: ${yogas[0].evidence}` : "",
          ].filter(Boolean),
        },
      ];

  return {
    lang,
    person: hi ? { name: "आरव", born: "15 अगस्त 1990, सुबह 6:30", place: "नई दिल्ली" } : { name: "Aarav", born: "15 August 1990, 6:30 AM", place: "New Delhi" },
    d1: { lagnaSign: lagna.sign, placements: chart.planets.map((x) => ({ id: x.id, sign: x.sign, retrograde: x.retrograde })) },
    d9: { lagnaSign: d9.lagnaSign, placements: d9.placements },
    big3: hi
      ? [
          { label: "लग्न", value: SIGNS[lagna.sign]!.hi, detail: `लग्नेश ${N(lagnaLord)}, ${ordHi(ll.house)} भाव में`, sign: lagna.sign },
          { label: "चंद्र राशि", value: SIGNS[moon.sign]!.hi, detail: `चंद्रमा ${dm(moon.degreeInSign)} पर, ${ordHi(moon.house)} भाव में`, sign: moon.sign },
          { label: "जन्म नक्षत्र", value: `${nak.hi}, ${moon.pada} चरण`, detail: `स्वामी ${N(nak.lord)} · देवता ${DEITY_HI[nak.index]}`, sign: moon.sign },
        ]
      : [
          { label: "Lagna (Ascendant)", value: `${SIGNS[lagna.sign]!.sa} · ${SIGNS[lagna.sign]!.en}`, detail: `Lord ${N(lagnaLord)} in the ${ordEn(ll.house)} house`, sign: lagna.sign },
          { label: "Moon sign (Rashi)", value: `${SIGNS[moon.sign]!.sa} · ${SIGNS[moon.sign]!.en}`, detail: `Moon at ${dm(moon.degreeInSign)}, ${ordEn(moon.house)} house`, sign: moon.sign },
          { label: "Birth nakshatra", value: `${nak.sa}, pada ${moon.pada}`, detail: `Lord ${N(nak.lord)} · deity ${nak.deity}`, sign: moon.sign },
        ],
    dasha: {
      md: cur.mahadasha.lord,
      ad: cur.antardasha?.lord ?? null,
      mdFrom: my(cur.mahadasha.start),
      mdTo: my(cur.mahadasha.end),
      adTo: cur.antardasha ? my(cur.antardasha.end) : null,
      progress: Math.round(((DEMO_NOW.getTime() - mdStart) / (mdEnd - mdStart)) * 100),
    },
    highlights: hi
      ? [
          `${S(lagna.sign)} लग्न, और लग्नेश ${N(lagnaLord)} ${ordHi(ll.house)} भाव (${theme(ll.house)}) में।`,
          `अष्टकवर्ग में सबसे बलवान भाव: ${ordHi(ranked[0]!.house)} (${ranked[0]!.theme}) और ${ordHi(ranked[1]!.house)} (${ranked[1]!.theme})।`,
          yogas.length ? `कुंडली में ${yogas.length} शास्त्रीय योग बनते हैं, जिनमें ${yogas[0]!.name} भी शामिल है।` : "कोई बड़ा शास्त्रीय योग नहीं बनता; कुंडली का फल मुख्य रूप से दशाओं से मिलता है।",
        ]
      : [
          `${S(lagna.sign)} rising with its lord ${N(lagnaLord)} in the ${ordEn(ll.house)} house of ${theme(ll.house)}.`,
          `Strongest houses by Ashtakavarga: ${ordEn(ranked[0]!.house)} (${ranked[0]!.theme}) and ${ordEn(ranked[1]!.house)} (${ranked[1]!.theme}).`,
          yogas.length ? `${yogas.length} classical yoga${yogas.length === 1 ? "" : "s"} present, including ${yogas[0]!.name}.` : "No major classical yogas; the chart works through its dashas.",
        ],
    planets: chart.planets.map((x) => {
      const notes = [
        x.dignity && x.dignity !== "neutral" ? (hi ? (DIGNITY_HI[x.dignity] ?? x.dignity) : x.dignity) : "",
        x.retrograde && x.id !== "rahu" && x.id !== "ketu" ? (hi ? "वक्री" : "retrograde") : "",
        x.combust ? (hi ? "अस्त" : "combust") : "",
      ];
      return { id: x.id, sign: S(x.sign), house: x.house, degree: dm(x.degreeInSign), nakshatra: `${hi ? NAKSHATRAS[x.nakshatra]!.hi : NAKSHATRAS[x.nakshatra]!.sa} ${x.pada}`, note: notes.filter(Boolean).join(", ") };
    }),
    timeline: v.mahadashas.map((x) => ({ lord: x.lord, from: yr(x.start), to: yr(x.end), current: x.start === cur.mahadasha.start, share: (Date.parse(x.end) - Date.parse(x.start)) / total })),
    antar: (cur.mahadasha.children ?? []).map((c) => ({ lord: c.lord, from: my(c.start), to: my(c.end), current: c.start === cur.antardasha?.start })),
    sav,
    savBest: ranked.slice(0, 3).map((x) => x.house),
    savLow: ranked.slice(-2).map((x) => x.house),
    yogas,
    doshas: [
      { name: hi ? "मंगल दोष" : "Mangal dosha", status: mangalStatus, tone: mangal.effective ? "rose" : mangal.present ? "sun" : "mint", note: mangalNote },
      {
        name: hi ? "काल सर्प" : "Kaal Sarp",
        status: ks.present ? (hi ? "है" : "Present") : hi ? "नहीं है" : "Not present",
        tone: ks.present ? "sun" : "mint",
        note: ks.present ? (hi ? "सातों ग्रह राहु–केतु अक्ष के एक ओर हैं।" : "All seven planets on one side of the Rahu–Ketu axis.") : hi ? "ग्रह राहु–केतु अक्ष के दोनों ओर हैं।" : "Planets on both sides of the Rahu–Ketu axis.",
      },
    ],
    karakas: jm.karakas.slice(0, 4).map((k) => (hi ? { code: KARAKA_HI[k.code]?.name ?? k.code, planet: k.planet, meaning: KARAKA_HI[k.code]?.meaning ?? "" } : { code: k.code, planet: k.planet, meaning: KARAKA_MEANING_EN[k.code] ?? "" })),
    varsha: {
      year: DEMO_YEAR,
      age: vp.age,
      yearLord: vp.yearLagnaLord,
      muntha: { sign: S(vp.muntha.sign), house: vp.muntha.house },
      mudda: vp.mudda.slice(0, 5).map((x) => ({ lord: x.lord, from: my(x.start), to: my(x.end) })),
    },
    ai,
    match: {
      partner: hi ? "दीया" : "Diya",
      total: m.total,
      kootas: m.kootas.map((k) => ({ name: hi ? (KOOTA_HI[k.id]?.name ?? k.name) : k.name, score: k.score, max: k.max })),
      porutham: po.matched,
      nadi: m.nadiDosha.present,
      bhakoot: m.bhakootDosha.present,
    },
  };
}
