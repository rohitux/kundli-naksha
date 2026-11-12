/**
 * Western (tropical) zodiac content: signs, planets, houses, aspects, the
 * Sun / Moon / Rising and Venus / Mars / Lilith readings, and Sun-sign
 * compatibility. Original writing; interpretations follow mainstream modern
 * Western astrology and are presented as tradition, not prediction.
 */
import type { AspectKind, WesternBody } from "@naksha/engine";

export type Element = "fire" | "earth" | "air" | "water";
export type Modality = "cardinal" | "fixed" | "mutable";

export interface WSign {
  slug: string;
  name: string;
  glyph: string;
  element: Element;
  modality: Modality;
  ruler: string;
  dates: string;
  /** Approximate Sun-sign start (month, day) for the "by date" lookup. */
  start: [number, number];
  symbol: string;
  keywords: string[];
  /** Adjectives used to compose planet-in-sign readings. */
  style: string;
  sun: string;
  moon: string;
  rising: string;
  love: string;
  strengths: string[];
  growth: string[];
  colour: string;
  luckyNumbers: number[];
}

export const WSIGNS: WSign[] = [
  {
    slug: "aries", name: "Aries", glyph: "♈", element: "fire", modality: "cardinal", ruler: "Mars", dates: "21 March – 19 April", start: [3, 21], symbol: "The Ram",
    keywords: ["initiative", "courage", "directness"], style: "bold, quick and direct",
    sun: "You come alive when you are starting something. Aries Suns lead from the front, act on instinct and recover from setbacks quickly. Your growth comes from finishing as strongly as you begin.",
    moon: "Your feelings arrive fast and leave fast. You need space to act on emotions rather than sit with them, and you feel safest when you can do something about a problem.",
    rising: "People meet you as energetic, frank and ready to go. You walk in first, decide quickly and bring a sense of momentum to every room.",
    love: "Passionate, honest and playful, Aries loves the chase and wants a partner who can keep up. Boredom is the real enemy; shared adventures keep the spark alive.",
    strengths: ["Courage", "Enthusiasm", "Honesty"], growth: ["Patience", "Follow-through", "Listening before reacting"], colour: "Red", luckyNumbers: [1, 9],
  },
  {
    slug: "taurus", name: "Taurus", glyph: "♉", element: "earth", modality: "fixed", ruler: "Venus", dates: "20 April – 20 May", start: [4, 20], symbol: "The Bull",
    keywords: ["stability", "pleasure", "loyalty"], style: "steady, sensual and patient",
    sun: "You build things that last. Taurus Suns value comfort, beauty and security, and they move at their own pace. Once you commit, you are hard to move; growth comes from welcoming change before it is forced on you.",
    moon: "You feel safe through routine, good food, touch and familiar surroundings. You are slow to anger and slow to forgive, and you need time to process big emotional shifts.",
    rising: "You come across as calm, grounded and pleasant to be around. People trust your steadiness and notice your eye for quality and comfort.",
    love: "Devoted and affectionate, Taurus loves through presence, gifts and physical closeness. Trust is built slowly and then kept for life.",
    strengths: ["Reliability", "Patience", "Taste"], growth: ["Flexibility", "Letting go", "Trying the unfamiliar"], colour: "Green", luckyNumbers: [2, 6],
  },
  {
    slug: "gemini", name: "Gemini", glyph: "♊", element: "air", modality: "mutable", ruler: "Mercury", dates: "21 May – 20 June", start: [5, 21], symbol: "The Twins",
    keywords: ["curiosity", "conversation", "versatility"], style: "curious, witty and changeable",
    sun: "Your mind is your engine. Gemini Suns learn fast, connect people and ideas, and get restless without variety. Growth comes from going deep on the few things that truly matter to you.",
    moon: "You process feelings by talking and thinking them through. You need mental stimulation to feel secure and can sometimes analyse emotions instead of feeling them.",
    rising: "People see you as lively, chatty and youthful. You put others at ease with humour and questions, and you adapt quickly to any group.",
    love: "Flirty and fun, Gemini needs a partner who is also a friend and a great conversationalist. Mental connection matters as much as chemistry.",
    strengths: ["Adaptability", "Wit", "Quick learning"], growth: ["Focus", "Consistency", "Emotional depth"], colour: "Yellow", luckyNumbers: [3, 5],
  },
  {
    slug: "cancer", name: "Cancer", glyph: "♋", element: "water", modality: "cardinal", ruler: "the Moon", dates: "21 June – 22 July", start: [6, 21], symbol: "The Crab",
    keywords: ["care", "home", "memory"], style: "nurturing, protective and intuitive",
    sun: "You lead with care. Cancer Suns create belonging wherever they go and remember what matters to the people they love. Growth comes from caring for yourself as well as you care for others.",
    moon: "The Moon is at home in Cancer, so your emotional world is rich and deep. You need a safe base, close family or chosen family, and time to retreat and recharge.",
    rising: "You come across as warm, gentle and approachable, with a protective streak. People often feel looked after in your company.",
    love: "Loyal and tender, Cancer loves by nurturing and wants emotional security above all. Once you feel safe, you give your whole heart.",
    strengths: ["Empathy", "Loyalty", "Intuition"], growth: ["Letting go of the past", "Speaking needs directly", "Thicker skin"], colour: "Silver", luckyNumbers: [2, 7],
  },
  {
    slug: "leo", name: "Leo", glyph: "♌", element: "fire", modality: "fixed", ruler: "the Sun", dates: "23 July – 22 August", start: [7, 23], symbol: "The Lion",
    keywords: ["creativity", "warmth", "pride"], style: "warm, expressive and generous",
    sun: "You are here to shine and to help others shine. Leo Suns are generous, creative and loyal, with natural presence. Growth comes from letting your worth stand on its own, without needing applause.",
    moon: "You feel secure when you are appreciated and free to express yourself. You love wholeheartedly and need affection shown openly, not assumed.",
    rising: "People notice you. You carry yourself with confidence and warmth, and others often look to you to set the mood.",
    love: "Romantic and big-hearted, Leo loves grand gestures and loyalty. You want to be adored, and you adore in return.",
    strengths: ["Generosity", "Confidence", "Creativity"], growth: ["Humility", "Sharing the stage", "Handling criticism"], colour: "Gold", luckyNumbers: [1, 4],
  },
  {
    slug: "virgo", name: "Virgo", glyph: "♍", element: "earth", modality: "mutable", ruler: "Mercury", dates: "23 August – 22 September", start: [8, 23], symbol: "The Maiden",
    keywords: ["service", "craft", "detail"], style: "careful, practical and precise",
    sun: "You make things better. Virgo Suns notice what others miss and love to be useful, skilled and organised. Growth comes from treating yourself with the patience you show your work.",
    moon: "You feel calm when life is orderly and you are helping. Worry is your emotional weather; practical routines and small acts of care settle you.",
    rising: "You come across as modest, thoughtful and well put together. People trust you to get the details right.",
    love: "Devoted and attentive, Virgo shows love through acts of service and remembering the little things. Trust grows with consistency.",
    strengths: ["Diligence", "Analysis", "Helpfulness"], growth: ["Self-acceptance", "Seeing the big picture", "Letting things be good enough"], colour: "Navy", luckyNumbers: [5, 3],
  },
  {
    slug: "libra", name: "Libra", glyph: "♎", element: "air", modality: "cardinal", ruler: "Venus", dates: "23 September – 22 October", start: [9, 23], symbol: "The Scales",
    keywords: ["harmony", "fairness", "partnership"], style: "charming, balanced and diplomatic",
    sun: "You seek balance and beauty. Libra Suns are natural diplomats who see every side and bring people together. Growth comes from choosing, even when every option has a cost.",
    moon: "You feel at peace when relationships are harmonious. Conflict unsettles you, and you need beauty, fairness and good company to feel emotionally whole.",
    rising: "People meet you as graceful, friendly and easy to talk to. You have an instinct for what makes others comfortable.",
    love: "Romantic and considerate, Libra is at its best in partnership. You want an equal, a beautiful shared life and gentle communication.",
    strengths: ["Diplomacy", "Fairness", "Charm"], growth: ["Decisiveness", "Saying no", "Facing conflict"], colour: "Pink", luckyNumbers: [6, 9],
  },
  {
    slug: "scorpio", name: "Scorpio", glyph: "♏", element: "water", modality: "fixed", ruler: "Pluto (traditionally Mars)", dates: "23 October – 21 November", start: [10, 23], symbol: "The Scorpion",
    keywords: ["intensity", "depth", "transformation"], style: "intense, private and perceptive",
    sun: "You go deep. Scorpio Suns are perceptive, loyal and fearless about the hard parts of life. Growth comes from trusting others with your inner world.",
    moon: "You feel everything intensely and privately. Trust is everything to you; once given, it runs deep, and once broken, it is hard to rebuild.",
    rising: "You come across as magnetic and a little mysterious. People sense your intensity and often open up to you without knowing why.",
    love: "All or nothing: Scorpio wants complete emotional honesty and deep intimacy. Loyalty is non-negotiable.",
    strengths: ["Loyalty", "Resilience", "Insight"], growth: ["Letting go of control", "Forgiveness", "Openness"], colour: "Burgundy", luckyNumbers: [8, 9],
  },
  {
    slug: "sagittarius", name: "Sagittarius", glyph: "♐", element: "fire", modality: "mutable", ruler: "Jupiter", dates: "22 November – 21 December", start: [11, 22], symbol: "The Archer",
    keywords: ["freedom", "meaning", "optimism"], style: "free-spirited, honest and optimistic",
    sun: "You are a seeker. Sagittarius Suns chase meaning, travel, learning and big ideas with contagious optimism. Growth comes from committing without feeling caged.",
    moon: "You need freedom and a sense of possibility to feel emotionally well. Being fenced in, by people or routine, makes you restless.",
    rising: "People see you as upbeat, funny and adventurous. Your honesty is refreshing, if sometimes blunt.",
    love: "Fun and generous, Sagittarius wants a partner who is also a fellow traveller. Freedom within commitment is the key.",
    strengths: ["Optimism", "Honesty", "Vision"], growth: ["Tact", "Follow-through", "Staying present"], colour: "Purple", luckyNumbers: [3, 7],
  },
  {
    slug: "capricorn", name: "Capricorn", glyph: "♑", element: "earth", modality: "cardinal", ruler: "Saturn", dates: "22 December – 19 January", start: [12, 22], symbol: "The Sea-Goat",
    keywords: ["ambition", "discipline", "responsibility"], style: "disciplined, ambitious and reserved",
    sun: "You climb. Capricorn Suns are patient, responsible and strategic, and they often grow more playful with age. Growth comes from valuing rest and joy as much as achievement.",
    moon: "You keep feelings under control and feel safest when you are competent and prepared. You show love by providing and protecting.",
    rising: "You come across as serious, capable and composed beyond your years. People trust your judgement.",
    love: "Loyal and committed, Capricorn takes love seriously and builds for the long term. Your warmth grows as trust grows.",
    strengths: ["Discipline", "Responsibility", "Strategy"], growth: ["Softness", "Asking for help", "Enjoying the moment"], colour: "Charcoal", luckyNumbers: [8, 4],
  },
  {
    slug: "aquarius", name: "Aquarius", glyph: "♒", element: "air", modality: "fixed", ruler: "Uranus (traditionally Saturn)", dates: "20 January – 18 February", start: [1, 20], symbol: "The Water-Bearer",
    keywords: ["originality", "community", "independence"], style: "original, independent and idealistic",
    sun: "You think differently. Aquarius Suns are inventive, humane and fiercely independent, with an eye on the future. Growth comes from letting people close as individuals, not only as causes.",
    moon: "You process feelings at a little distance, through ideas and friendship. You need personal freedom and respect for your individuality to feel secure.",
    rising: "People meet you as friendly, unusual and hard to predict. You are easy to like and harder to fully know.",
    love: "Aquarius wants a best friend first: someone who respects independence and shares big ideas. Unconventional arrangements suit you.",
    strengths: ["Originality", "Humanity", "Open-mindedness"], growth: ["Emotional openness", "Flexibility of opinion", "Intimacy"], colour: "Electric blue", luckyNumbers: [4, 7],
  },
  {
    slug: "pisces", name: "Pisces", glyph: "♓", element: "water", modality: "mutable", ruler: "Neptune (traditionally Jupiter)", dates: "19 February – 20 March", start: [2, 19], symbol: "The Fish",
    keywords: ["imagination", "compassion", "intuition"], style: "dreamy, compassionate and intuitive",
    sun: "You feel the world. Pisces Suns are imaginative, kind and deeply intuitive, with a creative or spiritual streak. Growth comes from healthy boundaries.",
    moon: "You absorb the moods around you like a sponge. You need quiet, creativity and time alone to wash off the day and feel like yourself again.",
    rising: "You come across as gentle, dreamy and kind. People feel understood by you, often without saying much.",
    love: "Romantic and selfless, Pisces loves deeply and imaginatively. You want a soul connection, and you flourish with a partner who keeps you grounded.",
    strengths: ["Compassion", "Imagination", "Intuition"], growth: ["Boundaries", "Practicality", "Self-protection"], colour: "Sea green", luckyNumbers: [7, 3],
  },
];

