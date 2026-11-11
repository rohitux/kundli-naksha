/**
 * Learning centre content. English is the reviewed source; Hindi titles and
 * introductions are provided, and full Hindi lesson bodies are pending native
 * reviewer sign-off (docs/known-issues.md).
 */
export type Interactive = "rashis" | "houses" | "grahas" | "nakshatras" | "dasha" | "koota" | "panchang" | "lagna";

export interface Lesson {
  slug: string;
  category: { en: string; hi: string };
  minutes: number;
  title: { en: string; hi: string };
  intro: { en: string; hi: string };
  sections: Array<{ heading: string; body: string }>;
  interactive: Interactive;
  chartLink?: { href: string; en: string; hi: string };
  quiz: Array<{ q: string; options: string[]; answer: number; explain: string }>;
}

export const LESSONS: Lesson[] = [
  {
    slug: "introduction",
    category: { en: "Foundations", hi: "आधार" },
    minutes: 4,
    title: { en: "What a Kundli actually is", hi: "कुंडली वास्तव में क्या है" },
    intro: {
      en: "A Kundli is a map of where the Sun, Moon and planets were, seen from your birthplace, at the moment you were born.",
      hi: "कुंडली आपके जन्म के क्षण, आपके जन्मस्थान से देखे गए सूर्य, चंद्रमा और ग्रहों की स्थिति का नक्शा है।",
    },
    sections: [
      {
        heading: "A map, drawn from real positions",
        body: "Every planet in your chart is placed by astronomical calculation. Kundli Naksha computes positions with a modern ephemeris and checks them against Swiss Ephemeris, the reference used by most professional software. What astrology adds is interpretation: a traditional language for reading that map.",
      },
      {
        heading: "Why Vedic signs differ from Western ones",
        body: "Western astrology uses the tropical zodiac, tied to the seasons. Jyotish uses the sidereal zodiac, tied to the fixed stars. Because Earth's axis slowly wobbles, the two have drifted apart by about 24 degrees. That gap is called the ayanamsha, and it's why your Vedic Sun sign is often the sign before your Western one.",
      },
      {
        heading: "The three layers you'll meet most",
        body: "Signs (rashis) describe qualities. Houses (bhavas) describe areas of life. Planets (grahas) are the actors. A reading usually sounds like: this planet, in this sign, in this house, during this period.",
      },
    ],
    interactive: "lagna",
    chartLink: { href: "/kundli", en: "Open your Kundli", hi: "अपनी कुंडली खोलें" },
    quiz: [
      { q: "What does the ayanamsha measure?", options: ["The distance to the Moon", "The gap between the tropical and sidereal zodiacs", "The length of a dasha"], answer: 1, explain: "It is the offset, about 24° today, between the season-based and star-based zodiacs." },
      { q: "Which zodiac does Jyotish use?", options: ["Tropical", "Sidereal", "Chinese"], answer: 1, explain: "Vedic astrology uses the sidereal zodiac, aligned with the fixed stars." },
      { q: "In a typical reading, what do houses describe?", options: ["Areas of life", "Planetary speed", "Weekdays"], answer: 0, explain: "The twelve houses map out areas of life such as home, career and partnership." },
    ],
  },
  {
    slug: "rashis",
    category: { en: "The building blocks", hi: "मूल तत्व" },
    minutes: 5,
    title: { en: "The 12 Rashis", hi: "बारह राशियाँ" },
    intro: { en: "Twelve signs of 30° each. Each has an element, a rhythm and a ruling planet.", hi: "30° की बारह राशियाँ। हर राशि का एक तत्व, स्वभाव और स्वामी ग्रह है।" },
    sections: [
      { heading: "Four elements", body: "Fire (Mesha, Simha, Dhanu), earth (Vrishabha, Kanya, Makara), air (Mithuna, Tula, Kumbha) and water (Karka, Vrishchika, Meena). The pattern repeats every four signs." },
      { heading: "Three rhythms", body: "Movable signs start things, fixed signs sustain them, dual signs adapt. Aries is movable, Taurus fixed, Gemini dual, and the cycle repeats." },
      { heading: "Rulers", body: "The Sun rules Leo and the Moon rules Cancer. Mars, Mercury, Jupiter, Venus and Saturn each rule two signs. A sign's ruler is how you trace its influence through the chart." },
    ],
    interactive: "rashis",
    chartLink: { href: "/kundli?tab=houses", en: "See the signs in your houses", hi: "अपने भावों की राशियाँ देखें" },
    quiz: [
      { q: "Which element is Karka (Cancer)?", options: ["Fire", "Water", "Air"], answer: 1, explain: "Karka, Vrishchika and Meena are the water signs." },
      { q: "Which planet rules Simha (Leo)?", options: ["Sun", "Mars", "Jupiter"], answer: 0, explain: "The Sun rules only Leo." },
      { q: "Taurus is which kind of sign?", options: ["Movable", "Fixed", "Dual"], answer: 1, explain: "Aries movable, Taurus fixed, Gemini dual, and so on." },
    ],
  },
  {
    slug: "houses",
    category: { en: "The building blocks", hi: "मूल तत्व" },
    minutes: 6,
    title: { en: "The 12 Houses", hi: "बारह भाव" },
    intro: { en: "Houses map the sky onto your life. They start from the Lagna, the sign rising at your birth.", hi: "भाव आकाश को आपके जीवन पर उतारते हैं। वे लग्न से शुरू होते हैं।" },
    sections: [
      { heading: "Counting from the Lagna", body: "In the whole-sign system Kundli Naksha uses, the Lagna's sign is the 1st house, the next sign the 2nd, and so on. That's why the birth time matters: it decides where the counting starts." },
      { heading: "Groups worth knowing", body: "Kendras (1, 4, 7, 10) are the pillars of the chart. Trikonas (1, 5, 9) are associated with fortune. Dusthanas (6, 8, 12) are houses of challenge and change. Upachayas (3, 6, 10, 11) are said to improve with time and effort." },
      { heading: "Reading a house", body: "Look at three things: the sign on the house, the planets inside it, and where the house's ruler has gone. An empty house is not weak; its ruler tells its story." },
    ],
    interactive: "houses",
    chartLink: { href: "/kundli?tab=houses", en: "Explore your own houses", hi: "अपने भाव देखें" },
    quiz: [
      { q: "Which houses are kendras?", options: ["1, 4, 7, 10", "1, 5, 9", "6, 8, 12"], answer: 0, explain: "The angular houses are 1, 4, 7 and 10." },
      { q: "An empty house is…", options: ["Always weak", "Read through its ruler", "Ignored"], answer: 1, explain: "When a house is empty, its lord's placement carries the reading." },
      { q: "Which house is traditionally read for career?", options: ["4th", "7th", "10th"], answer: 2, explain: "The 10th house, karma bhava, is the house of career and public role." },
    ],
  },
  {
    slug: "grahas",
    category: { en: "The building blocks", hi: "मूल तत्व" },
    minutes: 5,
    title: { en: "The 9 Grahas", hi: "नवग्रह" },
    intro: { en: "Seven visible planets and two lunar nodes. Each has its own significations, friends and enemies.", hi: "सात दृश्य ग्रह और चंद्रमा के दो पात। हर ग्रह के अपने कारकत्व, मित्र और शत्रु हैं।" },
    sections: [
      { heading: "Visible planets", body: "Sun, Moon, Mars, Mercury, Jupiter, Venus and Saturn. In Jyotish the Sun and Moon count as grahas too; the word means “that which grasps”, not planet in the astronomical sense." },
      { heading: "Rahu and Ketu", body: "They are not bodies but calculated points: where the Moon's path crosses the Sun's. Eclipses happen near them. They are always exactly opposite each other." },
      { heading: "Strength by sign", body: "A planet can be exalted (strongest), in its own sign, in a friend's or enemy's sign, or debilitated (weakest). Tradition always reads strength in context; a debilitated planet can still give good results." },
    ],
    interactive: "grahas",
    chartLink: { href: "/kundli?tab=planets", en: "See your planets", hi: "अपने ग्रह देखें" },
    quiz: [
      { q: "What are Rahu and Ketu?", options: ["Distant planets", "Lunar nodes, calculated points", "Comets"], answer: 1, explain: "They are the points where the Moon's orbit crosses the ecliptic." },
      { q: "Where is the Sun exalted?", options: ["Aries", "Leo", "Libra"], answer: 0, explain: "The Sun is exalted in Aries and debilitated in Libra." },
      { q: "How many signs does Saturn rule?", options: ["One", "Two", "Three"], answer: 1, explain: "Saturn rules Capricorn and Aquarius." },
    ],
  },
  {
    slug: "nakshatras",
    category: { en: "The building blocks", hi: "मूल तत्व" },
    minutes: 5,
    title: { en: "The 27 Nakshatras", hi: "27 नक्षत्र" },
    intro: { en: "The Moon's 27 mansions, each 13°20′. Older than the twelve signs in Indian tradition.", hi: "चंद्रमा के 27 नक्षत्र, हर एक 13°20′ का। भारतीय परंपरा में ये बारह राशियों से भी प्राचीन हैं।" },
    sections: [
      { heading: "A finer map", body: "Each sign holds two and a quarter nakshatras. Each nakshatra splits into four padas of 3°20′, giving 108 padas in all." },
      { heading: "Deity, symbol, lord", body: "Every nakshatra has a Vedic deity, a symbol and a ruling planet. The ruler of your birth nakshatra starts your Vimshottari dasha sequence." },
      { heading: "Used in matching and muhurta", body: "Gana, yoni and nadi come from your nakshatra and power several of the eight kootas in Kundli matching." },
    ],
    interactive: "nakshatras",
    chartLink: { href: "/kundli?tab=nakshatras", en: "See your birth nakshatra", hi: "अपना जन्म नक्षत्र देखें" },
    quiz: [
      { q: "How wide is one nakshatra?", options: ["30°", "13°20′", "3°20′"], answer: 1, explain: "360° divided by 27 is 13°20′." },
      { q: "What starts your dasha sequence?", options: ["Your Sun sign", "The lord of your birth nakshatra", "Your Lagna"], answer: 1, explain: "Vimshottari begins with the ruler of the Moon's nakshatra at birth." },
      { q: "How many padas are there in total?", options: ["27", "108", "12"], answer: 1, explain: "27 nakshatras × 4 padas = 108." },
    ],
  },
  {
    slug: "dashas",
    category: { en: "Timing", hi: "समय" },
    minutes: 6,
    title: { en: "Mahadasha and Antardasha", hi: "महादशा और अंतर्दशा" },
    intro: { en: "Vimshottari divides life into planetary chapters lasting 6 to 20 years, adding up to 120.", hi: "विंशोत्तरी जीवन को 6 से 20 वर्षों के ग्रह अध्यायों में बाँटती है, कुल 120 वर्ष।" },
    sections: [
      { heading: "The fixed order", body: "Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17. Where you start depends on your birth nakshatra; how much of the first period remains depends on how far the Moon had travelled through it." },
      { heading: "Chapters within chapters", body: "Each mahadasha divides into nine antardashas in the same order, starting with its own lord. Each antardasha divides again into pratyantardashas." },
      { heading: "How periods are read", body: "A period brings forward what its planet signifies and the houses it occupies and rules in your chart. It's why two people in the same mahadasha can have very different experiences." },
    ],
    interactive: "dasha",
    chartLink: { href: "/kundli?tab=dashas", en: "See your dasha timeline", hi: "अपनी दशा समय-रेखा देखें" },
    quiz: [
      { q: "How long is the full Vimshottari cycle?", options: ["100 years", "108 years", "120 years"], answer: 2, explain: "The nine periods add up to 120 years." },
      { q: "Which mahadasha is longest?", options: ["Venus", "Saturn", "Rahu"], answer: 0, explain: "Venus lasts 20 years." },
      { q: "The first antardasha of a mahadasha belongs to…", options: ["The mahadasha lord", "Ketu", "The Moon"], answer: 0, explain: "Sub-periods start with the lord of the main period." },
    ],
  },
  {
    slug: "matching",
    category: { en: "Relationships", hi: "संबंध" },
    minutes: 5,
    title: { en: "Kundli matching: the 36 points", hi: "कुंडली मिलान: 36 गुण" },
    intro: { en: "Ashtakoota compares two Moons through eight factors worth 36 points in all.", hi: "अष्टकूट आठ कारकों से दो चंद्रमाओं की तुलना करता है, कुल 36 गुण।" },
    sections: [
      { heading: "Eight kootas", body: "Varna 1, Vashya 2, Tara 3, Yoni 4, Graha Maitri 5, Gana 6, Bhakoot 7 and Nadi 8. Each compares one aspect of the two Moon signs or nakshatras." },
      { heading: "Doshas and exceptions", body: "Nadi and Bhakoot scores of zero are called doshas. Tradition lists exceptions that soften them, and Kundli Naksha shows these separately instead of quietly changing the score." },
      { heading: "What the score is not", body: "It's a traditional compatibility index built only from the Moon. Families and astrologers also consider the full charts and, above all, the people themselves." },
    ],
    interactive: "koota",
    chartLink: { href: "/match", en: "Try a match", hi: "मिलान करके देखें" },
    quiz: [
      { q: "Which koota carries the most points?", options: ["Gana", "Bhakoot", "Nadi"], answer: 2, explain: "Nadi is worth 8 points." },
      { q: "What are the kootas calculated from?", options: ["The Moon's sign and nakshatra", "The Sun sign", "Birth weekday"], answer: 0, explain: "Ashtakoota is Moon-based." },
      { q: "What total is often cited as a traditional minimum?", options: ["12", "18", "30"], answer: 1, explain: "Many families use 18 of 36, though practice varies." },
    ],
  },
  {
    slug: "panchang",
    category: { en: "Daily life", hi: "दैनिक जीवन" },
    minutes: 4,
    title: { en: "Panchang: the five limbs of a day", hi: "पंचांग: दिन के पाँच अंग" },
    intro: { en: "Tithi, vara, nakshatra, yoga and karana describe the quality of each day.", hi: "तिथि, वार, नक्षत्र, योग और करण हर दिन का स्वरूप बताते हैं।" },
    sections: [
      { heading: "Tithi", body: "A lunar day: every 12° the Moon gains on the Sun. Thirty tithis make a lunar month, split into the bright (Shukla) and dark (Krishna) halves." },
      { heading: "Vara and nakshatra", body: "Vara is the weekday, counted from sunrise. The day's nakshatra is the one the Moon occupies." },
      { heading: "Yoga and karana", body: "Yoga comes from the sum of the Sun's and Moon's longitudes, in 27 parts. A karana is half a tithi. All five depend on your location, because sunrise does." },
    ],
    interactive: "panchang",
    chartLink: { href: "/calendar", en: "Open the Panchang", hi: "पंचांग खोलें" },
    quiz: [
      { q: "How many degrees make one tithi?", options: ["6°", "12°", "13°20′"], answer: 1, explain: "A tithi is each 12° of Moon–Sun separation." },
      { q: "When does the Hindu day begin?", options: ["Midnight", "Sunrise", "Noon"], answer: 1, explain: "The vara is counted from local sunrise." },
      { q: "A karana is…", options: ["Half a tithi", "A weekday", "A nakshatra quarter"], answer: 0, explain: "There are 60 karanas in a lunar month." },
    ],
  },
];
