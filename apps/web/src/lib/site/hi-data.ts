/**
 * Hindi for engine data that only carries English: nakshatra deities and
 * symbols, gana and yoni, koota and porutham names, and translators for the
 * short reason strings the engine produces (muhurat, Mangal dosha, matching).
 */
import { NAKSHATRAS, type PlanetId } from "@naksha/engine";

/** House numbers the way Hindi jyotish writing names them: प्रथम … द्वादश (as in "दशम भाव में"). */
const BHAVA = ["प्रथम", "द्वितीय", "तृतीय", "चतुर्थ", "पंचम", "षष्ठ", "सप्तम", "अष्टम", "नवम", "दशम", "एकादश", "द्वादश"];
export const ordHi = (n: number | string) => BHAVA[Number(n) - 1] ?? `${n}वें`;
export const ordHiDir = ordHi;

export const DEITY_HI = [
  "अश्विनी कुमार", "यम", "अग्नि", "ब्रह्मा (प्रजापति)", "सोम", "रुद्र", "अदिति", "बृहस्पति", "नाग", "पितर", "भग", "अर्यमा", "सविता", "त्वष्टा (विश्वकर्मा)",
  "वायु", "इंद्र और अग्नि", "मित्र", "इंद्र", "निऋति", "आपः (जल)", "विश्वेदेव", "विष्णु", "अष्ट वसु", "वरुण", "अज एकपाद", "अहिर्बुध्न्य", "पूषा",
];

export const SYMBOL_HI = [
  "घोड़े का सिर", "योनि", "उस्तरा या ज्वाला", "बैलगाड़ी", "हिरण का सिर", "आँसू की बूँद", "तरकश", "गाय का थन", "कुंडली मारे सर्प", "राजसिंहासन", "पलंग के आगे के पाये",
  "पलंग के पीछे के पाये", "हाथ", "चमकता रत्न", "हवा में कोंपल", "विजय तोरण", "कमल", "गोल ताबीज़", "जड़ों का गुच्छा", "सूप", "हाथी दाँत", "कान", "ढोल (मृदंग)", "खाली वृत्त",
  "अर्थी के आगे के पाये", "अर्थी के पीछे के पाये", "मछली",
];

export const GANA_HI: Record<string, string> = { deva: "देव", manushya: "मनुष्य", rakshasa: "राक्षस" };
export const YONI_HI: Record<string, string> = { horse: "अश्व", elephant: "गज", sheep: "मेष (भेड़)", serpent: "सर्प", dog: "श्वान", cat: "मार्जार", rat: "मूषक", cow: "गौ", buffalo: "महिष", tiger: "व्याघ्र", deer: "मृग", monkey: "वानर", mongoose: "नकुल", lion: "सिंह" };
export const DIGNITY_HI: Record<string, string> = { exalted: "उच्च", debilitated: "नीच", own: "स्वराशि", moolatrikona: "मूलत्रिकोण", friendly: "मित्र राशि", neutral: "सम राशि", enemy: "शत्रु राशि" };
export const PLANET_HI: Record<PlanetId, string> = { sun: "सूर्य", moon: "चंद्र", mars: "मंगल", mercury: "बुध", jupiter: "गुरु", venus: "शुक्र", saturn: "शनि", rahu: "राहु", ketu: "केतु" };

export const KOOTA_HI: Record<string, { name: string; compares: string }> = {
  varna: { name: "वर्ण", compares: "स्वभाव और कर्म का मेल" },
  vashya: { name: "वश्य", compares: "आपसी आकर्षण और एक-दूसरे पर प्रभाव" },
  tara: { name: "तारा", compares: "जन्म नक्षत्रों से भाग्य और आरोग्य" },
  yoni: { name: "योनि", compares: "शारीरिक और स्वभावगत अनुकूलता" },
  "graha-maitri": { name: "ग्रह मैत्री", compares: "राशि स्वामियों की मित्रता, यानी विचारों का मेल" },
  gana: { name: "गण", compares: "देव, मनुष्य या राक्षस गण का मेल" },
  bhakoot: { name: "भकूट", compares: "राशियों के आपसी संबंध से परिवार, धन और सुख" },
  nadi: { name: "नाड़ी", compares: "स्वास्थ्य और संतान (आदि, मध्य, अंत्य नाड़ी)" },
};

