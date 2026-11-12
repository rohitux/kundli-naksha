/**
 * Western (Pythagorean) numerology, angel numbers and the Lo Shu grid.
 * Numerology is a traditional system for reflection, not a science.
 */

export const MASTER = [11, 22, 33];

/** Sum digits until a single digit or a master number remains. */
export function reduceKeep(n: number, keepMaster = true): number {
  let x = Math.abs(Math.trunc(n));
  while (x > 9 && !(keepMaster && MASTER.includes(x))) x = String(x).split("").reduce((s, d) => s + Number(d), 0);
  return x;
}

export const digitSum = (n: number | string) => String(n).replace(/\D/g, "").split("").reduce((s, d) => s + Number(d), 0);

/** Every step of a reduction, for the "show the working" animation: e.g. [1995, 24, 6]. */
export function reductionSteps(n: number, keepMaster = true): number[] {
  const out = [n];
  let x = n;
  while (x > 9 && !(keepMaster && MASTER.includes(x))) {
    x = digitSum(x);
    out.push(x);
  }
  return out;
}

const PYTHAGOREAN: Record<string, number> = Object.fromEntries("abcdefghijklmnopqrstuvwxyz".split("").map((c, i) => [c, (i % 9) + 1]));
export const pythagoreanValue = (c: string) => PYTHAGOREAN[c.toLowerCase()] ?? 0;
const CHALDEAN: Record<string, number> = { a: 1, i: 1, j: 1, q: 1, y: 1, b: 2, k: 2, r: 2, c: 3, g: 3, l: 3, s: 3, d: 4, m: 4, t: 4, e: 5, h: 5, n: 5, x: 5, u: 6, v: 6, w: 6, o: 7, z: 7, f: 8, p: 8 };
export const chaldeanValue = (c: string) => CHALDEAN[c.toLowerCase()] ?? 0;
const isVowel = (c: string, i: number, word: string) => "aeiou".includes(c) || (c === "y" && !"aeiou".includes(word[i - 1] ?? "") && !"aeiou".includes(word[i + 1] ?? ""));

export interface LifePathResult {
  lifePath: number;
  lifePathSteps: { month: number[]; day: number[]; year: number[]; total: number[] };
  birthday: number;
  expression: number | null;
  soulUrge: number | null;
  personality: number | null;
  maturity: number | null;
  personalYear: number;
}

/** @param date YYYY-MM-DD */
export function lifePath(date: string, name = "", today = new Date()): LifePathResult {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  const month = reductionSteps(m);
  const day = reductionSteps(d);
  const year = reductionSteps(digitSum(y)).length ? [y, ...reductionSteps(digitSum(y))] : [y];
  const sum = month.at(-1)! + day.at(-1)! + year.at(-1)!;
  const total = reductionSteps(sum);
  const letters = name.toLowerCase().replace(/[^a-z ]/g, "");
  const words = letters.split(/\s+/).filter(Boolean);
  let all = 0;
  let vowels = 0;
  let cons = 0;
  for (const w of words) {
    let wa = 0;
    let wv = 0;
    let wc = 0;
    w.split("").forEach((c, i) => {
      const v = pythagoreanValue(c);
      wa += v;
      if (isVowel(c, i, w)) wv += v;
      else wc += v;
    });
    all += reduceKeep(wa);
    vowels += reduceKeep(wv);
    cons += reduceKeep(wc);
  }
  const has = words.length > 0;
  const expression = has ? reduceKeep(all) : null;
  const lp = total.at(-1)!;
  const cy = today.getFullYear();
  return {
    lifePath: lp,
    lifePathSteps: { month, day, year, total },
    birthday: reduceKeep(d),
    expression,
    soulUrge: has ? reduceKeep(vowels) : null,
    personality: has ? reduceKeep(cons) : null,
    maturity: expression === null ? null : reduceKeep(lp + expression),
    personalYear: reduceKeep(reduceKeep(m) + reduceKeep(d) + reduceKeep(digitSum(cy)), false),
  };
}

