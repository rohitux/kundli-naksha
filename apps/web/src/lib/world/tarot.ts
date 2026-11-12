/**
 * The 78-card tarot (Rider–Waite–Smith order and names), with original short
 * meanings. Tarot is presented as a tool for reflection, not fortune-telling.
 */

export type Suit = "major" | "wands" | "cups" | "swords" | "pentacles";
export type YesNo = "yes" | "no" | "maybe";

export interface TarotCard {
  id: number;
  slug: string;
  name: string;
  suit: Suit;
  /** 0–21 for the Major Arcana; 1–14 for the minors (11 Page … 14 King). */
  rank: number;
  glyph: string;
  up: string[];
  rev: string[];
  upright: string;
  reversed: string;
  love: string;
  career: string;
  yesNo: YesNo;
}

type Row = [name: string, glyph: string, up: string, rev: string, upright: string, reversed: string, love: string, career: string, yn: YesNo];

const MAJOR: Row[] = [
  ["The Fool", "✦", "beginnings, trust, spontaneity", "recklessness, hesitation, naivety", "A leap into the unknown. The Fool invites you to begin with an open heart, trusting the road even before you can see it.", "You may be rushing in without a plan, or holding back from a jump you know you need to make.", "A fresh, light-hearted start in love; for couples, a new adventure together.", "A new job, venture or direction. Say yes to learning as you go.", "yes"],
  ["The Magician", "∞", "skill, willpower, manifestation", "manipulation, untapped talent, scattered focus", "Everything you need is already in your hands. Focus your will and turn ideas into action.", "Talent is going unused, or someone is using clever words to mislead.", "Confident attraction and clear intentions; say what you want.", "Strong period to launch, pitch or show your skills.", "yes"],
  ["The High Priestess", "☾", "intuition, mystery, inner knowing", "secrets, disconnection from intuition, surface noise", "Be still and listen. The answer is already within you, beneath the noise.", "You are ignoring your inner voice, or something is being kept hidden.", "Unspoken feelings and slow-building mystery; trust what you sense.", "Gather information quietly before acting.", "maybe"],
  ["The Empress", "❀", "abundance, nurture, creativity", "dependence, creative block, neglecting self-care", "Growth, comfort and creative abundance. Nurture what you want to flourish, including yourself.", "You may be giving too much, or neglecting your own needs and creativity.", "Warm, sensual and caring love; possibly news of family growth.", "Creative projects bear fruit; a nurturing work environment.", "yes"],
  ["The Emperor", "♜", "structure, authority, stability", "rigidity, control, lack of discipline", "Order, leadership and firm foundations. Build structure and take responsibility.", "Control has become rigid, or there is too little structure to hold things together.", "A stable, protective partner; be careful of power imbalances.", "Leadership, promotion and clear systems.", "yes"],
  ["The Hierophant", "⚷", "tradition, guidance, belonging", "rebellion, unconventional paths, rigid rules", "Learning from tradition, teachers and shared values. Seek wise guidance.", "You are questioning the rules, or stuck in conventions that no longer fit.", "Commitment, marriage or relationships rooted in shared values.", "Mentorship, formal study and established institutions.", "yes"],
  ["The Lovers", "♡", "love, union, aligned choices", "imbalance, misalignment, difficult choice", "Deep connection and choices made from your values. Choose with your whole heart.", "Values are out of sync, or a choice is being avoided.", "A powerful romantic bond and soulmate energy.", "A partnership or decision that aligns with who you are.", "yes"],
  ["The Chariot", "➶", "determination, victory, direction", "loss of control, scattered energy, obstacles", "Victory through focus and will. Hold the reins and move forward.", "You are pulled in different directions or forcing things that need patience.", "Moving forward together; overcoming obstacles as a team.", "Ambition pays off; travel or a decisive push.", "yes"],
  ["Strength", "♌", "courage, compassion, inner strength", "self-doubt, frustration, raw emotion", "Quiet courage and gentle power. Tame challenges with patience and kindness.", "Self-doubt or frustration is getting the better of you.", "Patience and compassion deepen love.", "Calm confidence wins; handle pressure gracefully.", "yes"],
  ["The Hermit", "☼", "reflection, solitude, inner guidance", "isolation, loneliness, withdrawal", "Step back to find your own light. Solitude brings clarity.", "Withdrawal has turned into isolation; reach out.", "Time alone to understand what you truly want.", "Seek expertise or take time to rethink your direction.", "maybe"],
  ["Wheel of Fortune", "☸", "cycles, change, turning points", "resistance to change, bad timing, setbacks", "The wheel turns. Change is coming; meet it with openness.", "Resisting change or a temporary downturn; this too will pass.", "Fated meetings or a new chapter in love.", "Unexpected opportunity; adapt quickly.", "yes"],
  ["Justice", "⚖", "fairness, truth, cause and effect", "unfairness, dishonesty, avoidance", "Truth and fairness prevail. Your choices have consequences; act with integrity.", "Something is unbalanced or someone is avoiding accountability.", "Honesty and fairness are needed for balance.", "Legal matters, contracts and fair outcomes.", "maybe"],
  ["The Hanged Man", "⧖", "pause, surrender, new perspective", "stalling, resistance, indecision", "Pause and see things from a new angle. Letting go brings insight.", "You are stuck, delaying a decision or resisting a needed pause.", "A relationship on hold; look at it differently.", "Delays that bring perspective; don't force it.", "maybe"],
  ["Death", "✝", "endings, transformation, transition", "resistance to endings, stagnation, fear of change", "An ending that clears the way for something new. Transformation, not literal death.", "Holding on to what is already over keeps you stuck.", "A relationship transforms or makes way for something truer.", "One chapter ends so another can begin.", "no"],
  ["Temperance", "⚗", "balance, patience, moderation", "imbalance, excess, impatience", "Blend, balance and patience. The middle path brings healing.", "Life is out of balance; slow down and recalibrate.", "Harmony and steady healing between partners.", "Cooperation and patience pay off.", "yes"],
  ["The Devil", "♄", "attachment, temptation, shadow", "release, breaking free, awareness", "Look honestly at what binds you: habits, fears or attachments.", "You are breaking free from something that held you back.", "Intense attraction; beware unhealthy patterns.", "Feeling trapped by money or work; name it to change it.", "no"],
  ["The Tower", "⚡", "upheaval, revelation, sudden change", "averting disaster, fear of change, delayed shake-up", "Sudden change shakes what was built on weak foundations. Truth comes out.", "A crisis is narrowly avoided, or necessary change is being delayed.", "A sudden revelation that changes everything.", "Unexpected disruption; rebuild on solid ground.", "no"],
  ["The Star", "★", "hope, healing, inspiration", "despair, disconnection, lost faith", "Hope and renewal after hardship. Healing is under way.", "You have lost faith; reconnect with what inspires you.", "Healing love and renewed hope.", "Inspired work and a hopeful outlook.", "yes"],
  ["The Moon", "☽", "illusion, intuition, uncertainty", "clarity returning, confusion lifting, fear released", "Not everything is as it seems. Trust your intuition through uncertainty.", "Confusion is lifting and the truth becomes clear.", "Uncertainty or hidden feelings; don't assume.", "Unclear information; check the facts.", "maybe"],
  ["The Sun", "☀", "joy, success, vitality", "temporary clouds, inner child, overconfidence", "Joy, warmth and success. Everything is illuminated.", "A temporary cloud over a bright period; keep perspective.", "Happiness, warmth and a love that feels easy.", "Success, recognition and positive energy.", "yes"],
  ["Judgement", "♫", "awakening, reckoning, calling", "self-doubt, ignoring the call, harsh self-judgement", "A wake-up call and a fresh start. Rise to your calling.", "Self-criticism or ignoring an inner calling holds you back.", "Second chances and honest reflection.", "A calling or big decision about your path.", "yes"],
  ["The World", "◯", "completion, wholeness, achievement", "incompletion, delays, missing closure", "A cycle completes. Celebrate how far you have come.", "Something is almost done; find the missing piece.", "Fulfilment and a relationship that feels whole.", "Achievement, completion and possibly travel abroad.", "yes"],
];

