/** Hindi (Devanagari) names for the Panchang limbs and daily divisions. */

const TITHI_HI = ["प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी", "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी"];

/** Tithi name from its index (0–29) in Hindi, with paksha. */
export function tithiHi(index: number): string {
  const paksha = index < 15 ? "शुक्ल" : "कृष्ण";
  const n = index % 15;
  return `${paksha} ${n === 14 ? (index < 15 ? "पूर्णिमा" : "अमावस्या") : TITHI_HI[n]}`;
}

export const YOGA_HI = ["विष्कुम्भ", "प्रीति", "आयुष्मान", "सौभाग्य", "शोभन", "अतिगण्ड", "सुकर्मा", "धृति", "शूल", "गण्ड", "वृद्धि", "ध्रुव", "व्याघात", "हर्षण", "वज्र", "सिद्धि", "व्यतीपात", "वरीयान", "परिघ", "शिव", "सिद्ध", "साध्य", "शुभ", "शुक्ल", "ब्रह्म", "इन्द्र", "वैधृति"];

const KARANA_HI: Record<string, string> = { Bava: "बव", Balava: "बालव", Kaulava: "कौलव", Taitila: "तैतिल", Garaja: "गर", Vanija: "वणिज", Vishti: "विष्टि (भद्रा)", Shakuni: "शकुनि", Chatushpada: "चतुष्पद", Naga: "नाग", Kimstughna: "किंस्तुघ्न" };
export const karanaHi = (name: string) => KARANA_HI[name] ?? name;

const CHOGHADIYA_HI: Record<string, string> = { Amrit: "अमृत", Shubh: "शुभ", Labh: "लाभ", Char: "चर", Udveg: "उद्वेग", Rog: "रोग", Kaal: "काल" };
export const choghadiyaHi = (name: string) => CHOGHADIYA_HI[name] ?? name;

export const WEEKDAY_HI = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
