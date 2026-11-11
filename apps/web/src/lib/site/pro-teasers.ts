/**
 * Kundli Pro previews shown under free results. The visible line is computed
 * from the person's own chart; the blurred rest describes what the Pro reading
 * covers. Free results stay complete: these only add. Every function takes a
 * language ("en" or "hi").
 */
import { type Chart, currentDasha, type DashaPeriod, NAKSHATRAS, type PlanetId, SIGNS, vimshottari } from "@naksha/engine";
import { NUMBER_INFO, reduce } from "@naksha/core/numerology";
import type { ProInsight } from "@/components/site/promo";
import { DIGNITY_HI, ordHi, PLANET_HI } from "./hi-data";

type Lang = "en" | "hi";
const L = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);

const NAME_EN: Record<PlanetId, string> = { sun: "Sun", moon: "Moon", mars: "Mars", mercury: "Mercury", jupiter: "Jupiter", venus: "Venus", saturn: "Saturn", rahu: "Rahu", ketu: "Ketu" };
const nm = (lang: Lang, id: PlanetId) => (lang === "hi" ? PLANET_HI[id] : NAME_EN[id]);
const ordEn = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th"}`;
/** "10th" in English, "10वें" in Hindi (as in "आपके 10वें भाव में"). */
const ord = (lang: Lang, n: number) => (lang === "hi" ? ordHi(n) : ordEn(n));
const sg = (lang: Lang, i: number) => (lang === "hi" ? SIGNS[i]!.hi : SIGNS[i]!.en);
const monthYear = (iso: string, lang: Lang) => new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
const list = (xs: string[], lang: Lang) => (xs.length <= 1 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} ${L(lang, "and", "और")} ${xs.at(-1)}`);

function placement(chart: Chart, id: PlanetId) {
  return chart.planets.find((p) => p.id === id)!;
}
/** Houses a planet rules: "1st, 8th" in English, "पहले, 8वें" in Hindi. */
const ruled = (chart: Chart, id: PlanetId, lang: Lang) => chart.houses.filter((h) => h.lord === id).map((h) => (lang === "hi" ? ordHi(h.number) : ordEn(h.number)));

function dashaNow(chart: Chart, now: Date) {
  const moon = placement(chart, "moon");
  const v = vimshottari(moon.longitude, new Date(chart.utc), 365.25, 2);
  const cur = currentDasha(v, now);
  let next: DashaPeriod | null = null;
  if (cur?.antardasha) {
    const kids = cur.mahadasha.children ?? [];
    const i = kids.findIndex((k) => k.start === cur.antardasha!.start);
    next = kids[i + 1] ?? v.mahadashas[v.mahadashas.findIndex((m) => m.start === cur.mahadasha.start) + 1]?.children?.[0] ?? null;
  }
  return { cur, next };
}

function timeline(chart: Chart, now: Date, lang: Lang): ProInsight {
  const { cur, next } = dashaNow(chart, now);
  const md = cur ? nm(lang, cur.mahadasha.lord) : null;
  const houses = list(cur ? ruled(chart, cur.mahadasha.lord, lang) : [], lang);
  if (lang === "hi") {
    return {
      icon: "dasha",
      title: "अगले पाँच वर्ष: दशा-अंतर्दशा का फल",
      teaser: cur
        ? `${monthYear(cur.mahadasha.end, lang)} तक आपकी ${md} महादशा चल रही है${cur.antardasha ? `, और ${monthYear(cur.antardasha.end, lang)} तक ${nm(lang, cur.antardasha.lord)} की अंतर्दशा` : ""}।${next ? ` इसके बाद ${nm(lang, next.lord)} की अंतर्दशा आएगी।` : ""}`
        : "आपकी दशाओं का क्रम जन्म नक्षत्र से शुरू होता है।",
      locked: `कुंडली प्रो हर अंतर्दशा का फल उस ग्रह के स्वामित्व वाले भावों से देखता है: ${md ?? "महादशा स्वामी"} आपके ${houses || "कई"} भाव का स्वामी है। साथ ही वे गोचर भी, जो हर दशा को फलित करते हैं, और यह भी कि कौन-से वर्ष करियर, विवाह, संपत्ति, शिक्षा और यात्रा के लिए अनुकूल हैं।`,
    };
  }
  return {
    icon: "dasha",
    title: "Your next five years, period by period",
    teaser: cur
      ? `You are in ${md} Mahadasha until ${monthYear(cur.mahadasha.end, lang)}${cur.antardasha ? `, ${nm(lang, cur.antardasha.lord)} antardasha until ${monthYear(cur.antardasha.end, lang)}` : ""}.${next ? ` ${nm(lang, next.lord)} antardasha comes next.` : ""}`
      : "Your dasha timeline starts from your birth nakshatra.",
    locked: `Kundli Pro reads each antardasha against the houses its lord rules and occupies in your chart: ${md ?? "the Mahadasha lord"} as lord of your ${houses || "houses"}, the transits that switch each period on, and which years favour career moves, marriage, property, study and travel.`,
  };
}

function career(chart: Chart, lang: Lang): ProInsight {
  if (!chart.lagna) {
    return lang === "hi"
      ? { icon: "insight", title: "करियर और धन", teaser: "करियर (दशम भाव) और आय (द्वितीय व एकादश भाव) देखने के लिए जन्म का समय जोड़ें।", locked: "जन्म समय मिलने पर प्रो दशमेश का बल, दशमांश (D10) में उसकी स्थिति और दशम भाव पर पड़ने वाली दृष्टियाँ देखकर बताता है कि आपकी कुंडली किन क्षेत्रों और भूमिकाओं के लिए सबसे अनुकूल है।" }
      : { icon: "insight", title: "Career and money", teaser: "Add your birth time to read the 10th house of career and the 2nd and 11th of income.", locked: "With the time, Pro weighs the 10th lord's strength, its place in the Dashamsha (D10) and the planets aspecting your 10th, then names the fields and roles your chart supports most." };
  }
  const h10 = chart.houses[9]!;
  const l10 = placement(chart, h10.lord);
  const h11 = chart.houses[10]!;
  return lang === "hi"
    ? {
        icon: "insight",
        title: "करियर और धन",
        teaser: `करियर का भाव (दशम) ${sg(lang, h10.sign)} राशि का है; दशमेश ${nm(lang, h10.lord)} आपके ${ord(lang, l10.house)} भाव में है। लाभ भाव (एकादश) का स्वामी ${nm(lang, h11.lord)} है।`,
        locked: `पूरे फलादेश में ${nm(lang, h10.lord)} का बल (षड्बल और अष्टकवर्ग), दशमांश (D10) में उसकी स्थिति और दशम भाव पर दृष्टियाँ देखी जाती हैं। फिर बताया जाता है कि आपकी कुंडली किस तरह के काम के लिए सबसे अनुकूल है, और किन दशाओं व गोचर में आय बढ़ने के योग बनते हैं।`,
      }
    : {
        icon: "insight",
        title: "Career and money",
        teaser: `Your 10th house of career is ${sg(lang, h10.sign)}; its lord ${nm(lang, h10.lord)} sits in your ${ord(lang, l10.house)} house. Gains (11th) are ruled by ${nm(lang, h11.lord)}.`,
        locked: `The full reading weighs ${nm(lang, h10.lord)}'s strength (Shadbala and Ashtakavarga), its Dashamsha (D10) placement and the planets aspecting your 10th, names the work your chart supports most, and marks the dasha and transit windows when income tends to rise.`,
      };
}