export const signBySlug = (slug: string) => WSIGNS.findIndex((s) => s.slug === slug);

/** Western Sun sign from a calendar date (cusp days can vary by a day with the year). */
export function sunSignByDate(month: number, day: number): number {
  for (let i = 11; i >= 0; i--) {
    const [m, d] = WSIGNS[i]!.start;
    if (month > m || (month === m && day >= d)) return i;
  }
  return 9; // early January: Capricorn
}

export const ELEMENT_INFO: Record<Element, { name: string; colour: string; body: string }> = {
  fire: { name: "Fire", colour: "var(--coral)", body: "energy, courage and enthusiasm" },
  earth: { name: "Earth", colour: "var(--mint)", body: "practicality, patience and the senses" },
  air: { name: "Air", colour: "var(--sky)", body: "ideas, communication and connection" },
  water: { name: "Water", colour: "var(--violet)", body: "feeling, intuition and empathy" },
};

export const MODALITY_INFO: Record<Modality, { name: string; body: string }> = {
  cardinal: { name: "Cardinal", body: "starting things and taking the lead" },
  fixed: { name: "Fixed", body: "persistence, loyalty and seeing things through" },
  mutable: { name: "Mutable", body: "adapting, learning and moving between worlds" },
};

export const WPLANETS: Record<WesternBody, { name: string; glyph: string; rules: string; tone: string }> = {
  sun: { name: "Sun", glyph: "☉", rules: "your core identity and vitality", tone: "var(--sun)" },
  moon: { name: "Moon", glyph: "☽", rules: "your emotions, needs and instincts", tone: "var(--sky)" },
  mercury: { name: "Mercury", glyph: "☿", rules: "how you think, speak and learn", tone: "var(--mint)" },
  venus: { name: "Venus", glyph: "♀", rules: "how you love, what you value and find beautiful", tone: "var(--rose)" },
  mars: { name: "Mars", glyph: "♂", rules: "your drive, desire and how you assert yourself", tone: "var(--coral)" },
  jupiter: { name: "Jupiter", glyph: "♃", rules: "growth, luck, faith and where you expand", tone: "var(--sun)" },
  saturn: { name: "Saturn", glyph: "♄", rules: "discipline, responsibility and life lessons", tone: "var(--blue)" },
  uranus: { name: "Uranus", glyph: "♅", rules: "change, freedom and originality", tone: "var(--sky)" },
  neptune: { name: "Neptune", glyph: "♆", rules: "dreams, imagination and spirituality", tone: "var(--violet)" },
  pluto: { name: "Pluto", glyph: "♇", rules: "power, depth and transformation", tone: "var(--rose)" },
  node: { name: "North Node", glyph: "☊", rules: "the direction your life is growing towards", tone: "var(--teal)" },
  lilith: { name: "Black Moon Lilith", glyph: "⚸", rules: "your raw, untamed side and what you refuse to suppress", tone: "var(--violet)" },
};

