import { festivalsBetween } from "@naksha/engine";
import { DEFAULT_CITY } from "./cities";

export const FESTIVAL_YEARS = [2026, 2027];

/** Short, factual descriptions for festival pages. */
export const FESTIVAL_ABOUT: Record<string, string> = {
  "chaitra-navratri": "Nine nights of worship of Goddess Durga at the start of the Hindu lunar year. The same day is celebrated as Ugadi and Gudi Padwa, the New Year in the Deccan and Maharashtra.",
  "ram-navami": "The birth of Lord Rama, celebrated at midday on Chaitra Shukla Navami, the moment tradition gives for his birth.",
  "mahavir-jayanti": "The birth anniversary of Bhagwan Mahavir, the 24th Jain Tirthankara.",
  "hanuman-jayanti": "The birth of Lord Hanuman, observed on Chaitra Purnima in North India.",
  "akshaya-tritiya": "A day considered auspicious for new beginnings, charity and purchases; 'akshaya' means never diminishing.",
  "buddha-purnima": "Marks the birth, enlightenment and passing of Gautama Buddha.",
  "vat-savitri": "Married women fast and worship the banyan tree for their husbands' long life, remembering Savitri and Satyavan.",
  "guru-purnima": "A day to honour teachers and gurus, also called Vyasa Purnima after the sage Ved Vyasa.",
  "hariyali-teej": "A monsoon festival celebrating Goddess Parvati's union with Lord Shiva, marked by women with swings, songs and fasts.",
  "nag-panchami": "Worship of the serpent deities (nagas), with offerings of milk.",
  "raksha-bandhan": "Sisters tie a rakhi on their brothers' wrists, celebrating the bond of love and protection. Tradition avoids Bhadra (Vishti karana) for tying the rakhi.",
  janmashtami: "The birth of Lord Krishna, celebrated at midnight with fasting, bhajans and the breaking of the fast after the midnight puja.",
  "hartalika-teej": "A fast by women for Goddess Parvati, remembering her devotion to Lord Shiva.",
  "ganesh-chaturthi": "The birth of Lord Ganesha and the start of the ten-day Ganeshotsav; the murti is installed at midday.",
  "anant-chaturdashi": "The last day of Ganeshotsav (Ganesh visarjan) and the worship of Lord Vishnu as Anant.",
  "pitru-amavasya": "The final day of Pitru Paksha, for remembering all ancestors with shraddha and tarpan.",
  "sharad-navratri": "Nine nights of worship of the nine forms of Goddess Durga, beginning with Ghatasthapana.",
  "durga-ashtami": "The eighth day of Navratri, when Kanya Puja is performed in many homes.",
  "maha-navami": "The ninth day of Navratri, dedicated to Goddess Siddhidatri.",
  dussehra: "Vijayadashami celebrates Lord Rama's victory over Ravana and Goddess Durga's victory over Mahishasura: the victory of good over evil.",
  "sharad-purnima": "The full moon of Ashwin, when kheer is kept in the moonlight; also celebrated as Kojagari Lakshmi Puja.",
  "karva-chauth": "Married women fast from sunrise until they see the Moon, for their husbands' wellbeing. The fast ends at moonrise.",
  dhanteras: "The first day of Diwali festivities: worship of Dhanvantari and Lakshmi, and buying metal or new utensils, done in the evening.",
  "narak-chaturdashi": "Choti Diwali, celebrating Lord Krishna's victory over Narakasura; an early-morning oil bath is traditional.",
  diwali: "The festival of lights. Lakshmi Puja is performed in the evening (pradosh kaal) on Kartik Amavasya.",
  "govardhan-puja": "Remembers Lord Krishna lifting Govardhan hill to shelter the people of Vraj; Annakut offerings are made.",
  "bhai-dooj": "Sisters pray for their brothers' long life and apply a tilak; also called Yama Dwitiya.",
  chhath: "Worship of Surya (the Sun) and Chhathi Maiya with fasting and offerings at sunset and sunrise, especially in Bihar and eastern Uttar Pradesh.",
  "kartik-purnima": "A holy bathing day; celebrated as Dev Deepawali in Varanasi with lamps on the ghats.",
  "vivah-panchami": "Celebrates the wedding of Lord Rama and Sita.",
  "vasant-panchami": "Worship of Goddess Saraswati and the welcome of spring; yellow is worn and offered.",
  "maha-shivaratri": "The great night of Lord Shiva, observed with fasting and worship through the four praharas of the night.",
  "holika-dahan": "The bonfire on the eve of Holi, remembering Prahlad's protection and Holika's defeat. Tradition avoids Bhadra for the bonfire.",
  holi: "The festival of colours, celebrating spring and the victory of good over evil.",
  "makar-sankranti": "The Sun enters Makara (Capricorn). A harvest festival celebrated as Pongal, Uttarayan, Khichdi and Magh Bihu.",
  "mesha-sankranti": "The Sun enters Mesha, the solar New Year: Baisakhi, Vishu, Puthandu and Pohela Boishakh.",
  lohri: "The Punjabi winter harvest festival, with a bonfire on the eve of Makar Sankranti.",
  onam: "Kerala's harvest festival welcoming King Mahabali, celebrated on Thiruvonam nakshatra in the month of Chingam.",
};

