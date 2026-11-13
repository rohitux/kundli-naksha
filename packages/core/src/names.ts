/**
 * Namakshar: the traditional starting syllable for a name, from the Moon's
 * nakshatra pada at birth, and a curated list of names matched by syllable.
 * Syllables follow the widely printed Hindi almanac table. Matching treats
 * short and long vowels alike (कि = की) and the inherent "a" like "aa" (क = का).
 */

import { EXTRA_ROWS } from "./names-extra";

export const NAMAKSHAR: ReadonlyArray<ReadonlyArray<readonly [hi: string, en: string]>> = [
  [["चू", "Chu"], ["चे", "Che"], ["चो", "Cho"], ["ला", "La"]],
  [["ली", "Li"], ["लू", "Lu"], ["ले", "Le"], ["लो", "Lo"]],
  [["अ", "A"], ["ई", "I"], ["ऊ", "U"], ["ए", "E"]],
  [["ओ", "O"], ["वा", "Va"], ["वी", "Vi"], ["वू", "Vu"]],
  [["वे", "Ve"], ["वो", "Vo"], ["का", "Ka"], ["की", "Ki"]],
  [["कू", "Ku"], ["घ", "Gha"], ["ङ", "Nga"], ["छ", "Chha"]],
  [["के", "Ke"], ["को", "Ko"], ["हा", "Ha"], ["ही", "Hi"]],
  [["हू", "Hu"], ["हे", "He"], ["हो", "Ho"], ["डा", "Da"]],
  [["डी", "Di"], ["डू", "Du"], ["डे", "De"], ["डो", "Do"]],
  [["मा", "Ma"], ["मी", "Mi"], ["मू", "Mu"], ["मे", "Me"]],
  [["मो", "Mo"], ["टा", "Ta"], ["टी", "Ti"], ["टू", "Tu"]],
  [["टे", "Te"], ["टो", "To"], ["पा", "Pa"], ["पी", "Pi"]],
  [["पू", "Pu"], ["ष", "Sha"], ["ण", "Na"], ["ठ", "Tha"]],
  [["पे", "Pe"], ["पो", "Po"], ["रा", "Ra"], ["री", "Ri"]],
  [["रू", "Ru"], ["रे", "Re"], ["रो", "Ro"], ["ता", "Ta"]],
  [["ती", "Ti"], ["तू", "Tu"], ["ते", "Te"], ["तो", "To"]],
  [["ना", "Na"], ["नी", "Ni"], ["नू", "Nu"], ["ने", "Ne"]],
  [["नो", "No"], ["या", "Ya"], ["यी", "Yi"], ["यू", "Yu"]],
  [["ये", "Ye"], ["यो", "Yo"], ["भा", "Bha"], ["भी", "Bhi"]],
  [["भू", "Bhu"], ["धा", "Dha"], ["फा", "Pha"], ["ढा", "Dha"]],
  [["भे", "Bhe"], ["भो", "Bho"], ["जा", "Ja"], ["जी", "Ji"]],
  [["खी", "Khi"], ["खू", "Khu"], ["खे", "Khe"], ["खो", "Kho"]],
  [["गा", "Ga"], ["गी", "Gi"], ["गू", "Gu"], ["गे", "Ge"]],
  [["गो", "Go"], ["सा", "Sa"], ["सी", "Si"], ["सू", "Su"]],
  [["से", "Se"], ["सो", "So"], ["दा", "Da"], ["दी", "Di"]],
  [["दू", "Du"], ["थ", "Tha"], ["झ", "Jha"], ["ञ", "Nya"]],
  [["दे", "De"], ["दो", "Do"], ["चा", "Cha"], ["ची", "Chi"]],
];

export interface NameEntry {
  hi: string;
  en: string;
  gender: "m" | "f";
  meaning: string;
  /** The meaning in Hindi. */
  meaningHi: string;
}