export interface NumberMeaning {
  n: number;
  title: string;
  keywords: string[];
  summary: string;
  strengths: string[];
  challenges: string[];
  careers: string[];
  love: string;
  /** Short phrases for expression, soul urge and personality. */
  expression: string;
  soul: string;
  personality: string;
  year: string;
}

export const NUMBERS: Record<number, NumberMeaning> = {
  1: { n: 1, title: "The Leader", keywords: ["independence", "initiative", "originality"], summary: "Life path 1 is the pioneer: driven, independent and happiest blazing a trail. You are here to develop confidence and lead in your own way.", strengths: ["Self-motivated", "Courageous", "Original"], challenges: ["Impatience", "Stubbornness", "Going it alone too much"], careers: ["Entrepreneur", "Manager", "Inventor", "Freelancer"], love: "You need a partner who respects your independence and admires your drive, and who will still tell you the truth.", expression: "a natural leader who gets things started", soul: "longs to be independent and to make their mark", personality: "comes across as confident and self-assured", year: "A year of new beginnings: start the project, take the lead and plant seeds for the next nine years." },
  2: { n: 2, title: "The Peacemaker", keywords: ["cooperation", "sensitivity", "diplomacy"], summary: "Life path 2 is the diplomat: intuitive, kind and gifted at bringing people together. You are here to master partnership and trust your quiet strength.", strengths: ["Empathetic", "Cooperative", "Intuitive"], challenges: ["Over-sensitivity", "Indecision", "People-pleasing"], careers: ["Counsellor", "Mediator", "Teacher", "Designer"], love: "Devoted and romantic, you flourish with a partner who is gentle, appreciative and emotionally present.", expression: "a gifted mediator and supportive partner", soul: "longs for harmony, love and belonging", personality: "comes across as gentle and approachable", year: "A year of patience and partnership: cooperate, nurture relationships and let things grow." },
  3: { n: 3, title: "The Communicator", keywords: ["creativity", "expression", "joy"], summary: "Life path 3 is the creative: expressive, sociable and bursting with ideas. You are here to share your voice and bring joy to others.", strengths: ["Creative", "Charismatic", "Optimistic"], challenges: ["Scattered focus", "Moodiness", "Avoiding depth"], careers: ["Writer", "Performer", "Marketer", "Artist"], love: "Playful and affectionate, you need fun, conversation and a partner who appreciates your sparkle.", expression: "a natural storyteller and creative spirit", soul: "longs to express itself and be heard", personality: "comes across as friendly and entertaining", year: "A year of creativity and socialising: express yourself, connect and enjoy life." },
  4: { n: 4, title: "The Builder", keywords: ["stability", "discipline", "hard work"], summary: "Life path 4 is the builder: practical, loyal and dependable. You are here to create solid foundations that last.", strengths: ["Reliable", "Organised", "Hard-working"], challenges: ["Rigidity", "Overwork", "Resistance to change"], careers: ["Engineer", "Accountant", "Architect", "Project manager"], love: "Loyal and steady, you show love through commitment and want a partner you can build a life with.", expression: "a dependable organiser and builder", soul: "longs for security and order", personality: "comes across as steady and trustworthy", year: "A year of hard work and foundations: organise, commit and build steadily." },
  5: { n: 5, title: "The Adventurer", keywords: ["freedom", "change", "curiosity"], summary: "Life path 5 is the free spirit: curious, adaptable and hungry for experience. You are here to learn freedom through variety.", strengths: ["Adaptable", "Adventurous", "Magnetic"], challenges: ["Restlessness", "Impulsiveness", "Commitment fears"], careers: ["Travel", "Sales", "Journalism", "Entrepreneurship"], love: "Exciting and passionate, you need a partner who gives you space and shares your appetite for adventure.", expression: "a versatile, curious communicator", soul: "longs for freedom and new experiences", personality: "comes across as lively and adventurous", year: "A year of change and freedom: travel, try new things and expect surprises." },
  6: { n: 6, title: "The Nurturer", keywords: ["love", "responsibility", "harmony"], summary: "Life path 6 is the caretaker: loving, responsible and devoted to family and community. You are here to give and receive love in balance.", strengths: ["Caring", "Responsible", "Protective"], challenges: ["Self-sacrifice", "Perfectionism", "Control"], careers: ["Healthcare", "Teaching", "Design", "Social work"], love: "Deeply devoted, you thrive in committed relationships and a warm home.", expression: "a caring, responsible helper", soul: "longs to love and be loved", personality: "comes across as warm and nurturing", year: "A year of home, family and responsibility: care for others and for yourself." },
  7: { n: 7, title: "The Seeker", keywords: ["wisdom", "introspection", "spirituality"], summary: "Life path 7 is the thinker: analytical, intuitive and drawn to life's deeper questions. You are here to seek truth.", strengths: ["Insightful", "Analytical", "Spiritual"], challenges: ["Isolation", "Scepticism", "Aloofness"], careers: ["Researcher", "Scientist", "Philosopher", "Analyst"], love: "Private and thoughtful, you need a partner who respects your need for solitude and depth.", expression: "a thoughtful researcher and seeker", soul: "longs for understanding and inner peace", personality: "comes across as reserved and wise", year: "A year of reflection and study: slow down, look inward and deepen your knowledge." },
  8: { n: 8, title: "The Powerhouse", keywords: ["ambition", "abundance", "authority"], summary: "Life path 8 is the executive: ambitious, capable and focused on achievement. You are here to master power and material success with integrity.", strengths: ["Ambitious", "Strategic", "Resilient"], challenges: ["Workaholism", "Control", "Materialism"], careers: ["Business leader", "Finance", "Law", "Real estate"], love: "Loyal and protective, you want a strong partner who supports your ambitions.", expression: "a capable leader and achiever", soul: "longs for success and recognition", personality: "comes across as powerful and confident", year: "A year of achievement and money: aim high, take charge and reap rewards." },
  9: { n: 9, title: "The Humanitarian", keywords: ["compassion", "idealism", "completion"], summary: "Life path 9 is the old soul: compassionate, creative and driven to help the world. You are here to serve and to let go gracefully.", strengths: ["Compassionate", "Generous", "Creative"], challenges: ["Martyrdom", "Holding on", "Disappointment in others"], careers: ["Non-profit", "Healing", "Arts", "Teaching"], love: "Generous and idealistic, you love deeply and need a partner who shares your values.", expression: "a generous humanitarian and artist", soul: "longs to make the world better", personality: "comes across as kind and worldly", year: "A year of endings and release: finish cycles, forgive and make room for the new." },
  11: { n: 11, title: "The Intuitive (master number)", keywords: ["intuition", "inspiration", "illumination"], summary: "Master number 11 carries the sensitivity of 2 at a higher pitch: visionary, intuitive and inspiring. You are here to trust your insight and light the way for others.", strengths: ["Visionary", "Inspiring", "Highly intuitive"], challenges: ["Nervous energy", "Self-doubt", "Overwhelm"], careers: ["Healer", "Teacher", "Artist", "Spiritual guide"], love: "You need a deep, spiritual connection with a partner who grounds you.", expression: "an inspired visionary", soul: "longs for spiritual meaning", personality: "comes across as electric and inspiring", year: "" },
  22: { n: 22, title: "The Master Builder", keywords: ["vision", "mastery", "legacy"], summary: "Master number 22 combines the vision of 11 with the practicality of 4. You are here to build something large and lasting.", strengths: ["Visionary", "Practical", "Disciplined"], challenges: ["Pressure", "Overwhelm", "Fear of failure"], careers: ["Architect", "Founder", "Diplomat", "Engineer"], love: "You want a partner who shares your big vision and supports your mission.", expression: "a master builder of big visions", soul: "longs to leave a legacy", personality: "comes across as capable and grounded", year: "" },
  33: { n: 33, title: "The Master Teacher", keywords: ["compassion", "healing", "service"], summary: "Master number 33 is the nurturer of 6 raised to a calling: compassionate, wise and devoted to uplifting others.", strengths: ["Compassionate", "Wise", "Selfless"], challenges: ["Self-sacrifice", "Burnout", "Unrealistic ideals"], careers: ["Teacher", "Healer", "Counsellor", "Artist"], love: "Deeply loving, you need a relationship that nourishes you as much as you nourish it.", expression: "a compassionate teacher and healer", soul: "longs to heal and uplift", personality: "comes across as loving and wise", year: "" },
};

