import {
  CHANDRABALA_GOOD,
  type Chart,
  type CurrentDasha,
  computeTransits,
  type Panchang,
  type SaturnPhase,
  tarabala,
  type TransitPlacement,
} from "@naksha/engine";
import { dms, formatDate, nakshatraName, ordinal, planetName, signName } from "./format";
import { GLOSSARY, HOUSE_KB, pick, PLANET_KB } from "./kb";
import type { Locale } from "./types";

export interface Insight {
  id: string;
  title: string;
  text: string;
  why: string;
  tone: "supportive" | "neutral" | "gentle";
}

const H = (n: number, locale: Locale) => pick(HOUSE_KB[n - 1]!.name, locale).toLowerCase();

export function dailyInsights(args: {
  chart: Chart;
  transits: TransitPlacement[];
  panchang: Panchang | null;
  dasha: CurrentDasha | null;
  saturn: SaturnPhase | null;
  locale: Locale;
}): Insight[] {
  const { chart, transits, dasha, saturn, locale } = args;
  const hi = locale === "hi";
  const out: Insight[] = [];
  const natalMoon = chart.planets.find((p) => p.id === "moon")!;
  const tMoon = transits.find((p) => p.id === "moon")!;

  // 1. Chandra gochar
  const fromMoon = tMoon.houseFromMoon;
  const supportive = CHANDRABALA_GOOD.includes(fromMoon);
  out.push({
    id: "moon",
    title: hi ? "आज का चंद्रमा" : "The Moon's house today",
    tone: supportive ? "supportive" : "neutral",
    text: hi
      ? `चंद्रमा आज ${signName(tMoon.sign, locale)} में है, आपकी चंद्र राशि से ${fromMoon}वाँ भाव। यह भाव ${H(fromMoon, locale)} से जुड़ा है${supportive ? ", और परंपरा इसे चंद्रबल के लिए सहायक मानती है" : ""}।`
      : `The Moon is in ${signName(tMoon.sign, locale)} today, the ${ordinal(fromMoon, locale)} house from your Moon sign, the house of ${H(fromMoon, locale)}.${supportive ? " Tradition counts this as a supportive position for the Moon (Chandrabala)." : ""}`,
    why: hi
      ? `गोचर चंद्र: ${signName(tMoon.sign, locale)} ${dms(tMoon.degreeInSign)}। जन्म चंद्र: ${signName(natalMoon.sign, locale)}। चंद्र राशि से गिनती = ${fromMoon}। चंद्रबल के लिए पारंपरिक सहायक भाव: ${CHANDRABALA_GOOD.join(", ")}।`
      : `Transit Moon: ${signName(tMoon.sign, locale)} ${dms(tMoon.degreeInSign)}. Natal Moon: ${signName(natalMoon.sign, locale)}. Counting from your Moon sign gives house ${fromMoon}. Houses traditionally supportive for Chandrabala: ${CHANDRABALA_GOOD.join(", ")}.`,
  });

  // 2. Tarabala
  const tb = tarabala(natalMoon.nakshatra, tMoon.nakshatra);
  out.push({
    id: "tara",
    title: hi ? "आज का नक्षत्र आपके लिए" : "Today's nakshatra for you",
    tone: tb.quality === "favourable" ? "supportive" : tb.quality === "challenging" ? "gentle" : "neutral",
    text: hi
      ? `आज चंद्रमा ${nakshatraName(tMoon.nakshatra, locale)} नक्षत्र में है, जो आपके जन्म नक्षत्र से ${tb.name} तारा है। ${tb.quality === "favourable" ? "परंपरा इसे शुभ मानती है।" : tb.quality === "challenging" ? "परंपरा इसे नई शुरुआत के लिए कम उपयुक्त मानती है; यह केवल एक पारंपरिक संकेत है।" : "जन्म तारा को परंपरा मिश्रित मानती है।"}`
      : `The Moon is in ${nakshatraName(tMoon.nakshatra, locale)} today, which is ${tb.name} tara counted from your birth nakshatra. ${tb.quality === "favourable" ? "Tradition treats this tara as favourable." : tb.quality === "challenging" ? "Tradition treats it as less suited to starting new ventures. It's one traditional signal, not a forecast." : "Tradition treats the birth tara as mixed."}`,
    why: hi
      ? `जन्म नक्षत्र ${nakshatraName(natalMoon.nakshatra, locale)} से आज के नक्षत्र तक गिनकर 9 से भाग देने पर तारा ${tb.tara} (${tb.name}) आती है। तारा 3, 5 और 7 परंपरा में कठिन मानी जाती हैं।`
      : `Counting from your birth nakshatra (${nakshatraName(natalMoon.nakshatra, locale)}) to today's and taking the remainder after 9 gives tara ${tb.tara}, ${tb.name}. Taras 3, 5 and 7 are traditionally considered difficult.`,
  });

  // 3. Dasha
  if (dasha?.antardasha) {
    const ad = dasha.antardasha.lord;
    const adp = chart.planets.find((p) => p.id === ad)!;
    const rules = chart.houses.filter((h) => h.lord === ad).map((h) => h.number);
    out.push({
      id: "dasha",
      title: hi ? "चल रही दशा" : "Your running period",
      tone: "neutral",
      text: hi
        ? `आप ${planetName(dasha.mahadasha.lord, locale)}–${planetName(ad, locale)} दशा में हैं। ${planetName(ad, locale)} आपकी कुंडली के ${adp.house}वें भाव में है${rules.length ? ` और भाव ${rules.join(", ")} का स्वामी है` : ""}, इसलिए परंपरा इस अवधि में इन विषयों को प्रमुख मानती है।`
        : `You're in the ${planetName(dasha.mahadasha.lord, locale)}–${planetName(ad, locale)} period. ${planetName(ad, locale)} sits in your ${ordinal(adp.house, locale)} house${rules.length ? ` and rules house ${rules.join(" and ")}` : ""}, so tradition expects those themes to come forward until ${formatDate(dasha.antardasha.end, locale)}.`,
      why: hi
        ? `विंशोत्तरी दशा आपके जन्म नक्षत्र से गिनी जाती है। ${pick(PLANET_KB[ad].signifies, locale)}।`
        : `Vimshottari periods are counted from your birth nakshatra. ${planetName(ad, locale)} signifies ${pick(PLANET_KB[ad].signifies, locale)}.`,
    });
  }

  // 4. Slow movers
  for (const id of ["saturn", "jupiter"] as const) {
    const tp = transits.find((p) => p.id === id)!;
    const house = chart.lagna ? tp.houseFromLagna! : tp.houseFromMoon;
    const ref = chart.lagna ? (hi ? "लग्न से" : "from your Lagna") : hi ? "चंद्रमा से" : "from your Moon";
    out.push({
      id,
      title: hi ? `${planetName(id, locale)} का गोचर` : `${planetName(id, locale)}'s long transit`,
      tone: "neutral",
      text: hi
        ? `${planetName(id, locale)} ${signName(tp.sign, locale)} से गुज़र रहा है, ${ref} ${house}वाँ भाव (${H(house, locale)})${tp.nextIngress ? `, ${formatDate(tp.nextIngress.at, locale)} तक` : ""}।`
        : `${planetName(id, locale)} is moving through ${signName(tp.sign, locale)}, your ${ordinal(house, locale)} house ${ref}, the house of ${H(house, locale)}${tp.nextIngress ? `, until ${formatDate(tp.nextIngress.at, locale)}` : ""}.`,
      why: hi
        ? `${planetName(id, locale)} धीमा ग्रह है, इसलिए इसका गोचर महीनों तक एक भाव को प्रभावित करता माना जाता है। ${pick(PLANET_KB[id].signifies, locale)}।`
        : `${planetName(id, locale)} moves slowly, so tradition reads its transit as a background theme lasting months. It signifies ${pick(PLANET_KB[id].signifies, locale)}.`,
    });
  }

  // 5. Saturn cycle
  if (saturn) {
    const label =
      saturn.kind === "sade-sati" ? (hi ? "साढ़ेसाती" : "Sade Sati") : saturn.kind === "kantaka" ? (hi ? "कंटक शनि" : "Kantaka Shani") : hi ? "अष्टम शनि" : "Ashtama Shani";
    out.push({
      id: "sadesati",
      title: label,
      tone: "gentle",
      text: hi
        ? `${label} ${formatDate(saturn.end, locale)} तक चल रही है। परंपरा इसे ज़िम्मेदारी और धैर्य से जोड़ती है; यह हर व्यक्ति के जीवन में बार-बार आती है।`
        : `${label} runs until ${formatDate(saturn.end, locale)}. Tradition links it with responsibility and patience, and everyone passes through it several times in life.`,
      why: pick(GLOSSARY.sadeSati!.meaning, locale),
    });
  }

  return out;
}