type Row = [hi: string, en: string, gender: "m" | "f", meaning: string];
const ROWS: Row[] = [
  ["आरव", "Aarav", "m", "peaceful, calm"],
  ["अर्जुन", "Arjun", "m", "bright, shining; the hero of the Mahabharata"],
  ["आदित्य", "Aditya", "m", "the Sun"],
  ["अनय", "Anay", "m", "one with no superior"],
  ["अथर्व", "Atharv", "m", "the fourth Veda"],
  ["अंश", "Ansh", "m", "a part, a portion"],
  ["अद्वैत", "Advait", "m", "unique, non-dual"],
  ["अमित", "Amit", "m", "boundless"],
  ["आन्या", "Aanya", "f", "inexhaustible; grace"],
  ["अनन्या", "Ananya", "f", "unique, without equal"],
  ["आध्या", "Aadhya", "f", "the first power; Durga"],
  ["अदिति", "Aditi", "f", "boundless; mother of the gods"],
  ["अनुष्का", "Anushka", "f", "grace, favour"],
  ["अवनि", "Avani", "f", "the earth"],
  ["ईशान", "Ishaan", "m", "the Sun; guardian of the north-east"],
  ["इंद्र", "Indra", "m", "king of the gods"],
  ["इरा", "Ira", "f", "the earth; Saraswati"],
  ["ईशा", "Isha", "f", "goddess, ruler"],
  ["उदय", "Uday", "m", "rising, dawn"],
  ["उत्कर्ष", "Utkarsh", "m", "progress, excellence"],
  ["उर्वी", "Urvi", "f", "the earth"],
  ["उमा", "Uma", "f", "Parvati"],
  ["एकता", "Ekta", "f", "unity"],
  ["ओम", "Om", "m", "the sacred sound"],
  ["ओजस", "Ojas", "m", "vitality, lustre"],
  ["ओजस्वी", "Ojasvi", "f", "radiant, full of vigour"],
  ["वरुण", "Varun", "m", "lord of the waters"],
  ["वाणी", "Vani", "f", "speech; Saraswati"],
  ["विवान", "Vivaan", "m", "the first rays of the sun"],
  ["विहान", "Vihaan", "m", "dawn, morning"],
  ["वीर", "Veer", "m", "brave"],
  ["विराट", "Virat", "m", "immense"],
  ["विद्या", "Vidya", "f", "knowledge"],
  ["वृंदा", "Vrinda", "f", "holy basil; a name of Radha"],
  ["वेदांत", "Vedant", "m", "the culmination of the Vedas"],
  ["वेदिका", "Vedika", "f", "a sacred altar"],
  ["कबीर", "Kabir", "m", "great; the poet-saint"],
  ["कार्तिक", "Kartik", "m", "the month of Kartika; Kartikeya"],
  ["कमल", "Kamal", "m", "lotus"],
  ["कविता", "Kavita", "f", "poem"],
  ["काव्या", "Kavya", "f", "poetry"],
  ["कीर्ति", "Kirti", "f", "fame, glory"],
  ["किशन", "Kishan", "m", "Krishna"],
  ["कृष", "Krish", "m", "short for Krishna"],
  ["कुणाल", "Kunal", "m", "lotus"],
  ["कुश", "Kush", "m", "sacred grass; a son of Rama"],
  ["कुमुद", "Kumud", "f", "night-blooming lotus"],
  ["कुहू", "Kuhu", "f", "the call of the koel"],
  ["घनश्याम", "Ghanshyam", "m", "Krishna, dark as a rain cloud"],
  ["छाया", "Chhaya", "f", "shade"],
  ["केशव", "Keshav", "m", "Krishna"],
  ["केतन", "Ketan", "m", "banner; home"],
  ["केतकी", "Ketki", "f", "a fragrant flower"],
  ["कोमल", "Komal", "f", "tender, gentle"],
  ["हर्ष", "Harsh", "m", "joy"],
  ["हार्दिक", "Hardik", "m", "heartfelt"],
  ["हंसिका", "Hansika", "f", "swan"],
  ["हिमांशु", "Himanshu", "m", "the Moon"],
  ["हिना", "Hina", "f", "henna"],
  ["हृतिक", "Hrithik", "m", "from the heart"],
  ["हेमंत", "Hemant", "m", "early winter"],
  ["हेमा", "Hema", "f", "gold"],
  ["मानव", "Manav", "m", "human"],
  ["माधव", "Madhav", "m", "Krishna"],
  ["माही", "Mahi", "f", "the earth"],
  ["मीरा", "Meera", "f", "the poet-saint devoted to Krishna"],
  ["मिहिर", "Mihir", "m", "the Sun"],
  ["मुकुल", "Mukul", "m", "bud"],
  ["मेघा", "Megha", "f", "cloud"],
  ["मेहुल", "Mehul", "m", "rain cloud"],
  ["मोहित", "Mohit", "m", "charmed"],
  ["मोहिनी", "Mohini", "f", "enchanting"],
  ["पार्थ", "Parth", "m", "Arjuna"],
  ["पायल", "Payal", "f", "anklet"],
  ["पल्लवी", "Pallavi", "f", "new leaves"],
  ["प्रणव", "Pranav", "m", "the sacred syllable Om"],
  ["प्रतीक", "Prateek", "m", "symbol"],
  ["पीयूष", "Piyush", "m", "nectar"],
  ["प्रिया", "Priya", "f", "beloved"],
  ["पुनीत", "Punit", "m", "pure"],
  ["पुष्कर", "Pushkar", "m", "lotus; a sacred lake"],
  ["पूजा", "Pooja", "f", "worship"],
  ["पूर्वी", "Purvi", "f", "eastern; a raga"],
  ["शिवम", "Shivam", "m", "auspicious"],
  ["शौर्य", "Shaurya", "m", "valour"],
  ["श्रेया", "Shreya", "f", "excellence"],
  ["शिवानी", "Shivani", "f", "Parvati"],
  ["रघु", "Raghu", "m", "an ancestor of Rama"],
  ["राघव", "Raghav", "m", "Rama"],
  ["राधा", "Radha", "f", "Krishna's beloved"],
  ["रिद्धि", "Riddhi", "f", "prosperity"],
  ["रितेश", "Ritesh", "m", "lord of truth"],
  ["रुद्र", "Rudra", "m", "Shiva"],
  ["रूपा", "Rupa", "f", "beauty"],
  ["रेयांश", "Reyansh", "m", "a ray of light"],
  ["रेखा", "Rekha", "f", "line"],
  ["रोहन", "Rohan", "m", "ascending"],
  ["रोशनी", "Roshni", "f", "light"],
  ["तरुण", "Tarun", "m", "young"],
  ["तारा", "Tara", "f", "star"],
  ["तृप्ति", "Tripti", "f", "contentment"],
  ["तुषार", "Tushar", "m", "fine snow, mist"],
  ["तुलसी", "Tulsi", "f", "holy basil"],
  ["तेजस", "Tejas", "m", "brilliance"],
  ["नकुल", "Nakul", "m", "one of the Pandavas"],
  ["नमन", "Naman", "m", "salutation"],
  ["नंदिनी", "Nandini", "f", "daughter; the wish-granting cow"],
  ["निखिल", "Nikhil", "m", "whole, complete"],
  ["निधि", "Nidhi", "f", "treasure"],
  ["नील", "Neel", "m", "blue"],
  ["नेहा", "Neha", "f", "love"],
  ["नैना", "Naina", "f", "eyes"],
  ["नैतिक", "Naitik", "m", "moral"],
  ["यश", "Yash", "m", "fame"],
  ["यथार्थ", "Yatharth", "m", "truth, reality"],
  ["यामिनी", "Yamini", "f", "night"],
  ["युवराज", "Yuvraj", "m", "prince"],
  ["योगेश", "Yogesh", "m", "lord of yoga"],
  ["भार्गव", "Bhargav", "m", "descendant of the sage Bhrigu"],
  ["भव्य", "Bhavya", "m", "grand"],
  ["भरत", "Bharat", "m", "India; brother of Rama"],
  ["भावना", "Bhavna", "f", "feeling"],
  ["भीम", "Bhim", "m", "mighty; one of the Pandavas"],
  ["भूमि", "Bhumi", "f", "the earth"],
  ["धनुष", "Dhanush", "m", "bow"],
  ["धारा", "Dhara", "f", "stream"],
  ["भैरवी", "Bhairavi", "f", "a raga; a goddess"],
  ["जय", "Jay", "m", "victory"],
  ["जतिन", "Jatin", "m", "one with matted hair (Shiva)"],
  ["जान्हवी", "Jahnavi", "f", "the Ganga"],
  ["जीवन", "Jeevan", "m", "life"],
  ["जिया", "Jiya", "f", "heart"],
  ["खुशी", "Khushi", "f", "happiness"],
  ["खुशाल", "Khushal", "m", "happy, prosperous"],
  ["गगन", "Gagan", "m", "sky"],
  ["गायत्री", "Gayatri", "f", "a sacred mantra"],
  ["गिरीश", "Girish", "m", "lord of the mountains (Shiva)"],
  ["गीता", "Geeta", "f", "song; the Bhagavad Gita"],
  ["गुंजन", "Gunjan", "f", "humming"],
  ["गोविंद", "Govind", "m", "Krishna"],
  ["गौरव", "Gaurav", "m", "pride, honour"],
  ["सार्थक", "Sarthak", "m", "meaningful"],
  ["समर्थ", "Samarth", "m", "capable"],
  ["सान्वी", "Saanvi", "f", "Lakshmi"],
  ["सरस्वती", "Saraswati", "f", "goddess of learning"],
  ["सिद्धार्थ", "Siddharth", "m", "one who has reached his goal; the Buddha"],
  ["सिया", "Siya", "f", "Sita"],
  ["सुमित", "Sumit", "m", "a good friend"],
  ["सूर्य", "Surya", "m", "the Sun"],
  ["सुहानी", "Suhani", "f", "pleasant"],
  ["सेजल", "Sejal", "f", "river water"],
  ["सोहम", "Soham", "m", "\"I am that\""],
  ["सौरभ", "Saurabh", "m", "fragrance"],
  ["सोनाली", "Sonali", "f", "golden"],
  ["दक्ष", "Daksh", "m", "capable, skilled"],
  ["दर्श", "Darsh", "m", "sight, vision"],
  ["दामिनी", "Damini", "f", "lightning"],
  ["दिव्या", "Divya", "f", "divine"],
  ["दिव्यांश", "Divyansh", "m", "a divine part"],
  ["दीपिका", "Deepika", "f", "a little lamp"],
  ["दीया", "Diya", "f", "lamp"],
  ["दृष्टि", "Drishti", "f", "vision"],
  ["दुर्गा", "Durga", "f", "the goddess Durga"],
  ["देव", "Dev", "m", "god"],
  ["देवांश", "Devansh", "m", "a part of God"],
  ["देविका", "Devika", "f", "little goddess"],
  ["चंदन", "Chandan", "m", "sandalwood"],
  ["चांदनी", "Chandni", "f", "moonlight"],
  ["चारु", "Charu", "f", "beautiful"],
  ["चिराग", "Chirag", "m", "lamp"],
  ["चित्रा", "Chitra", "f", "picture; a nakshatra"],
  ["चेतन", "Chetan", "m", "conscious, alive"],
  ["चेतना", "Chetna", "f", "consciousness"],
  ["चैतन्य", "Chaitanya", "m", "consciousness"],
  ["लक्ष्य", "Lakshya", "m", "aim"],
  ["लव", "Luv", "m", "a son of Rama"],
  ["लता", "Lata", "f", "creeper"],
  ["लक्ष्मी", "Lakshmi", "f", "goddess of wealth"],
  ["लीला", "Leela", "f", "divine play"],
  ["लेखा", "Lekha", "f", "writing"],
  ["लोकेश", "Lokesh", "m", "lord of the world"],
  // Added so every nakshatra has a useful list.
  ["लीना", "Leena", "f", "absorbed, devoted"],
  ["लोचन", "Lochan", "m", "eye"],
  ["लोहित", "Lohit", "m", "red; a name of Mars"],
  ["लोकनाथ", "Loknath", "m", "lord of the world"],
  ["हेमांगी", "Hemangi", "f", "golden-bodied"],
  ["हेमेंद्र", "Hemendra", "m", "lord of gold"],
  ["हेतल", "Hetal", "f", "friendly, warm"],
  ["हेमलता", "Hemlata", "f", "golden creeper"],
  ["डिंपल", "Dimple", "f", "dimple"],
  ["मोहन", "Mohan", "m", "charming; a name of Krishna"],
  ["मोक्ष", "Moksh", "m", "liberation"],
  ["मोहक", "Mohak", "m", "attractive"],
  ["खुशबू", "Khushboo", "f", "fragrance"],
  ["खुशवंत", "Khushwant", "m", "joyful"],
  ["खेम", "Khem", "m", "well-being"],
  ["दुष्यंत", "Dushyant", "m", "a king of the Mahabharata, father of Bharata"],
  ["दुर्गेश", "Durgesh", "m", "lord of Durga; Shiva"],
  ["झलक", "Jhalak", "f", "a glimpse"],
  ["झनक", "Jhanak", "f", "the jingle of anklets"],
  ["भूषण", "Bhushan", "m", "ornament"],
  ["भूपेंद्र", "Bhupendra", "m", "king of kings"],
  ["धवल", "Dhawal", "m", "white, pure"],
  ["फाल्गुनी", "Phalguni", "f", "born in the month of Phalguna"],
  ["रजत", "Rajat", "m", "silver"],
  ["राजेश", "Rajesh", "m", "lord of kings"],
  ["तिलक", "Tilak", "m", "auspicious mark on the forehead"],
  ["तेजस्वी", "Tejasvi", "m", "brilliant, radiant"],
  ["युग", "Yug", "m", "an era"],
  ["यशिका", "Yashika", "f", "successful, famous"],
  ["गणेश", "Ganesh", "m", "lord of the ganas"],
  ["गीत", "Geet", "m", "song"],
];