const SUIT_INFO: Record<Exclude<Suit, "major">, { name: string; theme: string }> = {
  wands: { name: "Wands", theme: "passion, energy and action" },
  cups: { name: "Cups", theme: "emotions, love and relationships" },
  swords: { name: "Swords", theme: "thoughts, truth and conflict" },
  pentacles: { name: "Pentacles", theme: "money, work and the material world" },
};

const RANKS = ["Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Page", "Knight", "Queen", "King"];

type MinorRow = [up: string, rev: string, upright: string, reversed: string, love: string, career: string, yn: YesNo];

const MINORS: Record<Exclude<Suit, "major">, MinorRow[]> = {
  wands: [
    ["inspiration, new energy, potential", "delays, lack of motivation", "A spark of inspiration or a bold new idea. Act while the energy is high.", "Motivation is low or a launch is delayed.", "A new spark of passion.", "An exciting new project or opportunity.", "yes"],
    ["planning, decisions, future vision", "fear of the unknown, poor planning", "You hold the world in your hands; plan your next big move.", "Fear of leaving the familiar keeps you stuck.", "Deciding where a relationship is going.", "Long-term planning and choosing a direction.", "maybe"],
    ["expansion, foresight, progress", "obstacles, delays, limited vision", "Your efforts are expanding; look ahead to new horizons.", "Plans are delayed; review and adjust.", "Growth and looking ahead together.", "Expansion, trade or work abroad.", "yes"],
    ["celebration, home, harmony", "transition, lack of support", "Celebration and a joyful milestone at home.", "Tension at home or a celebration postponed.", "Commitment, a wedding or moving in.", "A project milestone worth celebrating.", "yes"],
    ["competition, conflict, rivalry", "avoiding conflict, inner tension", "Clashing ideas and healthy competition.", "Conflict is being avoided or turned inward.", "Minor squabbles; keep them playful.", "A competitive environment; stand your ground.", "no"],
    ["victory, recognition, confidence", "ego, fall from grace, self-doubt", "Public success and recognition for your efforts.", "Doubt or ego gets in the way of success.", "Pride in your partner; being seen together.", "Promotion or public praise.", "yes"],
    ["defence, perseverance, standing firm", "giving up, overwhelm", "Stand your ground; you have the advantage.", "You feel overwhelmed and tempted to give up.", "Defending your relationship or your boundaries.", "Holding your position against competition.", "yes"],
    ["speed, movement, swift action", "delays, frustration, slowing down", "Things move quickly; news and progress arrive fast.", "Delays and frustration; wait for momentum.", "A fast-moving romance or messages flying.", "Rapid progress and travel.", "yes"],
    ["resilience, persistence, last stand", "exhaustion, paranoia, giving up", "You are nearly there; keep going.", "Exhaustion is setting in; rest before the final push.", "Guarded after past hurts; trust slowly.", "Persist; the finish line is close.", "maybe"],
    ["burden, responsibility, hard work", "release, delegating, burnout", "Carrying too much; success has come with heavy responsibility.", "Time to put some burdens down.", "One partner carrying the weight.", "Overwork; delegate.", "no"],
    ["curiosity, enthusiasm, free spirit", "impatience, creative block", "An enthusiastic message or a new adventure calls.", "Ideas without follow-through.", "Flirty, exciting new interest.", "Exploring a new field with enthusiasm.", "yes"],
    ["action, adventure, impulsiveness", "haste, scattered energy, delays", "Bold, passionate action. Charge ahead.", "Rushing in leads to scattered results.", "Passionate but possibly fleeting romance.", "Bold moves; travel for work.", "yes"],
    ["confidence, warmth, determination", "jealousy, insecurity, demanding", "Confident, warm and magnetic energy.", "Insecurity or jealousy flares.", "A confident, attractive partner.", "Leading with charisma.", "yes"],
    ["vision, leadership, entrepreneurship", "impulsiveness, overbearing", "A visionary leader who inspires others.", "Leadership has become domineering.", "A passionate, loyal partner.", "Entrepreneurship and big-picture leadership.", "yes"],
  ],
  cups: [
    ["new feelings, love, compassion", "blocked emotions, emptiness", "An overflowing heart: new love, joy or emotional renewal.", "Emotions are blocked or kept inside.", "New love or deepening affection.", "Fulfilling, heart-led work.", "yes"],
    ["partnership, unity, attraction", "imbalance, broken communication", "A meaningful connection between equals.", "Disharmony or a relationship out of balance.", "A soulmate connection or engagement.", "A rewarding partnership.", "yes"],
    ["friendship, celebration, community", "overindulgence, gossip, isolation", "Celebration with friends and community.", "Too much partying or a falling out among friends.", "Fun dating or celebrating together.", "Team success and good collaboration.", "yes"],
    ["contemplation, apathy, re-evaluation", "renewed motivation, seizing opportunity", "Feeling uninspired while an offer goes unnoticed.", "You are ready to engage again.", "Boredom; notice what is being offered.", "Missed opportunities; look up.", "maybe"],
    ["loss, grief, regret", "acceptance, moving on, forgiveness", "Mourning what was lost while two cups still stand.", "Healing and acceptance begin.", "Disappointment; focus on what remains.", "A setback that teaches.", "no"],
    ["nostalgia, innocence, memories", "stuck in the past, moving forward", "Sweet memories and simple joys.", "Living in the past holds you back.", "An old flame or childhood sweetheart.", "Returning to a past project.", "yes"],
    ["choices, fantasy, illusion", "clarity, decisiveness", "Many options, some of them illusions.", "The fog clears and you see what is real.", "Too many options or idealising someone.", "Choose realistic goals.", "maybe"],
    ["walking away, seeking more", "fear of change, staying too long", "Leaving behind what no longer fulfils you.", "Hesitating to leave something that is over.", "Walking away to find deeper meaning.", "Leaving a job for something more meaningful.", "no"],
    ["contentment, wishes fulfilled", "dissatisfaction, materialism", "The wish card: satisfaction and gratitude.", "Something still feels missing.", "Emotional fulfilment.", "Goals achieved; enjoy it.", "yes"],
    ["harmony, family, happiness", "disconnection, broken home", "Lasting happiness and family harmony.", "Discord at home; reconnect.", "Long-term happiness and family.", "Work-life balance achieved.", "yes"],
    ["creative opportunity, intuitive messages", "emotional immaturity, creative block", "A sweet message or creative idea arrives.", "Moodiness or creative block.", "A sweet new admirer.", "Creative beginnings.", "yes"],
    ["romance, charm, following the heart", "moodiness, unrealistic dreams", "The romantic who follows the heart.", "Moody or unrealistic about love.", "A romantic proposal or offer.", "Creative, heart-led opportunities.", "yes"],
    ["compassion, calm, intuition", "emotional insecurity, codependence", "Emotional wisdom and deep compassion.", "Absorbing others' emotions too much.", "A caring, intuitive partner.", "Counselling, care or creative roles.", "yes"],
    ["emotional balance, diplomacy, generosity", "manipulation, moodiness", "Calm mastery of emotions.", "Emotions are suppressed or used to control.", "A mature, supportive partner.", "Leading with emotional intelligence.", "yes"],
  ],
  swords: [
    ["clarity, breakthrough, truth", "confusion, chaos, miscommunication", "A breakthrough of clarity and truth.", "Confusion clouds judgement.", "Honest conversations clear the air.", "A sharp new idea or decision.", "yes"],
    ["difficult choices, stalemate", "indecision, information overload", "A stalemate; you cannot avoid choosing forever.", "Overwhelm and indecision.", "Avoiding a decision about the relationship.", "A tough choice at work.", "maybe"],
    ["heartbreak, grief, painful truth", "recovery, forgiveness, release", "Painful truth or heartbreak that must be felt.", "Healing and releasing pain.", "Heartbreak; allow yourself to grieve.", "Disappointment; learn and move on.", "no"],
    ["rest, recovery, contemplation", "restlessness, burnout", "Rest and recover before the next battle.", "Burnout from refusing to rest.", "Time apart to heal.", "Take a break to recharge.", "maybe"],
    ["conflict, defeat, winning at a cost", "reconciliation, making amends", "A hollow victory or conflict with a cost.", "Making peace after conflict.", "Arguments; is winning worth it?", "Workplace conflict; choose battles.", "no"],
    ["transition, moving on, calmer waters", "unfinished business, resistance", "Leaving troubled waters for calmer shores.", "Struggling to move on.", "Moving past difficulties together.", "A transition to a better situation.", "yes"],
    ["strategy, deception, stealth", "confession, conscience", "Strategy, or someone not being fully honest.", "The truth comes out.", "Watch for secrets.", "Think strategically; guard ideas.", "no"],
    ["restriction, feeling trapped", "self-acceptance, release", "Feeling trapped by your own thinking.", "You see the way out.", "Feeling stuck; the bonds are looser than they seem.", "Limiting beliefs about your work.", "no"],
    ["anxiety, worry, sleepless nights", "hope, reaching out, recovery", "Worries loom largest at 3 a.m.", "Anxiety eases; reach out.", "Overthinking the relationship.", "Stress; talk it through.", "no"],
    ["painful ending, rock bottom", "recovery, regeneration", "An ending that cannot get worse; dawn follows.", "Slow recovery begins.", "A definitive ending.", "A painful end that clears the way.", "no"],
    ["curiosity, new ideas, vigilance", "gossip, scattered thinking", "Curious, alert and eager to learn.", "Gossip or all talk.", "Communication-led dating.", "Learning and fresh ideas.", "maybe"],
    ["ambition, action, fast thinking", "rashness, aggression", "Charging ahead with sharp focus.", "Recklessness or harsh words.", "A fast, intense connection.", "Driven pursuit of goals.", "yes"],
    ["clear boundaries, independence, honesty", "coldness, bitterness", "Clear-headed, honest and independent.", "Coldness or harsh criticism.", "Honest, mature love.", "Clear communication and fair judgement.", "maybe"],
    ["authority, truth, intellect", "abuse of power, manipulation", "Intellectual authority and fair judgement.", "Power used coldly or unfairly.", "A logical, principled partner.", "Leadership through clear thinking.", "yes"],
  ],
  pentacles: [
    ["opportunity, prosperity, new venture", "missed chance, poor planning", "A new financial or practical opportunity.", "A missed opportunity or poor planning.", "A grounded, promising start.", "A new job offer or venture.", "yes"],
    ["balance, adaptability, priorities", "overwhelm, disorganisation", "Juggling priorities with flexibility.", "Overwhelmed by too much at once.", "Balancing love and life.", "Managing many tasks.", "maybe"],
    ["teamwork, skill, collaboration", "lack of teamwork, mediocrity", "Skilled collaboration builds something solid.", "Poor teamwork or low standards.", "Building something together.", "Recognition for craft.", "yes"],
    ["security, saving, control", "greed, letting go, overspending", "Holding on tight to security.", "Hoarding or overspending.", "Possessiveness or stability.", "Saving and protecting resources.", "maybe"],
    ["hardship, loss, isolation", "recovery, help arrives", "Hard times; help is closer than you think.", "Recovery from hardship.", "Feeling left out in the cold.", "Financial worry; ask for support.", "no"],
    ["generosity, giving, receiving", "debt, one-sided giving", "Generosity flowing in both directions.", "Strings attached or uneven giving.", "Balanced give and take.", "A raise, bonus or help from others.", "yes"],
    ["patience, long-term view, investment", "impatience, poor returns", "Patient work; the harvest is coming.", "Frustration with slow results.", "A slow-growing relationship.", "Long-term investment pays.", "maybe"],
    ["skill, diligence, mastery", "perfectionism, lack of focus", "Dedication to mastering your craft.", "Perfectionism or lack of focus.", "Working on the relationship.", "Apprenticeship and skill-building.", "yes"],
    ["independence, luxury, self-sufficiency", "overwork, financial dependence", "Enjoying the rewards of your work.", "Overwork or financial setbacks.", "Self-love and independence.", "Financial independence.", "yes"],
    ["wealth, legacy, family", "family disputes, instability", "Lasting wealth and family legacy.", "Family or financial instability.", "Long-term commitment and family.", "Wealth that lasts.", "yes"],
    ["ambition, study, manifestation", "procrastination, lack of progress", "A studious beginning with real potential.", "Procrastination or unrealistic goals.", "Steady, sincere interest.", "Study and new skills.", "yes"],
    ["reliability, hard work, routine", "boredom, stagnation", "Slow, steady and dependable progress.", "Stuck in routine.", "A reliable partner.", "Diligent, methodical work.", "yes"],
    ["nurturing, practicality, comfort", "self-care neglect, work-home imbalance", "Practical care and a comfortable home.", "Neglecting yourself while caring for others.", "A nurturing, grounded partner.", "Running things capably.", "yes"],
    ["abundance, security, leadership", "greed, stubbornness", "Material success and steady leadership.", "Materialism or stubbornness.", "A generous, stable partner.", "Business success and security.", "yes"],
  ],
};