/** One small lesson a day, tied to this person's chart. */
export function dailyLesson(chart: Chart, dayIndex: number, locale: Locale): { title: string; body: string; href: string } {
  const hi = locale === "hi";
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const options: Array<{ title: string; body: string; href: string }> = [];
  if (chart.lagna) {
    const lord = chart.houses[0]!.lord;
    options.push({
      title: hi ? "लग्नेश क्या है?" : "What is a Lagna lord?",
      body: hi
        ? `हर राशि का एक स्वामी ग्रह होता है। आपका लग्न ${signName(chart.lagna.sign, locale)} है, इसलिए ${planetName(lord, locale)} आपकी पूरी कुंडली का "स्वामी" माना जाता है।`
        : `Every sign has a ruling planet. Your Lagna is ${signName(chart.lagna.sign, locale)}, so ${planetName(lord, locale)} is treated as the ruler of your whole chart. Where it sits shows where your attention tends to go.`,
      href: "/kundli?tab=houses",
    });
  }
  options.push({
    title: hi ? "नक्षत्र के देवता" : "Your nakshatra's deity",
    body: hi
      ? `हर नक्षत्र का एक वैदिक देवता है। आपके जन्म नक्षत्र ${nakshatraName(moon.nakshatra, locale)} से जुड़े देवता के बारे में जानें।`
      : `Each of the 27 nakshatras has a Vedic deity. Yours, ${nakshatraName(moon.nakshatra, locale)}, is linked with a deity whose story tradition uses to describe the nakshatra's qualities.`,
    href: "/kundli?tab=nakshatras",
  });
  options.push({
    title: hi ? "महादशा और अंतर्दशा" : "Mahadasha and antardasha",
    body: pick(GLOSSARY.dasha!.meaning, locale),
    href: "/kundli?tab=dashas",
  });
  options.push({
    title: hi ? "अयनांश क्यों?" : "Why your Sun sign looks different",
    body: pick(GLOSSARY.ayanamsha!.meaning, locale),
    href: "/learn/introduction",
  });
  options.push({
    title: hi ? "केंद्र भाव" : "The four kendras",
    body: pick(GLOSSARY.kendra!.meaning, locale),
    href: "/learn/houses",
  });
  return options[dayIndex % options.length]!;
}

export { computeTransits };