/** Hindi meanings, keyed by the Hindi name. */
const MEANING_HI: Record<string, string> = {
  "आरव": "शांत, सौम्य",
  "अर्जुन": "उज्ज्वल, चमकीला; महाभारत के नायक",
  "आदित्य": "सूर्य",
  "अनय": "जिससे श्रेष्ठ कोई न हो",
  "अथर्व": "चौथा वेद",
  "अंश": "भाग, हिस्सा",
  "अद्वैत": "अनोखा, अद्वितीय",
  "अमित": "असीम",
  "आन्या": "अक्षय; कृपा",
  "अनन्या": "अनोखी, जिसके समान कोई न हो",
  "आध्या": "आदि शक्ति; दुर्गा",
  "अदिति": "असीम; देवताओं की माता",
  "अनुष्का": "कृपा, अनुग्रह",
  "अवनि": "पृथ्वी",
  "ईशान": "सूर्य; उत्तर-पूर्व दिशा के रक्षक",
  "इंद्र": "देवताओं के राजा",
  "इरा": "पृथ्वी; सरस्वती",
  "ईशा": "देवी, स्वामिनी",
  "उदय": "उगना, भोर",
  "उत्कर्ष": "उन्नति, श्रेष्ठता",
  "उर्वी": "पृथ्वी",
  "उमा": "पार्वती",
  "एकता": "एकता, मेल",
  "ओम": "पवित्र ध्वनि",
  "ओजस": "ऊर्जा, तेज",
  "ओजस्वी": "तेजस्वी, ऊर्जा से भरी",
  "वरुण": "जल के देवता",
  "वाणी": "वाणी; सरस्वती",
  "विवान": "सूर्य की पहली किरणें",
  "विहान": "भोर, सुबह",
  "वीर": "बहादुर",
  "विराट": "विशाल",
  "विद्या": "ज्ञान",
  "वृंदा": "तुलसी; राधा का एक नाम",
  "वेदांत": "वेदों का सार",
  "वेदिका": "पवित्र वेदी",
  "कबीर": "महान; संत कवि",
  "कार्तिक": "कार्तिक मास; कार्तिकेय",
  "कमल": "कमल का फूल",
  "कविता": "कविता",
  "काव्या": "काव्य",
  "कीर्ति": "यश, कीर्ति",
  "किशन": "कृष्ण",
  "कृष": "कृष्ण का छोटा रूप",
  "कुणाल": "कमल",
  "कुश": "पवित्र घास; राम के पुत्र",
  "कुमुद": "रात में खिलने वाला कमल",
  "कुहू": "कोयल की कूक",
  "घनश्याम": "बादल जैसे साँवले कृष्ण",
  "छाया": "छाया",
  "केशव": "कृष्ण",
  "केतन": "ध्वज; घर",
  "केतकी": "एक सुगंधित फूल",
  "कोमल": "कोमल, सौम्य",
  "हर्ष": "आनंद",
  "हार्दिक": "दिल से",
  "हंसिका": "हंसिनी",
  "हिमांशु": "चंद्रमा",
  "हिना": "मेहँदी",
  "हृतिक": "हृदय से",
  "हेमंत": "शुरुआती सर्दी की ऋतु",
  "हेमा": "सोना",
  "मानव": "मनुष्य",
  "माधव": "कृष्ण",
  "माही": "पृथ्वी",
  "मीरा": "कृष्ण भक्त संत कवयित्री",
  "मिहिर": "सूर्य",
  "मुकुल": "कली",
  "मेघा": "बादल",
  "मेहुल": "वर्षा का बादल",
  "मोहित": "मोहित, मुग्ध",
  "मोहिनी": "मन मोहने वाली",
  "पार्थ": "अर्जुन",
  "पायल": "पायल",
  "पल्लवी": "नई कोंपलें",
  "प्रणव": "पवित्र अक्षर ॐ",
  "प्रतीक": "प्रतीक, चिह्न",
  "पीयूष": "अमृत",
  "प्रिया": "प्रिय",
  "पुनीत": "पवित्र",
  "पुष्कर": "कमल; एक पवित्र सरोवर",
  "पूजा": "पूजा, आराधना",
  "पूर्वी": "पूर्व दिशा की; एक राग",
  "शिवम": "मंगलमय",
  "शौर्य": "पराक्रम",
  "श्रेया": "श्रेष्ठता",
  "शिवानी": "पार्वती",
  "रघु": "राम के एक पूर्वज",
  "राघव": "राम",
  "राधा": "कृष्ण की प्रिया",
  "रिद्धि": "समृद्धि",
  "रितेश": "सत्य के स्वामी",
  "रुद्र": "शिव",
  "रूपा": "सुंदरता",
  "रेयांश": "प्रकाश की किरण",
  "रेखा": "रेखा",
  "रोहन": "ऊपर उठने वाला",
  "रोशनी": "प्रकाश",
  "तरुण": "युवा",
  "तारा": "तारा",
  "तृप्ति": "संतोष",
  "तुषार": "हिम, कोहरा",
  "तुलसी": "तुलसी का पौधा",
  "तेजस": "तेज, चमक",
  "नकुल": "पांडवों में से एक",
  "नमन": "प्रणाम",
  "नंदिनी": "पुत्री; कामधेनु गाय",
  "निखिल": "पूरा, संपूर्ण",
  "निधि": "ख़ज़ाना",
  "नील": "नीला",
  "नेहा": "स्नेह",
  "नैना": "आँखें",
  "नैतिक": "नैतिक, सदाचारी",
  "यश": "यश, कीर्ति",
  "यथार्थ": "सत्य, वास्तविकता",
  "यामिनी": "रात",
  "युवराज": "राजकुमार",
  "योगेश": "योग के स्वामी",
  "भार्गव": "ऋषि भृगु के वंशज",
  "भव्य": "भव्य, शानदार",
  "भरत": "भारत; राम के भाई",
  "भावना": "भावना",
  "भीम": "शक्तिशाली; पांडवों में से एक",
  "भूमि": "पृथ्वी",
  "धनुष": "धनुष",
  "धारा": "धारा, प्रवाह",
  "भैरवी": "एक राग; एक देवी",
  "जय": "विजय",
  "जतिन": "जटाधारी (शिव)",
  "जान्हवी": "गंगा",
  "जीवन": "जीवन",
  "जिया": "हृदय",
  "खुशी": "ख़ुशी, आनंद",
  "खुशाल": "प्रसन्न, समृद्ध",
  "गगन": "आकाश",
  "गायत्री": "एक पवित्र मंत्र",
  "गिरीश": "पर्वतों के स्वामी (शिव)",
  "गीता": "गीत; भगवद् गीता",
  "गुंजन": "भौंरे की गुनगुनाहट",
  "गोविंद": "कृष्ण",
  "गौरव": "गर्व, सम्मान",
  "सार्थक": "अर्थपूर्ण",
  "समर्थ": "सक्षम",
  "सान्वी": "लक्ष्मी",
  "सरस्वती": "विद्या की देवी",
  "सिद्धार्थ": "जिसने लक्ष्य पा लिया; बुद्ध",
  "सिया": "सीता",
  "सुमित": "अच्छा मित्र",
  "सूर्य": "सूर्य",
  "सुहानी": "सुहावनी, मनभावन",
  "सेजल": "नदी का जल",
  "सोहम": "\"मैं वही हूँ\"",
  "सौरभ": "सुगंध",
  "सोनाली": "सुनहरी",
  "दक्ष": "सक्षम, कुशल",
  "दर्श": "दर्शन, दृष्टि",
  "दामिनी": "बिजली",
  "दिव्या": "दिव्य",
  "दिव्यांश": "दिव्य अंश",
  "दीपिका": "छोटा दीपक",
  "दीया": "दीपक",
  "दृष्टि": "दृष्टि",
  "दुर्गा": "देवी दुर्गा",
  "देव": "देवता",
  "देवांश": "ईश्वर का अंश",
  "देविका": "छोटी देवी",
  "चंदन": "चंदन",
  "चांदनी": "चाँदनी",
  "चारु": "सुंदर",
  "चिराग": "दीपक",
  "चित्रा": "चित्र; एक नक्षत्र",
  "चेतन": "सचेत, जीवंत",
  "चेतना": "चेतना",
  "चैतन्य": "चेतना",
  "लक्ष्य": "लक्ष्य",
  "लव": "राम के पुत्र",
  "लता": "बेल",
  "लक्ष्मी": "धन की देवी",
  "लीला": "दिव्य लीला",
  "लेखा": "लेख, लिखावट",
  "लोकेश": "संसार के स्वामी",
  "लीना": "लीन, समर्पित",
  "लोचन": "आँख",
  "लोहित": "लाल; मंगल का एक नाम",
  "लोकनाथ": "संसार के स्वामी",
  "हेमांगी": "सुनहरे अंगों वाली",
  "हेमेंद्र": "सोने के स्वामी",
  "हेतल": "मिलनसार, आत्मीय",
  "हेमलता": "सुनहरी बेल",
  "डिंपल": "गालों का गड्ढा",
  "मोहन": "मन मोहने वाला; कृष्ण का एक नाम",
  "मोक्ष": "मुक्ति",
  "मोहक": "आकर्षक",
  "खुशबू": "सुगंध",
  "खुशवंत": "आनंदित",
  "खेम": "कुशल-क्षेम",
  "दुष्यंत": "महाभारत के एक राजा, भरत के पिता",
  "दुर्गेश": "दुर्गा के स्वामी; शिव",
  "झलक": "झलक",
  "झनक": "पायल की झनकार",
  "भूषण": "आभूषण",
  "भूपेंद्र": "राजाओं के राजा",
  "धवल": "सफ़ेद, निर्मल",
  "फाल्गुनी": "फाल्गुन मास में जन्मी",
  "रजत": "चाँदी",
  "राजेश": "राजाओं के स्वामी",
  "तिलक": "माथे पर शुभ चिह्न",
  "तेजस्वी": "तेजस्वी, दीप्तिमान",
  "युग": "एक युग",
  "यशिका": "सफल, प्रसिद्ध",
  "गणेश": "गणों के स्वामी",
  "गीत": "गीत",
};