const slugify = (s: string) => s.toLowerCase().replace(/^the /, "the-").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const DECK: TarotCard[] = [
  ...MAJOR.map(([name, glyph, up, rev, upright, reversed, love, career, yn], i): TarotCard => ({ id: i, slug: slugify(name), name, suit: "major", rank: i, glyph, up: up.split(", "), rev: rev.split(", "), upright, reversed, love, career, yesNo: yn })),
  ...(Object.keys(MINORS) as Array<Exclude<Suit, "major">>).flatMap((suit, si) =>
    MINORS[suit].map(([up, rev, upright, reversed, love, career, yn], r): TarotCard => {
      const name = `${RANKS[r]} of ${SUIT_INFO[suit].name}`;
      return { id: 22 + si * 14 + r, slug: slugify(name), name, suit, rank: r + 1, glyph: "", up: up.split(", "), rev: rev.split(", "), upright, reversed, love, career, yesNo: yn };
    }),
  ),
];

export { SUIT_INFO };
export const cardBySlug = (slug: string) => DECK.find((c) => c.slug === slug);
export const ROMAN = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
export const rankLabel = (c: TarotCard) => (c.suit === "major" ? ROMAN[c.rank]! : c.rank === 1 ? "A" : c.rank <= 10 ? String(c.rank) : ["P", "Kn", "Q", "K"][c.rank - 11]!);

