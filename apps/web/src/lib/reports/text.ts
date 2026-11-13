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

/**
 * What each graha means for working life: the karakatva classical texts
 * give it, the conditions it works best under, and one fact about the
 * planet itself that explains why it is read that way. The last sentence
 * is the part readers remember, so it is drawn from the classical court
 * of the grahas or from the planet's own motion, never invented.
 */
export const CAREER_PROFILE: Record<PlanetId, string> = {
  sun: "Surya is the karaka of the soul, of authority and of the father, and the king of the classical court of grahas. Work ruled by him goes best where your own name is on the decision and you answer to nobody for long; it goes worst where credit is shared and diffuse. The Sun is one of only two grahas that never turn retrograde, which is why the texts read him as the fixed point the others move around.",
  moon: "Chandra is the karaka of the mind and of the public, the queen of the classical court. Work ruled by her needs people and rhythm: she does well in anything the public touches and badly in long isolation. The Moon crosses a sign in about two and a quarter days, faster than any other graha, which is why the classical texts read the mind as the quickest-changing thing in a chart.",
  mars: "Mangala is the karaka of courage, of land and of the brother, and the commander of the classical court. Work ruled by him needs a problem to attack and a result you can point at; routine without a target wastes him. Mars owns both the first sign of the zodiac and the eighth — the beginning of things and the depth of them — which is why surgeons and engineers are read from the same planet.",
  mercury: "Budha is the karaka of speech, calculation and trade, the prince of the classical court. Work ruled by him should change often and reward quickness; repetition bores him into carelessness. Budha is the one graha the texts call neutral by nature: he takes on the character of whoever he sits with, which is why the same Mercury can make a merchant, a mathematician or a comedian.",
  jupiter: "Guru is the karaka of wisdom, of wealth and of the teacher, and the counsellor of the classical court. Work ruled by him pays for judgement rather than for hours, which is why advisers, teachers and lawyers are read from him. Jupiter's aspect reaches the 5th, 7th and 9th houses from wherever he sits — the widest reach of any graha — and that reach is why his influence is read as protection.",
  venus: "Shukra is the karaka of pleasure, of art and of the partner, the minister of the classical court. Work ruled by him has to be beautiful, or comfortable, or it will not be done well; he is also the planet of the deal, because taste and persuasion are the same skill to him. Shukra is the only graha who teaches the asuras rather than the devas, and the texts give him negotiation for exactly that reason.",
  saturn: "Shani is the karaka of labour, of service and of time, the servant of the classical court. Work ruled by him rewards whoever is still there in year ten: structure, patience and a trade learned properly. Saturn takes about two and a half years to cross a single sign, slower than any other graha, which is why his results are read as late in arriving and long in lasting.",
  rahu: "Rahu is the karaka of ambition and of everything foreign or unprecedented. Work ruled by him does best where there is no established way of doing it yet — a new technology, a new market, a country not your own. Rahu has no body of his own: the texts call him a chhaya graha, a shadow, and read him entirely through the sign and house he borrows, which is why his career shows up in whatever field is new at the time.",
  ketu: "Ketu is the karaka of detachment and of expertise won by letting other things go. Work ruled by him goes deep rather than wide: research, diagnosis, the one specialism nobody else has bothered to master. Ketu sits always exactly opposite Rahu and moves backwards through the zodiac with him, so the pair are read as one axis — and a strong Ketu more often means a quiet reputation among those who know than a public one.",
};

/** What a yoga classically promises, by the engine's id for it. */
export const YOGA_MEANING: Record<string, string> = {
  sunapha: "Wealth you make yourself, rather than wealth you are given.",
  anapha: "Standing, health and a name that travels ahead of you.",
  durudhara: "Both at once: earnings of your own and a good reputation.",
  kemadruma: "A mind that works alone. Classical texts list many cancellations for it, and most charts meet one.",
  gajakesari: "Judgement that others defer to, and help from people with influence.",
  budhaditya: "Intelligence that shows in how you speak and write.",
  "chandra-mangala": "Earnings through enterprise and nerve rather than through salary.",
  dhana: "The houses of money are linked to each other, which is the plainest wealth combination there is.",
  parivartana: "Two areas of life trading places, so each one feeds the other.",
  "raja-kendra-trikona": "A rise in standing: the lord of a pillar house joined to the lord of a house of fortune.",
  yogakaraka: "One planet ruling both a pillar house and a house of fortune, so its periods carry unusual weight.",
  viparita: "Gain through difficulty: the lords of the hard houses placed in each other's ground, which classical texts read as the reverse raja yoga.",
};

