/**
 * Knowledge base for explanations. Content summarises widely taught Parashari
 * significations (karakatva). Status of every entry: "draft, pending review by
 * a qualified Jyotish reviewer" until the reviewer workflow signs it off.
 */
import type { PlanetId } from "@naksha/engine";
import type { Locale } from "../types";

type L = { en: string; hi: string };
export const pick = (l: L, locale: Locale) => (locale === "hi" ? l.hi : l.en);

export const PLANET_KB: Record<PlanetId, { signifies: L; simple: L; advanced: L }> = {
  sun: {
    signifies: { en: "self, vitality, father, authority, confidence", hi: "आत्मा, ऊर्जा, पिता, अधिकार, आत्मविश्वास" },
    simple: {
      en: "The Sun shows how you shine: your sense of self, confidence and relationship with authority.",
      hi: "सूर्य आत्मा का कारक है। आपका आत्मविश्वास, मान-सम्मान, पिता और अधिकार से जुड़ी बातें सूर्य से देखी जाती हैं।",
    },
    advanced: {
      en: "Surya is the atmakaraka by nature, karaka for the father and for the 9th and 10th houses. Exalted in Aries at 10°, debilitated in Libra, moolatrikona in Leo 0–20°.",
      hi: "सूर्य स्वभाव से आत्मकारक है, पिता तथा नवम और दशम भाव का कारक। मेष 10° पर उच्च, तुला में नीच, सिंह 0–20° मूलत्रिकोण।",
    },
  },
  moon: {
    signifies: { en: "mind, emotions, mother, comfort, nourishment", hi: "मन, भावनाएँ, माता, सुख, पोषण" },
    simple: {
      en: "The Moon is your mind and emotions: what comforts you, how you react and how you care for others.",
      hi: "चंद्रमा मन का कारक है। आपको किस बात से सुकून मिलता है, आप कैसे प्रतिक्रिया देते हैं और अपनों की कैसे परवाह करते हैं, यह सब चंद्रमा से देखा जाता है।",
    },
    advanced: {
      en: "Chandra is manas karaka and matrikaraka, karaka for the 4th house. Exalted in Taurus at 3°, debilitated in Scorpio. The Moon's sign and nakshatra drive the Vimshottari dasha and most matching factors.",
      hi: "चंद्र मनःकारक और मातृकारक है, चतुर्थ भाव का कारक। वृषभ 3° पर उच्च, वृश्चिक में नीच। चंद्र की राशि और नक्षत्र से विंशोत्तरी दशा और मिलान के अधिकांश कारक तय होते हैं।",
    },
  },
  mars: {
    signifies: { en: "energy, courage, siblings, property, drive", hi: "ऊर्जा, साहस, भाई-बहन, भूमि, उत्साह" },
    simple: {
      en: "Mars is your drive: courage, energy, competitiveness and how you take action.",
      hi: "मंगल साहस और ऊर्जा का ग्रह है। आपका जोश, प्रतिस्पर्धा की भावना और आगे बढ़कर कदम उठाने का ढंग मंगल से देखा जाता है।",
    },
    advanced: {
      en: "Mangala is karaka for younger siblings, land and the 3rd and 6th houses. Exalted in Capricorn at 28°, debilitated in Cancer. Aspects the 4th, 7th and 8th houses from itself.",
      hi: "मंगल छोटे भाई-बहन, भूमि तथा तृतीय और षष्ठ भाव का कारक है। मकर 28° पर उच्च, कर्क में नीच। अपने से चौथे, सातवें और आठवें भाव पर दृष्टि।",
    },
  },
  mercury: {
    signifies: { en: "intellect, speech, learning, trade, adaptability", hi: "बुद्धि, वाणी, शिक्षा, व्यापार, अनुकूलता" },
    simple: {
      en: "Mercury is how you think and communicate: learning, speech, writing, numbers and business sense.",
      hi: "बुध बुद्धि और वाणी का ग्रह है। सोचने-समझने का तरीका, बोलचाल, लेखन, हिसाब-किताब और व्यापारिक समझ बुध से देखी जाती है।",
    },
    advanced: {
      en: "Budha is karaka for speech, intelligence and commerce, and for the 4th and 10th houses in some lists. Exalted in Virgo at 15°, debilitated in Pisces. Its nature follows the planets it joins.",
      hi: "बुध वाणी, बुद्धि और वाणिज्य का कारक है। कन्या 15° पर उच्च, मीन में नीच। यह जिन ग्रहों के साथ होता है, उनका स्वभाव ले लेता है।",
    },
  },
  jupiter: {
    signifies: { en: "wisdom, teachers, children, fortune, dharma", hi: "ज्ञान, गुरु, संतान, भाग्य, धर्म" },
    simple: {
      en: "Jupiter is wisdom and growth: teachers, guidance, optimism, children and good fortune.",
      hi: "गुरु ज्ञान और विस्तार का ग्रह है। शिक्षा, गुरुजन, सही मार्गदर्शन, संतान और सौभाग्य गुरु से देखे जाते हैं।",
    },
    advanced: {
      en: "Guru is the great natural benefic, karaka for children, wealth and the 2nd, 5th, 9th, 10th and 11th houses. Exalted in Cancer at 5°, debilitated in Capricorn. Aspects the 5th, 7th and 9th from itself.",
      hi: "गुरु सबसे बड़ा नैसर्गिक शुभ ग्रह है, संतान, धन तथा द्वितीय, पंचम, नवम, दशम और एकादश भाव का कारक। कर्क 5° पर उच्च, मकर में नीच। अपने से पाँचवें, सातवें और नौवें भाव पर दृष्टि।",
    },
  },
  venus: {
    signifies: { en: "love, beauty, art, comfort, partnership", hi: "प्रेम, सौंदर्य, कला, सुख-सुविधा, साझेदारी" },
    simple: {
      en: "Venus is love and enjoyment: relationships, beauty, art, comfort and what you find pleasing.",
      hi: "शुक्र प्रेम और सुख का ग्रह है। संबंध, सौंदर्य, कला, सुख-सुविधा और जीवन के आनंद शुक्र से देखे जाते हैं।",
    },
    advanced: {
      en: "Shukra is karaka for marriage, vehicles and luxuries, and for the 7th house. Exalted in Pisces at 27°, debilitated in Virgo, moolatrikona in Libra 0–15°.",
      hi: "शुक्र विवाह, वाहन और विलासिता का तथा सप्तम भाव का कारक है। मीन 27° पर उच्च, कन्या में नीच, तुला 0–15° मूलत्रिकोण।",
    },
  },
  saturn: {
    signifies: { en: "discipline, time, effort, endurance, service", hi: "अनुशासन, समय, परिश्रम, धैर्य, सेवा" },
    simple: {
      en: "Saturn is time and discipline: hard work, patience, responsibility and the lessons that come slowly.",
      hi: "शनि समय और कर्म का ग्रह है। परिश्रम, धैर्य, ज़िम्मेदारी और वे सबक जो जीवन धीरे-धीरे सिखाता है, शनि से देखे जाते हैं।",
    },
    advanced: {
      en: "Shani is ayushkaraka (longevity) and karaka for the 6th, 8th, 10th and 12th houses. Exalted in Libra at 20°, debilitated in Aries. Aspects the 3rd, 7th and 10th from itself.",
      hi: "शनि आयुष्कारक है तथा षष्ठ, अष्टम, दशम और द्वादश भाव का कारक। तुला 20° पर उच्च, मेष में नीच। अपने से तीसरे, सातवें और दसवें भाव पर दृष्टि।",
    },
  },
  rahu: {
    signifies: { en: "ambition, the unfamiliar, foreign things, worldly desire", hi: "महत्वाकांक्षा, अपरिचित, विदेशी, सांसारिक इच्छा" },
    simple: {
      en: "Rahu is the Moon's north node, a calculated point rather than a body. It points to strong desires and the unfamiliar paths you are drawn to.",
      hi: "राहु चंद्रमा का उत्तरी पात है, कोई ग्रह-पिंड नहीं बल्कि गणना से निकला एक बिंदु। तीव्र इच्छाएँ, अनजानी राहें, विदेश और सांसारिक महत्वाकांक्षा राहु से देखी जाती हैं।",
    },
    advanced: {
      en: "Rahu (north lunar node) is always retrograde in mean motion. Schools differ on its exaltation sign and aspects; Kundli Naksha does not assign it ownership or special aspects. It is read through its sign lord and conjunctions.",
      hi: "राहु (चंद्रमा का उत्तरी पात) मध्यम गति में सदा वक्री रहता है। इसकी उच्च राशि और दृष्टि पर विद्वानों के मत भिन्न हैं, इसलिए यहाँ इसे किसी राशि का स्वामी या विशेष दृष्टि वाला नहीं माना गया। राहु का फल उसकी राशि के स्वामी और साथ बैठे ग्रहों से देखा जाता है।",
    },
  },
  ketu: {
    signifies: { en: "detachment, intuition, the past, spirituality", hi: "वैराग्य, अंतर्ज्ञान, अतीत, आध्यात्मिकता" },
    simple: {
      en: "Ketu is the Moon's south node, always opposite Rahu. It points to what comes naturally to you, and where you tend to let go.",
      hi: "केतु चंद्रमा का दक्षिणी पात है, जो सदा राहु के ठीक सामने रहता है। जो बातें आपको सहज आती हैं, जिनसे आप स्वाभाविक रूप से विरक्त रहते हैं, और आपका आध्यात्मिक झुकाव केतु से देखे जाते हैं।",
    },
    advanced: {
      en: "Ketu (south lunar node) is exactly 180° from Rahu. Considered moksha karaka. As with Rahu, Kundli Naksha gives it no sign ownership or special aspects.",
      hi: "केतु (दक्षिणी पात) राहु से ठीक 180° पर है और मोक्ष कारक माना जाता है। राहु की तरह यहाँ इसे भी किसी राशि का स्वामी या विशेष दृष्टि वाला नहीं माना गया।",
    },
  },
};