/** Life-path compatibility: traditional groupings. */
export function lifePathMatch(a: number, b: number): { score: number; note: string } {
  const r = (x: number) => (x > 9 ? reduceKeep(x, false) : x);
  const [x, y] = [r(a), r(b)].sort();
  const natural: Record<number, number[]> = { 1: [1, 5, 7], 2: [2, 4, 8], 3: [3, 6, 9], 4: [2, 4, 8], 5: [1, 5, 7], 6: [3, 6, 9], 7: [1, 5, 7], 8: [2, 4, 8], 9: [3, 6, 9] };
  const compatible: Record<number, number[]> = { 1: [3, 9], 2: [6, 9], 3: [1, 5], 4: [6, 7], 5: [3, 9], 6: [2, 4], 7: [4, 9], 8: [6], 9: [1, 2, 5, 7] };
  if (natural[x!]!.includes(y!)) return { score: 88, note: "Natural match: you share a similar outlook and rhythm." };
  if (compatible[x!]?.includes(y!) || compatible[y!]?.includes(x!)) return { score: 74, note: "Compatible: different strengths that complement each other." };
  return { score: 56, note: "Challenging: very different needs, which can mean real growth with effort." };
}

/* ------------------------------------------------------------------ */
/* Angel numbers                                                        */
/* ------------------------------------------------------------------ */

