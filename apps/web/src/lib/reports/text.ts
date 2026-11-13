/**
 * Interpretation text for the paid reports. Original writing, based on
 * classical Parashari principles (house lords, karakas, dashas, gochara) and
 * phrased calmly: tendencies to understand, never fear-based predictions.
 */
import type { PlanetId } from "@naksha/engine";

export const PLANET_NAME: Record<PlanetId, string> = { sun: "Sun", moon: "Moon", mars: "Mars", mercury: "Mercury", jupiter: "Jupiter", venus: "Venus", saturn: "Saturn", rahu: "Rahu", ketu: "Ketu" };
export const PLANET_HI: Record<PlanetId, string> = { sun: "Surya", moon: "Chandra", mars: "Mangal", mercury: "Budh", jupiter: "Guru", venus: "Shukra", saturn: "Shani", rahu: "Rahu", ketu: "Ketu" };
export const ORD = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"];
export const HOUSE_AREA = [
  "self, body and direction", "wealth, family and speech", "effort, courage and siblings", "home, mother and inner peace",
  "children, intelligence and romance", "work routines, health and competition", "marriage and partnerships", "transformation, longevity and shared resources",
  "fortune, dharma and teachers", "career and public standing", "gains, friends and ambitions", "expenses, foreign lands and rest",
];

/* ------------------------------------------------------------------ */
/* Marriage                                                              */
/* ------------------------------------------------------------------ */

/** What the 7th sign seeks in a partner. */
export const SEVENTH_SIGN: string[] = [
  "Aries on the 7th: you are drawn to a lively, direct and independent partner. The relationship works best with honesty, shared activity and room for both of you to lead at times.",
  "Taurus on the 7th: you seek a steady, loyal and affectionate partner who values comfort, family and financial security. Relationships deepen slowly and last.",
  "Gemini on the 7th: you want a partner who is also a friend: witty, curious and communicative. Conversation keeps the bond alive.",
  "Cancer on the 7th: you look for a caring, home-loving and emotionally available partner. Family closeness matters a great deal in your marriage.",
  "Leo on the 7th: you are drawn to a confident, warm and generous partner with presence. Mutual respect and appreciation are essential.",
  "Virgo on the 7th: you value a practical, thoughtful and dependable partner. Small daily acts of care mean more to you than grand gestures.",
  "Libra on the 7th: the natural sign of partnership. You seek harmony, fairness and refinement, and you thrive in a balanced, affectionate bond.",
  "Scorpio on the 7th: you want depth, loyalty and emotional honesty. Relationships are intense and transforming; trust is everything.",
  "Sagittarius on the 7th: you are drawn to an optimistic, principled and adventurous partner, often someone who broadens your world or shares your beliefs.",
  "Capricorn on the 7th: you seek a mature, responsible and ambitious partner. The relationship grows stronger with time and shared goals.",
  "Aquarius on the 7th: you want a partner who respects your individuality, someone original, friendly and open-minded. Friendship is the foundation.",
  "Pisces on the 7th: you long for a gentle, compassionate and spiritual connection. Kindness and imagination nourish your marriage.",
];

/** A planet sitting in the 7th house. */
export const IN_SEVENTH: Record<PlanetId, string> = {
  sun: "The Sun in the 7th brings a partner with a strong personality or status. Ego clashes are possible; mutual respect and shared purpose keep the bond strong.",
  moon: "The Moon in the 7th makes partnership emotionally central. You seek a caring, responsive partner and feel deeply through relationships.",
  mars: "Mars in the 7th brings passion and energy to partnership, and sometimes impatience. Channel the energy into shared goals; this placement is one of the Mangal dosha positions.",
  mercury: "Mercury in the 7th favours a youthful, intelligent and communicative partner. Talking things through is the strength of your marriage.",
  jupiter: "Jupiter in the 7th is traditionally a blessing: a wise, generous or well-educated partner and growth through marriage.",
  venus: "Venus in the 7th, its natural house, gives charm, affection and an attractive, artistic partner. Avoid complacency and keep romance alive.",
  saturn: "Saturn in the 7th often brings marriage a little later or to a mature, serious partner. The bond becomes very stable with patience and commitment.",
  rahu: "Rahu in the 7th draws you to an unconventional partner, perhaps from a different background, culture or place. Clear communication avoids misunderstandings.",
  ketu: "Ketu in the 7th can make you detached or idealistic about partnership. A spiritual or unusual bond suits you; express your needs openly.",
};