/**
 * What each koota actually measures, why tradition weighted it the way it
 * did, and one fact about the koota itself. Keyed by the engine's name.
 */
export const KOOTA_LORE: Record<string, string> = {
  Varna: "Compares the two Moon signs by element, grouped as four varnas, and asks whether each can respect how the other works. Classical texts give it a single point, the fewest of all eight, because they expected this to be the easiest difference to live with.",
  Vashya: "Mutual attraction and influence, from whether each Moon sign is counted as four-footed, human, watery or wild. It measures who draws whom. The grouping is older than the sign names themselves, which is why a few pairings look odd until you know the categories.",
  Tara: "Wellbeing and fortune, counted by stepping from one birth star to the other and then back the other way. The same nine-tara count is used to pick an auspicious day, so this is the one koota you meet outside matching as well as inside it.",
  Yoni: "Physical and instinctive compatibility, from the animal each nakshatra is given. Pairs are scored on whether those two animals are natural friends, indifferent or enemies — which makes Yoni the only koota that can fall to zero from enmity alone, however well the rest reads.",
  "Graha Maitri": "Mental affinity, from the friendship between the lords of the two Moon signs. Classical texts weight it above Yoni at five points to four, on the reasoning that agreement of mind outlasts attraction of body.",
  Gana: "Temperament, from each nakshatra's group: deva, manushya or rakshasa. It measures how each person handles a disagreement. Rakshasa does not mean malevolent — it means forthright and strong-willed, and two rakshasa nakshatras together score full marks.",
  Bhakoot: "Family welfare and shared prosperity, from the distance between the two Moon signs. At seven points it is the second heaviest koota, and the pairing it penalises most often is 5/9, which many families find harmonious in every other respect.",
  Nadi: "Constitution, from the nakshatra's nadi: adi, madhya or antya. It carries eight points, more than any other koota, and it is also the one classical texts cancel most readily. Both facts together tell you how seriously, and how carefully, tradition treated it.",
};

/**
 * The Vimshottari mahadashas: what the chapter is about, how long it runs,
 * and a fact about where it sits in the cycle. The nine add to 120 years.
 */
export const DASHA_LORE: Record<PlanetId, string> = {
  sun: "Six years, the shortest of the nine. A chapter about standing, recognition, health and dealings with your father and with seniors. The nine mahadashas add to exactly 120 years, the full span classical texts assume for a human life, and the Sun's is the smallest share of it.",
  moon: "Ten years. A chapter about the mind, home, the mother and anything the public touches. Which dasha you are born into is decided by your birth star's lord, so no two people enter the 120-year cycle at the same point.",
  mars: "Seven years. A chapter about energy, property, courage and decisions taken quickly. Mars and Ketu are given the same seven years, and classical texts read the pair as the two grahas that cut — one outwardly, one inwardly.",
  mercury: "Seventeen years. A chapter about learning, trade, communication and skill. Budha is neutral by nature and takes the character of whoever he sits with, so a Mercury dasha is read less from Mercury than from his company.",
  jupiter: "Sixteen years. A chapter about wisdom, wealth, teachers and children. Jupiter's dasha always follows Rahu's eighteen in the sequence, which classical texts read as relief arriving after a long stretch of striving.",
  venus: "Twenty years, the longest of the nine and a full sixth of the cycle. A chapter about comfort, relationship, art and the pleasant things. Because it is so long, most people live through only four or five mahadashas in all.",
  saturn: "Nineteen years, the second longest. A chapter about labour, service, structure and whatever has been put off. It follows Jupiter in the sequence, so a long generous period is often followed directly by a long demanding one.",
  rahu: "Eighteen years. A chapter about ambition, the foreign and the unprecedented. Rahu owns no sign of his own, so his dasha is read entirely through the house and sign he is sitting in — which is why no two Rahu periods look alike.",
  ketu: "Seven years. A chapter about detachment, expertise and letting go of what no longer fits. It is the shortest period after the Sun's, and classically the most inward: results tend to arrive as understanding rather than as events.",
};