export interface AngelNumber {
  slug: string;
  number: string;
  title: string;
  meaning: string;
  love: string;
  career: string;
  twinFlame: string;
  action: string;
}

export const ANGEL: AngelNumber[] = [
  { slug: "000", number: "000", title: "Infinite potential", meaning: "000 is a reset button: a blank page, wholeness and the beginning of a new cycle. It invites you to pause and choose your next direction consciously.", love: "A clean slate in love; release old patterns before starting fresh.", career: "A good moment to rethink your path from first principles.", twinFlame: "A reminder that wholeness starts within before union.", action: "Take a quiet moment and set one clear intention." },
  { slug: "111", number: "111", title: "New beginnings", meaning: "111 is linked with fresh starts, focus and the power of your thoughts. Many read it as a sign that a door is opening and your mindset matters.", love: "New romance or a fresh start with a partner; think positively about what you want.", career: "Start the project, send the pitch or apply for the role.", twinFlame: "Often seen as an early sign of a meaningful meeting.", action: "Write down what you want to begin, in one sentence." },
  { slug: "222", number: "222", title: "Balance and trust", meaning: "222 speaks of balance, partnership and patience. Things are coming together, even if you cannot see it yet.", love: "Harmony in relationships; be patient and cooperative.", career: "Teamwork and steady effort are working; keep going.", twinFlame: "Trust the timing of a connection.", action: "Choose one relationship to nurture today." },
  { slug: "333", number: "333", title: "Creativity and support", meaning: "333 carries the energy of 3: creativity, communication and growth. Many see it as encouragement to express yourself.", love: "Speak openly and let joy into your relationship.", career: "A creative idea is worth pursuing; share it.", twinFlame: "Growth and expansion within a bond.", action: "Make, write or say something you have been holding back." },
  { slug: "444", number: "444", title: "Protection and foundations", meaning: "444 is about stability, hard work and feeling supported. It suggests you are on solid ground and building something real.", love: "A steady, committed phase; build trust.", career: "Your hard work is laying strong foundations.", twinFlame: "A sign to build the relationship on solid ground.", action: "Tidy up one practical area of your life." },
  { slug: "555", number: "555", title: "Big change", meaning: "555 signals change, freedom and movement. Something is shifting; meet it with curiosity rather than fear.", love: "A relationship shifts gear; embrace healthy change.", career: "A job change, move or new direction may be close.", twinFlame: "Transformation in a connection.", action: "Say yes to one new experience this week." },
  { slug: "666", number: "666", title: "Rebalance", meaning: "In numerology 666 is not sinister: it is the nurturing 6 tripled, a nudge to rebalance care for others with care for yourself and to bring thoughts back to what matters.", love: "Rebalance give and take; tend to home and family.", career: "Don't let worry about money crowd out everything else.", twinFlame: "Focus on healing yourself first.", action: "Do one kind thing for yourself today." },
  { slug: "777", number: "777", title: "Inner wisdom", meaning: "777 is linked with insight, learning and spiritual growth. It suggests you are on the right path and should trust your intuition.", love: "Depth over drama; seek meaningful connection.", career: "Study, research or specialised learning pays off.", twinFlame: "A soul-level connection deepens.", action: "Spend time alone and listen to your intuition." },
  { slug: "888", number: "888", title: "Abundance", meaning: "888 carries the energy of 8: abundance, success and reward. Many see it as a sign that effort is turning into results.", love: "A balanced, rewarding phase in love.", career: "Financial progress and recognition are near.", twinFlame: "Karmic balance in a relationship.", action: "Acknowledge one success and plan the next." },
  { slug: "999", number: "999", title: "Completion", meaning: "999 marks endings and completion: one chapter closes so the next can begin. Let go with gratitude.", love: "Release what no longer serves the relationship.", career: "Finish what you started; a new chapter is close.", twinFlame: "The end of a cycle and a new phase.", action: "Close one open loop you have been avoiding." },
  { slug: "1010", number: "1010", title: "Step up", meaning: "1010 combines new beginnings (1) with potential (0). It encourages you to step out of your comfort zone and trust yourself.", love: "Be brave about what you want.", career: "Take the leap you have been considering.", twinFlame: "Personal growth that draws the right people near.", action: "Do one thing that scares you a little." },
  { slug: "1111", number: "1111", title: "Alignment", meaning: "1111 is the most famous angel number, often seen as a moment of alignment and a reminder that your thoughts shape your path. Many make a wish when they see it.", love: "A meaningful connection or an important realisation.", career: "Opportunities align; focus on your goals.", twinFlame: "Widely linked with twin-flame meetings.", action: "Make a clear wish and take one step towards it." },
  { slug: "1212", number: "1212", title: "Stay positive", meaning: "1212 encourages optimism and stepping out of your comfort zone. Your growth is supported.", love: "Positive momentum and supportive partnership.", career: "Trust your skills and keep going.", twinFlame: "Growth together.", action: "Replace one worried thought with a hopeful one." },
  { slug: "1234", number: "1234", title: "Step by step", meaning: "1234 is the number of progress in sequence: you are moving forward one step at a time. Simplify and keep going.", love: "Let the relationship unfold naturally.", career: "Steady progress; don't skip steps.", twinFlame: "A gradual, meaningful journey.", action: "Break a big goal into four small steps." },
  { slug: "1122", number: "1122", title: "Inspired partnership", meaning: "1122 joins the master numbers 11 and 22: intuition and practical building. Ideas and teamwork come together.", love: "A partnership with a shared vision.", career: "Turn an inspired idea into a practical plan.", twinFlame: "Building a shared future.", action: "Share an idea with someone who can help build it." },
  { slug: "2222", number: "2222", title: "Harmony", meaning: "2222 amplifies 2: harmony, patience and faith that things are working out.", love: "Peace and balance in love.", career: "Collaboration brings success.", twinFlame: "Trust the process.", action: "Be patient with one situation you want to rush." },
  { slug: "3333", number: "3333", title: "Expansion", meaning: "3333 amplifies 3: creativity, communication and joyful growth.", love: "Open, joyful communication.", career: "Creative projects flourish.", twinFlame: "Expanding together.", action: "Share your work publicly." },
  { slug: "4444", number: "4444", title: "Strong support", meaning: "4444 amplifies 4: stability, protection and diligent progress.", love: "A stable, secure bond.", career: "Consistency pays.", twinFlame: "A solid foundation.", action: "Commit to one routine for a week." },
  { slug: "5555", number: "5555", title: "Major transformation", meaning: "5555 amplifies 5: big change, freedom and adventure.", love: "Exciting change in love.", career: "A significant career shift.", twinFlame: "A transformative phase.", action: "Let go of one fear about change." },
  { slug: "2323", number: "2323", title: "Trust your voice", meaning: "2323 blends 2 (balance) and 3 (expression): speak up in your relationships and creative life.", love: "Say how you feel.", career: "Collaborate creatively.", twinFlame: "Honest communication.", action: "Have the conversation you have been putting off." },
];