export const WHOUSES: Array<{ n: number; name: string; area: string }> = [
  { n: 1, name: "Self", area: "your identity, body and first impressions" },
  { n: 2, name: "Resources", area: "money, possessions and self-worth" },
  { n: 3, name: "Communication", area: "learning, siblings, neighbours and short trips" },
  { n: 4, name: "Home", area: "home, family, roots and your private life" },
  { n: 5, name: "Pleasure", area: "romance, creativity, children and play" },
  { n: 6, name: "Work and health", area: "daily routines, service, work and wellbeing" },
  { n: 7, name: "Partnership", area: "marriage, partners and close one-to-one bonds" },
  { n: 8, name: "Transformation", area: "intimacy, shared resources, change and rebirth" },
  { n: 9, name: "Meaning", area: "travel, higher learning, beliefs and philosophy" },
  { n: 10, name: "Career", area: "career, reputation and public life" },
  { n: 11, name: "Community", area: "friends, groups, networks and hopes" },
  { n: 12, name: "The unseen", area: "rest, solitude, the subconscious and spirituality" },
];

export const ASPECT_INFO: Record<AspectKind, { name: string; glyph: string; body: string; tone: string }> = {
  conjunction: { name: "Conjunction", glyph: "☌", body: "blend and intensify each other", tone: "var(--sun)" },
  sextile: { name: "Sextile", glyph: "⚹", body: "open easy opportunities for each other", tone: "var(--mint)" },
  square: { name: "Square", glyph: "□", body: "create friction that pushes growth", tone: "var(--coral)" },
  trine: { name: "Trine", glyph: "△", body: "flow together naturally and easily", tone: "var(--sky)" },
  opposition: { name: "Opposition", glyph: "☍", body: "pull in opposite directions until balanced", tone: "var(--rose)" },
};

