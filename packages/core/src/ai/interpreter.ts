/**
 * On-device interpreter. Answers common questions by reading the calculated
 * chart and applying widely taught Parashari principles (house, house lord,
 * occupants, karaka, dasha). It never invents placements: every statement is
 * built from chart data, and its reasoning is visible in the answer.
 */
import { type Chart, computeTransits, computeVarga, computeYogas, currentDasha, NAKSHATRAS, type PlanetId, SIGNS, tarabala, vimshottari } from "@naksha/engine";
import { dms, formatDate, nakshatraName, ordinal, planetName, signName } from "../format";
import { DIGNITY_SIMPLE, GLOSSARY, HOUSE_KB, pick, PLANET_KB, SIGN_KB } from "../kb";
import type { ChatMessage, ExplainMode, Locale } from "../types";
import type { SafetyCategory } from "./safety";

type Topic =
  | "career"
  | "marriage"
  | "love"
  | "finance"
  | "children"
  | "education"
  | "home"
  | "father"
  | "travel"
  | "siblings"
  | "health"
  | "dasha"
  | "nakshatra"
  | "moonsign"
  | "lagna"
  | "today"
  | "navamsa"
  | "summary"
  | "sadesati"
  | "yoga"
  | "dosha";

const TOPIC_WORDS: Array<[Topic, RegExp]> = [
  ["career", /career|job|profession|work|business|promotion|naukri|naukari|करियर|नौकरी|व्यवसाय|व्यापार|कार्यक्षेत्र/i],
  ["marriage", /marri|spouse|husband|wife|wedding|shaadi|shadi|विवाह|शादी|जीवनसाथी|पति|पत्नी/i],
  ["love", /love|romance|relationship|partner|प्रेम|रिश्त|संबंध/i],
  ["finance", /money|wealth|finance|income|rich|salary|savings|dhan|धन|पैसा|आय|संपत्ति/i],
  ["children", /child|children|kids|son|daughter|santan|संतान|बच्च/i],
  ["education", /educat|study|studies|exam|college|degree|learning|शिक्षा|पढ़ाई|परीक्षा/i],
  ["home", /home|house property|property|mother|real estate|घर|माता|माँ|मकान/i],
  ["father", /father|dad|पिता/i],
  ["travel", /travel|abroad|foreign|overseas|settle|videsh|विदेश|यात्रा/i],
  ["siblings", /sibling|brother|sister|भाई|बहन/i],
  ["health", /health|स्वास्थ्य/i],
  ["dasha", /dasha|dasa|mahadasha|antardasha|period|दशा|महादशा|अंतर्दशा/i],
  ["nakshatra", /nakshatra|nakshtra|star sign|birth star|नक्षत्र/i],
  ["moonsign", /moon sign|rashi|rasi|चंद्र राशि|राशि/i],
  ["lagna", /lagna|ascendant|rising|लग्न/i],
  ["today", /today|transit|gochar|this week|right now|आज|गोचर/i],
  ["navamsa", /navamsa|navamsha|navansh|d9|नवांश/i],
  ["summary", /important|overview|summary|main features|tell me about my chart|overall|मुख्य|महत्वपूर्ण|सारांश/i],
  ["sadesati", /sade ?sati|sadesati|shani|saturn transit|साढ़ेसाती|शनि/i],
  ["yoga", /\byoga|yog\b|योग/i],
  ["dosha", /dosha|dosh|manglik|mangal dosh|kaal ?sarp|दोष|मांगलिक/i],
];

const PLANET_WORDS: Array<[PlanetId, RegExp]> = [
  ["sun", /\bsun\b|surya|सूर्य/i],
  ["moon", /\bmoon\b|chandra|चंद्र|चन्द्र/i],
  ["mars", /\bmars\b|mangal|मंगल/i],
  ["mercury", /mercury|budh|बुध/i],
  ["jupiter", /jupiter|guru|brihaspati|गुरु|बृहस्पति/i],
  ["venus", /venus|shukra|शुक्र/i],
  ["saturn", /saturn|shani|शनि/i],
  ["rahu", /rahu|राहु/i],
  ["ketu", /ketu|केतु/i],
];

const ORDINALS: Record<string, number> = {
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12,
  प्रथम: 1, पहला: 1, द्वितीय: 2, दूसरा: 2, तृतीय: 3, तीसरा: 3, चतुर्थ: 4, चौथा: 4, पंचम: 5, पांचवां: 5, पाँचवाँ: 5, षष्ठ: 6, छठा: 6, सप्तम: 7, सातवां: 7, सातवाँ: 7, अष्टम: 8, आठवां: 8, आठवाँ: 8, नवम: 9, नौवां: 9, नौवाँ: 9, दशम: 10, दसवां: 10, दसवाँ: 10, एकादश: 11, ग्यारहवां: 11, ग्यारहवाँ: 11, द्वादश: 12, बारहवां: 12, बारहवाँ: 12,
};

interface Intent {
  topics: Set<Topic>;
  planets: PlanetId[];
  houses: number[];
}

function detect(q: string): Intent {
  const topics = new Set<Topic>();
  for (const [t, re] of TOPIC_WORDS) if (re.test(q)) topics.add(t);
  const planets = PLANET_WORDS.filter(([, re]) => re.test(q)).map(([p]) => p);
  const houses = new Set<number>();
  for (const m of q.matchAll(/(\d{1,2})\s*(st|nd|rd|th)?\s*(house|bhava|भाव)/gi)) houses.add(Number(m[1]));
  for (const m of q.matchAll(/(house|bhava|भाव)\s*(\d{1,2})/gi)) houses.add(Number(m[2]));
  for (const [w, n] of Object.entries(ORDINALS)) if (new RegExp(`${w}\\s*(house|bhava|भाव)`, "i").test(q)) houses.add(n);
  // A planet mentioned as "sign" questions (e.g. "Moon sign") should not trigger a planet reading.
  if (topics.has("moonsign")) planets.splice(planets.indexOf("moon"), planets.includes("moon") ? 1 : 0);
  if (topics.has("sadesati")) planets.splice(planets.indexOf("saturn"), planets.includes("saturn") ? 1 : 0);
  return { topics, planets, houses: [...houses].filter((h) => h >= 1 && h <= 12) };
}