export const PORUTHAM_HI: Record<string, string> = { dina: "दिन", gana: "गण", mahendra: "माहेंद्र", "stree-deergha": "स्त्री दीर्घ", yoni: "योनि", rasi: "राशि", "rasi-adhipathi": "राशि अधिपति", vasya: "वश्य", rajju: "रज्जु", vedha: "वेध" };

const TITHI_WORDS: Record<string, string> = {
  Shukla: "शुक्ल", Krishna: "कृष्ण", Pratipada: "प्रतिपदा", Dwitiya: "द्वितीया", Tritiya: "तृतीया", Chaturthi: "चतुर्थी", Panchami: "पंचमी", Shashthi: "षष्ठी", Saptami: "सप्तमी",
  Ashtami: "अष्टमी", Navami: "नवमी", Dashami: "दशमी", Ekadashi: "एकादशी", Dwadashi: "द्वादशी", Trayodashi: "त्रयोदशी", Chaturdashi: "चतुर्दशी", Purnima: "पूर्णिमा", Amavasya: "अमावस्या",
};
const WEEKDAY_WORDS: Record<string, string> = { Sunday: "रविवार", Monday: "सोमवार", Tuesday: "मंगलवार", Wednesday: "बुधवार", Thursday: "गुरुवार", Friday: "शुक्रवार", Saturday: "शनिवार" };

/** "Shukla Dwadashi" → "शुक्ल द्वादशी". */
export const tithiWordsHi = (s: string) => s.split(" ").map((w) => TITHI_WORDS[w] ?? w).join(" ");
/** "Revati" → "रेवती". */
export const nakshatraHiByName = (s: string) => NAKSHATRAS.find((n) => n.sa === s)?.hi ?? s;

/** The engine's muhurat reasons, in Hindi. */
export function muhuratReasonHi(s: string): string {
  let m = /^(.+) is a usable tithi$/.exec(s);
  if (m) return `${tithiWordsHi(m[1]!)} तिथि शुभ है`;
  m = /^(\w+) suits this$/.exec(s);
  if (m) return `${WEEKDAY_WORDS[m[1]!] ?? m[1]} इस कार्य के लिए शुभ वार है`;
  m = /^(.+) nakshatra is recommended$/.exec(s);
  if (m) return `${nakshatraHiByName(m[1]!)} नक्षत्र इस कार्य के लिए शुभ माना गया है`;
  return s;
}

/** The engine's Mangal dosha cancellations, in Hindi. */
export function mangalCancelHi(s: string): string {
  if (s.startsWith("Mars is in its own sign")) return "मंगल अपनी राशि (मेष या वृश्चिक) में है।";
  if (s.startsWith("Mars is exalted")) return "मंगल मकर में उच्च का है।";
  return s;
}

export function papaNoteHi(bride: number, groom: number) {
  return groom >= bride ? `पापसाम्य ठीक है: वर के पाप अंक (${groom}) वधू के पाप अंक (${bride}) के बराबर या उससे अधिक हैं।` : `वधू के पाप अंक (${bride}) वर के पाप अंक (${groom}) से अधिक हैं; परंपरा में वर के पाप अंक बराबर या अधिक होना शुभ माना जाता है।`;
}

export function mangalMatchNoteHi(bride: boolean, groom: boolean) {
  if (bride && groom) return "दोनों कुंडलियों में मंगल दोष है। कई परंपराएँ इसे आपस में संतुलित मानती हैं।";
  if (!bride && !groom) return "प्रचलित परिहारों के बाद किसी भी कुंडली में मंगल दोष नहीं बचता।";
  return "एक कुंडली में मंगल दोष है और दूसरी में नहीं। परंपराएँ इसे अलग-अलग महत्व देती हैं; अगर आपके परिवार के लिए यह मायने रखता है, तो किसी भरोसेमंद ज्योतिषी से बात करें।";
}