/** One composed sentence for any planet in any sign and house. */
export function placementLine(body: WesternBody, sign: number, house: number | null): string {
  const p = WPLANETS[body];
  const s = WSIGNS[sign]!;
  const h = house ? ` This plays out most in ${WHOUSES[house - 1]!.area} (house ${house}).` : "";
  return `${p.name} in ${s.name}: ${p.rules.charAt(0).toUpperCase() + p.rules.slice(1)} take on a ${s.style} quality.${h}`;
}

/* ------------------------------------------------------------------ */
/* Venus, Mars and Lilith signs                                         */
/* ------------------------------------------------------------------ */

export const VENUS_SIGN: string[] = [
  "Venus in Aries loves boldly and fast. You are attracted to confidence, enjoy the chase and show love through enthusiasm and action. Keep the spark alive with novelty and honest, direct affection.",
  "Venus is at home in Taurus. You love through loyalty, touch and comfort, and you value quality, beauty and security. You fall slowly and stay long.",
  "Venus in Gemini loves through words and ideas. Flirting, texting and laughter matter, and you need a partner who keeps your mind engaged.",
  "Venus in Cancer loves by nurturing. You want emotional safety, a home together and someone who remembers how you like your tea.",
  "Venus in Leo loves with a big heart. You enjoy romance, admiration and grand gestures, and you are loyal and generous to the people you adore.",
  "Venus in Virgo loves through care and service. You notice small needs, show love by helping and value a partner who is reliable and kind.",
  "Venus is at home in Libra. You love harmony, beauty and partnership itself, and you are thoughtful, romantic and fair-minded in love.",
  "Venus in Scorpio loves intensely and privately. You want depth, loyalty and emotional honesty, and casual connections rarely satisfy you.",
  "Venus in Sagittarius loves freedom and adventure. You fall for people who make you laugh and think, and love works best as a shared journey.",
  "Venus in Capricorn loves seriously and for the long term. You show love by building a stable future and value maturity and commitment.",
  "Venus in Aquarius loves as a friend first. You value independence, originality and a partner who respects your space and shares your ideals.",
  "Venus is exalted in Pisces. You love selflessly and romantically, longing for a soul connection; healthy boundaries keep your generous heart safe.",
];