/** Core list plus the extended list, without duplicates (same Hindi spelling and gender). */
const ALL_ROWS = [...ROWS, ...EXTRA_ROWS].filter((r, i, arr) => arr.findIndex((x) => x[0] === r[0] && x[2] === r[2]) === i);
export const NAMES: readonly NameEntry[] = ALL_ROWS.map(([hi, en, gender, meaning]) => ({ hi, en, gender, meaning, meaningHi: MEANING_HI[hi] ?? meaning }));

const MATRA_NORMAL: Record<string, string> = { "ि": "ी", "ी": "ी", "ु": "ू", "ू": "ू", "े": "े", "ै": "े", "ो": "ो", "ौ": "ो", "ा": "", "ृ": "ी", "ॉ": "ो" };
const VOWEL_NORMAL: Record<string, string> = { "अ": "अ", "आ": "अ", "इ": "इ", "ई": "इ", "उ": "उ", "ऊ": "उ", "ए": "ए", "ऐ": "ए", "ओ": "ओ", "औ": "ओ", "ऋ": "इ" };
const HALANT = "्";
const isConsonant = (ch: string) => ch >= "क" && ch <= "ह";

/** Opening syllable as [consonant or vowel, vowel sign] after normalisation. */
export function openingSyllable(word: string): [string, string] {
  const chars = [...word.normalize("NFC").replace(/[़]/g, "")];
  const first = chars[0] ?? "";
  if (VOWEL_NORMAL[first]) return [VOWEL_NORMAL[first]!, ""];
  const c = first === "श" ? "ष" : first;
  let i = 1;
  while (chars[i] === HALANT && chars[i + 1] && isConsonant(chars[i + 1]!)) i += 2;
  const sign = chars[i] && chars[i]! in MATRA_NORMAL ? MATRA_NORMAL[chars[i]!]! : "";
  return [c, sign];
}