/** The 7th lord placed in each house. */
export const LORD7_IN: string[] = [
  "The 7th lord in your 1st house: partnership shapes your identity, and you may meet your partner through your own initiative. A partner who supports your personal goals suits you.",
  "The 7th lord in the 2nd house: marriage connects closely with family and finances. Your partner may add to family wealth or come through family links.",
  "The 7th lord in the 3rd house: you may meet a partner through siblings, neighbours, short travels or communication. Shared interests and conversations matter.",
  "The 7th lord in the 4th house: a home-centred marriage, a partner close to your family or mother, and comfort in domestic life.",
  "The 7th lord in the 5th house: a strong romantic signature; a love-based marriage or a partner met through creative or educational interests.",
  "The 7th lord in the 6th house: partnership may involve work, service or practical challenges. Clear agreements and patience keep harmony; a partner met through work is possible.",
  "The 7th lord in its own 7th house: a strong, self-supporting 7th house. Partnership is a major life theme and usually stable.",
  "The 7th lord in the 8th house: a deep, transformative marriage, sometimes with joint finances or in-laws playing a large role. Trust and transparency are key.",
  "The 7th lord in the 9th house: a fortunate placement; a principled or well-travelled partner, or one from a different region, and blessings through marriage.",
  "The 7th lord in the 10th house: you may meet your partner through work, or your partner supports your career. Marriage raises your public standing.",
  "The 7th lord in the 11th house: marriage brings gains and friendship; a partner met through friends or social circles.",
  "The 7th lord in the 12th house: a partner from far away or abroad, or a marriage linked to travel or a quieter, private life. Shared spiritual values help.",
];

/** Darakaraka (spouse significator in Jaimini astrology). */
export const DARAKARAKA: Record<PlanetId, string> = {
  sun: "Sun as Darakaraka: a dignified, confident partner with leadership qualities.",
  moon: "Moon as Darakaraka: a caring, sensitive and family-oriented partner.",
  mars: "Mars as Darakaraka: an energetic, brave and direct partner.",
  mercury: "Mercury as Darakaraka: a youthful, clever and communicative partner.",
  jupiter: "Jupiter as Darakaraka: a wise, ethical and generous partner.",
  venus: "Venus as Darakaraka: a charming, artistic and affectionate partner.",
  saturn: "Saturn as Darakaraka: a mature, hard-working and loyal partner, sometimes older.",
  rahu: "Rahu as Darakaraka: an unconventional partner from a different background.",
  ketu: "Ketu as Darakaraka: a spiritual, independent partner.",
};

/* ------------------------------------------------------------------ */
/* Career                                                                */
/* ------------------------------------------------------------------ */

export const CAREER_FIELDS: Record<PlanetId, string[]> = {
  sun: ["Government and administration", "Leadership and management", "Medicine", "Politics and public service"],
  moon: ["Hospitality and food", "Healthcare and nursing", "Public-facing roles", "Psychology and care"],
  mars: ["Engineering", "Defence, police and security", "Sports", "Surgery", "Real estate and construction"],
  mercury: ["Business and trade", "Writing, media and communication", "Accounting and finance", "Technology and IT", "Teaching languages"],
  jupiter: ["Teaching and academia", "Law", "Finance and banking", "Consulting and advisory", "Religion and counselling"],
  venus: ["Arts, design and fashion", "Entertainment and media", "Luxury and beauty", "Hospitality", "Diplomacy"],
  saturn: ["Manufacturing and industry", "Mining, oil and infrastructure", "Law and judiciary", "Research", "Large organisations and labour"],
  rahu: ["Technology and AI", "Foreign trade and multinationals", "Aviation", "Media and advertising", "Research into the new"],
  ketu: ["Research and analysis", "Spirituality and healing", "Coding and specialised technical work", "Alternative medicine"],
};

