/**
 * Chinese zodiac content: the 12 animals, the five elements and traditional
 * compatibility (the "trines" of harmony and the six opposing "clashes").
 */
import { chineseNewYear } from "@naksha/engine";

export interface Animal {
  slug: string;
  name: string;
  chinese: string;
  traits: string;
  strengths: string[];
  challenges: string[];
  love: string;
  career: string;
  luckyNumbers: number[];
  luckyColours: string[];
  /** Fixed element of the animal (not the year's element). */
  fixed: string;
  yinYang: "Yin" | "Yang";
}

export const ANIMALS: Animal[] = [
  { slug: "rat", name: "Rat", chinese: "鼠 Shǔ", traits: "Quick-witted, resourceful and charming, the Rat spots opportunities others miss and adapts to almost any situation.", strengths: ["Clever", "Adaptable", "Thrifty"], challenges: ["Restless", "Calculating", "Worrying"], love: "Romantic and attentive once committed, Rats want a partner who is smart and loyal.", career: "Business, finance, research and anything that rewards quick thinking.", luckyNumbers: [2, 3], luckyColours: ["Blue", "Gold", "Green"], fixed: "Water", yinYang: "Yang" },
  { slug: "ox", name: "Ox", chinese: "牛 Niú", traits: "Diligent, dependable and strong, the Ox gets results through patience and honest hard work.", strengths: ["Reliable", "Patient", "Determined"], challenges: ["Stubborn", "Slow to change", "Reserved"], love: "Loyal and steady, Oxen show love through actions and long-term commitment.", career: "Engineering, agriculture, medicine, management and skilled trades.", luckyNumbers: [1, 4], luckyColours: ["White", "Yellow", "Green"], fixed: "Earth", yinYang: "Yin" },
  { slug: "tiger", name: "Tiger", chinese: "虎 Hǔ", traits: "Brave, competitive and confident, the Tiger is a natural leader with a big heart and bigger ambitions.", strengths: ["Courageous", "Generous", "Charismatic"], challenges: ["Impulsive", "Rebellious", "Short-tempered"], love: "Passionate and protective, Tigers need excitement and respect in love.", career: "Leadership, entrepreneurship, the military, sport and advocacy.", luckyNumbers: [1, 3, 4], luckyColours: ["Blue", "Grey", "Orange"], fixed: "Wood", yinYang: "Yang" },
  { slug: "rabbit", name: "Rabbit", chinese: "兔 Tù", traits: "Gentle, elegant and kind, the Rabbit values peace and has a refined eye for beauty.", strengths: ["Kind", "Graceful", "Diplomatic"], challenges: ["Cautious", "Conflict-avoiding", "Sensitive"], love: "Tender and devoted, Rabbits want a calm, secure relationship.", career: "Design, diplomacy, healthcare, teaching and the arts.", luckyNumbers: [3, 4, 6], luckyColours: ["Red", "Pink", "Purple"], fixed: "Wood", yinYang: "Yin" },
  { slug: "dragon", name: "Dragon", chinese: "龙 Lóng", traits: "Charismatic, ambitious and lucky, the Dragon is the most celebrated sign, full of energy and vision.", strengths: ["Confident", "Energetic", "Visionary"], challenges: ["Arrogant", "Impatient", "Demanding"], love: "Passionate and generous, Dragons want an admiring, equally strong partner.", career: "Leadership, entertainment, entrepreneurship, politics and innovation.", luckyNumbers: [1, 6, 7], luckyColours: ["Gold", "Silver", "Grey"], fixed: "Earth", yinYang: "Yang" },
  { slug: "snake", name: "Snake", chinese: "蛇 Shé", traits: "Wise, intuitive and composed, the Snake thinks deeply and moves only when the moment is right.", strengths: ["Wise", "Intuitive", "Elegant"], challenges: ["Secretive", "Suspicious", "Possessive"], love: "Romantic and loyal, Snakes value trust and depth.", career: "Research, finance, psychology, law and strategy.", luckyNumbers: [2, 8, 9], luckyColours: ["Black", "Red", "Yellow"], fixed: "Fire", yinYang: "Yin" },
  { slug: "horse", name: "Horse", chinese: "马 Mǎ", traits: "Energetic, free-spirited and warm, the Horse loves movement, adventure and people.", strengths: ["Energetic", "Independent", "Sociable"], challenges: ["Restless", "Impatient", "Commitment-shy"], love: "Passionate and fun, Horses need freedom within a relationship.", career: "Travel, sales, journalism, sport and anything with variety.", luckyNumbers: [2, 3, 7], luckyColours: ["Yellow", "Green"], fixed: "Fire", yinYang: "Yang" },
  { slug: "goat", name: "Goat", chinese: "羊 Yáng", traits: "Gentle, creative and compassionate, the Goat (also called Sheep) is artistic and values harmony.", strengths: ["Creative", "Kind", "Calm"], challenges: ["Indecisive", "Worrying", "Dependent"], love: "Affectionate and loyal, Goats want a nurturing, stable partner.", career: "The arts, design, caregiving and education.", luckyNumbers: [2, 7], luckyColours: ["Green", "Red", "Purple"], fixed: "Earth", yinYang: "Yin" },
  { slug: "monkey", name: "Monkey", chinese: "猴 Hóu", traits: "Clever, playful and inventive, the Monkey solves problems with wit and loves a challenge.", strengths: ["Intelligent", "Witty", "Versatile"], challenges: ["Restless", "Mischievous", "Easily bored"], love: "Fun and affectionate, Monkeys want a partner who keeps them entertained.", career: "Technology, trading, media, science and entrepreneurship.", luckyNumbers: [4, 9], luckyColours: ["White", "Blue", "Gold"], fixed: "Metal", yinYang: "Yang" },
  { slug: "rooster", name: "Rooster", chinese: "鸡 Jī", traits: "Confident, hard-working and observant, the Rooster is honest, punctual and proud of a job well done.", strengths: ["Honest", "Diligent", "Observant"], challenges: ["Critical", "Boastful", "Perfectionist"], love: "Loyal and devoted, Roosters show love through care and reliability.", career: "Administration, the military, journalism, finance and hospitality.", luckyNumbers: [5, 7, 8], luckyColours: ["Gold", "Brown", "Yellow"], fixed: "Metal", yinYang: "Yin" },
  { slug: "dog", name: "Dog", chinese: "狗 Gǒu", traits: "Loyal, honest and protective, the Dog is a true friend with a strong sense of justice.", strengths: ["Loyal", "Honest", "Responsible"], challenges: ["Anxious", "Stubborn", "Critical"], love: "Devoted and faithful, Dogs need trust and honesty above all.", career: "Law, social work, medicine, teaching and public service.", luckyNumbers: [3, 4, 9], luckyColours: ["Red", "Green", "Purple"], fixed: "Earth", yinYang: "Yang" },
  { slug: "pig", name: "Pig", chinese: "猪 Zhū", traits: "Generous, warm-hearted and easy-going, the Pig enjoys life's pleasures and treats everyone kindly.", strengths: ["Generous", "Compassionate", "Diligent"], challenges: ["Naive", "Indulgent", "Trusting to a fault"], love: "Sweet and sincere, Pigs give their whole heart to a partner.", career: "Hospitality, entertainment, healthcare and the arts.", luckyNumbers: [2, 5, 8], luckyColours: ["Yellow", "Grey", "Brown"], fixed: "Water", yinYang: "Yin" },
];