export function yearEvents(year: number) {
  const c = DEFAULT_CITY;
  return festivalsBetween(`${year}-01-01`, `${year}-12-31`, c.lat, c.lon, c.tz);
}

export function majorFestivalIds(year: number) {
  return [...new Set(yearEvents(year).filter((e) => e.kind === "festival").map((e) => e.id))];
}

/** Hindi descriptions for the festival pages. */
export const FESTIVAL_ABOUT_HI: Record<string, string> = {
  "chaitra-navratri": "हिंदू नववर्ष के आरंभ में माँ दुर्गा की नौ रातों की उपासना। इसी दिन उगादि और गुड़ी पड़वा (नववर्ष) भी मनाया जाता है।",
  "ram-navami": "भगवान श्रीराम का जन्मोत्सव, जो चैत्र शुक्ल नवमी को मध्याह्न में मनाया जाता है।",
  "mahavir-jayanti": "जैन धर्म के 24वें तीर्थंकर भगवान महावीर का जन्म कल्याणक।",
  "hanuman-jayanti": "उत्तर भारत में चैत्र पूर्णिमा को मनाया जाने वाला हनुमान जी का जन्मोत्सव।",
  "akshaya-tritiya": "नए कार्य, दान और खरीदारी के लिए शुभ माना जाने वाला दिन; 'अक्षय' का अर्थ है जो कभी क्षय न हो।",
  "buddha-purnima": "भगवान बुद्ध के जन्म, ज्ञान प्राप्ति और महापरिनिर्वाण का दिन।",
  "vat-savitri": "सुहागिन स्त्रियाँ पति की दीर्घायु के लिए व्रत रखकर वट वृक्ष की पूजा करती हैं, सावित्री-सत्यवान की कथा स्मरण करती हैं।",
  "guru-purnima": "गुरुओं के सम्मान का दिन, जिसे महर्षि वेदव्यास के नाम पर व्यास पूर्णिमा भी कहते हैं।",
  "hariyali-teej": "सावन में माँ पार्वती और भगवान शिव के मिलन का उत्सव; स्त्रियाँ झूले, गीत और व्रत से मनाती हैं।",
  "nag-panchami": "नाग देवताओं की पूजा का दिन, दूध अर्पित किया जाता है।",
  "raksha-bandhan": "बहनें भाइयों की कलाई पर राखी बाँधती हैं; प्रेम और रक्षा के बंधन का पर्व। राखी बाँधते समय भद्रा का त्याग किया जाता है।",
  janmashtami: "भगवान श्रीकृष्ण का जन्मोत्सव, जो निशीथ काल (मध्यरात्रि) में मनाया जाता है।",
  "hartalika-teej": "माँ पार्वती की भगवान शिव के प्रति भक्ति की स्मृति में स्त्रियों का व्रत।",
  "ganesh-chaturthi": "भगवान गणेश का जन्मोत्सव और दस दिवसीय गणेशोत्सव का आरंभ; मूर्ति स्थापना मध्याह्न में होती है।",
  "anant-chaturdashi": "गणेशोत्सव का अंतिम दिन (गणेश विसर्जन) और भगवान विष्णु के अनंत रूप की पूजा।",
  "pitru-amavasya": "पितृ पक्ष का अंतिम दिन, सभी पितरों के श्राद्ध और तर्पण के लिए।",
  "sharad-navratri": "माँ दुर्गा के नौ रूपों की नौ रातों की उपासना, घटस्थापना से आरंभ।",
  "durga-ashtami": "नवरात्रि का आठवाँ दिन, जब अनेक घरों में कन्या पूजन होता है।",
  "maha-navami": "नवरात्रि का नौवाँ दिन, माँ सिद्धिदात्री को समर्पित।",
  dussehra: "विजयादशमी: भगवान राम की रावण पर और माँ दुर्गा की महिषासुर पर विजय, यानी बुराई पर अच्छाई की जीत।",
  "sharad-purnima": "आश्विन पूर्णिमा, जब खीर चाँदनी में रखी जाती है; कोजागरी लक्ष्मी पूजा भी।",
  "karva-chauth": "सुहागिन स्त्रियाँ पति के कल्याण के लिए सूर्योदय से चंद्रोदय तक निर्जल व्रत रखती हैं; चंद्र दर्शन से व्रत खुलता है।",
  dhanteras: "दीपावली उत्सव का पहला दिन: धन्वंतरि और लक्ष्मी पूजा तथा धातु या नए बर्तन की खरीदारी, प्रदोष काल में।",
  "narak-chaturdashi": "छोटी दिवाली, भगवान कृष्ण की नरकासुर पर विजय की स्मृति; प्रातः अभ्यंग स्नान की परंपरा।",
  diwali: "दीपों का पर्व। कार्तिक अमावस्या को प्रदोष काल में लक्ष्मी पूजा की जाती है।",
  "govardhan-puja": "भगवान कृष्ण द्वारा गोवर्धन पर्वत उठाने की स्मृति; अन्नकूट का भोग।",
  "bhai-dooj": "बहनें भाइयों की दीर्घायु के लिए तिलक करती हैं; इसे यम द्वितीया भी कहते हैं।",
  chhath: "सूर्य देव और छठी मैया की उपासना, सूर्यास्त और सूर्योदय पर अर्घ्य; विशेषकर बिहार और पूर्वी उत्तर प्रदेश में।",
  "kartik-purnima": "पवित्र स्नान का दिन; वाराणसी में घाटों पर दीपों से देव दीपावली।",
  "vivah-panchami": "भगवान राम और माता सीता के विवाह का उत्सव।",
  "vasant-panchami": "माँ सरस्वती की पूजा और वसंत ऋतु का स्वागत; पीले वस्त्र पहने और अर्पित किए जाते हैं।",
  "maha-shivaratri": "भगवान शिव की महान रात्रि, व्रत और रात्रि के चारों प्रहरों में पूजा।",
  "holika-dahan": "होली की पूर्व संध्या पर होलिका दहन, प्रह्लाद की रक्षा और होलिका के अंत की स्मृति। दहन में भद्रा का त्याग किया जाता है।",
  holi: "रंगों का पर्व, वसंत और बुराई पर अच्छाई की जीत का उत्सव।",
  "makar-sankranti": "सूर्य का मकर राशि में प्रवेश; पोंगल, उत्तरायण, खिचड़ी और माघ बिहू के रूप में मनाया जाने वाला फसल पर्व।",
  "mesha-sankranti": "सूर्य का मेष राशि में प्रवेश, सौर नववर्ष: बैसाखी, विशु, पुथांडु और पोहेला बोइशाख।",
  lohri: "मकर संक्रांति की पूर्व संध्या पर अलाव के साथ पंजाब का शीतकालीन फसल पर्व।",
  onam: "राजा महाबली के स्वागत में केरल का फसल पर्व, चिंगम मास में थिरुवोणम नक्षत्र पर।",
};