export const SIGN_CAREER: string[] = [
  "Aries on the 10th: a pioneering career; you do best when you can lead, start things and move fast.",
  "Taurus on the 10th: a steady career built on skill and reliability; finance, design and stable institutions suit you.",
  "Gemini on the 10th: a varied career centred on communication, trade, media or technology; multiple roles are common.",
  "Cancer on the 10th: a caring, public-facing career; hospitality, education, healthcare or family businesses suit you.",
  "Leo on the 10th: a visible career with authority; management, government, creative leadership and roles in the spotlight.",
  "Virgo on the 10th: a precise, service-minded career; analysis, healthcare, accounting, editing and quality work suit you.",
  "Libra on the 10th: a career built on people and balance; law, design, consulting, diplomacy and partnerships.",
  "Scorpio on the 10th: a deep, research-driven career; investigation, medicine, finance, psychology and crisis roles.",
  "Sagittarius on the 10th: a career of knowledge and vision; teaching, law, publishing, travel and advisory work.",
  "Capricorn on the 10th: an ambitious, structured career; administration, engineering, large organisations and long-term growth.",
  "Aquarius on the 10th: an innovative career; technology, science, social causes and networks.",
  "Pisces on the 10th: a compassionate, creative career; healing, arts, spirituality, research or work abroad.",
];

export const IN_TENTH: Record<PlanetId, string> = {
  sun: "The Sun in the 10th is a classic signature of authority and recognition: leadership, government or a visible role.",
  moon: "The Moon in the 10th gives public appeal and changeable career phases; work with people suits you.",
  mars: "Mars in the 10th is strong for drive and achievement: engineering, defence, sport or entrepreneurship.",
  mercury: "Mercury in the 10th favours business, communication, technology and intellectual work.",
  jupiter: "Jupiter in the 10th brings respect, ethics and growth: teaching, law, finance or advisory roles.",
  venus: "Venus in the 10th favours creative, beautiful or people-centred work and a pleasant work environment.",
  saturn: "Saturn in the 10th, strong here, builds slow but lasting success through discipline and responsibility.",
  rahu: "Rahu in the 10th drives strong ambition, often in technology, foreign companies or unconventional fields.",
  ketu: "Ketu in the 10th can bring detachment from titles; specialised, research or spiritual work satisfies you.",
};

export const LORD10_IN: string[] = [
  "The 10th lord in the 1st house: self-made career success; your personality is your brand.",
  "The 10th lord in the 2nd house: career linked to finance, family business, food or speech; earnings grow steadily.",
  "The 10th lord in the 3rd house: success through communication, media, sales, writing or your own initiative.",
  "The 10th lord in the 4th house: work from home, property, education, vehicles or agriculture; career supports a good home.",
  "The 10th lord in the 5th house: creative, advisory, speculative or teaching careers; intelligence drives success.",
  "The 10th lord in the 6th house: service, healthcare, law, competition and problem-solving roles; success through hard work.",
  "The 10th lord in the 7th house: partnerships, business, trade, consulting or work abroad; dealing with the public.",
  "The 10th lord in the 8th house: research, investigation, insurance, occult sciences or behind-the-scenes roles; careers with transformation.",
  "The 10th lord in the 9th house: fortunate career; teaching, law, travel, religion or advisory roles, and support from mentors.",
  "The 10th lord in its own 10th house: a strong career house; clear ambition and recognition.",
  "The 10th lord in the 11th house: gains and networks; career brings income and influential connections.",
  "The 10th lord in the 12th house: work abroad, in foreign companies, hospitals, research, or behind the scenes.",
];

/* ------------------------------------------------------------------ */
/* Dashas and the year ahead                                             */
/* ------------------------------------------------------------------ */

export const DASHA_THEME: Record<PlanetId, string> = {
  sun: "authority, recognition, health and relations with father and seniors",
  moon: "emotions, home, mother, travel and public dealings",
  mars: "energy, property, courage, competition and decisive action",
  mercury: "learning, business, communication, travel and skills",
  jupiter: "growth, wisdom, children, teachers, prosperity and faith",
  venus: "relationships, comfort, creativity, vehicles and pleasures",
  saturn: "discipline, responsibility, hard work and lasting results",
  rahu: "ambition, the new and the foreign, sudden changes and innovation",
  ketu: "detachment, spirituality, research and letting go",
};

