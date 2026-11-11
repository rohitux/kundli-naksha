import { type Chart, type MangalDoshaResult, type PlanetId, type YogaResult } from "@naksha/engine";
import { ordinal, planetName, signName } from "./format";
import { DIGNITY_SIMPLE, HOUSE_KB, pick } from "./kb";
import type { Locale } from "./types";

export interface Observation {
  id: string;
  text: string;
  why: string;
  planet?: PlanetId;
  house?: number;
  tone: "strength" | "note" | "neutral";
}

/** Factual highlights. Every item states the placement it comes from. */
export function observations(chart: Chart, yogas: YogaResult[], mangal: MangalDoshaResult, locale: Locale): Observation[] {
  const hi = locale === "hi";
  const out: Observation[] = [];

  if (chart.lagna) {
    const lord = chart.houses[0]!.lord;
    const lp = chart.planets.find((p) => p.id === lord)!;
    out.push({
      id: "lagna-lord",
      planet: lord,
      tone: "neutral",
      text: hi
        ? `आपके लग्न का स्वामी ${planetName(lord, locale)} ${lp.house}वें भाव (${pick(HOUSE_KB[lp.house - 1]!.name, locale)}) में है।`
        : `Your Lagna lord, ${planetName(lord, locale)}, sits in your ${ordinal(lp.house, locale)} house of ${pick(HOUSE_KB[lp.house - 1]!.name, locale).toLowerCase()}.`,
      why: hi
        ? `${signName(chart.lagna.sign, locale)} लग्न का स्वामी ${planetName(lord, locale)} है। परंपरा में लग्नेश की स्थिति जीवन की दिशा का संकेत मानी जाती है।`
        : `${signName(chart.lagna.sign, locale)} is ruled by ${planetName(lord, locale)}. Tradition treats the Lagna lord's house as a pointer to where life's focus tends to go.`,
    });
  }

  for (const p of chart.planets) {
    if (p.dignity === "exalted" || p.dignity === "own" || p.dignity === "moolatrikona") {
      out.push({
        id: `dig-${p.id}`,
        planet: p.id,
        tone: "strength",
        text: hi
          ? `${planetName(p.id, locale)} ${signName(p.sign, locale)} में ${pick(DIGNITY_SIMPLE[p.dignity]!, locale)} है।`
          : `${planetName(p.id, locale)} is ${pick(DIGNITY_SIMPLE[p.dignity]!, locale)} in ${signName(p.sign, locale)}.`,
        why: hi ? "राशि में ग्रह की गरिमा (उच्च, मूलत्रिकोण, स्वराशि) उसकी शक्ति का पारंपरिक माप है।" : "A planet's dignity by sign (exalted, moolatrikona, own) is the traditional first measure of its strength.",
      });
    } else if (p.dignity === "debilitated") {
      out.push({
        id: `dig-${p.id}`,
        planet: p.id,
        tone: "note",
        text: hi
          ? `${planetName(p.id, locale)} ${signName(p.sign, locale)} में है, जिसे परंपरा में इसकी नीच राशि कहा गया है।`
          : `${planetName(p.id, locale)} is in ${signName(p.sign, locale)}, traditionally its sign of debilitation.`,
        why: hi
          ? "नीच का अर्थ बुरा नहीं है। अनेक ग्रंथ नीचभंग की स्थितियाँ बताते हैं, और ऐसे ग्रह अक्सर प्रयास से सीखे गए गुणों से जुड़े माने जाते हैं।"
          : "Debilitation does not mean bad. Texts describe many conditions that cancel it (neecha bhanga), and such planets are often linked to qualities built through effort.",
      });
    }
  }

  const retro = chart.planets.filter((p) => p.retrograde && p.id !== "rahu" && p.id !== "ketu");
  if (retro.length) {
    out.push({
      id: "retro",
      tone: "neutral",
      planet: retro[0]!.id,
      text: hi ? `वक्री ग्रह: ${retro.map((p) => planetName(p.id, locale)).join(", ")}।` : `Retrograde at birth: ${retro.map((p) => planetName(p.id, locale)).join(", ")}.`,
      why: hi ? "पृथ्वी से देखने पर ये ग्रह जन्म के समय पीछे चलते दिख रहे थे।" : "Seen from Earth, these planets appeared to move backwards when you were born.",
    });
  }

  const present = yogas.filter((y) => y.present && !y.cancelled && y.category !== "solar").slice(0, 3);
  for (const y of present) {
    out.push({
      id: `yoga-${y.id}`,
      tone: "strength",
      planet: y.planets[0],
      text: hi ? `${y.name} उपस्थित है।` : `${y.name} is present.`,
      why: `${y.rule} ${y.evidence}`,
    });
  }

  if (mangal.present) {
    out.push({
      id: "mangal",
      tone: "note",
      planet: "mars",
      text: mangal.effective
        ? hi
          ? "पारंपरिक मंगल दोष की स्थिति बनती है।"
          : "The traditional Mangal dosha condition is present."
        : hi
          ? "मंगल दोष की स्थिति बनती है, पर प्रचलित भंग कारक भी उपस्थित हैं।"
          : "The Mangal dosha condition is present, with commonly cited cancelling factors.",
      why: hi
        ? "यह केवल विवाह मिलान में देखा जाने वाला एक पारंपरिक कारक है, और इसके नियम क्षेत्र के अनुसार बदलते हैं।"
        : "This is a traditional factor considered in marriage matching. Rules vary by region, and many charts have it.",
    });
  }

  return out;
}