export const SIGN_KB: L[] = [
  { en: "Fiery and quick to start. Mesha is associated with initiative, courage and directness.", hi: "मेष अग्नि तत्व की चर राशि है, जिसका स्वामी मंगल है। इस राशि के लोग पहल करने वाले, साहसी और सीधी बात कहने वाले माने जाते हैं; नया काम शुरू करने में ये सबसे आगे रहते हैं।" },
  { en: "Steady and earthy. Vrishabha is associated with patience, comfort, beauty and loyalty.", hi: "वृषभ पृथ्वी तत्व की स्थिर राशि है, जिसका स्वामी शुक्र है। इसे धैर्य, सुख-सुविधा, सौंदर्य-प्रेम और निष्ठा की राशि माना जाता है; ये लोग जो ठान लेते हैं, उसे धीरे-धीरे पर पक्के ढंग से पूरा करते हैं।" },
  { en: "Airy and curious. Mithuna is associated with conversation, learning and versatility.", hi: "मिथुन वायु तत्व की द्विस्वभाव राशि है, जिसका स्वामी बुध है। बातचीत का हुनर, सीखने की ललक और एक साथ कई काम सँभालने की क्षमता इस राशि की पहचान मानी जाती है।" },
  { en: "Watery and caring. Karka is associated with home, feeling, memory and protection.", hi: "कर्क जल तत्व की चर राशि है, जिसका स्वामी चंद्रमा है। घर-परिवार से गहरा लगाव, भावुकता, अच्छी स्मृति और अपनों की रक्षा का भाव इस राशि में प्रबल माना जाता है।" },
  { en: "Fiery and warm. Simha is associated with leadership, dignity, generosity and presence.", hi: "सिंह अग्नि तत्व की स्थिर राशि है, जिसका स्वामी सूर्य है। नेतृत्व, आत्मसम्मान, उदारता और प्रभावशाली व्यक्तित्व इस राशि के गुण माने जाते हैं।" },
  { en: "Earthy and exact. Kanya is associated with analysis, service, health routines and craft.", hi: "कन्या पृथ्वी तत्व की द्विस्वभाव राशि है, जिसका स्वामी बुध है। बारीकी से परखना, सेवा-भाव, अनुशासित दिनचर्या और काम में निपुणता इस राशि की विशेषता मानी जाती है।" },
  { en: "Airy and balanced. Tula is associated with fairness, partnership, diplomacy and grace.", hi: "तुला वायु तत्व की चर राशि है, जिसका स्वामी शुक्र है। न्यायप्रियता, साझेदारी, संतुलित व्यवहार और शालीनता इस राशि के प्रमुख गुण माने जाते हैं।" },
  { en: "Watery and intense. Vrishchika is associated with depth, research, privacy and transformation.", hi: "वृश्चिक जल तत्व की स्थिर राशि है, जिसका स्वामी मंगल है। गहराई में उतरकर सोचना, शोध, मन की बात मन में रखना और जीवन के बड़े बदलावों से उबरने की क्षमता इस राशि से जुड़ी है।" },
  { en: "Fiery and expansive. Dhanu is associated with belief, travel, teaching and optimism.", hi: "धनु अग्नि तत्व की द्विस्वभाव राशि है, जिसका स्वामी गुरु है। आस्था, यात्रा, ज्ञान बाँटने की इच्छा और आशावादी सोच इस राशि की पहचान मानी जाती है।" },
  { en: "Earthy and ambitious. Makara is associated with structure, persistence and responsibility.", hi: "मकर पृथ्वी तत्व की चर राशि है, जिसका स्वामी शनि है। व्यवस्थित सोच, लगन, धैर्य और ज़िम्मेदारी उठाने का स्वभाव इस राशि में प्रबल माना जाता है।" },
  { en: "Airy and principled. Kumbha is associated with community, ideas and long-term causes.", hi: "कुंभ वायु तत्व की स्थिर राशि है, जिसका स्वामी शनि है। समाज के लिए सोचना, नए विचार और लंबे समय तक किसी उद्देश्य से जुड़े रहना इस राशि के गुण माने जाते हैं।" },
  { en: "Watery and imaginative. Meena is associated with compassion, spirituality and imagination.", hi: "मीन जल तत्व की द्विस्वभाव राशि है, जिसका स्वामी गुरु है। करुणा, आध्यात्मिक झुकाव और कल्पनाशीलता इस राशि की सबसे बड़ी विशेषता मानी जाती है।" },
];