export const MARS_SIGN: string[] = [
  "Mars is at home in Aries. You act fast, compete hard and say what you want. Your energy comes in bursts; channel it into bold starts.",
  "Mars in Taurus is slow to start and impossible to stop. You work steadily, persist through anything and are sensual and patient in desire.",
  "Mars in Gemini fights with words and acts on curiosity. You juggle many projects and are energised by conversation and variety.",
  "Mars in Cancer acts to protect what it loves. Your drive is emotional; you are at your strongest defending family and home.",
  "Mars in Leo acts with pride and flair. You lead, perform and pursue what you want with warmth and confidence.",
  "Mars in Virgo channels energy into skill and precision. You work hard, fix problems and show desire through attentive care.",
  "Mars in Libra acts through diplomacy and partnership. You prefer cooperation to confrontation and fight hardest for fairness.",
  "Mars in Scorpio is powerful and strategic. Your drive is deep and determined; you rarely give up and you feel desire intensely.",
  "Mars in Sagittarius acts on belief and adventure. You are energised by big goals, travel and causes, and you hate being held back.",
  "Mars is exalted in Capricorn. Your ambition is disciplined and long-range; you climb steadily and use energy efficiently.",
  "Mars in Aquarius acts for ideas and the group. You are energised by innovation and independence and push for change.",
  "Mars in Pisces acts through intuition and imagination. You move with the flow, are driven by compassion and create rather than compete.",
];