const TOPIC_HOUSES: Partial<Record<Topic, { main: number[]; karakas: PlanetId[] }>> = {
  career: { main: [10], karakas: ["sun", "saturn", "mercury"] },
  marriage: { main: [7], karakas: ["venus", "jupiter"] },
  love: { main: [5, 7], karakas: ["venus", "moon"] },
  finance: { main: [2, 11], karakas: ["jupiter"] },
  children: { main: [5], karakas: ["jupiter"] },
  education: { main: [4, 5, 9], karakas: ["mercury", "jupiter"] },
  home: { main: [4], karakas: ["moon"] },
  father: { main: [9], karakas: ["sun"] },
  travel: { main: [12, 9], karakas: ["rahu"] },
  siblings: { main: [3], karakas: ["mars"] },
  health: { main: [6, 1], karakas: ["sun"] },
};

export interface InterpreterAnswer {
  content: string;
  refs: NonNullable<ChatMessage["refs"]>;
  followUps: string[];
}

export function interpret(args: {
  question: string;
  chart: Chart;
  now: Date;
  locale: Locale;
  mode: ExplainMode;
  history: ChatMessage[];
  safety: SafetyCategory | null;
  safetyText: string | null;
}): InterpreterAnswer {
  const { question, chart, now, mode, history } = args;
  const hi = args.locale === "hi" || /[ऀ-ॿ]/.test(question);
  const L: Locale = hi ? "hi" : "en";
  let intent = detect(question);
  const empty = !intent.topics.size && !intent.planets.length && !intent.houses.length;
  if (empty) {
    const lastUser = [...history].reverse().find((m) => m.role === "user" && m.content !== question);
    if (lastUser) intent = detect(lastUser.content);
  }
  const refs: InterpreterAnswer["refs"] = [];
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const dashas = vimshottari(moon.longitude, new Date(chart.utc), chart.config.dashaYearDays, 3);
  const cur = currentDasha(dashas, now);
  const P = (id: PlanetId) => chart.planets.find((p) => p.id === id)!;
  const hName = (n: number) => pick(HOUSE_KB[n - 1]!.name, L).toLowerCase();
  const houseRef = chart.reference === "moon" ? (hi ? " (चंद्र से)" : " (counted from the Moon)") : "";

  const placements: string[] = [];
  const explanation: string[] = [];
  const simple: string[] = [];
  const dashaLines: string[] = [];
  let direct = "";
  const followUps: string[] = [];

  const describeHouse = (n: number) => {
    const h = chart.houses[n - 1]!;
    const lord = P(h.lord);
    const occ = h.occupants;
    refs.push({ kind: "house", id: String(n), label: hi ? `भाव ${n}` : `House ${n}` });
    refs.push({ kind: "planet", id: h.lord, label: planetName(h.lord, L) });
    placements.push(
      hi
        ? `**${n}वाँ भाव${houseRef}:** ${signName(h.sign, L)}, स्वामी ${planetName(h.lord, L)}। ${occ.length ? `यहाँ ${occ.map((o) => planetName(o, L)).join(", ")} हैं।` : "यहाँ कोई ग्रह नहीं है।"}`
        : `**${ordinal(n, L)} house${houseRef}:** ${signName(h.sign, L, mode)}, ruled by ${planetName(h.lord, L, mode)}. ${occ.length ? `Planets here: ${occ.map((o) => planetName(o, L)).join(", ")}.` : "No planets here."}`,
    );
    placements.push(
      hi
        ? `**${n}वें भाव का स्वामी ${planetName(h.lord, L)}:** ${lord.house}वें भाव में, ${signName(lord.sign, L)} ${dms(lord.degreeInSign)}${lord.dignity ? ` (${pick(DIGNITY_SIMPLE[lord.dignity]!, L)})` : ""}${lord.retrograde && h.lord !== "rahu" && h.lord !== "ketu" ? ", वक्री" : ""}।`
        : `**${ordinal(n, L)} lord ${planetName(h.lord, L)}:** in house ${lord.house}, ${signName(lord.sign, L)} ${dms(lord.degreeInSign)}${lord.dignity ? `, ${pick(DIGNITY_SIMPLE[lord.dignity]!, L)}` : ""}${lord.retrograde && h.lord !== "rahu" && h.lord !== "ketu" ? ", retrograde" : ""}.`,
    );
    explanation.push(
      hi
        ? `परंपरा में ${n}वाँ भाव ${pick(HOUSE_KB[n - 1]!.simple, L).replace(/।$/, "")} दर्शाता है। भाव का स्वामी इन विषयों को उस भाव में ले जाता है जहाँ वह बैठा है: यहाँ ${lord.house}वाँ भाव, जो ${hName(lord.house)} से जुड़ा है।${occ.length ? ` भाव में बैठे ग्रह (${occ.map((o) => planetName(o, L)).join(", ")}) अपने स्वभाव से इन विषयों को रंग देते हैं।` : " खाली भाव कमज़ोर नहीं होता; तब उसके स्वामी की स्थिति अधिक महत्वपूर्ण हो जाती है।"}`
        : `Tradition reads the ${ordinal(n, L)} house for ${pick(HOUSE_KB[n - 1]!.simple, L).replace(/^[A-Z]/, (c) => c.toLowerCase()).replace(/\.$/, "")}. A house lord carries its house's themes into the house where it sits: here, the ${ordinal(lord.house, L)}, the house of ${hName(lord.house)}.${occ.length ? ` Planets in the house (${occ.map((o) => planetName(o, L)).join(", ")}) colour these themes with their own nature.` : " An empty house is not a weak house; its lord's condition simply becomes the main thing to read."}`,
    );
    return { h, lord, occ };
  };

  const describePlanet = (id: PlanetId) => {
    const p = P(id);
    const rules = chart.houses.filter((h) => h.lord === id).map((h) => h.number);
    refs.push({ kind: "planet", id, label: planetName(id, L) });
    placements.push(
      hi
        ? `**${planetName(id, L)}:** ${signName(p.sign, L)} ${dms(p.degreeInSign)}, ${p.house}वाँ भाव${houseRef}, ${nakshatraName(p.nakshatra, L)} नक्षत्र पद ${p.pada}${p.dignity ? `, ${pick(DIGNITY_SIMPLE[p.dignity]!, L)}` : ""}${rules.length ? `; भाव ${rules.join(", ")} का स्वामी` : ""}${p.retrograde && id !== "rahu" && id !== "ketu" ? "; वक्री" : ""}${p.combust ? "; अस्त" : ""}।`
        : `**${planetName(id, L, mode)}:** ${signName(p.sign, L, mode)} ${dms(p.degreeInSign)}, house ${p.house}${houseRef}, ${NAKSHATRAS[p.nakshatra]!.sa} pada ${p.pada}${p.dignity ? `, ${pick(DIGNITY_SIMPLE[p.dignity]!, L)}` : ""}${rules.length ? `; rules house ${rules.join(" and ")}` : ""}${p.retrograde && id !== "rahu" && id !== "ketu" ? "; retrograde" : ""}${p.combust ? "; combust" : ""}.`,
    );
    explanation.push(
      hi
        ? `${pick(PLANET_KB[id].simple, L)} ${mode === "advanced" ? pick(PLANET_KB[id].advanced, L) : ""} आपकी कुंडली में यह ${hName(p.house)} के भाव में है${rules.length ? ` और ${rules.map(hName).join(", ")} के भावों का स्वामी है` : ""}, इसलिए परंपरा इन विषयों को इसके फल से जोड़ती है।`
        : `${pick(PLANET_KB[id].simple, L)} ${mode === "advanced" ? pick(PLANET_KB[id].advanced, L) : ""} In your chart it sits in the house of ${hName(p.house)}${rules.length ? ` and rules the house${rules.length > 1 ? "s" : ""} of ${rules.map(hName).join(" and ")}` : ""}, so tradition links those areas with its results.`,
    );
    return p;
  };

  const addDasha = (focusHouses: number[], focusPlanets: PlanetId[]) => {
    if (!cur) return;
    const md = cur.mahadasha.lord;
    const ad = cur.antardasha?.lord;
    refs.push({ kind: "dasha", id: md, label: hi ? `${planetName(md, L)} महादशा` : `${planetName(md, L)} mahadasha` });
    const links = (id: PlanetId) => {
      const p = P(id);
      const rules = chart.houses.filter((h) => h.lord === id).map((h) => h.number);
      const touches = focusHouses.filter((n) => p.house === n || rules.includes(n));
      const isKaraka = focusPlanets.includes(id);
      return { p, rules, touches, isKaraka };
    };
    const m = links(md);
    dashaLines.push(
      hi
        ? `आप ${planetName(md, L)} महादशा (${formatDate(cur.mahadasha.start, L)} – ${formatDate(cur.mahadasha.end, L)}) में हैं${ad ? `, अंतर्दशा ${planetName(ad, L)} (${formatDate(cur.antardasha!.end, L)} तक)` : ""}।`
        : `You are in the ${planetName(md, L)} mahadasha (${formatDate(cur.mahadasha.start, L)} to ${formatDate(cur.mahadasha.end, L)})${ad ? `, ${planetName(ad, L)} antardasha until ${formatDate(cur.antardasha!.end, L)}` : ""}.`,
    );
    if (focusHouses.length) {
      dashaLines.push(
        m.touches.length || m.isKaraka
          ? hi
            ? `${planetName(md, L)} ${m.touches.length ? `भाव ${m.touches.join(", ")} से सीधे जुड़ा है (स्थिति या स्वामित्व से)` : "इस विषय का कारक है"}, इसलिए परंपरा इस दशा में इस विषय को सक्रिय मानती है।`
            : `${planetName(md, L)} ${m.touches.length ? `is directly linked to house ${m.touches.join(" and ")} (by placement or rulership)` : "is a natural significator for this topic"}, so tradition sees this theme as active during this period.`
          : hi
            ? `${planetName(md, L)} इन भावों से सीधे नहीं जुड़ा है; परंपरा में ऐसी दशा में यह विषय पृष्ठभूमि में रहता है, और जुड़े ग्रहों की अंतर्दशाएँ अधिक महत्वपूर्ण होती हैं।`
            : `${planetName(md, L)} is not directly linked to these houses, so tradition treats this topic as more of a background theme now; sub-periods of linked planets matter more.`,
      );
      const linked = (["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "rahu", "ketu"] as PlanetId[]).filter((id) => links(id).touches.length);
      const nextAd = cur.mahadasha.children?.find((x) => x.start > now.toISOString() && linked.includes(x.lord));
      const runningAdLinked = cur.antardasha && linked.includes(cur.antardasha.lord);
      if (runningAdLinked) {
        dashaLines.push(
          hi
            ? `चल रही ${planetName(cur.antardasha!.lord, L)} अंतर्दशा इन भावों से जुड़ी है, इसलिए परंपरा अभी इस विषय को अधिक सक्रिय मानती है।`
            : `The running ${planetName(cur.antardasha!.lord, L)} antardasha is linked to these houses, so tradition sees the theme as more active right now.`,
        );
      } else if (nextAd) {
        dashaLines.push(
          hi
            ? `इस महादशा में इन भावों से जुड़ी अगली अंतर्दशा: ${planetName(nextAd.lord, L)}, ${formatDate(nextAd.start, L)} से ${formatDate(nextAd.end, L)} तक।`
            : `Within this mahadasha, the next sub-period of a linked planet is ${planetName(nextAd.lord, L)}, from ${formatDate(nextAd.start, L)} to ${formatDate(nextAd.end, L)}.`,
        );
      }
      const next = dashas.mahadashas.find((x) => x.start > now.toISOString() && linked.includes(x.lord));
      if (next && Date.parse(next.start) - now.getTime() < 25 * 365.25 * 86400000) {
        dashaLines.push(
          hi
            ? `इन भावों से जुड़े ग्रह की अगली महादशा: ${planetName(next.lord, L)}, ${formatDate(next.start, L)} से।`
            : `The next mahadasha of a planet linked to these houses is ${planetName(next.lord, L)}, from ${formatDate(next.start, L)}.`,
        );
      }
    }
  };

  const t = intent.topics;

  // --- Topic answers ---
  const topic = (["career", "marriage", "love", "finance", "children", "education", "home", "father", "travel", "siblings", "health"] as Topic[]).find((x) => t.has(x));
  if (topic && TOPIC_HOUSES[topic]) {
    const { main, karakas } = TOPIC_HOUSES[topic]!;
    const first = describeHouse(main[0]!);
    for (const n of main.slice(1)) describeHouse(n);
    for (const k of karakas.slice(0, 2)) describePlanet(k);
    const topicLabel: Record<string, [string, string]> = {
      career: ["career", "करियर"], marriage: ["marriage", "विवाह"], love: ["love and relationships", "प्रेम और संबंध"], finance: ["money and income", "धन और आय"],
      children: ["children", "संतान"], education: ["education", "शिक्षा"], home: ["home and mother", "घर और माता"], father: ["father and fortune", "पिता और भाग्य"],
      travel: ["travel and foreign lands", "विदेश और यात्रा"], siblings: ["siblings and courage", "भाई-बहन और साहस"], health: ["health routines", "स्वास्थ्य की दिनचर्या"],
    };
    const [enL, hiL] = topicLabel[topic]!;
    direct = hi
      ? `परंपरा ${hiL} को मुख्य रूप से ${main.map((n) => `${n}वें`).join(" और ")} भाव, उसके स्वामी और कारक ग्रहों से पढ़ती है। आपकी कुंडली में ${main[0]}वाँ भाव ${signName(first.h.sign, L)} है, जिसका स्वामी ${planetName(first.h.lord, L)} ${first.lord.house}वें भाव (${hName(first.lord.house)}) में है${first.occ.length ? `, और भाव में ${first.occ.map((o) => planetName(o, L)).join(", ")} हैं` : ""}।`
      : `Tradition reads ${enL} mainly from the ${main.map((n) => ordinal(n, L)).join(" and ")} house, its lord and the planets that signify it. In your chart the ${ordinal(main[0]!, L)} house is ${signName(first.h.sign, L)}, and its lord ${planetName(first.h.lord, L)} sits in your ${ordinal(first.lord.house, L)} house of ${hName(first.lord.house)}${first.occ.length ? `, with ${first.occ.map((o) => planetName(o, L)).join(", ")} in the house itself` : ""}.`;
    if (topic === "career") {
      const d10 = computeVarga(chart, 10);
      if (d10.lagnaSign !== null) {
        const tenthLordD10 = d10.placements.find((p) => p.id === first.h.lord)!;
        placements.push(
          hi
            ? `**दशांश (D10):** लग्न ${signName(d10.lagnaSign, L)}; ${planetName(first.h.lord, L)} D10 में ${signName(tenthLordD10.sign, L)} में।`
            : `**Dashamsha (D10):** Lagna ${signName(d10.lagnaSign, L)}; ${planetName(first.h.lord, L)} falls in ${signName(tenthLordD10.sign, L)} in the D10.`,
        );
      }
    }
    if (topic === "marriage" || topic === "love") {
      const d9 = computeVarga(chart, 9);
      const venusD9 = d9.placements.find((p) => p.id === "venus")!;
      placements.push(
        hi
          ? `**नवांश (D9):** ${d9.lagnaSign !== null ? `लग्न ${signName(d9.lagnaSign, L)}; ` : ""}शुक्र D9 में ${signName(venusD9.sign, L)} में।`
          : `**Navamsha (D9):** ${d9.lagnaSign !== null ? `Lagna ${signName(d9.lagnaSign, L)}; ` : ""}Venus falls in ${signName(venusD9.sign, L)} in the D9.`,
      );
      explanation.push(
        hi ? pick(GLOSSARY.navamsha!.meaning, L) : `${pick(GLOSSARY.navamsha!.meaning, L)} Traditional marriage-timing methods also look at dashas of the 7th lord, Venus and planets in the 7th, and at Jupiter's transits; no single factor decides timing.`,
      );
    }
    addDasha(main, karakas);
    simple.push(
      hi
        ? `सरल शब्दों में: ${hiL} के विषय आपकी कुंडली में ${hName(first.lord.house)} वाले भाव से जुड़ते हैं, इसलिए परंपरा इन दोनों क्षेत्रों को साथ देखती है।`
        : `In short: in your chart, ${enL} is tied to the house of ${hName(first.lord.house)}, so tradition reads those two areas of life together.`,
    );
    followUps.push(
      ...(hi
        ? [`मेरे ${main[0]}वें भाव का स्वामी ${planetName(first.h.lord, L)} क्या दर्शाता है?`, "मेरी वर्तमान महादशा समझाइए।", topic === "career" ? "मेरा दशांश चार्ट क्या दिखाता है?" : "मेरा नवांश चार्ट समझाइए।"]
        : [`What does ${planetName(first.h.lord, L)} mean in my chart?`, "Explain my current Mahadasha.", topic === "career" ? "What does my tenth house represent?" : "Explain my Navamsa chart."]),
    );
  } else if (intent.houses.length) {
    const n = intent.houses[0]!;
    const { h, lord } = describeHouse(n);
    direct = hi
      ? `आपका ${n}वाँ भाव ${signName(h.sign, L)} है। इसका स्वामी ${planetName(h.lord, L)} ${lord.house}वें भाव में है।`
      : `Your ${ordinal(n, L)} house is ${signName(h.sign, L)}. Its lord, ${planetName(h.lord, L)}, sits in your ${ordinal(lord.house, L)} house.`;
    explanation.push(pick(SIGN_KB[h.sign]!, L));
    addDasha([n], []);
    simple.push(hi ? `सरल शब्दों में: ${pick(HOUSE_KB[n - 1]!.simple, L)}` : `In short: ${pick(HOUSE_KB[n - 1]!.simple, L)}`);
    followUps.push(...(hi ? [`मेरी कुंडली में ${planetName(h.lord, L)} का क्या अर्थ है?`, "मेरी कुंडली की सबसे महत्वपूर्ण बातें क्या हैं?"] : [`What does ${planetName(h.lord, L)} mean in my birth chart?`, "What are the most important features of my chart?"]));
  } else if (intent.planets.length) {
    const id = intent.planets[0]!;
    const p = describePlanet(id);
    direct = hi
      ? `आपकी कुंडली में ${planetName(id, L)} ${signName(p.sign, L)} राशि में, ${p.house}वें भाव में है।`
      : `In your chart, ${planetName(id, L)} is in ${signName(p.sign, L)}, in your ${ordinal(p.house, L)} house of ${hName(p.house)}.`;
    addDasha([p.house], [id]);
    simple.push(hi ? `सरल शब्दों में: ${pick(PLANET_KB[id].signifies, L)} से जुड़े विषय आपके जीवन के ${hName(p.house)} वाले क्षेत्र में दिखते हैं।` : `In short: ${pick(PLANET_KB[id].signifies, L)} show up most in the area of ${hName(p.house)}.`);
    followUps.push(...(hi ? ["मेरी वर्तमान महादशा समझाइए।", `मेरा ${p.house}वाँ भाव क्या दर्शाता है?`] : ["Explain my current Mahadasha.", `What does my ${ordinal(p.house, L)} house indicate?`]));
  } else if (t.has("dasha") && cur) {
    const md = cur.mahadasha.lord;
    const p = describePlanet(md);
    if (cur.antardasha) describePlanet(cur.antardasha.lord);
    direct = hi
      ? `आप ${planetName(md, L)} महादशा में हैं, जो ${formatDate(cur.mahadasha.end, L)} तक चलेगी।`
      : `You are in the ${planetName(md, L)} mahadasha, which runs until ${formatDate(cur.mahadasha.end, L)}.`;
    explanation.unshift(pick(GLOSSARY.dasha!.meaning, L));
    addDasha([], []);
    const rules = chart.houses.filter((h) => h.lord === md).map((h) => h.number);
    simple.push(
      hi
        ? `सरल शब्दों में: परंपरा इस अवधि में ${hName(p.house)}${rules.length ? ` और ${rules.map(hName).join(", ")}` : ""} के विषयों को प्रमुख मानती है।`
        : `In short: tradition expects the themes of ${hName(p.house)}${rules.length ? ` and ${rules.map(hName).join(" and ")}` : ""} to be prominent in this period.`,
    );
    followUps.push(...(hi ? ["मेरी अगली महादशा कौन-सी है?", `मेरी कुंडली में ${planetName(md, L)} का क्या अर्थ है?`] : ["Which mahadasha comes next for me?", `What does ${planetName(md, L)} mean in my birth chart?`]));
  } else if (t.has("nakshatra")) {
    const n = NAKSHATRAS[moon.nakshatra]!;
    refs.push({ kind: "nakshatra", id: String(moon.nakshatra), label: nakshatraName(moon.nakshatra, L) });
    direct = hi
      ? `आपका जन्म नक्षत्र ${nakshatraName(moon.nakshatra, L)} है, पद ${moon.pada}।`
      : `Your birth nakshatra is ${n.sa}, pada ${moon.pada}.`;
    placements.push(
      hi
        ? `**चंद्रमा:** ${signName(moon.sign, L)} ${dms(moon.degreeInSign)}। **देवता:** ${n.deity}। **प्रतीक:** ${n.symbol}। **स्वामी:** ${planetName(n.lord, L)}। **गण:** ${n.gana}। **नाड़ी:** ${n.nadi}।`
        : `**Moon:** ${signName(moon.sign, L)} ${dms(moon.degreeInSign)}. **Deity:** ${n.deity}. **Symbol:** ${n.symbol}. **Ruler:** ${planetName(n.lord, L)}. **Gana:** ${n.gana}. **Nadi:** ${n.nadi}.`,
    );
    explanation.push(pick(GLOSSARY.nakshatra!.meaning, L));
    explanation.push(
      hi
        ? `नक्षत्र का स्वामी ${planetName(n.lord, L)} है, इसलिए आपकी विंशोत्तरी दशा ${planetName(n.lord, L)} से शुरू हुई। गण, योनि और नाड़ी का उपयोग कुंडली मिलान में होता है।`
        : `Its ruler is ${planetName(n.lord, L)}, which is why your Vimshottari dashas began with ${planetName(n.lord, L)}. The gana, yoni and nadi of your nakshatra are used in Kundli matching.`,
    );
    simple.push(hi ? `सरल शब्दों में: नक्षत्र आपके चंद्रमा, यानी मन, का सूक्ष्म पता है।` : `In short: your nakshatra is the fine-grained address of your Moon, the mind, in the sky.`);
    followUps.push(...(hi ? ["मेरी चंद्र राशि समझाइए।", "मेरी वर्तमान महादशा समझाइए।"] : ["Explain my Moon sign.", "Explain my current Mahadasha."]));
  } else if (t.has("moonsign")) {
    describePlanet("moon");
    direct = hi ? `आपकी चंद्र राशि (राशि) ${signName(moon.sign, L)} है।` : `Your Moon sign (Rashi) is ${signName(moon.sign, L, mode)}.`;
    explanation.unshift(pick(SIGN_KB[moon.sign]!, L));
    explanation.push(pick(GLOSSARY.rashi!.meaning, L));
    simple.push(hi ? "सरल शब्दों में: भारतीय परंपरा में “आपकी राशि” यही है, और दैनिक राशिफल इसी से पढ़ा जाता है।" : "In short: in Indian tradition this is “your Rashi”, and daily rashifal is read from it, not from the Sun sign.");
    followUps.push(...(hi ? ["मेरा नक्षत्र क्या है?", "मेरा लग्न क्या है?"] : ["What is my Nakshatra?", "What is my Lagna?"]));
  } else if (t.has("lagna")) {
    if (!chart.lagna) {
      direct = hi ? "जन्म समय के बिना लग्न की गणना नहीं की जा सकती।" : "Your Lagna can't be calculated without a birth time.";
      explanation.push(pick(GLOSSARY.lagna!.meaning, L));
    } else {
      const lord = chart.houses[0]!.lord;
      describePlanet(lord);
      direct = hi
        ? `आपका लग्न ${signName(chart.lagna.sign, L)} ${dms(chart.lagna.degreeInSign)} है, जिसका स्वामी ${planetName(lord, L)} है।`
        : `Your Lagna is ${signName(chart.lagna.sign, L, mode)} at ${dms(chart.lagna.degreeInSign)}, ruled by ${planetName(lord, L)}.`;
      explanation.unshift(pick(GLOSSARY.lagna!.meaning, L), pick(SIGN_KB[chart.lagna.sign]!, L));
      simple.push(hi ? "सरल शब्दों में: लग्न आपकी कुंडली का प्रवेश द्वार है; बाकी सब भाव इसी से गिने जाते हैं।" : "In short: the Lagna is the doorway of your chart; every other house is counted from it.");
    }
    followUps.push(...(hi ? ["मेरा प्रथम भाव क्या दर्शाता है?", "मेरी चंद्र राशि समझाइए।"] : ["What does my first house indicate?", "Explain my Moon sign."]));
  } else if (t.has("today")) {
    const transits = computeTransits(chart, now);
    const tMoon = transits.find((p) => p.id === "moon")!;
    const tb = tarabala(moon.nakshatra, tMoon.nakshatra);
    direct = hi
      ? `आज चंद्रमा ${signName(tMoon.sign, L)} में, ${nakshatraName(tMoon.nakshatra, L)} नक्षत्र में है, आपकी चंद्र राशि से ${tMoon.houseFromMoon}वाँ भाव।`
      : `Today the Moon is in ${signName(tMoon.sign, L)}, in ${NAKSHATRAS[tMoon.nakshatra]!.sa}, the ${ordinal(tMoon.houseFromMoon, L)} house from your Moon sign.`;
    for (const p of transits.filter((x) => ["moon", "sun", "jupiter", "saturn", "rahu"].includes(x.id))) {
      placements.push(
        hi
          ? `**${planetName(p.id, L)}:** ${signName(p.sign, L)} ${dms(p.degreeInSign)}; ${p.houseFromLagna ? `लग्न से भाव ${p.houseFromLagna}, ` : ""}चंद्र से भाव ${p.houseFromMoon}${p.nextIngress ? `; ${formatDate(p.nextIngress.at, L)} को राशि बदलेगा` : ""}।`
          : `**${planetName(p.id, L)}:** ${signName(p.sign, L)} ${dms(p.degreeInSign)}; ${p.houseFromLagna ? `house ${p.houseFromLagna} from your Lagna, ` : ""}house ${p.houseFromMoon} from your Moon${p.nextIngress ? `; changes sign ${formatDate(p.nextIngress.at, L)}` : ""}.`,
      );
    }
    explanation.push(
      hi
        ? `तारा बल: आज का नक्षत्र आपके जन्म नक्षत्र से ${tb.name} तारा है (${tb.quality === "favourable" ? "पारंपरिक रूप से शुभ" : tb.quality === "challenging" ? "पारंपरिक रूप से नई शुरुआत के लिए कम उपयुक्त" : "मिश्रित"})। धीमे ग्रहों (गुरु, शनि, राहु) का गोचर महीनों की पृष्ठभूमि बनाता है, जबकि चंद्रमा का गोचर दिन का स्वर बताता है।`
        : `Tarabala: today's nakshatra is ${tb.name} tara from your birth nakshatra (${tb.quality === "favourable" ? "traditionally favourable" : tb.quality === "challenging" ? "traditionally less suited to new beginnings" : "mixed"}). Slow planets (Jupiter, Saturn, Rahu) set background themes for months; the Moon's transit sets the tone of a day.`,
    );
    addDasha([], []);
    simple.push(hi ? "सरल शब्दों में: आज चंद्रमा आपके किस भाव से गुज़र रहा है, उस क्षेत्र पर ध्यान अधिक रहता है, ऐसा परंपरा मानती है।" : "In short: tradition says the area of life the Moon passes through today tends to draw your attention.");
    followUps.push(...(hi ? ["मेरी वर्तमान अंतर्दशा का क्या अर्थ है?", "क्या मेरी साढ़ेसाती चल रही है?"] : ["What does my current antardasha mean?", "Am I in Sade Sati?"]));
  } else if (t.has("navamsa")) {
    const d9 = computeVarga(chart, 9);
    direct = hi
      ? `आपके नवांश (D9) का लग्न ${d9.lagnaSign !== null ? signName(d9.lagnaSign, L) : "अज्ञात"} है।`
      : `Your Navamsha (D9) Lagna is ${d9.lagnaSign !== null ? signName(d9.lagnaSign, L) : "not available without a birth time"}.`;
    for (const p of d9.placements) placements.push(`**${planetName(p.id, L)}:** ${signName(p.sign, L)}${p.sign === P(p.id).sign ? (hi ? " (वर्गोत्तम: D1 और D9 में एक ही राशि)" : " (vargottama: same sign in D1 and D9)") : ""}`);
    explanation.push(pick(GLOSSARY.navamsha!.meaning, L));
    explanation.push(hi ? "जो ग्रह D1 और D9 दोनों में एक ही राशि में हो, उसे वर्गोत्तम कहते हैं और परंपरा उसे बलवान मानती है।" : "A planet in the same sign in both D1 and D9 is called vargottama, which tradition treats as a mark of strength.");
    simple.push(hi ? "सरल शब्दों में: नवांश आपकी मुख्य कुंडली को “ज़ूम” करके दिखाता है।" : "In short: the Navamsha is a zoomed-in view of your main chart.");
    followUps.push(...(hi ? ["मेरा सप्तम भाव क्या दर्शाता है?"] : ["What does my seventh house indicate?"]));
  } else if (t.has("sadesati")) {
    direct = hi ? "साढ़ेसाती की पूरी समय-रेखा आपकी कुंडली के “दोष” टैब में है।" : "Your full Sade Sati timeline is in the Doshas tab of your Kundli.";
    explanation.push(pick(GLOSSARY.sadeSati!.meaning, L));
    const transits = computeTransits(chart, now);
    const sat = transits.find((p) => p.id === "saturn")!;
    placements.push(
      hi
        ? `**गोचर शनि:** ${signName(sat.sign, L)}, आपकी चंद्र राशि से ${sat.houseFromMoon}वाँ भाव।`
        : `**Transit Saturn:** ${signName(sat.sign, L)}, the ${ordinal(sat.houseFromMoon, L)} house from your Moon sign.`,
    );
    const active = [12, 1, 2].includes(sat.houseFromMoon);
    simple.push(
      active
        ? hi ? "सरल शब्दों में: हाँ, अभी साढ़ेसाती चल रही है। परंपरा इसे भय का नहीं, परिश्रम और परिपक्वता का समय मानती है।" : "In short: yes, Sade Sati is running now. Tradition frames it as a period of effort and maturity, not something to fear."
        : hi ? "सरल शब्दों में: अभी साढ़ेसाती नहीं चल रही।" : "In short: Sade Sati is not running right now.",
    );
  } else if (t.has("yoga")) {
    const ys = computeYogas(chart).filter((y) => y.present);
    direct = hi ? `आपकी कुंडली में ${ys.length} योग बनते हैं।` : `${ys.length} of the yogas Kundli Naksha checks are present in your chart.`;
    for (const y of ys.slice(0, 6)) {
      refs.push({ kind: "yoga", id: y.id, label: y.name });
      placements.push(`**${y.name}${y.cancelled ? (hi ? " (भंग कारक सहित)" : " (with cancelling factors)") : ""}:** ${y.evidence}`);
    }
    explanation.push(hi ? "योग ग्रहों के विशेष संयोग हैं जिनका वर्णन शास्त्रों में है। इनके फल आमतौर पर जुड़े ग्रहों की दशा में अधिक दिखते बताए गए हैं।" : "Yogas are specific planetary combinations described in classical texts. Their results are traditionally said to show most during the dashas of the planets involved.");
    simple.push(hi ? "सरल शब्दों में: योग आपकी कुंडली की विशेष रेखाएँ हैं, भविष्य की गारंटी नहीं।" : "In short: yogas are notable patterns in your chart, not guarantees.");
  } else if (t.has("dosha")) {
    direct = hi ? "दोषों का पूरा विवरण कुंडली के “दोष” टैब में है।" : "Full details are in the Doshas tab of your Kundli.";
    explanation.push(hi ? "मंगल दोष मुख्यतः विवाह मिलान में देखा जाता है, और इसके नियम क्षेत्र के अनुसार बदलते हैं। काल सर्प शास्त्रीय ग्रंथों में वर्णित नहीं है।" : "Mangal dosha is mainly considered in marriage matching, and its rules vary by region. Kaal Sarp is not described in classical texts.");
    describePlanet("mars");
  } else {
    // Summary / fallback
    const lagnaLine = chart.lagna
      ? hi
        ? `लग्न ${signName(chart.lagna.sign, L)}`
        : `${signName(chart.lagna.sign, L)} Lagna`
      : hi
        ? "लग्न अज्ञात"
        : "Lagna unknown";
    direct = hi
      ? `आपकी कुंडली की मुख्य बातें: ${lagnaLine}, चंद्र राशि ${signName(moon.sign, L)}, जन्म नक्षत्र ${nakshatraName(moon.nakshatra, L)}${cur ? `, और अभी ${planetName(cur.mahadasha.lord, L)} महादशा` : ""}।`
      : `The headline facts of your chart: ${lagnaLine}, Moon in ${signName(moon.sign, L)}, birth nakshatra ${NAKSHATRAS[moon.nakshatra]!.sa}${cur ? `, currently in the ${planetName(cur.mahadasha.lord, L)} mahadasha` : ""}.`;
    if (chart.lagna) describePlanet(chart.houses[0]!.lord);
    describePlanet("moon");
    const strong = chart.planets.filter((p) => p.dignity === "exalted" || p.dignity === "own" || p.dignity === "moolatrikona");
    if (strong.length)
      placements.push(hi ? `**बलवान ग्रह (राशि से):** ${strong.map((p) => planetName(p.id, L)).join(", ")}।` : `**Planets strong by sign:** ${strong.map((p) => `${planetName(p.id, L)} (${signName(p.sign, L)})`).join(", ")}.`);
    const ys = computeYogas(chart).filter((y) => y.present && !y.cancelled && y.category !== "solar");
    if (ys.length) placements.push(hi ? `**योग:** ${ys.slice(0, 4).map((y) => y.name).join(", ")}।` : `**Yogas present:** ${ys.slice(0, 4).map((y) => y.name).join(", ")}.`);
    addDasha([], []);
    simple.push(hi ? "सरल शब्दों में: लग्न आपका स्वभाव, चंद्रमा आपका मन, और दशा जीवन का वर्तमान अध्याय है।" : "In short: the Lagna describes your temperament, the Moon your mind, and the dasha the current chapter of life.");
    if (empty && !history.length) {
      direct = (hi ? "मैं इस प्रश्न को ठीक से नहीं समझ पाया, इसलिए यहाँ आपकी कुंडली का सार है। आप करियर, विवाह, किसी भाव, ग्रह, दशा या आज के गोचर के बारे में पूछ सकते हैं।\n\n" : "I couldn't match that to a specific part of the chart, so here is an overview. You can ask about career, marriage, a house, a planet, your dasha or today's transits.\n\n") + direct;
    }
    followUps.push(...(hi ? ["मेरी कुंडली करियर के बारे में क्या कहती है?", "मेरा सप्तम भाव क्या दर्शाता है?", "मेरी वर्तमान महादशा समझाइए।"] : ["What does my Kundli traditionally indicate about my career?", "What does my seventh house indicate?", "Explain my current Mahadasha."]));
  }

  // --- Limits ---
  const limits: string[] = [];
  if (chart.reference === "moon") limits.push(hi ? "जन्म समय अज्ञात है, इसलिए भाव चंद्रमा से गिने गए हैं और लग्न-आधारित निष्कर्ष उपलब्ध नहीं हैं।" : "Your birth time is unknown, so houses are counted from the Moon and Lagna-based readings aren't available.");
  else if (chart.quality.lagnaSignStable === false) limits.push(hi ? "अनुमानित जन्म समय में लग्न बदलता है, इसलिए भाव-आधारित बातें बदल सकती हैं।" : "Your Lagna changes within your birth-time uncertainty, so house-based points may differ.");
  limits.push(
    hi
      ? "यह एक पारंपरिक ज्योतिषीय दृष्टिकोण है। विभिन्न परंपराएँ अलग नियम अपनाती हैं, और कोई भी कुंडली परिणामों की गारंटी नहीं देती।"
      : "This is a traditional astrological perspective. Schools differ in their rules, and no chart can guarantee outcomes.",
  );

  const H = hi
    ? { p: "आपकी कुंडली में स्थितियाँ", e: "पारंपरिक व्याख्या", d: "वर्तमान दशा", s: "सरल शब्दों में", l: "ध्यान रखें" }
    : { p: "Placements in your chart", e: "Traditional explanation", d: "Your current period", s: "In simple words", l: "Keep in mind" };

  const parts: string[] = [];
  if (args.safetyText) parts.push(`> ${args.safetyText}`);
  parts.push(direct);
  if (placements.length) parts.push(`### ${H.p}\n${Array.from(new Set(placements)).map((x) => `- ${x}`).join("\n")}`);
  if (explanation.length) parts.push(`### ${H.e}\n${Array.from(new Set(explanation)).join("\n\n")}`);
  if (dashaLines.length) parts.push(`### ${H.d}\n${dashaLines.join(" ")}`);
  if (simple.length) parts.push(`### ${H.s}\n${simple.join(" ")}`);
  parts.push(`### ${H.l}\n${limits.join(" ")}`);

  const seen = new Set<string>();
  const uniqRefs = refs.filter((r) => {
    const k = `${r.kind}:${r.id}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });

  return { content: parts.join("\n\n"), refs: uniqRefs.slice(0, 8), followUps: Array.from(new Set(followUps)).slice(0, 3) };
}

export function safetyOnly(text: string, locale: Locale): InterpreterAnswer {
  return { content: text, refs: [], followUps: locale === "hi" ? [] : [] };
}

export { SIGNS };