/** The limbs of the panchang a muhurta is checked against, and why. */
export const MUHURTA_FACTOR: Record<string, string> = {
  tithi: "The lunar day: the Moon's distance from the Sun, counted in steps of twelve degrees, thirty to a lunar month. The fourth, ninth and fourteenth are the rikta or empty tithis, avoided for anything you want to last.",
  nakshatra: "The star the Moon occupies that day. Marriage has its own short list of favoured nakshatras, and a date is checked against that list before anything else about it is considered.",
  vara: "The weekday, each ruled by one of the seven grahas. It is the oldest of the five limbs and the only one that survives unchanged in the week the whole world now keeps.",
  yoga: "One of twenty-seven yogas, from the Sun's and the Moon's longitudes added together. Most are neutral; a few, such as Vyatipata and Vaidhriti, are set aside for auspicious work.",
  karana: "Half a tithi, so two to a lunar day. Eleven karanas rotate through the month, four of them fixed and appearing once each — which is the only part of the panchang that does not repeat on a simple cycle.",
  bala: "Tarabala and Chandrabala are counted separately for each person, from their own birth star and Moon sign. This is why a day can be excellent in the almanac and still be wrong for one of the two people marrying on it.",
};

/** The nakshatra's animal, for the Yoni koota and for the birth star page. */
export const YONI_LORE: Record<string, string> = {
  horse: "The horse: forward motion and stamina, restless when held still.",
  elephant: "The elephant: patient strength and long memory, slow to move and slower to forget.",
  sheep: "The sheep: gentleness and a liking for company, happiest within a group.",
  serpent: "The serpent: watchfulness and a long still patience before a quick decision.",
  dog: "The dog: loyalty and alertness, attached to its people and quick to defend them.",
  cat: "The cat: independence and timing, affectionate on its own terms.",
  rat: "The rat: resourcefulness and quickness, finding the way through rather than over.",
  cow: "The cow: steadiness and generosity, classically the gentlest of the yonis.",
  buffalo: "The buffalo: endurance and calm bulk, hard to hurry and hard to stop.",
  tiger: "The tiger: self-possession and a wide territory, uneasy under supervision.",
  deer: "The deer: sensitivity and speed, alert to atmosphere before anyone speaks.",
  monkey: "The monkey: curiosity and mischief, learning by trying rather than by being told.",
  mongoose: "The mongoose: nerve out of proportion to size, and no fear of what it should fear.",
  lion: "The lion: presence and authority, assuming the centre without asking for it.",
};

/**
 * What each section is, for a reader who does not know the vocabulary.
 * Plain words, no term used without being explained in the same breath,
 * and no claim the section itself does not make. Keyed by section id.
 */
