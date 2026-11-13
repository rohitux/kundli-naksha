/**
 * The report's own sentences, by language — section titles, kickers, fact
 * labels and the prose that build.ts writes around computed values.
 *
 * Templates are functions, not strings with placeholders, because Hindi is
 * SOV and postpositional: the substitution has to move inside the sentence,
 * not just the words around it. Each language writes its own sentence.
 */

export interface Copy {
  /* shared: the chart at a glance */
  glanceTitle: string;
  glanceKicker: string;
  birthChart: string;
  noBirthTime: string;
  lagna: string;
  needsTime: string;
  moonSign: string;
  birthStar: string;
  runningDasha: string;
  ruledBy: (planet: string) => string;
  padaOf: (nak: string, pada: number) => string;
  starLord: (lord: string, deity: string) => string;
  until: (date: string) => string;
  glanceNote: (name: string, haveLagna: boolean) => string;

  /* shared: method and notes */
  methodTitle: string;
  methodKicker: string;
  methodTeaser: string;
  methodBullets: string[];
  methodDisclaimer: string;
  /** The extra method note each report adds to the shared three. */
  methodExtra: { career: string[]; year: string[]; baby: string[]; wedding: string[] };
  /** "Jupiter in Sagittarius, 11th house, in its own sign" — one sentence,
   *  assembled differently in each language. */
  placement: (planet: string, signName: string, houseOrdinal: string, bits: string[]) => string;
  dignity: Record<string, string>;
  retrograde: string;
  combust: string;
}

const EN: Copy = {
  glanceTitle: "Your chart at a glance",
  glanceKicker: "Birth chart",
  birthChart: "Birth chart (D1, North Indian)",
  noBirthTime: "Birth time unknown: houses are counted from the Moon.",
  lagna: "Lagna (Ascendant)",
  needsTime: "Needs birth time",
  moonSign: "Moon sign (Rashi)",
  birthStar: "Birth star",
  runningDasha: "Running dasha",
  ruledBy: (p) => `Ruled by ${p}`,
  padaOf: (n, p) => `${n}, pada ${p}`,
  starLord: (lord, deity) => `Lord ${lord} · deity ${deity}`,
  until: (d) => `Until ${d}`,
  glanceNote: (name, haveLagna) =>
    `${name ? `${name}'s` : "This"} chart is calculated in the sidereal zodiac with the Lahiri ayanamsha and whole-sign houses${haveLagna ? "" : ", from the Moon because the birth time is not known"}.`,

  methodTitle: "How this report was made",
  methodKicker: "Method and notes",
  methodTeaser: "Calculation method and how to read the report.",
  methodBullets: [
    "Planet positions from Astronomy Engine (VSOP87), tested against Swiss Ephemeris to within a quarter of an arc-minute.",
    "Sidereal zodiac, Lahiri (Chitrapaksha) ayanamsha, whole-sign houses, mean lunar nodes; Vimshottari dashas with 365.25-day years.",
    "Interpretations follow classical Parashari principles (house lords, karakas, aspects, dashas and gochara), with Jaimini karakas and Tajik techniques where named.",
  ],
  methodDisclaimer:
    "Astrology is a traditional system of interpretation, not a scientific prediction. Use this report for reflection and planning; important decisions deserve your own judgement and, where relevant, professional advice. Kundli Naksha never sells gemstones or remedies.",
  methodExtra: {
    career: ["Career fields are scored from 10th-house occupants, the 10th lord, the Amatyakaraka and the 10th from the Moon, weighted by strength."],
    year: [
      "Month scores use classical gochara rules from the Moon sign (Phaladeepika) for the Sun, Mars, Mercury, Jupiter, Venus, Saturn and Rahu at mid-month.",
      "The Varshphal chart is cast for the sidereal solar return at the birth place.",
    ],
    baby: ["Names come from Kundli Naksha's curated list of Hindu names; numbers use the Chaldean system."],
    wedding: [
      "Each day is scored with Kundli Naksha's muhurta rules (tithi, nakshatra, weekday, yoga, karana, seasonal bars) for the wedding city, then for both partners' Tarabala and Chandrabala; a date's grade is the lower of the two.",
    ],
  },
  placement: (planet, signName, ord, bits) => [`${planet} in ${signName}`, `${ord} house`, ...bits].join(", "),
  dignity: { exalted: "exalted", moolatrikona: "in moolatrikona", own: "in its own sign", friendly: "in a friendly sign", neutral: "in a neutral sign", enemy: "in an enemy sign", debilitated: "debilitated" },
  retrograde: "retrograde",
  combust: "combust",
};

