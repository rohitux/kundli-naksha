/**
 * Daily rashifal for the 12 Moon signs, built from the day's transits with
 * the classical gochara rules (houses counted from the Moon sign, Phaladeepika):
 * Sun 3 6 10 11 · Moon 1 3 6 7 10 11 · Mars 3 6 11 · Mercury 2 4 6 8 10 11 ·
 * Jupiter 2 5 7 9 11 · Venus 1 2 3 4 5 8 9 11 12 · Saturn, Rahu, Ketu 3 6 11.
 * Every line carries the transit it comes from.
 */
import type { PlanetId } from "@naksha/engine";

type L = { en: string; hi: string };

export const GOCHARA_GOOD: Record<PlanetId, number[]> = {
  sun: [3, 6, 10, 11],
  moon: [1, 3, 6, 7, 10, 11],
  mars: [3, 6, 11],
  mercury: [2, 4, 6, 8, 10, 11],
  jupiter: [2, 5, 7, 9, 11],
  venus: [1, 2, 3, 4, 5, 8, 9, 11, 12],
  saturn: [3, 6, 11],
  rahu: [3, 6, 11],
  ketu: [3, 6, 11],
};

const MOON_HOUSE: L[] = [
  { en: "The Moon is in your own sign: feelings run strong and personal plans get energy. Look after rest and food.", hi: "चंद्रमा आपकी ही राशि में है: भावनाएँ प्रबल रहेंगी और निजी योजनाओं को ऊर्जा मिलेगी। आराम और खान-पान का ध्यान रखें।" },
  { en: "The Moon moves through your 2nd house of money and family. Watch spending and speak gently at home.", hi: "चंद्रमा धन और परिवार के दूसरे भाव में है। खर्च पर नज़र रखें और घर में मधुर बोलें।" },
  { en: "The Moon in your 3rd house favours courage, short trips, calls and messages, and time with siblings.", hi: "तीसरे भाव का चंद्रमा साहस, छोटी यात्राओं, संवाद और भाई-बहनों के साथ समय के लिए अनुकूल है।" },
  { en: "The Moon in your 4th house turns attention to home, mother and comfort. You may feel restless; keep the day simple.", hi: "चौथे भाव का चंद्रमा घर, माता और सुख-सुविधा पर ध्यान ले जाता है। मन बेचैन हो सकता है; दिन सरल रखें।" },
  { en: "The Moon in your 5th house brings creative ideas, interest in study and warmth with children and loved ones.", hi: "पाँचवें भाव का चंद्रमा रचनात्मक विचार, पढ़ाई में रुचि और बच्चों व प्रियजनों से निकटता लाता है।" },
  { en: "The Moon in your 6th house helps you clear pending work and get ahead of competition. A good day for health routines.", hi: "छठे भाव का चंद्रमा अटके काम निपटाने और प्रतिस्पर्धा में आगे रहने में मदद करता है। स्वास्थ्य दिनचर्या के लिए अच्छा दिन।" },
  { en: "The Moon in your 7th house favours partnerships, your spouse and agreements. Meetings tend to go well.", hi: "सातवें भाव का चंद्रमा साझेदारी, जीवनसाथी और समझौतों के लिए अनुकूल है। मुलाकातें अच्छी रहती हैं।" },
  { en: "Chandrashtama: the Moon is in your 8th house. Emotions can feel heavy; postpone big decisions and travel with care.", hi: "चंद्राष्टम: चंद्रमा आठवें भाव में है। मन भारी लग सकता है; बड़े निर्णय टालें और यात्रा में सावधानी रखें।" },
  { en: "The Moon in your 9th house supports faith, elders, learning and long-distance plans.", hi: "नौवें भाव का चंद्रमा आस्था, बड़ों, शिक्षा और दूर की योजनाओं में सहायक है।" },
  { en: "The Moon in your 10th house puts work in focus. Effort is noticed; a good day to take responsibility.", hi: "दसवें भाव का चंद्रमा काम को केंद्र में रखता है। मेहनत पर ध्यान जाएगा; ज़िम्मेदारी लेने का अच्छा दिन।" },
  { en: "The Moon in your 11th house brings gains, help from friends and progress on wishes.", hi: "ग्यारहवें भाव का चंद्रमा लाभ, मित्रों की मदद और इच्छाओं की पूर्ति लाता है।" },
  { en: "The Moon in your 12th house can raise expenses and tiredness. Rest, reflect and avoid lending money today.", hi: "बारहवें भाव का चंद्रमा खर्च और थकान बढ़ा सकता है। आराम करें, मनन करें और आज उधार देने से बचें।" },
];