/** Favourable days and colours for each number, in Hindi (NUMBER_INFO has them in English only). */
export const NUMBER_HI: Record<number, { days: string; colours: string }> = {
  1: { days: "रविवार, सोमवार", colours: "सुनहरा, नारंगी, पीला" },
  2: { days: "सोमवार, शुक्रवार", colours: "सफ़ेद, क्रीम, हल्का हरा" },
  3: { days: "गुरुवार", colours: "पीला, बैंगनी" },
  4: { days: "शनिवार, रविवार", colours: "नीला, स्लेटी" },
  5: { days: "बुधवार", colours: "हरा, हल्का स्लेटी" },
  6: { days: "शुक्रवार", colours: "गुलाबी, सफ़ेद, हल्का नीला" },
  7: { days: "सोमवार, रविवार", colours: "सफ़ेद, हल्का हरा" },
  8: { days: "शनिवार", colours: "गहरा नीला, काला" },
  9: { days: "मंगलवार", colours: "लाल, मूँगिया" },
};


/* ------------------------------------------------------------------ */
/* Yogas (names, categories and the engine's evidence lines)            */
/* ------------------------------------------------------------------ */

const P_HI: Record<string, string> = { Sun: "सूर्य", Moon: "चंद्रमा", Mars: "मंगल", Mercury: "बुध", Jupiter: "गुरु", Venus: "शुक्र", Saturn: "शनि", Rahu: "राहु", Ketu: "केतु" };
const SIGN_HI_BY_EN: Record<string, string> = { Aries: "मेष", Taurus: "वृषभ", Gemini: "मिथुन", Cancer: "कर्क", Leo: "सिंह", Virgo: "कन्या", Libra: "तुला", Scorpio: "वृश्चिक", Sagittarius: "धनु", Capricorn: "मकर", Aquarius: "कुम्भ", Pisces: "मीन" };
const pHi = (s: string) => P_HI[s] ?? s;
const sHi = (s: string) => SIGN_HI_BY_EN[s] ?? s;
const listHi = (s: string) => (s === "none" ? "कोई नहीं" : s.split(", ").map(pHi).join(", "));

const YOGA_NAME_HI: Record<string, string> = {
  "Gajakesari Yoga": "गजकेसरी योग", "Budhaditya Yoga": "बुधादित्य योग", "Chandra-Mangala Yoga": "चंद्र-मंगल योग", "Sunapha Yoga": "सुनफा योग", "Anapha Yoga": "अनफा योग",
  "Durudhara Yoga": "दुरुधरा योग", "Kemadruma Yoga": "केमद्रुम योग", "Vesi Yoga": "वेशि योग", "Vasi Yoga": "वाशि योग", "Ubhayachari Yoga": "उभयचरी योग",
  "Ruchaka Yoga": "रुचक योग", "Bhadra Yoga": "भद्र योग", "Hamsa Yoga": "हंस योग", "Malavya Yoga": "मालव्य योग", "Shasha Yoga": "शश योग",
  "Raja Yoga (kendra–trikona)": "राज योग (केंद्र–त्रिकोण)", "Harsha Yoga (Viparita Raja)": "हर्ष योग (विपरीत राज योग)", "Sarala Yoga (Viparita Raja)": "सरल योग (विपरीत राज योग)",
  "Vimala Yoga (Viparita Raja)": "विमल योग (विपरीत राज योग)", "Dhana Yoga": "धन योग", "Parivartana Yoga (sign exchange)": "परिवर्तन योग (राशि परिवर्तन)",
};

export function yogaNameHi(name: string) {
  const m = /^(\w+) as Yogakaraka$/.exec(name);
  return m ? `${pHi(m[1]!)} योगकारक` : (YOGA_NAME_HI[name] ?? name);
}

export const YOGA_CATEGORY_HI: Record<string, string> = { lunar: "चंद्र योग", solar: "सूर्य योग", mahapurusha: "महापुरुष योग", raja: "राज योग", dhana: "धन योग", other: "अन्य" };