/** A syllable from the table with no vowel sign (घ, छ, ष …) stands for the whole consonant group. */
function matches(word: string, syllable: string): boolean {
  const [c, v] = openingSyllable(word);
  const [sc, sv] = openingSyllable(syllable);
  if (c !== sc) return false;
  const bare = [...syllable].length === 1 && isConsonant(syllable);
  return bare || v === sv;
}

export function namaksharFor(nakshatra: number, pada: number): { hi: string; en: string } {
  const [hi, en] = NAMAKSHAR[nakshatra]![Math.min(4, Math.max(1, pada)) - 1]!;
  return { hi, en };
}

/** Names whose opening syllable fits the nakshatra (all four padas, or one pada). */
export function namesFor(nakshatra: number, pada?: number, gender?: "m" | "f"): Array<NameEntry & { syllable: string }> {
  const syllables = pada ? [NAMAKSHAR[nakshatra]![pada - 1]!] : NAMAKSHAR[nakshatra]!;
  const out: Array<NameEntry & { syllable: string }> = [];
  for (const n of NAMES) {
    if (gender && n.gender !== gender) continue;
    const hit = syllables.find(([hi]) => matches(n.hi, hi));
    if (hit) out.push({ ...n, syllable: hit[1] });
  }
  return out;
}

/** Nakshatra and pada whose syllable a name starts with (first match), for "which star suits this name?". */
export function nakshatrasForName(nameHi: string): Array<{ nakshatra: number; pada: number }> {
  const out: Array<{ nakshatra: number; pada: number }> = [];
  NAMAKSHAR.forEach((padas, nakshatra) => padas.forEach(([hi], i) => matches(nameHi, hi) && out.push({ nakshatra, pada: i + 1 })));
  return out;
}