export const HOUSE_KB: Array<{ simple: L; name: L }> = [
  { name: { en: "Self", hi: "स्वयं" }, simple: { en: "You: your body, temperament and the direction of your life.", hi: "आप: आपका शरीर, स्वभाव और जीवन की दिशा।" } },
  { name: { en: "Wealth and family", hi: "धन और परिवार" }, simple: { en: "What you build and keep: savings, family, food and the way you speak.", hi: "जो आप बनाते और संभालते हैं: बचत, परिवार, भोजन और बोलने का ढंग।" } },
  { name: { en: "Courage and siblings", hi: "साहस और भाई-बहन" }, simple: { en: "Your effort and courage, siblings, communication and short journeys.", hi: "आपका प्रयास और साहस, भाई-बहन, संवाद और छोटी यात्राएँ।" } },
  { name: { en: "Home and mother", hi: "घर और माता" }, simple: { en: "Home, mother, emotional security, property and inner contentment.", hi: "घर, माता, भावनात्मक सुरक्षा, संपत्ति और भीतरी संतोष।" } },
  { name: { en: "Children and creativity", hi: "संतान और रचनात्मकता" }, simple: { en: "Children, intelligence, creativity, romance and the merit you carry.", hi: "संतान, बुद्धि, रचनात्मकता, प्रेम और आपका पुण्य।" } },
  { name: { en: "Daily work and obstacles", hi: "कार्य और बाधाएँ" }, simple: { en: "Daily work, health routines, service, competition and debts.", hi: "दैनिक कार्य, स्वास्थ्य की दिनचर्या, सेवा, प्रतिस्पर्धा और ऋण।" } },
  { name: { en: "Partnership", hi: "साझेदारी" }, simple: { en: "Marriage and close partnerships, contracts and how you meet others.", hi: "विवाह और निकट साझेदारी, अनुबंध और दूसरों से मिलने का तरीका।" } },
  { name: { en: "Transformation", hi: "परिवर्तन" }, simple: { en: "Change, research, hidden matters, shared resources and inheritance.", hi: "परिवर्तन, शोध, छिपी बातें, साझा संसाधन और विरासत।" } },
  { name: { en: "Fortune and dharma", hi: "भाग्य और धर्म" }, simple: { en: "Luck, beliefs, higher learning, teachers, father and long journeys.", hi: "भाग्य, आस्था, उच्च शिक्षा, गुरु, पिता और लंबी यात्राएँ।" } },
  { name: { en: "Career", hi: "कर्म और करियर" }, simple: { en: "Career, public role, reputation and the work you are known for.", hi: "करियर, सार्वजनिक भूमिका, प्रतिष्ठा और वह कर्म जिससे आप जाने जाते हैं।" } },
  { name: { en: "Gains", hi: "लाभ" }, simple: { en: "Income, gains, friends, networks and the hopes you work towards.", hi: "आय, लाभ, मित्र, संपर्क और वे आशाएँ जिनके लिए आप प्रयास करते हैं।" } },
  { name: { en: "Expenses and letting go", hi: "व्यय और मुक्ति" }, simple: { en: "Expenses, sleep, foreign places, solitude and letting go.", hi: "खर्च, नींद, विदेश, एकांत और छोड़ देना।" } },
];