const AREA_TEXT: Record<"career" | "money" | "love" | "health", [L, L, L]> = {
  career: [
    { en: "Work moves well; take the lead on what matters.", hi: "काम अच्छा चलेगा; ज़रूरी कामों में पहल करें।" },
    { en: "Steady at work; finish what is already in hand.", hi: "काम में स्थिरता; हाथ में लिया काम पूरा करें।" },
    { en: "Slow progress at work; avoid arguments with seniors.", hi: "काम में धीमी प्रगति; वरिष्ठों से बहस न करें।" },
  ],
  money: [
    { en: "Good for gains and settling dues.", hi: "लाभ और बकाया निपटाने के लिए अच्छा।" },
    { en: "Money is stable; keep to your budget.", hi: "धन स्थिर; बजट में रहें।" },
    { en: "Avoid risky spending or lending.", hi: "जोखिम भरे खर्च या उधार से बचें।" },
  ],
  love: [
    { en: "Warm time with your partner and family.", hi: "जीवनसाथी और परिवार के साथ स्नेहपूर्ण समय।" },
    { en: "Relationships are calm; small gestures help.", hi: "रिश्ते शांत; छोटी-छोटी बातें मदद करेंगी।" },
    { en: "Listen more than you speak at home today.", hi: "आज घर में बोलने से ज़्यादा सुनें।" },
  ],
  health: [
    { en: "Good energy; a fine day to start a routine.", hi: "अच्छी ऊर्जा; दिनचर्या शुरू करने का अच्छा दिन।" },
    { en: "Health is steady; keep regular meals and sleep.", hi: "स्वास्थ्य सामान्य; भोजन और नींद नियमित रखें।" },
    { en: "Take it easy and avoid overexertion.", hi: "आराम से चलें और अधिक थकान से बचें।" },
  ],
};

const AREA_PLANETS: Record<keyof typeof AREA_TEXT, PlanetId[]> = {
  career: ["sun", "saturn", "mercury"],
  money: ["jupiter", "venus", "mercury"],
  love: ["venus", "moon", "jupiter"],
  health: ["mars", "sun", "moon"],
};

/** Traditional colour and number of the weekday lord. */
const WEEKDAY_LUCK: Array<{ colour: L; number: number }> = [
  { colour: { en: "Orange", hi: "नारंगी" }, number: 1 },
  { colour: { en: "White", hi: "सफ़ेद" }, number: 2 },
  { colour: { en: "Red", hi: "लाल" }, number: 9 },
  { colour: { en: "Green", hi: "हरा" }, number: 5 },
  { colour: { en: "Yellow", hi: "पीला" }, number: 3 },
  { colour: { en: "Light pink", hi: "हल्का गुलाबी" }, number: 6 },
  { colour: { en: "Dark blue", hi: "गहरा नीला" }, number: 8 },
];

export interface AreaReading {
  score: number;
  text: L;
  why: Array<{ planet: PlanetId; house: number; good: boolean }>;
}

export interface SignForecast {
  sign: number;
  score: number;
  tone: "good" | "mixed" | "careful";
  moonHouse: number;
  headline: L;
  areas: Record<keyof typeof AREA_TEXT, AreaReading>;
  /** Saturn in the 12th, 1st or 2nd from the sign. */
  sadeSati: boolean;
  /** Saturn in the 8th (Ashtama Shani) or 4th (Kantaka Shani). */
  saturnCaution: 4 | 8 | null;
  lucky: { colour: L; number: number };
}

/** @param signs sidereal sign (0–11) of each graha for the day */
export function rashifal(sign: number, signs: Record<PlanetId, number>, weekday: number): SignForecast {
  const house = (id: PlanetId) => ((signs[id] - sign + 12) % 12) + 1;
  const good = (id: PlanetId) => GOCHARA_GOOD[id].includes(house(id));
  const moonHouse = house("moon");
  const areas = {} as SignForecast["areas"];
  for (const k of Object.keys(AREA_PLANETS) as Array<keyof typeof AREA_TEXT>) {
    const why = AREA_PLANETS[k].map((planet) => ({ planet, house: house(planet), good: good(planet) }));
    const n = why.filter((w) => w.good).length;
    const score = Math.round(35 + (60 * n) / why.length);
    areas[k] = { score, text: AREA_TEXT[k][n >= 2 ? 0 : n === 1 ? 1 : 2], why };
  }
  const saturnHouse = house("saturn");
  const sadeSati = [12, 1, 2].includes(saturnHouse);
  const saturnCaution = saturnHouse === 8 ? 8 : saturnHouse === 4 ? 4 : null;
  let score = good("moon") ? 70 : moonHouse === 8 || moonHouse === 12 ? 42 : 56;
  if (good("jupiter")) score += 8;
  if (good("saturn")) score += 6;
  if (sadeSati || saturnCaution) score -= 6;
  score = Math.max(20, Math.min(95, Math.round((score * 2 + Object.values(areas).reduce((s, a) => s + a.score, 0) / 4) / 3)));
  return {
    sign,
    score,
    tone: score >= 65 ? "good" : score >= 50 ? "mixed" : "careful",
    moonHouse,
    headline: MOON_HOUSE[moonHouse - 1]!,
    areas,
    sadeSati,
    saturnCaution,
    lucky: WEEKDAY_LUCK[weekday]!,
  };
}