function marriage(chart: Chart, lang: Lang): ProInsight {
  const venus = placement(chart, "venus");
  if (!chart.lagna) {
    return lang === "hi"
      ? { icon: "match", title: "विवाह और रिश्ते", teaser: `शुक्र ${sg(lang, venus.sign)} राशि में है। सप्तम भाव देखने के लिए जन्म का समय जोड़ें।`, locked: "प्रो सप्तमेश, शुक्र और नवांश (D9) को साथ देखकर बताता है कि आपकी कुंडली कैसे वैवाहिक जीवन की ओर इशारा करती है, और परंपरा में कौन-सी दशाएँ विवाह के लिए अनुकूल मानी जाती हैं।" }
      : { icon: "match", title: "Marriage and relationships", teaser: `Venus is in ${sg(lang, venus.sign)}. Add your birth time to read the 7th house.`, locked: "Pro reads the 7th lord, Venus and the Navamsha (D9) together to describe the partnership your chart points to and the periods that traditionally support marriage." };
  }
  const h7 = chart.houses[6]!;
  const l7 = placement(chart, h7.lord);
  return lang === "hi"
    ? {
        icon: "match",
        title: "विवाह और रिश्ते",
        teaser: `विवाह का भाव (सप्तम) ${sg(lang, h7.sign)} राशि का है और सप्तमेश ${nm(lang, h7.lord)} आपके ${ord(lang, l7.house)} भाव में है; शुक्र ${sg(lang, venus.sign)} राशि में है।`,
        locked: `प्रो ${nm(lang, h7.lord)}, शुक्र और नवांश (D9) को साथ देखकर बताता है कि आपका जीवनसाथी और वैवाहिक जीवन कैसा हो सकता है, आप दोनों एक-दूसरे के पूरक कैसे बनेंगे, और परंपरा में कौन-सी दशाएँ विवाह के लिए शुभ मानी जाती हैं।`,
      }
    : {
        icon: "match",
        title: "Marriage and relationships",
        teaser: `Your 7th house is ${sg(lang, h7.sign)}, ruled by ${nm(lang, h7.lord)} in your ${ord(lang, l7.house)} house; Venus is in ${sg(lang, venus.sign)}.`,
        locked: `Pro reads ${nm(lang, h7.lord)}, Venus and the Navamsha (D9) together to describe the partner and the relationship your chart points to, how you and a partner balance each other, and the dasha windows that traditionally support marriage.`,
      };
}