const HI: Copy = {
  glanceTitle: "आपकी कुंडली, एक नज़र में",
  glanceKicker: "जन्म कुंडली",
  birthChart: "जन्म कुंडली (D1, उत्तर भारतीय)",
  noBirthTime: "जन्म समय ज्ञात नहीं: भाव चन्द्रमा से गिने गए हैं।",
  lagna: "लग्न",
  needsTime: "जन्म समय चाहिए",
  moonSign: "चन्द्र राशि",
  birthStar: "जन्म नक्षत्र",
  runningDasha: "चल रही दशा",
  ruledBy: (p) => `स्वामी ${p}`,
  padaOf: (n, p) => `${n}, ${p} पाद`,
  starLord: (lord, deity) => `स्वामी ${lord} · देवता ${deity}`,
  until: (d) => `${d} तक`,
  glanceNote: (name, haveLagna) =>
    `${name ? `${name} की` : "यह"} कुंडली निरयण पद्धति में, लाहिड़ी अयनांश और पूर्ण राशि भाव से बनाई गई है${haveLagna ? "" : ", और जन्म समय ज्ञात न होने के कारण भाव चन्द्रमा से गिने गए हैं"}।`,

  methodTitle: "यह रिपोर्ट कैसे बनी",
  methodKicker: "गणना विधि और टिप्पणियाँ",
  methodTeaser: "गणना की विधि, और रिपोर्ट को कैसे पढ़ें।",
  methodBullets: [
    "ग्रहों की स्थिति Astronomy Engine (VSOP87) से ली गई है, जिसे Swiss Ephemeris के सामने जाँचा गया है — अंतर एक कला के चौथाई से भी कम।",
    "निरयण राशिचक्र, लाहिड़ी (चित्रपक्ष) अयनांश, पूर्ण राशि भाव, मध्यम राहु-केतु; विंशोत्तरी दशा 365.25 दिन के वर्ष से।",
    "फलादेश शास्त्रीय पराशर सिद्धांतों पर आधारित है — भावेश, कारक, दृष्टि, दशा और गोचर — और जहाँ नाम लिया गया है वहाँ जैमिनि कारक तथा ताजिक पद्धति से।",
  ],
  methodDisclaimer:
    "ज्योतिष व्याख्या की एक परंपरा है, कोई वैज्ञानिक भविष्यवाणी नहीं। इस रिपोर्ट को चिंतन और योजना के लिए पढ़िए; बड़े निर्णयों में अपना विवेक, और जहाँ ज़रूरी हो वहाँ पेशेवर सलाह अवश्य लीजिए। कुंडली नक्शा कभी रत्न या उपाय नहीं बेचता।",
  methodExtra: {
    career: ["आजीविका के क्षेत्र दशम भाव के ग्रहों, दशमेश, अमात्यकारक और चन्द्रमा से दशम भाव के आधार पर, उनके बल के अनुपात में आँके गए हैं।"],
    year: [
      "महीनों के अंक चन्द्र राशि से शास्त्रीय गोचर नियमों (फलदीपिका) पर आधारित हैं — मास के मध्य में सूर्य, मंगल, बुध, गुरु, शुक्र, शनि और राहु की स्थिति से।",
      "वर्ष कुंडली जन्म स्थान पर निरयण सूर्य-वापसी के क्षण की बनाई गई है।",
    ],
    baby: ["नाम कुंडली नक्शा की चुनी हुई हिन्दू नाम-सूची से लिए गए हैं; अंक कैल्डियन पद्धति से निकाले गए हैं।"],
    wedding: [
      "हर दिन को विवाह नगर के लिए कुंडली नक्शा के मुहूर्त नियमों से आँका गया है — तिथि, नक्षत्र, वार, योग, करण और ऋतु-वर्जन — फिर दोनों के ताराबल और चन्द्रबल से; दिन का स्तर दोनों में से जो कम हो वही है।",
    ],
  },
  /* हिन्दी में ग्रह पहले, फिर राशि, फिर भाव — और विशेषण अंत में। */
  placement: (planet, signName, ord, bits) =>
    [`${planet} ${signName.replace(/\s*\(.*\)$/, "")} राशि में`, `${ord} भाव में`, ...bits].join(", "),
  dignity: { exalted: "उच्च का", moolatrikona: "मूलत्रिकोण में", own: "स्वराशि में", friendly: "मित्र राशि में", neutral: "सम राशि में", enemy: "शत्रु राशि में", debilitated: "नीच का" },
  retrograde: "वक्री",
  combust: "अस्त",
};

export const copyFor = (locale: "en" | "hi"): Copy => (locale === "hi" ? HI : EN);