export const angelBySlug = (slug: string) => ANGEL.find((a) => a.slug === slug);

/** Interpret any number: a curated meaning if we have one, otherwise built from its digits. */
export function interpretNumber(input: string): { known: AngelNumber | null; digits: number[]; root: number; repeated: number | null; parts: string[] } {
  const clean = input.replace(/\D/g, "").slice(0, 8);
  const known = ANGEL.find((a) => a.number === clean) ?? null;
  const digits = clean.split("").map(Number);
  const root = clean ? reduceKeep(digitSum(clean), false) : 0;
  const counts = new Map<number, number>();
  digits.forEach((d) => counts.set(d, (counts.get(d) ?? 0) + 1));
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  const repeated = top && top[1] >= 2 ? top[0] : null;
  const parts = [...new Set(digits)].map((d) => `${d}: ${DIGIT[d]}`);
  return { known, digits, root, repeated, parts };
}

export const DIGIT: Record<number, string> = {
  0: "potential, wholeness and new cycles",
  1: "new beginnings, focus and leadership",
  2: "balance, partnership and patience",
  3: "creativity, expression and growth",
  4: "stability, hard work and support",
  5: "change, freedom and adventure",
  6: "love, home and responsibility",
  7: "wisdom, intuition and inner work",
  8: "abundance, power and reward",
  9: "completion, compassion and letting go",
};