function mind(chart: Chart, lang: Lang): ProInsight {
  const moon = placement(chart, "moon");
  const nak = NAKSHATRAS[moon.nakshatra]!;
  return lang === "hi"
    ? {
        icon: "ask",
        title: "AI विश्लेषण: आपका स्वभाव और मन",
        teaser: `चंद्रमा ${nak.hi} नक्षत्र और ${sg(lang, moon.sign)} राशि में है, इसलिए आपके मन पर ${nm(lang, nak.lord)} और ${nm(lang, SIGNS[moon.sign]!.lord)} दोनों का प्रभाव है।`,
        locked: "कुंडली प्रो का AI इसे लग्नेश, चतुर्थ भाव और चंद्रमा पर पड़ने वाली दृष्टियों के साथ देखकर बताता है कि आप कैसे सोचते और निर्णय लेते हैं, आपको किस चीज़ से सुकून मिलता है, कैसे लोग आपका सबसे अच्छा रूप सामने लाते हैं, और कौन-सी आदतें आपके लिए अच्छी हैं। आगे के सवाल हिंदी या अंग्रेज़ी में पूछें।",
      }
    : {
        icon: "ask",
        title: "AI reading: your nature and mind",
        teaser: `With the Moon in ${nak.sa} (${sg(lang, moon.sign)}), your mind is coloured by ${nm(lang, nak.lord)} and ${nm(lang, SIGNS[moon.sign]!.lord)}.`,
        locked: "Kundli Pro's AI reads this with your Lagna lord, your 4th house and the planets aspecting the Moon to describe how you think and decide, what restores you, the people who bring out your best, and the habits worth building. Ask follow-up questions in English or Hindi.",
      };
}

export type TeaserKind = "moon-sign" | "nakshatra" | "ascendant" | "mangal" | "kaal-sarp" | "sade-sati" | "dasha" | "kundli";