export const LILITH_SIGN: string[] = [
  "Lilith in Aries: your wild side is fierce independence. You refuse to wait for permission; learning to own your anger is part of your power.",
  "Lilith in Taurus: your untamed side is about pleasure and your body. Owning your desires and your worth, without apology, is the work.",
  "Lilith in Gemini: your raw power is your voice. You may have felt silenced; saying the unsayable is part of who you are.",
  "Lilith in Cancer: your wild side is your emotional needs. Breaking family patterns and mothering yourself is the path.",
  "Lilith in Leo: your untamed side wants to be seen. Taking up space and expressing yourself boldly is your reclamation.",
  "Lilith in Virgo: your shadow is perfectionism. Freeing yourself from impossible standards releases your real gifts.",
  "Lilith in Libra: your wild side challenges people-pleasing. Choosing yourself in relationships is part of your power.",
  "Lilith in Scorpio: your raw side is intensity and depth. You refuse shallow living; owning your power and sexuality is the path.",
  "Lilith in Sagittarius: your untamed side seeks truth and freedom. You reject dogma and need to follow your own beliefs.",
  "Lilith in Capricorn: your wild side challenges authority. You may resist other people's rules while building your own.",
  "Lilith in Aquarius: your raw side is your difference. Being fully, unapologetically unusual is your strength.",
  "Lilith in Pisces: your untamed side is mystical and sensitive. Trusting your intuition and imagination is your reclamation.",
];

/* ------------------------------------------------------------------ */
/* Solar return                                                          */
/* ------------------------------------------------------------------ */

export const SR_HOUSE: string[] = [
  "A year about you: new beginnings, a fresh look and personal initiative. What you start now sets the tone.",
  "A year about money and values: income, spending and self-worth come into focus. Build security.",
  "A year of learning and conversation: courses, writing, short trips and siblings feature strongly.",
  "A year of home and family: moving, renovating or reconnecting with roots. Build your foundations.",
  "A year of joy and creativity: romance, hobbies, children and self-expression light up.",
  "A year of routines and health: work habits, wellbeing and being useful. Small changes add up.",
  "A year of partnership: relationships, contracts and important one-to-one bonds take centre stage.",
  "A year of transformation: shared finances, intimacy and letting go of what no longer fits.",
  "A year of expansion: travel, study, publishing or new beliefs broaden your world.",
  "A year of career: ambition, recognition and public responsibility. Aim high.",
  "A year of community: friends, networks and long-term goals. Collaboration opens doors.",
  "A quieter year of rest and reflection: endings, healing and inner work before a new cycle.",
];

