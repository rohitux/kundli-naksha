/**
 * The report's own chrome, in both languages: labels, table heads and the
 * colophon. The interpretation itself still comes from build.ts in English —
 * translating that is a writing job, not a lookup.
 */
import type { Locale } from "@naksha/core/types";

export interface ReportUi {
  eyebrow: string;
  born: string;
  time: string;
  place: string;
  detail: string;
  prepared: string;
  sample: string;
  inShort: string;
  contents: string;
  download: string;
  locked: string;
  unlockLead: string;
  table: string;
  period: string;
  from: string;
  to: string;
  bala: string;
  theme: string;
  periodsNote: string;
  month: string;
  monthIndex: string;
  overall: string;
  monthsNote: string;
  name: string;
  nameDeva: string;
  meaning: string;
  anka: string;
  namesNote: string;
  strengthOf: (n: number) => string;
  outOf: string;
  score: string;
  /** The muhurta grade a date carries; the value itself stays machine-readable. */
  grade: Record<string, string>;
  timelineAria: (label: string, from: string, to: string, score: number) => string;
  timelineNote: string;
  strongest: string;
  ringNote: string;
  method: string;
  era: string;
  foot: string;
}

const EN: ReportUi = {
  eyebrow: "Kundli Naksha · Personal report",
  born: "Born",
  time: "Time",
  place: "Place",
  detail: "Detail",
  prepared: "Prepared",
  sample: "Sample report · fictional birth details",
  inShort: "Your report in short",
  contents: "Contents",
  download: "Download PDF",
  locked: "(locked)",
  unlockLead: "The rest of your report is ready. Unlock it to read every section and save it as a PDF.",
  table: "Table",
  period: "Period",
  from: "From",
  to: "To",
  bala: "Strength",
  theme: "Theme",
  periodsNote: "Periods in order. The strongest is marked in red.",
  month: "Month",
  monthIndex: "No.",
  overall: "Overall",
  monthsNote: "The year month by month. The strongest is marked in red.",
  name: "Name",
  nameDeva: "Name",
  meaning: "Meaning",
  anka: "Number",
  namesNote: "Names formed on the birth nakshatra's syllables. The marks show how well each one fits.",
  strengthOf: (n) => `strength ${n} of 5`,
  outOf: "/100",
  score: "score",
  grade: { excellent: "excellent", good: "good", fair: "fair" },
  timelineAria: (label, from, to, score) => `${label}, ${from} to ${to}, score ${score} out of 100`,
  timelineNote: "Bars sit on one shared timeline; a darker bar is a stronger period.",
  strongest: "strongest",
  ringNote: "Each koota's arc is as wide as the points it can award, so a full circle is 36.",
  method: "Lahiri ayanamsha, whole-sign houses, North Indian chart",
  era: "CE",
  foot: "Kundli Naksha · kundlinaksha.com · Calculated with the Naksha engine (Lahiri ayanamsha). For reflection and planning; not a substitute for professional advice.",
};

const HI: ReportUi = {
  eyebrow: "कुंडली नक्शा · व्यक्तिगत रिपोर्ट",
  born: "जन्म तिथि",
  time: "जन्म समय",
  place: "जन्म स्थान",
  detail: "विवरण",
  prepared: "निर्माण तिथि",
  sample: "नमूना रिपोर्ट · काल्पनिक जन्म विवरण",
  inShort: "संक्षेप में",
  contents: "अनुक्रम",
  download: "पीडीएफ़ डाउनलोड करें",
  locked: "(बंद)",
  unlockLead: "आपकी बाकी रिपोर्ट तैयार है। हर अध्याय पढ़ने और पीडीएफ़ सहेजने के लिए इसे खोलें।",
  table: "सारणी",
  period: "दशा",
  from: "से",
  to: "तक",
  bala: "बल",
  theme: "स्वभाव",
  periodsNote: "दशाएँ क्रम से। सबसे प्रबल लाल रंग में अंकित है।",
  month: "महीना",
  monthIndex: "क्रम",
  overall: "कुल",
  monthsNote: "वर्ष का महीनेवार फल। सबसे प्रबल महीना लाल रंग में अंकित है।",
  name: "नाम (रोमन)",
  nameDeva: "नाम",
  meaning: "अर्थ",
  anka: "अंक",
  namesNote: "जन्म नक्षत्र के नामाक्षरों से बने नाम। चिह्न बताते हैं कि नाम कितना अनुकूल है।",
  strengthOf: (n) => `अनुकूलता ${n} / 5`,
  outOf: "/100",
  score: "अंक",
  grade: { excellent: "उत्तम", good: "शुभ", fair: "सामान्य" },
  timelineAria: (label, from, to, score) => `${label}, ${from} से ${to} तक, अंक ${score} में से 100`,
  timelineNote: "सभी पट्टियाँ एक ही समय-रेखा पर हैं; गहरी पट्टी अधिक प्रबल काल है।",
  strongest: "सबसे प्रबल",
  ringNote: "हर कूट का चाप उतना ही चौड़ा है जितने अंक वह दे सकता है, इसलिए पूरा वृत्त 36 का है।",
  method: "लाहिड़ी अयनांश, पूर्ण राशि भाव, उत्तर भारतीय चक्र",
  era: "ई.",
  foot: "कुंडली नक्शा · kundlinaksha.com · नक्शा इंजन से गणना (लाहिड़ी अयनांश)। चिंतन और योजना के लिए; किसी पेशेवर सलाह का विकल्प नहीं।",
};

export const reportUi = (locale: Locale): ReportUi => (locale === "hi" ? HI : EN);