export function birthTeasers(kind: TeaserKind, chart: Chart, now: Date, lang: Lang = "en"): ProInsight[] {
  const hi = lang === "hi";
  const mars = placement(chart, "mars");
  const rahu = placement(chart, "rahu");
  const ketu = placement(chart, "ketu");
  const saturn = placement(chart, "saturn");
  switch (kind) {
    case "ascendant": {
      if (!chart.lagna) return [mind(chart, lang), timeline(chart, now, lang)];
      const l = SIGNS[chart.lagna.sign]!;
      const lord = placement(chart, l.lord);
      return [
        hi
          ? { icon: "kundli", title: "आपका लग्नेश क्या कहता है", teaser: `${l.hi} लग्न: आपका लग्नेश ${nm(lang, l.lord)} आपके ${ord(lang, lord.house)} भाव में, ${sg(lang, lord.sign)} राशि में है।`, locked: `प्रो बताता है कि ${ord(lang, lord.house)} भाव में बैठा ${nm(lang, l.lord)} आपकी सेहत, आत्मविश्वास और जीवन की दिशा को कैसे प्रभावित करता है, उसकी उच्च-नीच स्थिति और नवांश देखता है, और बताता है कि वह किन दशाओं में सबसे ज़्यादा फल देगा।` }
          : { icon: "kundli", title: "What your Lagna lord says", teaser: `${l.en} rising: your Lagna lord ${nm(lang, l.lord)} sits in your ${ord(lang, lord.house)} house, in ${sg(lang, lord.sign)}.`, locked: `Pro explains how ${nm(lang, l.lord)} in the ${ord(lang, lord.house)} house shapes your health, confidence and direction, reads its dignity and Navamsha, and shows the periods when it is most active.` },
        career(chart, lang),
        marriage(chart, lang),
      ];
    }
    case "mangal":
      return hi
        ? [
            { icon: "shield", title: "नवांश और दशाओं में मंगल", teaser: `मंगल आपके ${ord(lang, mars.house)} भाव में, ${sg(lang, mars.sign)} राशि में है${mars.dignity ? ` (${DIGNITY_HI[mars.dignity] ?? mars.dignity})` : ""}।`, locked: "कुंडली प्रो नवांश (D9) में मंगल, उसकी दृष्टि और बल, और आपकी दशाओं में मंगल की अवधियाँ देखता है, ताकि सिर्फ़ हाँ-ना से आगे यह पता चले कि आपकी कुंडली में यह दोष वास्तव में कितना प्रभावी है।" },
            { icon: "match", title: "आपसे अच्छा मेल खाने वाली राशियाँ", teaser: "कुंडली मिलान में आपके मंगल का मिलान जीवनसाथी के मंगल से भी किया जाता है।", locked: "प्रो बताता है कि कौन-सी चंद्र राशियाँ और नक्षत्र आठों कूटों और पोरुथम में आपसे अच्छा मेल खाते हैं, और जीवनसाथी की कौन-सी ग्रह स्थितियाँ आपके मंगल को संतुलित करती हैं।" },
            marriage(chart, lang),
          ]
        : [
            { icon: "shield", title: "Mars in your Navamsha and dashas", teaser: `Mars is in your ${ord(lang, mars.house)} house, in ${sg(lang, mars.sign)}${mars.dignity ? ` (${mars.dignity})` : ""}.`, locked: "Kundli Pro checks Mars in the Navamsha (D9), its aspects and strength, and the Mars periods in your dasha timeline, so you see how much this factor really weighs in your chart, beyond the yes-or-no rule." },
            { icon: "match", title: "Charts that match yours well", teaser: "Your Mars placement is compared with a partner's when you match two Kundlis.", locked: "Pro lists the Moon signs and nakshatras that score well with yours on all eight kootas and Porutham, and explains which partner placements balance your Mars." },
            marriage(chart, lang),
          ];
    case "kaal-sarp":
      return [
        hi
          ? { icon: "transit", title: "कुंडली में राहु-केतु की स्थिति", teaser: `राहु आपके ${ord(lang, rahu.house)} भाव (${sg(lang, rahu.sign)}) में और केतु ${ord(lang, ketu.house)} भाव (${sg(lang, ketu.sign)}) में है।`, locked: `प्रो बताता है कि ${ordHi(rahu.house)}-${ordHi(ketu.house)} भाव की यह धुरी आपकी महत्वाकांक्षा और वैराग्य के बारे में क्या कहती है, राहु और केतु की दशाएँ आपके जीवन में कब आएँगी, और उनका गोचर कब फिर इन्हीं बिंदुओं पर लौटेगा।` }
          : { icon: "transit", title: "Rahu and Ketu in your houses", teaser: `Rahu is in your ${ord(lang, rahu.house)} house (${sg(lang, rahu.sign)}) and Ketu in your ${ord(lang, ketu.house)} (${sg(lang, ketu.sign)}).`, locked: `Pro explains what the ${ordEn(rahu.house)}–${ordEn(ketu.house)} axis means for ambition and letting go in your life, the Rahu and Ketu periods in your timeline, and when the nodes' transits return to these points.` },
        timeline(chart, now, lang),
        career(chart, lang),
      ];
    case "sade-sati":
      return [
        hi
          ? { icon: "transit", title: "शनि का महीनेवार गोचर", teaser: `जन्म कुंडली में शनि आपके ${ord(lang, saturn.house)} भाव में, ${sg(lang, saturn.sign)} राशि में है।`, locked: "कुंडली प्रो आपकी चंद्र राशि और लग्न, दोनों से हर भाव में शनि का गोचर देखता है, हर राशि के अष्टकवर्ग अंकों के साथ, ताकि पता चले कि कौन-से महीने धैर्य माँगते हैं और कौन-से मेहनत का फल देते हैं।" }
          : { icon: "transit", title: "Saturn, month by month", teaser: `Natal Saturn is in your ${ord(lang, saturn.house)} house, in ${sg(lang, saturn.sign)}.`, locked: "Kundli Pro follows Saturn's transit through each house from your Moon and Lagna, with the Ashtakavarga points for each sign, so you see which months ask for patience and which ones reward steady work." },
        timeline(chart, now, lang),
        career(chart, lang),
      ];
    case "dasha": {
      const { cur } = dashaNow(chart, now);
      if (!cur) return [timeline(chart, now, lang), career(chart, lang), marriage(chart, lang)];
      const lord = cur.mahadasha.lord;
      const r = ruled(chart, lord, lang);
      return [
        hi
          ? { icon: "dasha", title: `${nm(lang, lord)} महादशा का फल`, teaser: `${nm(lang, lord)} आपके ${list(r, lang) || "कुछ"} भाव का स्वामी है और ${ord(lang, placement(chart, lord).house)} भाव में बैठा है।`, locked: `प्रो ${nm(lang, lord)} की उच्च-नीच स्थिति, बल और दृष्टियाँ देखकर इस पूरी महादशा का फल बताता है, फिर हर अंतर्दशा की तारीख़ों के साथ बताता है कि कौन-सा फल कब सबसे प्रबल होगा।` }
          : { icon: "dasha", title: `What ${nm(lang, lord)} Mahadasha activates`, teaser: `${nm(lang, lord)} rules your ${list(r, lang) || "chart"} house${r.length === 1 ? "" : "s"} and sits in your ${ord(lang, placement(chart, lord).house)}.`, locked: `Pro reads ${nm(lang, lord)}'s dignity, strength and aspects to describe the themes of this whole period, then goes antardasha by antardasha with the dates when each theme peaks.` },
        career(chart, lang),
        marriage(chart, lang),
      ];
    }
    default:
      return [mind(chart, lang), timeline(chart, now, lang), career(chart, lang), marriage(chart, lang)];
  }
}