export const GLOSSARY: Record<string, { term: L; meaning: L }> = {
  lagna: {
    term: { en: "Lagna", hi: "लग्न" },
    meaning: {
      en: "The sign rising on the eastern horizon at the moment of birth. It becomes the 1st house and sets the order of all twelve houses. It changes roughly every two hours, which is why the birth time matters.",
      hi: "जन्म के क्षण पूर्वी क्षितिज पर उदित राशि। यही प्रथम भाव बनती है और बारहों भावों का क्रम तय करती है। यह लगभग हर दो घंटे में बदलती है, इसलिए जन्म समय महत्वपूर्ण है।",
    },
  },
  rashi: {
    term: { en: "Rashi", hi: "राशि" },
    meaning: {
      en: "One of the twelve 30° signs of the sidereal zodiac. Your “Rashi” usually means your Moon sign.",
      hi: "निरयण राशिचक्र के बारह 30° भागों में से एक। आमतौर पर “आपकी राशि” का अर्थ चंद्र राशि होता है।",
    },
  },
  nakshatra: {
    term: { en: "Nakshatra", hi: "नक्षत्र" },
    meaning: {
      en: "One of 27 lunar mansions of 13°20′ each. The Moon spends about a day in each. Your birth nakshatra is where the Moon was when you were born.",
      hi: "13°20′ के 27 चंद्र नक्षत्रों में से एक। चंद्रमा हर नक्षत्र में लगभग एक दिन रहता है। जन्म नक्षत्र वह है जहाँ जन्म के समय चंद्रमा था।",
    },
  },
  pada: {
    term: { en: "Pada", hi: "पद" },
    meaning: { en: "A quarter of a nakshatra (3°20′). There are 108 padas in the zodiac.", hi: "नक्षत्र का एक चौथाई भाग (3°20′)। राशिचक्र में 108 पद हैं।" },
  },
  dasha: {
    term: { en: "Dasha", hi: "दशा" },
    meaning: {
      en: "A planetary period. In the Vimshottari system the nine grahas rule periods adding up to 120 years, starting from the lord of your birth nakshatra. Mahadashas divide into antardashas, which divide into pratyantardashas.",
      hi: "ग्रहों की अवधि। विंशोत्तरी पद्धति में नौ ग्रह कुल 120 वर्षों की अवधियाँ चलाते हैं, जो जन्म नक्षत्र के स्वामी से शुरू होती हैं। महादशा अंतर्दशाओं में, और अंतर्दशा प्रत्यंतर दशाओं में बँटती है।",
    },
  },
  ayanamsha: {
    term: { en: "Ayanamsha", hi: "अयनांश" },
    meaning: {
      en: "The difference between the tropical zodiac (used in Western astrology) and the sidereal zodiac used in Jyotish, about 24° today. Kundli Naksha uses Lahiri (Chitrapaksha) by default, the standard adopted by the Government of India's calendar reform committee.",
      hi: "सायन (पश्चिमी) और निरयण (ज्योतिष) राशिचक्र के बीच का अंतर, आज लगभग 24°। नक्शा डिफ़ॉल्ट रूप से लाहिड़ी (चित्रपक्ष) अयनांश का उपयोग करता है, जिसे भारत सरकार की पंचांग सुधार समिति ने अपनाया था।",
    },
  },
  gochar: {
    term: { en: "Gochar", hi: "गोचर" },
    meaning: { en: "Transits: where the planets are now, read against your birth chart.", hi: "गोचर: ग्रह अभी कहाँ हैं, जिसे आपकी जन्म कुंडली के संदर्भ में पढ़ा जाता है।" },
  },
  navamsha: {
    term: { en: "Navamsha (D9)", hi: "नवांश (D9)" },
    meaning: {
      en: "The chart made by dividing each sign into nine parts. It is traditionally read for marriage and for the inner strength of each planet.",
      hi: "हर राशि को नौ भागों में बाँटकर बनी कुंडली। परंपरा में इसे विवाह और ग्रहों की भीतरी शक्ति के लिए देखा जाता है।",
    },
  },
  retrograde: {
    term: { en: "Retrograde (Vakri)", hi: "वक्री" },
    meaning: {
      en: "A planet that appears to move backwards from Earth's point of view. Tradition reads it as turning its energy inward or revisiting themes.",
      hi: "ऐसा ग्रह जो पृथ्वी से देखने पर पीछे चलता दिखता है। परंपरा इसे ऊर्जा को भीतर मोड़ने या विषयों पर लौटने के रूप में पढ़ती है।",
    },
  },
  combust: {
    term: { en: "Combust (Asta)", hi: "अस्त" },
    meaning: {
      en: "A planet so close to the Sun that it is hidden in its glare. Tradition considers its significations harder to express openly.",
      hi: "सूर्य के इतना निकट ग्रह कि उसकी चमक में छिप जाए। परंपरा मानती है कि उसके फल खुलकर व्यक्त होना कठिन होता है।",
    },
  },
  kendra: {
    term: { en: "Kendra", hi: "केंद्र" },
    meaning: { en: "The angular houses: 1st, 4th, 7th and 10th. Planets here are considered prominent.", hi: "केंद्र भाव: प्रथम, चतुर्थ, सप्तम और दशम। यहाँ के ग्रह प्रमुख माने जाते हैं।" },
  },
  trikona: {
    term: { en: "Trikona", hi: "त्रिकोण" },
    meaning: { en: "The trinal houses: 1st, 5th and 9th, associated with fortune and dharma.", hi: "त्रिकोण भाव: प्रथम, पंचम और नवम, जो भाग्य और धर्म से जुड़े हैं।" },
  },
  sadeSati: {
    term: { en: "Sade Sati", hi: "साढ़ेसाती" },
    meaning: {
      en: "The roughly seven and a half years when Saturn moves through the sign before your Moon sign, your Moon sign, and the sign after. Tradition links it to responsibility, effort and maturity. It happens to everyone about every 30 years.",
      hi: "लगभग साढ़े सात वर्ष, जब शनि आपकी चंद्र राशि से पहली, चंद्र राशि और उसके बाद की राशि से गुज़रता है। परंपरा इसे ज़िम्मेदारी, परिश्रम और परिपक्वता से जोड़ती है। यह हर किसी के जीवन में लगभग हर 30 वर्ष में आती है।",
    },
  },
};