export const SR_RISING: string[] = [
  "Aries rising: a fast, bold year. Take initiative and act on what you want.",
  "Taurus rising: a steady year. Build slowly, invest in comfort and stability.",
  "Gemini rising: a busy, social year. Learn, network and stay curious.",
  "Cancer rising: an emotional, home-centred year. Nurture yourself and your people.",
  "Leo rising: a visible year. Express yourself and step into the spotlight.",
  "Virgo rising: a practical year. Refine routines, health and skills.",
  "Libra rising: a relational year. Partnerships and balance are the theme.",
  "Scorpio rising: an intense year. Deep change and focus on what truly matters.",
  "Sagittarius rising: an expansive year. Travel, learn and say yes to growth.",
  "Capricorn rising: an ambitious year. Hard work builds lasting results.",
  "Aquarius rising: an unusual year. Embrace change, freedom and new circles.",
  "Pisces rising: a dreamy, spiritual year. Creativity and intuition guide you.",
];

/* ------------------------------------------------------------------ */
/* Sun-sign compatibility                                               */
/* ------------------------------------------------------------------ */

type Relation = "same" | "semi-sextile" | "sextile" | "square" | "trine" | "quincunx" | "opposition";
const RELATIONS: Relation[] = ["same", "semi-sextile", "sextile", "square", "trine", "quincunx", "opposition"];

const RELATION_TEXT: Record<Relation, { title: string; base: number; overview: string; strengths: string; challenges: string; tip: string }> = {
  same: {
    title: "Mirror match", base: 74,
    overview: "Two people of the same sign understand each other instinctively: the same pace, the same values, the same blind spots.",
    strengths: "You rarely need to explain yourselves, and you cheer each other on in exactly the way you each want.",
    challenges: "Shared weaknesses double up, and without contrast the relationship can feel like living with your own reflection.",
    tip: "Bring in new experiences and friends so you keep growing, not just agreeing.",
  },
  "semi-sextile": {
    title: "Neighbours", base: 58,
    overview: "Neighbouring signs are different in element and pace, but each holds something the other is learning.",
    strengths: "You can teach each other a lot, and the relationship often feels quietly supportive.",
    challenges: "You may misread each other's motives because you approach life from different angles.",
    tip: "Get curious about how the other sees things instead of assuming you know.",
  },
  sextile: {
    title: "Easy friends", base: 82,
    overview: "Signs two apart share compatible elements (fire with air, earth with water) and spark each other naturally.",
    strengths: "Conversation flows, you energise each other and friendship is the backbone of the bond.",
    challenges: "Because it is easy, you may not put effort in when life gets hard.",
    tip: "Make the most of the natural ease by setting shared goals.",
  },
  square: {
    title: "Spark and friction", base: 52,
    overview: "Signs three apart share the same mode but clash in element. There is attraction, and there is friction.",
    strengths: "You push each other to grow, and the chemistry can be strong.",
    challenges: "Different needs and stubborn standoffs can make everyday life feel like a negotiation.",
    tip: "Agree on how you will handle disagreements before you need to.",
  },
  trine: {
    title: "Natural harmony", base: 90,
    overview: "Signs four apart share the same element, so you speak the same emotional language.",
    strengths: "Understanding comes easily, values align and the relationship feels comfortable and supportive.",
    challenges: "Too much comfort can lead to complacency or shared blind spots.",
    tip: "Keep surprising each other so harmony does not turn into routine.",
  },
  quincunx: {
    title: "Puzzle pieces", base: 48,
    overview: "Signs five apart have little in common in element or mode, so the bond needs constant adjustment.",
    strengths: "When it works, you grow in ways neither of you would alone.",
    challenges: "You may feel out of sync, as though you are always translating.",
    tip: "Patience and humour turn the differences into an adventure.",
  },
  opposition: {
    title: "Magnetic opposites", base: 72,
    overview: "Opposite signs sit across the zodiac: you each have what the other lacks, which creates strong attraction.",
    strengths: "You balance each other beautifully and can form a complete team.",
    challenges: "The same differences that attract can polarise you in conflict.",
    tip: "Treat your differences as a partnership of strengths, not a tug of war.",
  },
};