export function matchTeasers(total: number, matched: number, lang: Lang = "en"): ProInsight[] {
  return lang === "hi"
    ? [
        { icon: "ask", title: "AI से मिलान का विश्लेषण", teaser: `पारंपरिक अंक: गुण मिलान 36 में से ${total} और पोरुथम 10 में से ${matched}।`, locked: "कुंडली प्रो दोनों कुंडलियों को साथ देखता है: दोनों का सप्तम भाव, शुक्र और नवांश, चंद्र और लग्न का आपसी संबंध, कहाँ आप स्वाभाविक रूप से एक-दूसरे के पूरक हैं और कहाँ धैर्य की ज़रूरत होगी। अपने मिलान पर AI से कोई भी सवाल पूछें।" },
        { icon: "dasha", title: "आप दोनों के लिए सही समय", teaser: "दोनों कुंडलियों की चल रही दशाएँ आमने-सामने रखी जाती हैं।", locked: "जानें कि किन वर्षों में दोनों की दशाएँ विवाह, संतान और संपत्ति के लिए अनुकूल हैं, और किस दौर में एक साथी को दूसरे के साथ की ज़्यादा ज़रूरत होगी।" },
        { icon: "match", title: "दोषों का सही आकलन", teaser: "नाड़ी, भकूट और मंगल दोष ऊपर उनके परिहार के साथ दिए गए हैं।", locked: "प्रो हर दोष को नवांश में और पूरी कुंडलियों के साथ परखता है, बताता है कि इस जोड़ी के लिए वह कितना महत्वपूर्ण है, और समझाने के लिए कभी डर का सहारा नहीं लेता।" },
      ]
    : [
        { icon: "ask", title: "AI compatibility reading", teaser: `Guna Milan ${total} of 36 and Porutham ${matched} of 10 are the traditional scores.`, locked: "Kundli Pro reads both full charts together: the 7th houses, Venus and the Navamsha of each person, how your Moons and Lagnas relate, where you naturally support each other and where you will need patience. Ask it questions about your match." },
        { icon: "dasha", title: "Timing for both of you", teaser: "Both charts' current dashas are compared side by side.", locked: "See the years when both timelines support marriage, children and property, and the periods when one partner may need more support from the other." },
        { icon: "match", title: "Doshas, weighed properly", teaser: "Nadi, Bhakoot and Mangal are shown above with their exceptions.", locked: "Pro checks each dosha in the Navamsha and against the full charts, explains why it matters a lot or very little for this couple, and never uses fear to explain it." },
      ];
}