export const ELEMENT_TEXT: Record<string, string> = {
  wood: "Wood years add growth, generosity and idealism.",
  fire: "Fire years add passion, leadership and energy.",
  earth: "Earth years add stability, patience and practicality.",
  metal: "Metal years add determination, discipline and strength.",
  water: "Water years add wisdom, intuition and flexibility.",
};

/** Traditional harmony trines and the six clashes. */
const TRINES = [[0, 4, 8], [1, 5, 9], [2, 6, 10], [3, 7, 11]];
const SECRET_FRIENDS: Array<[number, number]> = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];

export function animalMatch(a: number, b: number): { score: number; label: string; note: string } {
  if (a === b) return { score: 70, label: "Same sign", note: "You understand each other well, though you share the same blind spots." };
  if (TRINES.some((t) => t.includes(a) && t.includes(b))) return { score: 92, label: "Harmony trine", note: "One of the best traditional matches: shared values and natural understanding." };
  if (SECRET_FRIENDS.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) return { score: 86, label: "Secret friends", note: "A supportive pairing traditionally described as 'secret friends'." };
  if (Math.abs(a - b) === 6) return { score: 40, label: "Clash", note: "Opposite signs traditionally said to clash; it takes extra patience and respect." };
  return { score: 64, label: "Neutral", note: "Neither especially easy nor hard: it depends on effort and the wider chart." };
}

export const bestMatches = (a: number) => ANIMALS.map((_, b) => ({ b, ...animalMatch(a, b) })).filter((m) => m.b !== a).sort((x, y) => y.score - x.score);

/** Recent and upcoming years for an animal, with exact New Year dates. */
export function yearsFor(animal: number, from = 1924, to = 2043): Array<{ year: number; element: string; start: string; end: string }> {
  const elements = ["wood", "fire", "earth", "metal", "water"];
  const out = [];
  for (let y = from; y <= to; y++) {
    if ((((y - 4) % 12) + 12) % 12 !== animal) continue;
    const next = chineseNewYear(y + 1);
    const endD = new Date(Date.parse(next + "T00:00:00Z") - 86400000).toISOString().slice(0, 10);
    out.push({ year: y, element: elements[Math.floor(((((y - 4) % 10) + 10) % 10) / 2)]!, start: chineseNewYear(y), end: endD });
  }
  return out;
}

export const animalBySlug = (slug: string) => ANIMALS.findIndex((a) => a.slug === slug);