const ELEMENT_PAIR: Record<string, string> = {
  "fire-fire": "Two fire signs make a passionate, energetic and sometimes competitive pair. Life together is rarely dull.",
  "earth-earth": "Two earth signs build a stable, practical and loyal partnership that grows stronger with time.",
  "air-air": "Two air signs share endless conversation, ideas and social life. Remember to talk about feelings too.",
  "water-water": "Two water signs share deep emotional understanding and intuition. Protect each other from overwhelm.",
  "air-fire": "Air feeds fire: ideas meet enthusiasm, and you inspire each other to act.",
  "earth-water": "Water nourishes earth: emotional care meets practical support in a nurturing bond.",
  "earth-fire": "Fire wants to move; earth wants to build. Together you can turn passion into lasting results, with patience.",
  "fire-water": "Fire and water create steam: intense feelings and strong chemistry, with different emotional styles.",
  "air-earth": "Air brings ideas; earth brings structure. You make a capable team once you respect each other's pace.",
  "air-water": "Air thinks, water feels. Learning each other's language is the key to closeness.",
};

export interface Compatibility {
  a: number;
  b: number;
  relation: Relation;
  title: string;
  score: number;
  love: number;
  friendship: number;
  work: number;
  communication: number;
  overview: string;
  elements: string;
  strengths: string;
  challenges: string;
  tip: string;
}

export function compatibility(a: number, b: number): Compatibility {
  const d = (((b - a) % 12) + 12) % 12;
  const relation = RELATIONS[Math.min(d, 12 - d)]!;
  const r = RELATION_TEXT[relation];
  const ea = WSIGNS[a]!.element;
  const eb = WSIGNS[b]!.element;
  const key = [ea, eb].sort().join("-");
  const sameMode = WSIGNS[a]!.modality === WSIGNS[b]!.modality;
  const airOrFire = (e: Element) => e === "air" || e === "fire";
  const clamp = (n: number) => Math.max(30, Math.min(98, Math.round(n)));
  const love = clamp(r.base + (ea === eb ? 4 : 0) + (relation === "opposition" ? 6 : 0) + (key === "fire-water" ? 3 : 0));
  const friendship = clamp(r.base + (airOrFire(ea) === airOrFire(eb) ? 6 : -2) + (relation === "sextile" ? 4 : 0));
  const work = clamp(r.base + (sameMode && relation !== "same" ? -6 : 2) + (ea === "earth" || eb === "earth" ? 4 : 0));
  const communication = clamp(r.base + (ea === "air" || eb === "air" ? 5 : 0) + (relation === "quincunx" ? -4 : 0));
  return {
    a, b, relation, title: r.title,
    score: Math.round((love * 2 + friendship + work + communication) / 5),
    love, friendship, work, communication,
    overview: `${WSIGNS[a]!.name} and ${WSIGNS[b]!.name}: ${r.overview}`,
    elements: ELEMENT_PAIR[key]!,
    strengths: r.strengths,
    challenges: r.challenges,
    tip: r.tip,
  };
}

/** Canonical pair slug, zodiac order: "aries-and-leo". */
export const pairSlug = (a: number, b: number) => {
  const [x, y] = a <= b ? [a, b] : [b, a];
  return `${WSIGNS[x]!.slug}-and-${WSIGNS[y]!.slug}`;
};

export const PAIR_SLUGS: string[] = WSIGNS.flatMap((_, a) => WSIGNS.map((__, b) => (b >= a ? pairSlug(a, b) : null)).filter((x): x is string => x !== null));

export function parsePair(slug: string): [number, number] | null {
  const m = /^([a-z]+)-and-([a-z]+)$/.exec(slug);
  if (!m) return null;
  const a = signBySlug(m[1]!);
  const b = signBySlug(m[2]!);
  return a < 0 || b < 0 || a > b ? null : [a, b];
}