export function numerologyTeasers(date: string, moolank: number, now: Date, lang: Lang = "en"): ProInsight[] {
  const [, m, d] = date.split("-").map(Number);
  const year = now.getFullYear();
  const py = reduce(reduce(d!) + reduce(m!) + reduce(year));
  const planet = NUMBER_INFO[py]!.planet;
  return lang === "hi"
    ? [
        { icon: "insight", title: `आपका व्यक्तिगत वर्ष ${year}`, teaser: `${year} आपके लिए व्यक्तिगत वर्ष ${py} है, जिसका स्वामी ${nm(lang, planet)} है।`, locked: `कुंडली प्रो आपके व्यक्तिगत वर्ष और महीनों के अंकों को जन्म कुंडली में ${nm(lang, planet)} की स्थिति से मिलाकर बताता है कि कौन-से महीने नई शुरुआत, धन संबंधी फ़ैसलों और विश्राम के लिए अच्छे हैं।` },
        { icon: "today", title: "इस महीने की आपकी शुभ तारीख़ें", teaser: `जिन तारीख़ों का मूलांक ${moolank} या ${py} हो, वे आपके लिए विशेष शुभ मानी जाती हैं।`, locked: "प्रो इन्हें पंचांग और आपके जन्म नक्षत्र के ताराबल से मिलाकर बताता है कि इस महीने इंटरव्यू, यात्रा, ख़रीदारी और ज़रूरी बातचीत के लिए कौन-सी तारीख़ें सबसे अच्छी हैं।" },
      ]
    : [
        { icon: "insight", title: `Your personal year ${year}`, teaser: `${year} is personal year ${py} for you, a year of ${nm(lang, planet)}.`, locked: `Kundli Pro maps your personal year and month numbers against your birth chart's ${nm(lang, planet)}, highlighting the months for new starts, money decisions and rest.` },
        { icon: "today", title: "Your lucky dates this month", teaser: `Dates that add up to ${moolank} and ${py} are traditionally strong for you.`, locked: "Pro combines these with the Panchang and your birth star (Tarabala) to show the best dates this month for interviews, travel, purchases and important conversations." },
      ];
}

