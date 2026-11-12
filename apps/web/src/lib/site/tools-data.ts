import type { GlassIconName } from "@naksha/core/types";
import { WORLD_TOOLS } from "@/lib/world/tools";

export type SiteTool = { href: string; title: string; hi: string; body: string; bodyHi: string; icon: GlassIconName; group: "daily" | "kundli" | "dosha" | "names" | "tarot" | "western" | "numbers"; art?: string };

/** The Vedic tool groups (the original, bilingual set). */
export const VEDIC_GROUPS = ["daily", "kundli", "dosha", "names"] as const;
export const isWorld = (t: SiteTool) => !!t.art;

const TONE: Record<GlassIconName, string> = { kundli: "var(--violet)", match: "var(--rose)", panchang: "var(--sun)", today: "var(--coral)", shield: "var(--rose)", dasha: "var(--teal)", insight: "var(--mint)", bell: "var(--sun)", transit: "var(--sky)", nakshatra: "var(--blue)", profile: "var(--violet)", ask: "var(--violet)", learn: "var(--mint)", upload: "var(--sky)", settings: "var(--sky)", yoga: "var(--sun)" };
export const toneOf = (icon: GlassIconName) => TONE[icon] ?? "var(--violet)";

export const TOOLS: SiteTool[] = [
  { href: "/free-kundli", title: "Free Kundli", hi: "मुफ़्त कुंडली", body: "Your birth chart, planet positions, Rashi, Lagna, nakshatra and current dasha.", bodyHi: "जन्म कुंडली, ग्रहों की स्थिति, राशि, लग्न, नक्षत्र और अभी चल रही दशा।", icon: "kundli", group: "kundli" },
  { href: "/kundli-matching", title: "Kundli Matching", hi: "कुंडली मिलान", body: "36-guna Ashtakoota and South Indian Porutham, every point explained.", bodyHi: "अष्टकूट के 36 गुण और दक्षिण भारत का पोरुथम, हर कूट की व्याख्या सहित।", icon: "match", group: "kundli" },
  { href: "/panchang", title: "Today's Panchang", hi: "आज का पंचांग", body: "Tithi, nakshatra, yoga, karana, Rahu Kaal and muhurat for your city.", bodyHi: "अपने शहर की तिथि, नक्षत्र, योग, करण, राहु काल और शुभ मुहूर्त।", icon: "panchang", group: "daily" },
  { href: "/rashifal", title: "Daily Rashifal", hi: "आज का राशिफल", body: "Today's reading for all 12 Moon signs, from the day's transits.", bodyHi: "आज के ग्रह गोचर पर आधारित, बारहों राशियों का दैनिक फल।", icon: "today", group: "daily" },
  { href: "/rashifal-2027", title: "Rashifal 2027", hi: "राशिफल 2027", body: "Your year ahead by Moon sign: big transits, month-by-month outlook and best months.", bodyHi: "आपकी राशि के लिए पूरे वर्ष का फल: बड़े गोचर, हर महीने का हाल और सबसे शुभ महीने।", icon: "transit", group: "daily" },
  { href: "/rahu-kaal/delhi", title: "Rahu Kaal Today", hi: "आज का राहु काल", body: "Rahu Kaal, Yamaganda and Gulika for the next seven days.", bodyHi: "आज से सात दिन तक का राहु काल, यमगंड और गुलिक काल।", icon: "shield", group: "daily" },
  { href: "/choghadiya/delhi", title: "Choghadiya", hi: "चौघड़िया", body: "Good and bad times of day and night, updated for your city.", bodyHi: "दिन और रात के शुभ-अशुभ चौघड़िया, आपके शहर के सूर्योदय से।", icon: "dasha", group: "daily" },
  { href: "/muhurat", title: "Shubh Muhurat", hi: "शुभ मुहूर्त", body: "Best days and times for marriage, griha pravesh, vehicle and more.", bodyHi: "विवाह, गृह प्रवेश, वाहन ख़रीद और अन्य शुभ कार्यों की तिथि और समय।", icon: "insight", group: "daily" },
  { href: "/festivals/2026", title: "Festival Calendar", hi: "त्योहार कैलेंडर", body: "Every festival, Ekadashi and vrat with dates and timings.", bodyHi: "सभी व्रत-त्योहार और एकादशी, तिथि और मुहूर्त के साथ।", icon: "bell", group: "daily" },
  { href: "/gochar", title: "Transit Calendar", hi: "गोचर", body: "When each planet changes sign or turns retrograde, and what it means for you.", bodyHi: "कौन-सा ग्रह कब राशि बदलेगा या वक्री होगा, और आपकी राशि पर उसका असर।", icon: "transit", group: "daily" },
  { href: "/moon-sign-calculator", title: "Moon Sign Calculator", hi: "चंद्र राशि जानें", body: "Find your Rashi, nakshatra and lucky syllable from birth details.", bodyHi: "जन्म तिथि से अपनी चंद्र राशि, नक्षत्र और नाम का शुभ अक्षर जानें।", icon: "nakshatra", group: "kundli" },
  { href: "/nakshatra-calculator", title: "Nakshatra Calculator", hi: "नक्षत्र जानें", body: "Your birth star, pada, lord, deity and gana.", bodyHi: "जन्म नक्षत्र, उसका चरण, स्वामी ग्रह, देवता और गण।", icon: "nakshatra", group: "kundli" },
  { href: "/ascendant-calculator", title: "Lagna (Ascendant) Calculator", hi: "लग्न जानें", body: "Your rising sign, which sets all 12 houses.", bodyHi: "आपका जन्म लग्न, जिससे कुंडली के बारहों भाव तय होते हैं।", icon: "kundli", group: "kundli" },
  { href: "/mangal-dosha-calculator", title: "Mangal Dosha Calculator", hi: "मंगल दोष", body: "Check Manglik status with cancellations, without the fear.", bodyHi: "कुंडली में मंगल दोष है या नहीं, और कौन-सा परिहार लागू होता है।", icon: "shield", group: "dosha" },
  { href: "/kaal-sarp-dosh-calculator", title: "Kaal Sarp Dosh Calculator", hi: "काल सर्प दोष", body: "Whether all planets fall between Rahu and Ketu, and what that means.", bodyHi: "क्या सातों ग्रह राहु-केतु के बीच हैं, और इसका सही अर्थ क्या है।", icon: "shield", group: "dosha" },
  { href: "/sade-sati-calculator", title: "Sade Sati Calculator", hi: "साढ़ेसाती", body: "Your Saturn phases with exact start and end dates.", bodyHi: "साढ़ेसाती के तीनों चरण, शुरू और ख़त्म होने की सही तारीख़ों के साथ।", icon: "transit", group: "dosha" },
  { href: "/dasha-calculator", title: "Dasha Calculator", hi: "महादशा", body: "Vimshottari mahadasha and antardasha dates for your whole life.", bodyHi: "जीवन भर की विंशोत्तरी महादशा और अंतर्दशा, तारीख़ों के साथ।", icon: "dasha", group: "kundli" },
  { href: "/numerology-calculator", title: "Numerology Calculator", hi: "अंक ज्योतिष", body: "Moolank, Bhagyank and name number with their planets.", bodyHi: "मूलांक, भाग्यांक और नामांक, उनके स्वामी ग्रह सहित।", icon: "insight", group: "names" },
  { href: "/rashi-by-name", title: "Rashi by Name", hi: "नाम से राशि", body: "Find the Rashi and nakshatra your name's first syllable belongs to.", bodyHi: "नाम के पहले अक्षर से जानें आपकी नाम राशि और नक्षत्र।", icon: "profile", group: "names" },
  { href: "/baby-names", title: "Baby Names by Nakshatra", hi: "नक्षत्र से नाम", body: "Lucky first syllables and names for each birth star.", bodyHi: "हर जन्म नक्षत्र के नामाक्षर और उनसे शुरू होने वाले नाम।", icon: "nakshatra", group: "names" },
  // World tools (English only): Western astrology, tarot, numerology and more.
  ...WORLD_TOOLS.map((w): SiteTool => ({ href: w.href, title: w.title, hi: w.title, body: w.body, bodyHi: w.body, icon: w.icon, group: w.group, art: w.art })),
];

const HI_READY = ["/panchang", "/rashifal", "/rashifal-2027", "/rahu-kaal/", "/choghadiya/", "/festivals/", "/gochar", "/free-kundli", "/kundli-matching", "/moon-sign-calculator", "/nakshatra-calculator", "/ascendant-calculator", "/mangal-dosha-calculator", "/kaal-sarp-dosh-calculator", "/sade-sati-calculator", "/dasha-calculator", "/numerology-calculator", "/rashi-by-name", "/muhurat", "/baby-names"];
/** Hindi version of a tool link where one exists. */
export const hiHref = (href: string) => (HI_READY.some((p) => href === p || href.startsWith(p)) ? `/hi${href}` : href);