/** The engine's yoga evidence lines, in Hindi. Unknown lines come back unchanged. */
export function yogaEvidenceHi(s: string): string {
  let m: RegExpExecArray | null;
  if ((m = /^Jupiter is in house (\d+) from the Moon\.$/.exec(s))) return `गुरु चंद्रमा से ${ordHi(m[1]!)} भाव में है।`;
  if ((m = /^Both are in (\w+)\.$/.exec(s))) return `दोनों ${sHi(m[1]!)} में हैं।`;
  if ((m = /^In the (2nd|12th) from the Moon: (.+)\.$/.exec(s))) return `चंद्रमा से ${m[1] === "2nd" ? "दूसरे" : "12वें"} भाव में: ${listHi(m[2]!)}।`;
  if ((m = /^2nd from the (Moon|Sun): (.+); 12th: (.+)\.$/.exec(s))) return `${pHi(m[1]!)} से दूसरे भाव में: ${listHi(m[2]!)}; 12वें में: ${listHi(m[3]!)}।`;
  if ((m = /^(\w+) rules houses (\d+) and (\d+) for a (\w+) Lagna\.$/.exec(s))) return `${sHi(m[4]!)} लग्न के लिए ${pHi(m[1]!)} ${m[2]} और ${m[3]} भाव का स्वामी है।`;
  if ((m = /^(\w+), lord of the (\d+)th, is in house (\d+)\.$/.exec(s))) return `${ordHi(m[2]!)} भाव का स्वामी ${pHi(m[1]!)} ${ordHi(m[3]!)} भाव में है।`;
  if ((m = /^(\w+) is in (\w+) \((\w+)\), house (\d+)\.$/.exec(s))) return `${pHi(m[1]!)} ${sHi(m[2]!)} (${DIGNITY_HI[m[3]!] ?? m[3]}) में, ${ordHi(m[4]!)} भाव में है।`;
  if (s.includes("(lord of") || / in \w+ and \w+ in /.test(s)) {
    const parts = s.replace(/\.$/, "").split("; ").map((part) => {
      let q: RegExpExecArray | null;
      if ((q = /^(\w+) \(lord of (\d+)\) and (\w+) \(lord of (\d+)\) (.+)$/.exec(part))) {
        const how = q[5]!.startsWith("together in ") ? `${sHi(q[5]!.slice(12))} में एक साथ` : q[5] === "in mutual aspect" ? "परस्पर दृष्टि में" : "राशि परिवर्तन में";
        return `${pHi(q[1]!)} (${q[2]} का स्वामी) और ${pHi(q[3]!)} (${q[4]} का स्वामी) ${how}`;
      }
      if ((q = /^(\w+) \(lord of (\d+)\) with (\w+) \(lord of (\d+)\)$/.exec(part))) return `${pHi(q[1]!)} (${q[2]} का स्वामी) के साथ ${pHi(q[3]!)} (${q[4]} का स्वामी)`;
      if ((q = /^(\w+) in (\w+) and (\w+) in (\w+)$/.exec(part))) return `${pHi(q[1]!)} ${sHi(q[2]!)} में और ${pHi(q[3]!)} ${sHi(q[4]!)} में`;
      return part;
    });
    return `${parts.join("; ")}।`;
  }
  return s;
}

export const KARAKA_HI: Record<string, { name: string; meaning: string }> = {
  AK: { name: "आत्मकारक", meaning: "आत्मा का मुख्य पाठ" },
  AmK: { name: "अमात्यकारक", meaning: "करियर और आप कैसे सेवा करते हैं" },
  BK: { name: "भ्रातृकारक", meaning: "भाई-बहन और साहस" },
  MK: { name: "मातृकारक", meaning: "माता और मन की शांति" },
  PiK: { name: "पितृकारक", meaning: "पिता और परंपरा" },
  PK: { name: "पुत्रकारक", meaning: "संतान और रचनात्मकता" },
  GK: { name: "ज्ञातिकारक", meaning: "प्रतिद्वंद्वी और बाधाएँ" },
  DK: { name: "दाराकारक", meaning: "जीवनसाथी और साझेदारी" },
};

export const HOUSE_THEME_HI = ["स्वयं और स्वास्थ्य", "धन और परिवार", "साहस और भाई-बहन", "घर और माता", "संतान और शिक्षा", "दिनचर्या और स्वास्थ्य", "विवाह और साझेदारी", "परिवर्तन और शोध", "भाग्य और गुरु", "करियर और प्रतिष्ठा", "लाभ और मित्र", "आराम, यात्रा और ख़र्च"];