export function muhuratTeasers(city: string, lang: Lang = "en"): ProInsight[] {
  return [
    lang === "hi"
      ? { icon: "insight", title: "आपकी कुंडली के अनुसार मुहूर्त", teaser: `ये मुहूर्त ${city} में सबके लिए शुभ हैं। इनमें से आपके लिए सबसे अच्छा कौन-सा है, यह आपके जन्म नक्षत्र से तय होता है।`, locked: "कुंडली प्रो हर मुहूर्त को आपके ताराबल, चंद्रबल, चल रही दशा और उस समय के लग्न से परखकर आपके और आपके परिवार के लिए सबसे अच्छे दिन क्रम से बताता है।" }
      : { icon: "insight", title: "Muhurat for your own chart", teaser: `These days suit everyone in ${city}. Your birth star decides which of them suit you best.`, locked: "Kundli Pro checks each day against your Tarabala and Chandrabala, your running dasha and the Lagna at the chosen hour, and ranks the dates for you and your family." },
  ];
}

export function nameTeasers(lang: Lang = "en"): ProInsight[] {
  return [
    lang === "hi"
      ? { icon: "kundli", title: "आपकी असली राशि और पूरा फलादेश", teaser: "नाम राशि तभी काम की है जब जन्म विवरण पता न हो।", locked: "जन्म विवरण डालने पर कुंडली प्रो आपकी असली चंद्र राशि, नक्षत्र और लग्न निकालता है, और AI से आपकी पूरी कुंडली का फलादेश हिंदी या अंग्रेज़ी में देता है।" }
      : { icon: "kundli", title: "Your real Moon sign and reading", teaser: "A name-based rashi stands in when the birth details are unknown.", locked: "With your birth details, Kundli Pro calculates your actual Moon sign, nakshatra and Lagna, and reads your full chart with AI in English or Hindi." },
  ];
}

/* ------------------------------------------------------------------ */
/* Daily pages (English and Hindi)                                      */
/* ------------------------------------------------------------------ */


export function panchangTeasers(lang: Lang): ProInsight[] {
  return [
    {
      icon: "today",
      title: L(lang, "Today for you: Tarabala and Chandrabala", "आज आपके लिए: ताराबल और चंद्रबल"),
      teaser: L(lang, "Today's nakshatra is counted from your birth star to show whether the day supports you personally.", "आज का नक्षत्र आपके जन्म नक्षत्र से कितना दूर है, इसी से ताराबल निकलता है और पता चलता है कि आज का दिन आपके लिए कितना शुभ है।"),
      locked: L(lang, "Kundli Pro shows your Tara for today, the Moon's house from your Moon sign, the hours ruled by planets that are friendly in your chart, and the best window for an important task, every morning.", "कुंडली प्रो हर सुबह बताता है कि आज आपकी कौन-सी तारा है, चंद्रमा आपकी राशि से किस भाव में है, किन होराओं में आपके मित्र ग्रह प्रबल हैं, और किसी ज़रूरी काम के लिए आज का सबसे अच्छा समय कौन-सा है।"),
    },
    {
      icon: "bell",
      title: L(lang, "Reminders for your vrats and festivals", "आपके व्रत-त्योहारों की समय पर याद"),
      teaser: L(lang, "Pick the Ekadashis, festivals and Pradosh you keep.", "आप जो एकादशी, प्रदोष या व्रत रखते हैं, उन्हें एक बार चुन लें।"),
      locked: L(lang, "Get a reminder the evening before with the tithi start and end times for your city, the parana window for Ekadashi and the muhurat for the puja.", "हर व्रत से एक शाम पहले याद दिलाया जाएगा, आपके शहर के हिसाब से तिथि शुरू और ख़त्म होने के समय, एकादशी के पारण और पूजा मुहूर्त के साथ।"),
    },
  ];
}