export const DIGNITY_LABEL: Record<string, L> = {
  exalted: { en: "Exalted", hi: "उच्च" },
  moolatrikona: { en: "Moolatrikona", hi: "मूलत्रिकोण" },
  own: { en: "Own sign", hi: "स्वराशि" },
  friendly: { en: "Friend's sign", hi: "मित्र राशि" },
  neutral: { en: "Neutral sign", hi: "सम राशि" },
  enemy: { en: "Enemy's sign", hi: "शत्रु राशि" },
  debilitated: { en: "Debilitated", hi: "नीच" },
};

export const DIGNITY_SIMPLE: Record<string, L> = {
  exalted: { en: "at its strongest", hi: "अपनी सबसे बलवान स्थिति में" },
  moolatrikona: { en: "in a very comfortable position", hi: "बहुत सहज स्थिति में" },
  own: { en: "at home in its own sign", hi: "अपनी ही राशि में" },
  friendly: { en: "in a friendly sign", hi: "मित्र राशि में" },
  neutral: { en: "in a neutral sign", hi: "सम राशि में" },
  enemy: { en: "in a less comfortable sign", hi: "कम सहज राशि में" },
  debilitated: { en: "in its weakest sign, traditionally", hi: "परंपरा के अनुसार अपनी सबसे कमज़ोर राशि में" },
};