/* ------------------------------------------------------------------ */
/* Lo Shu grid                                                          */
/* ------------------------------------------------------------------ */

/** The magic square layout: rows top to bottom. */
export const LO_SHU = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6],
];

export const LO_SHU_INFO: Record<number, { planet: string; area: string; present: string; missing: string }> = {
  1: { planet: "Sun", area: "Career and communication", present: "Expressive and self-driven.", missing: "May find it hard to express feelings or put themselves forward." },
  2: { planet: "Moon", area: "Relationships and sensitivity", present: "Intuitive and caring.", missing: "May need to build patience and sensitivity to others." },
  3: { planet: "Jupiter", area: "Imagination and family", present: "Imaginative and good at planning.", missing: "May benefit from structured thinking and creative outlets." },
  4: { planet: "Rahu", area: "Organisation and wealth", present: "Practical and organised.", missing: "May need to work on discipline and practical planning." },
  5: { planet: "Mercury", area: "Balance and centre", present: "Balanced, adaptable and emotionally steady.", missing: "May swing between extremes; grounding routines help." },
  6: { planet: "Venus", area: "Home, luxury and responsibility", present: "Family-oriented and creative.", missing: "May need to invest more in home life and close bonds." },
  7: { planet: "Ketu", area: "Learning and spirituality", present: "Reflective, learns from experience.", missing: "May repeat lessons until they are learned." },
  8: { planet: "Saturn", area: "Knowledge and attention to detail", present: "Methodical and detail-minded.", missing: "May need to build patience and thoroughness." },
  9: { planet: "Mars", area: "Fame, energy and ambition", present: "Ambitious and idealistic.", missing: "May benefit from setting bold goals." },
};