/** Muntha in each house of the annual chart (Tajik). */
export const MUNTHA_HOUSE: string[] = [
  "Muntha in the 1st house of the year: a year about you; health, confidence and new personal beginnings are favoured.",
  "Muntha in the 2nd: focus on income, savings and family; speak gently and build financial security.",
  "Muntha in the 3rd: courage and initiative pay off; short travels, communication and siblings feature.",
  "Muntha in the 4th: home, property, vehicles and mother take attention; seek comfort and balance.",
  "Muntha in the 5th: creativity, children, study and romance are highlighted; good for learning.",
  "Muntha in the 6th: a working year; tackle health routines, debts and competition steadily.",
  "Muntha in the 7th: partnerships and marriage are central; agreements and the public matter.",
  "Muntha in the 8th: a year of transformation; avoid risks, look after health and finish old matters.",
  "Muntha in the 9th: a fortunate year for travel, higher learning, faith and blessings from elders.",
  "Muntha in the 10th: a career year; responsibility and recognition grow with effort.",
  "Muntha in the 11th: gains, friends and fulfilment of wishes are favoured.",
  "Muntha in the 12th: expenses, travel abroad or a quieter, reflective year; plan finances carefully.",
];

export const SATURN_PHASE: Record<string, string> = {
  rising: "the rising phase of Sade Sati (Saturn in the 12th from the Moon): expenses and changes; simplify and save",
  peak: "the peak of Sade Sati (Saturn over the Moon): responsibility and inner growth; steady effort brings results",
  setting: "the setting phase of Sade Sati (Saturn in the 2nd from the Moon): finances and family need care; the pressure eases",
  ashtama: "Ashtama Shani (Saturn in the 8th from the Moon): a period to avoid risks and look after health",
  kantaka: "Kantaka Shani (Saturn in the 4th from the Moon): home and peace of mind need attention",
};

/* ------------------------------------------------------------------ */
/* Baby names                                                            */
/* ------------------------------------------------------------------ */

export const NAKSHATRA_NATURE: string[] = [
  "Ashwini children are quick, energetic and healing in nature, with a pioneering spirit.",
  "Bharani children are determined, creative and strong-willed.",
  "Krittika children are sharp, brave and principled.",
  "Rohini children are gentle, artistic and charming.",
  "Mrigashira children are curious, kind and searching.",
  "Ardra children are intelligent, intense and transformative.",
  "Punarvasu children are optimistic, good-natured and resilient.",
  "Pushya children are nurturing, wise and dependable; Pushya is among the most auspicious stars.",
  "Ashlesha children are perceptive, wise and intuitive.",
  "Magha children are dignified, generous and connected to family traditions.",
  "Purva Phalguni children are warm, creative and joyful.",
  "Uttara Phalguni children are helpful, reliable and generous.",
  "Hasta children are skilful, clever and practical.",
  "Chitra children are artistic, stylish and inventive.",
  "Swati children are independent, balanced and adaptable.",
  "Vishakha children are focused, ambitious and determined.",
  "Anuradha children are loyal, friendly and devoted.",
  "Jyeshtha children are protective, capable and responsible.",
  "Mula children are deep-thinking, truthful and searching.",
  "Purva Ashadha children are confident, persuasive and invincible in spirit.",
  "Uttara Ashadha children are principled, patient and victorious.",
  "Shravana children are good listeners, learned and respectful.",
  "Dhanishta children are musical, generous and prosperous.",
  "Shatabhisha children are independent, healing and scientific.",
  "Purva Bhadrapada children are idealistic, passionate and spiritual.",
  "Uttara Bhadrapada children are calm, wise and compassionate.",
  "Revati children are gentle, caring and protective.",
];

export const GUIDANCE_MARRIAGE = [
  "Use this report to understand tendencies, not to fear any placement. Most 'difficult' factors simply describe what a relationship needs to thrive.",
  "Timing windows show periods when marriage themes are active; your own choices and circumstances decide the outcome.",
  "When comparing a prospective partner, look at the whole picture: values, communication and family fit matter more than any single score.",
  "Kundli Naksha never sells remedies. If your family follows devotional practices, treat them as personal faith, not as requirements.",
];