/** Rashi (0–11) of a nakshatra pada: each sign holds nine padas. */
export const rashiOfPada = (nakshatra: number, pada: number) => Math.floor((nakshatra * 4 + pada - 1) / 9);

/**
 * Rashi and nakshatra suggested by a name's first syllable ("rashi by name").
 * Hindi names use the Devanagari matcher; English spellings match the longest
 * romanised syllable, which is how almanacs and naming books do it.
 */
export function rashiFromName(name: string): Array<{ nakshatra: number; pada: number; rashi: number; syllable: string }> {
  const n = name.trim();
  if (!n) return [];
  if (/[ऀ-ॿ]/.test(n)) {
    return nakshatrasForName(n).map((x) => ({ ...x, rashi: rashiOfPada(x.nakshatra, x.pada), syllable: NAMAKSHAR[x.nakshatra]![x.pada - 1]![0] }));
  }
  const lower = n.toLowerCase().replace(/[^a-z]/g, "");
  let best = 0;
  const hits: Array<{ nakshatra: number; pada: number; rashi: number; syllable: string }> = [];
  NAMAKSHAR.forEach((padas, nakshatra) =>
    padas.forEach(([, en], i) => {
      const s = en.toLowerCase();
      // "A" also covers "Aa"; long and short vowels are written alike in English.
      if (!lower.startsWith(s) && !(s.length === 1 && lower.startsWith(s))) return;
      if (s.length > best) {
        best = s.length;
        hits.length = 0;
      }
      if (s.length === best) hits.push({ nakshatra, pada: i + 1, rashi: rashiOfPada(nakshatra, i + 1), syllable: en });
    }),
  );
  return hits;
}

/** Retroflex syllables rarely start Hindi names; families often use the nearest dental sound. */
const CLOSE_SOUND: Record<string, string> = { "ड": "द", "ढ": "ध", "ट": "त", "ठ": "थ", "ण": "न", "ङ": "ग" };

/**
 * Names with the nearest everyday sound when the traditional syllables (for example डी डू डे डो)
 * start very few names. Shown separately and labelled, never mixed with exact matches.
 */
export function closeSoundNames(nakshatra: number): Array<NameEntry & { syllable: string }> {
  const exact = new Set(namesFor(nakshatra).map((n) => n.hi));
  const alt = NAMAKSHAR[nakshatra]!.filter(([hi]) => CLOSE_SOUND[hi[0]!]).map(([hi, en]) => [CLOSE_SOUND[hi[0]!]! + hi.slice(1), en] as const);
  if (!alt.length) return [];
  const out: Array<NameEntry & { syllable: string }> = [];
  for (const n of NAMES) {
    if (exact.has(n.hi)) continue;
    const hit = alt.find(([hi]) => matches(n.hi, hi));
    if (hit) out.push({ ...n, syllable: hit[1] });
  }
  return out;
}