export function rashifalTeasers(sign: { en: string; hi: string }, lang: Lang): ProInsight[] {
  return [
    {
      icon: "ask",
      title: L(lang, "Your personal forecast, not just your sign", "आपका निजी फल, सिर्फ़ राशि का नहीं"),
      teaser: L(lang, `Everyone with a ${sign.en} Moon reads this page. Your Lagna, nakshatra and running dasha make your day different.`, `यह फल ${sign.hi} राशि के सभी लोगों के लिए एक जैसा है। पर आपका लग्न, नक्षत्र और चल रही दशा आपके दिन को दूसरों से अलग बनाते हैं।`),
      locked: L(lang, "Kundli Pro combines today's transits with your whole chart and current antardasha, then writes your forecast for career, money, relationships and health, with the reason behind each line. Ask the AI anything about it.", "कुंडली प्रो आज के गोचर को आपकी पूरी कुंडली और चल रही अंतर्दशा के साथ देखकर करियर, धन, रिश्तों और सेहत का आपका निजी फल लिखता है, हर बात के कारण सहित। उस पर आप AI से कुछ भी पूछ सकते हैं।"),
    },
    {
      icon: "transit",
      title: L(lang, "This month's big transits for you", "इस महीने के बड़े गोचर आपके लिए"),
      teaser: L(lang, "Saturn, Jupiter and Rahu are read from your Moon sign above.", "ऊपर शनि, गुरु और राहु का फल आपकी चंद्र राशि से देखा गया है।"),
      locked: L(lang, "Pro reads them from your Lagna as well, adds the Ashtakavarga points for each sign, and marks the dates when a transit touches a planet in your birth chart.", "प्रो इन्हें आपके लग्न से भी देखता है, हर राशि के अष्टकवर्ग अंक जोड़ता है, और वे तारीख़ें बताता है जब कोई गोचर आपकी जन्म कुंडली के किसी ग्रह के ऊपर से गुज़रेगा।"),
    },
  ];
}

export function yearlyTeasers(sign: { en: string; hi: string }, year: number, lang: Lang): ProInsight[] {
  return [
    {
      icon: "kundli",
      title: L(lang, `Your Varshaphal ${year}`, `आपका वर्षफल ${year}`),
      teaser: L(lang, `This page reads ${year} for every ${sign.en} Moon. Your solar-return chart is yours alone.`, `यह फल ${sign.hi} राशि के सभी लोगों के लिए है। आपकी ${year} की वर्ष-प्रवेश कुंडली केवल आपकी होती है।`),
      locked: L(lang, "Kundli Pro casts your Varshaphal for your birthday this year, with the year lord, Muntha and Tajika aspects, and reads it with your dasha for a month-by-month plan.", "कुंडली प्रो आपके इस जन्मदिन से वर्षफल कुंडली बनाता है, वर्षेश, मुंथा और ताजिक दृष्टि के साथ, और उसे आपकी दशा से मिलाकर पूरे साल की महीनेवार योजना देता है।"),
    },
    {
      icon: "dasha",
      title: L(lang, "Your dasha in this year", "इस साल आपकी दशा"),
      teaser: L(lang, "Transits work through your running Mahadasha and antardasha.", "गोचर अपना फल आपकी चल रही महादशा और अंतर्दशा के ज़रिए ही देते हैं।"),
      locked: L(lang, "See which antardasha changes during the year, what each one activates in your chart, and the months when transits and dashas point the same way.", "जानें इस साल कौन-सी अंतर्दशा बदलेगी, हर अंतर्दशा आपकी कुंडली में क्या जगाती है, और किन महीनों में गोचर और दशा दोनों एक ही दिशा में इशारा करते हैं।"),
    },
  ];
}