export interface Spread {
  id: string;
  name: string;
  positions: string[];
  blurb: string;
}

export const SPREADS: Spread[] = [
  { id: "one", name: "One card", positions: ["Your message"], blurb: "A single card for a quick answer or daily focus." },
  { id: "three", name: "Past · Present · Future", positions: ["Past", "Present", "Future"], blurb: "The classic three-card spread for any situation." },
  { id: "love", name: "Love", positions: ["You", "Them", "The connection"], blurb: "How you and another person meet, and what is between you." },
  { id: "decision", name: "Decision", positions: ["Option A", "Option B", "What you need to know"], blurb: "Compare two paths and see the hidden factor." },
  { id: "career", name: "Career", positions: ["Where you are", "What blocks you", "Your next step"], blurb: "A practical read on work and direction." },
];

/** Small seeded generator (mulberry32) so a "card of the day" stays the same all day. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const hashString = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

export interface Drawn {
  card: TarotCard;
  reversed: boolean;
}

/** Shuffle with a random source and take `n` cards; about one in four comes up reversed. */
export function draw(n: number, rand: () => number = Math.random, allowReversed = true): Drawn[] {
  const idx = DECK.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [idx[i], idx[j]] = [idx[j]!, idx[i]!];
  }
  return idx.slice(0, n).map((i) => ({ card: DECK[i]!, reversed: allowReversed && rand() < 0.25 }));
}