export const LO_SHU_PLANES: Array<{ id: string; name: string; cells: number[]; meaning: string }> = [
  { id: "mental", name: "Mental plane (thought)", cells: [4, 9, 2], meaning: "Strong thinking, memory and analysis." },
  { id: "emotional", name: "Emotional plane", cells: [3, 5, 7], meaning: "Emotional strength, spirituality and sensitivity." },
  { id: "practical", name: "Practical plane", cells: [8, 1, 6], meaning: "Practical, material and hands-on ability." },
  { id: "thought", name: "Thought plane (planning)", cells: [4, 3, 8], meaning: "Good planners who think things through." },
  { id: "will", name: "Will plane", cells: [9, 5, 1], meaning: "Strong determination and willpower." },
  { id: "action", name: "Action plane", cells: [2, 7, 6], meaning: "Turns ideas into action." },
  { id: "golden", name: "Golden plane (Raj Yog)", cells: [4, 5, 6], meaning: "Traditionally linked with success and recognition." },
  { id: "silver", name: "Silver plane", cells: [2, 5, 8], meaning: "Traditionally linked with wealth and stability." },
];

export interface LoShuResult {
  counts: Record<number, number>;
  driver: number;
  conductor: number;
  kua: number | null;
  planes: string[];
  missing: number[];
}

/** @param date YYYY-MM-DD; gender only affects the traditional Kua formula. */
export function loShu(date: string, gender: "male" | "female" | null): LoShuResult {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  const driver = reduceKeep(d, false);
  const conductor = reduceKeep(digitSum(date), false);
  const digits = date.replace(/\D/g, "").split("").map(Number).filter((n) => n > 0);
  const all = [...digits, driver, conductor];
  // Many teachers skip adding the driver when the birth day is 1–9, 10, 20 or 30 (its digit is already in the date).
  if (d < 10 || d % 10 === 0) all.splice(all.indexOf(driver, digits.length), 1);
  const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  for (const n of all) counts[n] = (counts[n] ?? 0) + 1;
  let kua: number | null = null;
  if (gender) {
    // The feng shui year starts around 4 February.
    const yr = m < 2 || (m === 2 && d < 4) ? y - 1 : y;
    const r = reduceKeep(digitSum(yr % 100), false);
    if (gender === "male") {
      kua = yr < 2000 ? 10 - r : 9 - r;
      if (kua <= 0) kua += 9;
      kua = reduceKeep(kua, false);
      if (kua === 5) kua = 2;
    } else {
      kua = reduceKeep(yr < 2000 ? 5 + r : 6 + r, false);
      if (kua === 5) kua = 8;
    }
  }
  return {
    counts, driver, conductor, kua,
    planes: LO_SHU_PLANES.filter((p) => p.cells.every((c) => counts[c]! > 0)).map((p) => p.id),
    missing: [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => counts[n] === 0),
  };
}

export const REPEAT_NOTE: Record<number, string> = {
  2: "appears twice: its qualities are strong and well expressed.",
  3: "appears three times: very strong, sometimes to excess.",
  4: "appears four or more times: so dominant it can tip into imbalance.",
};

export const KUA_INFO: Record<number, { group: "East" | "West"; element: string; good: string }> = {
  1: { group: "East", element: "Water", good: "South-east, east, south, north" },
  2: { group: "West", element: "Earth", good: "North-east, west, north-west, south-west" },
  3: { group: "East", element: "Wood", good: "South, north, south-east, east" },
  4: { group: "East", element: "Wood", good: "North, south, east, south-east" },
  6: { group: "West", element: "Metal", good: "West, north-east, south-west, north-west" },
  7: { group: "West", element: "Metal", good: "North-west, south-west, north-east, west" },
  8: { group: "West", element: "Earth", good: "South-west, north-west, west, north-east" },
  9: { group: "East", element: "Fire", good: "East, south-east, north, south" },
};