export const SECTION_PLAIN: Record<string, string> = {
  glance: "The basics of your chart in one place: the sign that was rising when you were born, where the Moon was, and which planetary period you are running now. Everything later in this report is built on these four facts.",
  seventh: "A chart is divided into twelve parts called houses. The seventh is the one tradition reads for marriage and partnership, so what sits in it, and which planet rules it, is where any reading of your marriage begins.",
  venus: "Venus and Jupiter are the two planets tradition treats as the natural indicators of love and of blessing — in everyone's chart, not just yours. This section is about what your two are doing.",
  partner: "A traditional sketch of the kind of person your chart points towards. It describes temperament, not appearance, and it is a leaning rather than a description of someone real.",
  navamsa: "A second chart made by cutting each sign into nine parts. Tradition reads it specifically for marriage and for the second half of life, which is why it is looked at separately from your main chart.",
  mangal: "Mangal dosha, also called Manglik, is the single most worried-about thing in Indian matchmaking. This section says plainly whether your chart has it, whether the classical rules cancel it, and how much weight it actually deserves.",
  timing: "The years when the planetary periods in your chart line up with marriage. These are stretches when the subject tends to come up, not dates on which something has to happen.",
  love: "Whether your chart leans towards meeting someone on your own or being introduced through family. Both work. This is only about which tends to come more easily to you.",
  match: "Guna Milan is the points system most Indian families use to compare two charts, scored out of 36. This section gives your score, and then breaks it into the eight parts it is made of.",
  strengths: "The practical part of the report: what your chart supports, what it asks you to pay attention to, and what to do about each.",
  tenth: "Of the twelve houses in a chart, the tenth is the one read for work and public standing. What sits in it, and which planet rules it, shapes the kind of career that suits you.",
  planets: "How well placed each planet is in your chart, scored out of 100. Strength here means how comfortably a planet sits where it is — not whether it is good or bad for you.",
  fields: "The kinds of work your chart leans towards, strongest first. Read them as the shape of the work rather than as job titles; the same planet can point at a trade, a profession or a craft.",
  job: "Whether your chart leans towards working for someone or working for yourself. Most charts lean one way without ruling out the other, and the score shows how strong the lean is.",
  d10: "A second chart made by cutting each sign into ten parts. Tradition reads it specifically for career, which is why it is looked at apart from your main chart.",
  wealth: "The houses tradition reads for savings and for income, and any of the classical wealth combinations your chart happens to form.",
  timeline: "Your life divided into planetary periods, each one with its own character. The bars show roughly when each falls; the table under them gives the exact dates.",
  transits: "Where the slow-moving planets are travelling over the period covered, and which parts of your life they pass across on the way.",
  guidance: "What to actually do with everything above.",
  varshphal: "A chart cast for the exact moment the Sun returns to the position it held at your birth, which happens once a year near your birthday. Tradition reads it for that one year only.",
  dashas: "Which planetary periods you are running during this year, and what each of them is about.",
  sadesati: "Sade Sati is the seven and a half years Saturn spends crossing the three signs around your Moon. It has a fearsome reputation. This section says what is actually happening and when it ends.",
  months: "The year scored month by month across career, money, love and health, so you can see at a glance where the easier and the harder stretches fall.",
  mudda: "The year has its own smaller periods, dividing the twelve months between the nine planets. These are shorter than the periods in your main chart and only apply to this year.",
  planner: "The practical calendar: which months suit which kind of decision, and which to leave alone.",
  star: "The sky is divided into twenty-seven nakshatras, or birth stars. Yours is the one the Moon was sitting in at the moment of birth, and Indian naming tradition starts from it.",
  syllable: "Each birth star is divided into four quarters, and tradition gives every quarter a syllable. A name beginning with that syllable is considered to suit the child. This is the one for your baby.",
  top: "Our ten best names for this birth star, chosen on three things at once: the syllable tradition gives, the meaning of the name, and how its number sits with the birth date.",
  names: "The full list, with the meaning of each name and the number it works out to.",
  rashi: "Some families name a child by the Moon sign rather than by the birth star. If yours does, these are the letters to choose from.",
  numerology: "The numbers worked out from the birth date, using the Chaldean system most Indian numerologists use. They are a second opinion on a name, not the main one.",
  namkaran: "Namkaran is the naming ceremony. These are the dates in the months ahead that tradition considers auspicious for it.",
  couple: "Both charts side by side, with the details every date in this report is checked against.",
  calendar: "Every date in your window that works for both of you, laid out month by month so you can see where the clusters are.",
  avoid: "Stretches that tradition sets aside for weddings. These are seasonal or calendrical — they apply to everyone, not to you in particular.",
  compat: "How the two charts score against each other on the traditional 36-point system, and which parts of that score the points came from.",
  related: "The other ceremonies usually scheduled around a wedding, and when they fall.",
  checklist: "What to do with these dates, in the order to do it.",
  method: "How every number in this report was worked out, and what this kind of reading can and cannot tell you.",
};

/** Where two reports share a section id but not its subject. */
export const KIND_SECTION_PLAIN: Record<string, Record<string, string>> = {
  "wedding-muhurat": {
    top: "The best wedding dates in the window you gave, ranked. Each one has been checked against the almanac and against both of your charts.",
  },
};
