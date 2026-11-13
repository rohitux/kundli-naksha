/**
 * Hindi for the report's fixed strings, keyed by the English source — the
 * gettext arrangement, so build.ts keeps writing English and no call site
 * has to change. Anything templated (a sentence built around a computed
 * value) is not here; those are written per language in copy.ts.
 *
 * A key that no longer appears in build.ts is harmless, and a string with no
 * key simply stays English, so this file can be filled in over time.
 */
export const MESSAGES_HI: Record<string, string> = {
  /* ---- house and lord labels ---- */
  "7th house sign": "सप्तम भाव की राशि",
  "7th lord": "सप्तमेश",
  "7th sign": "सप्तम राशि",
  "7th lord's sign": "सप्तमेश की राशि",
  "7th lord strength": "सप्तमेश का बल",
  "7th lord in D9": "नवांश में सप्तमेश",
  "Planets in the 7th": "सप्तम भाव में ग्रह",
  "Aspects on the 7th": "सप्तम भाव पर दृष्टि",
  "D9 7th sign": "नवांश की सप्तम राशि",
  "Venus in D9": "नवांश में शुक्र",
  "Jupiter in D9": "नवांश में गुरु",
  "Vargottama planets": "वर्गोत्तम ग्रह",
  "10th house sign": "दशम भाव की राशि",
  "10th lord": "दशमेश",
  "10th lord in D10": "दशमांश में दशमेश",
  "Sun in D10": "दशमांश में सूर्य",
  "Saturn in D10": "दशमांश में शनि",
  "Mercury in D10": "दशमांश में बुध",
  "Planets in the 10th": "दशम भाव में ग्रह",
  "2nd lord (savings)": "द्वितीयेश (संचय)",
  "11th lord (gains)": "एकादशेश (लाभ)",
  "2nd and 11th houses": "द्वितीय और एकादश भाव",
  "5th and 7th house links": "पंचम और सप्तम भाव का संबंध",
  Lagna: "लग्न",
  "Year Lagna": "वर्ष लग्न",
  "Lord of the year Lagna": "वर्ष लग्न का स्वामी",
  Muntha: "मुन्था",
  "Karma bhava": "कर्म भाव",
  "In your chart": "आपकी कुंडली में",

  /* ---- marriage ---- */
  "Your 7th house of marriage": "विवाह का आपका सप्तम भाव",
  "The house of partnership": "साझेदारी का भाव",
  "Venus and Jupiter: love and blessing": "शुक्र और गुरु: प्रेम और आशीर्वाद",
  "The significators": "कारक ग्रह",
  "Venus (Shukra), love and harmony": "शुक्र — प्रेम और सामंजस्य",
  "Jupiter (Guru), wisdom and blessing": "गुरु — विवेक और आशीर्वाद",
  "A portrait of your future partner": "आपके भावी जीवनसाथी का चित्र",
  "Spouse indications": "जीवनसाथी के संकेत",
  "Darakaraka (Jaimini)": "दाराकारक (जैमिनि)",
  "Navamsa (D9): the chart of marriage": "नवांश (D9): विवाह का चक्र",
  "Navamsa (D9)": "नवांश (D9)",
  "Divisional chart": "वर्ग चक्र",
  "Mangal dosha, explained honestly": "मंगल दोष, बिना डराए",
  "Mangal dosha · also called Manglik or Kuja dosha": "मंगल दोष · जिसे मांगलिक या कुज दोष भी कहते हैं",
  "Marriage timing windows": "विवाह के संभावित काल",
  "Next 15 years": "अगले पंद्रह वर्ष",
  "Love or arranged marriage?": "प्रेम विवाह या पारिवारिक?",
  "Love-marriage indicators": "प्रेम विवाह के संकेत",
  "What your chart says about a self-chosen match.": "अपनी पसंद से किए विवाह के बारे में आपकी कुंडली क्या कहती है।",
  "Ashtakoota and Porutham": "अष्टकूट और पोरुथम",
  "Guna Milan": "गुण मिलान",
  "Guna Milan (Ashtakoota)": "गुण मिलान (अष्टकूट)",
  Koota: "कूट",
  Compares: "किसका मिलान",
  Score: "अंक",
  "Nadi and Bhakoot": "नाड़ी और भकूट",
  "What to look for in a partner's chart": "जीवनसाथी की कुंडली में क्या देखें",
  "Compatibility guide": "मिलान की दृष्टि",
  "Compatibility summary": "मिलान का सार",
  "The Moon signs and stars that suit you best.": "आपके लिए सबसे अनुकूल चन्द्र राशियाँ और नक्षत्र।",
  "Strengths, care points and guidance": "शक्तियाँ, ध्यान देने योग्य बातें और मार्गदर्शन",
  "Living it well": "इसे अच्छे से निभाना",
  Guidance: "मार्गदर्शन",
  "Jupiter's blessing": "गुरु का आशीर्वाद",
  "Saturn's influence": "शनि का प्रभाव",
  "Counted from": "किससे गिना",
  "Mars in house": "मंगल किस भाव में",
  "Dosha?": "दोष?",
  "Jupiter aspects your 7th house, traditionally the strongest protection for marriage: wisdom, generosity and growth through partnership.":
    "गुरु की दृष्टि आपके सप्तम भाव पर है — परंपरा में यह विवाह की सबसे बड़ी रक्षा मानी जाती है: विवेक, उदारता और साझेदारी से वृद्धि।",
  "Saturn aspects your 7th house: commitment matures with time. Marriage may come a little later or be built patiently, and it tends to last.":
    "शनि की दृष्टि आपके सप्तम भाव पर है: निभाव समय के साथ परिपक्व होता है। विवाह कुछ देर से हो सकता है या धैर्य से बनता है, और प्रायः टिकाऊ रहता है।",
  "These are traditional indications of temperament, not a description of looks or a guarantee. The most reliable signs of a good partner are shared values, kindness and communication.":
    "ये स्वभाव के पारंपरिक संकेत हैं — न रूप का वर्णन, न कोई गारंटी। अच्छे साथी की सबसे भरोसेमंद पहचान साझे मूल्य, सहृदयता और आपसी संवाद है।",
  "No strong 5th–7th links: tradition would read a family-supported or arranged introduction as natural for you, though love can of course grow within it.":
    "पंचम और सप्तम भाव के बीच प्रबल संबंध नहीं है: परंपरा इसे परिवार के सहयोग से तय हुए विवाह का संकेत मानेगी — और उसमें प्रेम पनपने में कोई बाधा नहीं।",
  "These are tendencies. Many arranged marriages are deeply romantic, and many love marriages have strong family support.":
    "ये केवल प्रवृत्तियाँ हैं। परिवार के तय किए कई विवाह बहुत प्रेमपूर्ण होते हैं, और कई प्रेम विवाहों को परिवार का पूरा साथ मिलता है।",
  "No sub-period stands out strongly in this window; marriage can still happen in any period when the wider chart and your circumstances support it.":
    "इस अवधि में कोई अन्तर्दशा विशेष रूप से उभरकर नहीं आती; फिर भी विवाह किसी भी दशा में हो सकता है, जब पूरी कुंडली और परिस्थितियाँ साथ दें।",
  "Venus is close to the Sun (combust). Its gentle qualities can feel muted; make time for romance and appreciation deliberately.":
    "शुक्र सूर्य के निकट होकर अस्त है। उसकी कोमल विशेषताएँ कुछ दबी लग सकती हैं; प्रेम और सराहना के लिए जान-बूझकर समय निकालिए।",
  "Compare both Moon nakshatras for Nadi, Gana and Yoni.": "दोनों के चन्द्र नक्षत्र नाड़ी, गण और योनि के लिए मिलाइए।",
  "Check both charts for Mangal dosha together.": "मंगल दोष दोनों कुंडलियों में साथ देखिए।",
  "Look at both 7th houses and Venus, not only the score.": "केवल अंक नहीं, दोनों के सप्तम भाव और शुक्र भी देखिए।",

  /* ---- career ---- */
  "Your 10th house of career": "आजीविका का आपका दशम भाव",
  "Career signature": "आजीविका का योग",
  "Your career planets, rated": "आपके आजीविका-ग्रह, बल सहित",
  Strength: "बल",
  "Sun, Saturn, Mercury, Jupiter and Mars scored for your career.": "सूर्य, शनि, बुध, गुरु और मंगल — आपकी आजीविका के लिए आँके गए।",
  "The fields that suit you best": "आपके लिए सबसे अनुकूल क्षेत्र",
  "Fields to explore": "देखने योग्य क्षेत्र",
  "Ranked from your chart": "आपकी कुंडली से क्रमबद्ध",
  "Job or business?": "नौकरी या व्यापार?",
  "Employment and enterprise": "सेवा और उद्यम",
  "Business inclination": "व्यापार की प्रवृत्ति",
  "Employment inclination": "सेवा की प्रवृत्ति",
  "Dashamsha (D10): the career chart": "दशमांश (D10): कर्म का चक्र",
  "Dashamsha (D10)": "दशमांश (D10)",
  "Wealth: income, savings and yogas": "धन: आय, संचय और योग",
  "Amatyakaraka (career karaka)": "अमात्यकारक (कर्म का कारक)",
  "Ashtakavarga, 10th house": "अष्टकवर्ग, दशम भाव",
  "Ashtakavarga, 11th house": "अष्टकवर्ग, एकादश भाव",
  "Your 15-year career timeline": "आपकी पंद्रह वर्ष की कर्म-रेखा",
  "How to use your strongest periods.": "अपने सबसे प्रबल कालों का उपयोग कैसे करें।",
  "When to push, sign, travel or rest.": "कब आगे बढ़ें, कब हस्ताक्षर करें, कब यात्रा करें और कब रुकें।",
  "Career moves": "करियर के कदम",
  "Money decisions": "धन के निर्णय",
  "Health routines": "स्वास्थ्य की दिनचर्या",
  "Saturn phase": "शनि का चरण",
  "No Sade Sati, Ashtama or Kantaka Shani in the next 15 years.": "अगले पंद्रह वर्षों में न साढ़ेसाती है, न अष्टम शनि, न कंटक शनि।",
  "No strong pull either way: you can succeed in a role or in your own venture; let opportunity and temperament decide.":
    "किसी एक ओर प्रबल झुकाव नहीं है: आप नौकरी में भी सफल हो सकते हैं और अपने उद्यम में भी; अवसर और स्वभाव को निर्णय करने दीजिए।",
  "No classical Raja or Dhana yoga forms strictly in your chart. That is common: wealth also comes from well-placed house lords and good dasha periods.":
    "आपकी कुंडली में कोई शास्त्रीय राजयोग या धनयोग पूर्ण रूप से नहीं बनता। यह सामान्य है: धन अच्छे स्थान पर बैठे भावेशों और शुभ दशाओं से भी आता है।",
  "Each career signature is a planet that rules or influences your 10th house, weighted by how strong it is in your chart. The strongest signature describes the work that comes most naturally; combine it with what you enjoy and are good at.":
    "हर कर्म-योग वह ग्रह है जो आपके दशम भाव का स्वामी है या उस पर प्रभाव रखता है, और उसे उसके बल के अनुपात में आँका गया है। सबसे प्रबल योग वह काम बताता है जो आपको सहज आता है; उसे अपनी रुचि और कौशल के साथ मिलाकर देखिए।",
  "The Sun shows authority and recognition, Saturn discipline and long-term success, Mercury intellect and business, Jupiter wisdom and growth, and Mars drive and execution. Your strongest planets point to the qualities employers and clients will value most in you.":
    "सूर्य अधिकार और पहचान दिखाता है, शनि अनुशासन और दीर्घकालिक सफलता, बुध बुद्धि और व्यापार, गुरु विवेक और वृद्धि, तथा मंगल लगन और काम पूरा करने की क्षमता। आपके सबसे प्रबल ग्रह बताते हैं कि नियोक्ता और ग्राहक आप में किन गुणों को सबसे अधिक महत्व देंगे।",
  "The D10 refines the 10th house: planets well placed here (own or exaltation signs) show the abilities that carry your career, and the D10 Lagna describes how you work.":
    "दशमांश दशम भाव को और स्पष्ट करता है: यहाँ अच्छी स्थिति में बैठे ग्रह (स्वराशि या उच्च के) वे क्षमताएँ बताते हैं जो आपकी आजीविका को सम्हालती हैं, और दशमांश लग्न बताता है कि आप काम कैसे करते हैं।",
  "Periods are rated by how their planets connect to your 10th, 11th, 2nd and 9th houses and by their strength. Use the high periods for job changes, launches and asking for more; use the quieter ones to build skills.":
    "दशाओं को इस आधार पर आँका गया है कि उनके ग्रह आपके दशम, एकादश, द्वितीय और नवम भाव से कैसे जुड़ते हैं, और वे कितने बलवान हैं। प्रबल काल नौकरी बदलने, कुछ नया शुरू करने और अपनी बात रखने के लिए उपयोग कीजिए; शांत काल में कौशल बढ़ाइए।",
  "Saturn's phases test patience and reward discipline: often a time of hard work that builds lasting results, not a time of misfortune.":
    "शनि के चरण धैर्य की परीक्षा लेते हैं और अनुशासन को फल देते हैं: यह प्रायः परिश्रम का समय होता है जो टिकाऊ परिणाम गढ़ता है, दुर्भाग्य का समय नहीं।",

  /* ---- the year ahead ---- */
  "Solar return": "सूर्य वापसी",
  Vimshottari: "विंशोत्तरी",
  "Vimshottari dasha": "विंशोत्तरी दशा",
  Gochara: "गोचर",
  "Saturn and Jupiter transits": "शनि और गुरु का गोचर",
  "Saturn and your Moon": "शनि और आपका चन्द्रमा",
  "Saturn, Jupiter, Rahu": "शनि, गुरु, राहु",
  "The big transits, for your chart": "बड़े गोचर, आपकी कुंडली के लिए",
  "Saturn into Aries and Jupiter's moves, counted from your Moon and Lagna.": "शनि का मेष में प्रवेश और गुरु की चाल, आपके चन्द्रमा और लग्न से गिनकर।",
  "Jupiter's growth transits fall outside this window.": "गुरु के वृद्धिकारक गोचर इस अवधि के बाहर पड़ते हैं।",
  "Month by month": "महीने-दर-महीने",
  "Best months": "सर्वोत्तम महीने",
  Month: "महीना",
  "A timeline for the months ahead.": "आने वाले महीनों का क्रम।",
  "Mudda dasha: the year's planetary periods": "मुद्दा दशा: वर्ष की ग्रह-दशाएँ",
  "Your annual sub-periods with dates.": "वर्ष की अन्तर्दशाएँ, तिथियों सहित।",
  "Mudda dasha divides the solar year among the nine planets. Each period highlights its planet's themes in your Varshphal.":
    "मुद्दा दशा सौर वर्ष को नौ ग्रहों में बाँटती है। हर दशा आपके वर्षफल में उस ग्रह के विषयों को उभारती है।",
  "The Mahadasha sets the chapter, the Antardasha the theme of the season and the Pratyantardasha (shown above) the flavour of each few weeks. Stronger planets in your chart give smoother periods.":
    "महादशा अध्याय तय करती है, अन्तर्दशा उस मौसम का विषय, और प्रत्यन्तर्दशा (ऊपर दी गई) कुछ सप्ताहों का रंग। कुंडली में जो ग्रह अधिक बलवान हैं, उनकी दशाएँ अधिक सहज बीतती हैं।",
  "Transits are read from the Moon (classical gochara) and, for timing life areas, from the Lagna. A favourable transit opens doors; a challenging one asks for patience in that house's matters.":
    "गोचर चन्द्रमा से देखा जाता है (शास्त्रीय गोचर), और जीवन के क्षेत्रों का समय देखने के लिए लग्न से भी। अनुकूल गोचर राह खोलता है; कठिन गोचर उस भाव के विषयों में धैर्य माँगता है।",
  "From your Moon": "आपके चन्द्रमा से",
  "From your Lagna": "आपके लग्न से",
  Event: "घटना",
  Phase: "चरण",
  From: "से",
  Date: "तिथि",
  Period: "दशा",
  Themes: "विषय",
  Count: "संख्या",
  Yoga: "योग",
  Planets: "ग्रह",
  "Next steps": "आगे क्या करें",

  /* ---- baby names ---- */
  "Your baby's birth star": "आपके शिशु का जन्म नक्षत्र",
  "Janma nakshatra": "जन्म नक्षत्र",
  Nakshatra: "नक्षत्र",
  "Nakshatra lord": "नक्षत्र स्वामी",
  "Deity and symbol": "देवता और प्रतीक",
  Gana: "गण",
  Pada: "पाद",
  "Rashi (Moon sign)": "राशि (चन्द्र राशि)",
  "The lucky first syllable": "शुभ प्रथम अक्षर",
  Namakshar: "नामाक्षर",
  Syllable: "अक्षर",
  "Rashi letters": "राशि अक्षर",
  "Name letters for families who follow the rashi.": "उन परिवारों के लिए नामाक्षर जो राशि से नाम रखते हैं।",
  "Top 10 picks": "चुनिंदा दस नाम",
  "Best matches": "सर्वोत्तम मेल",
  "With meanings": "अर्थ सहित",
  Numerology: "अंक ज्योतिष",
  "Moolank and Bhagyank": "मूलांक और भाग्यांक",
  "Moolank (birth number)": "मूलांक",
  "Bhagyank (destiny number)": "भाग्यांक",
  "Lucky days": "शुभ दिन",
  "Lucky colours": "शुभ रंग",
  "Naming ceremony dates": "नामकरण की तिथियाँ",
  "Namkaran muhurat": "नामकरण मुहूर्त",
  "Picks favour names that begin with your baby's own pada syllable, then the same nakshatra, close sounds and rashi letters. Five stars: the name number equals the baby's Moolank or Bhagyank; four stars: a traditional friend number.":
    "चुनाव में पहले वे नाम आते हैं जो शिशु के अपने पाद अक्षर से शुरू होते हैं, फिर उसी नक्षत्र के, फिर मिलते-जुलते स्वर और राशि अक्षर। पाँच चिह्न: नाम का अंक शिशु के मूलांक या भाग्यांक के बराबर; चार चिह्न: परंपरा में मित्र अंक।",
  "Traditionally Namkaran is held on the 11th or 12th day after birth, or on an auspicious day soon after. Dates are checked for tithi, nakshatra, weekday and the baby's Tarabala and Chandrabala, in the birth city.":
    "परंपरा में नामकरण जन्म के ग्यारहवें या बारहवें दिन होता है, या उसके बाद किसी शुभ दिन। तिथियाँ जन्म नगर के लिए तिथि, नक्षत्र, वार तथा शिशु के ताराबल और चन्द्रबल से जाँची गई हैं।",
  "No strongly favourable naming dates fall in this window; consult the free Muhurat tool for later dates.":
    "इस अवधि में कोई विशेष शुभ नामकरण तिथि नहीं मिली; आगे की तिथियों के लिए मुफ़्त मुहूर्त टूल देखिए।",

  /* ---- wedding muhurat ---- */
  "The couple at a glance": "वर-वधू, एक नज़र में",
  "Bride and groom": "वर और वधू",
  "Wedding city": "विवाह नगर",
  Ashtakoota: "अष्टकूट",
  Calendar: "पंचांग",
  "Good dates for both": "दोनों के लिए शुभ तिथियाँ",
  "Ranked for both of you": "दोनों के लिए क्रमबद्ध",
  "Every good date, month by month": "हर शुभ तिथि, महीने-दर-महीने",
  "★ marks excellent dates.": "★ अत्यंत शुभ तिथियों का चिह्न है।",
  "Periods to avoid": "वर्जित काल",
  "Seasonal bars": "ऋतु-वर्जन",
  "No seasonal bars fall in your window.": "आपकी अवधि में कोई ऋतु-वर्जन नहीं पड़ता।",
  "Engagement and griha pravesh": "सगाई और गृह प्रवेश",
  "Related ceremonies": "अन्य संस्कार",
  "Good dates before and after the wedding.": "विवाह से पहले और बाद की शुभ तिथियाँ।",
  "Planning checklist": "तैयारी की सूची",
  "Engagement dates are checked as general auspicious days for both of you; griha pravesh dates follow the main wedding date.":
    "सगाई की तिथियाँ दोनों के लिए सामान्य शुभ दिनों के रूप में जाँची गई हैं; गृह प्रवेश की तिथियाँ मुख्य विवाह तिथि के बाद की हैं।",
  "No day in this window is good for both birth stars. Try a longer window or different months.":
    "इस अवधि में कोई दिन दोनों के जन्म नक्षत्रों के लिए शुभ नहीं है। अवधि बढ़ाकर या दूसरे महीने चुनकर देखिए।",
  "No clear engagement or griha pravesh date falls inside the window you chose. Widen the window on the form and these will fill in.":
    "आपकी चुनी हुई अवधि में सगाई या गृह प्रवेश की कोई स्पष्ट तिथि नहीं पड़ती। फ़ॉर्म में अवधि बढ़ाइए, ये अपने आप भर जाएँगी।",
  "Weddings are traditionally avoided during Kharmas (Sun in Dhanu or Meena), Chaturmas (Devshayani to Dev Uthani Ekadashi), Adhika maas, and when Venus or Jupiter is combust. Customs vary by region; your family priest may follow local practice.":
    "परंपरा में विवाह खरमास (सूर्य का धनु या मीन में होना), चातुर्मास (देवशयनी से देवउठनी एकादशी तक), अधिक मास, और शुक्र या गुरु के अस्त रहने पर नहीं किया जाता। रीतियाँ क्षेत्र के अनुसार बदलती हैं; आपके कुल पुरोहित स्थानीय परंपरा मान सकते हैं।",
  "Shortlist two or three dates from the top 10 and check venue availability early: popular muhurat dates book fast.":
    "दस में से दो-तीन तिथियाँ छाँटकर स्थान की उपलब्धता जल्दी देख लीजिए: लोकप्रिय मुहूर्त की तिथियाँ तेज़ी से बुक हो जाती हैं।",
  "Keep a back-up date in a different month in case of travel or family needs.": "यात्रा या पारिवारिक कारणों के लिए किसी दूसरे महीने की एक वैकल्पिक तिथि भी रख लीजिए।",
  "Plan the engagement on one of the dates listed in this report.": "सगाई इस रिपोर्ट में दी गई तिथियों में से किसी एक पर रखिए।",
  "Confirm the exact time window with your family priest; the windows shown avoid Rahu Kaal and other inauspicious periods.":
    "सटीक समय अपने कुल पुरोहित से पक्का कर लीजिए; यहाँ दिए गए समय राहु काल और अन्य अशुभ कालों से बचाकर निकाले गए हैं।",
  "Enjoy the process: a good muhurat supports a marriage, and the care you give each other sustains it.":
    "इस पूरी तैयारी का आनंद लीजिए: शुभ मुहूर्त विवाह को सहारा देता है, और एक-दूसरे का ध्यान उसे निभाता है।",

  /* ---- report titles ---- */
  "Marriage and Compatibility Report": "विवाह एवं गुण मिलान पत्रिका",
  "Career and Money Report": "आजीविका एवं धन पत्रिका",
  "Baby Name Report": "नामकरण पत्रिका",
  "Wedding Muhurat Report": "विवाह मुहूर्त पत्रिका",
  "Calm and practical": "शांत और व्यावहारिक",
  "Love and family": "प्रेम और परिवार",
};

/* ------------------------------------------------------------------ */
/* Names the engine composes its reasons from                           */
/* ------------------------------------------------------------------ */

const TITHI_HI: Record<string, string> = {
  Pratipada: "प्रतिपदा", Dwitiya: "द्वितीया", Tritiya: "तृतीया", Chaturthi: "चतुर्थी", Panchami: "पंचमी",
  Shashthi: "षष्ठी", Saptami: "सप्तमी", Ashtami: "अष्टमी", Navami: "नवमी", Dashami: "दशमी",
  Ekadashi: "एकादशी", Dwadashi: "द्वादशी", Trayodashi: "त्रयोदशी", Chaturdashi: "चतुर्दशी",
  Purnima: "पूर्णिमा", Amavasya: "अमावस्या",
};
const PAKSHA_HI: Record<string, string> = { Shukla: "शुक्ल", Krishna: "कृष्ण" };
const WEEKDAY_HI: Record<string, string> = {
  Sunday: "रविवार", Monday: "सोमवार", Tuesday: "मंगलवार", Wednesday: "बुधवार", Thursday: "गुरुवार", Friday: "शुक्रवार", Saturday: "शनिवार",
};
const TARA_HI: Record<string, string> = {
  Janma: "जन्म", Sampat: "सम्पत्", Vipat: "विपत्", Kshema: "क्षेम", Pratyari: "प्रत्यरि",
  Sadhaka: "साधक", Vadha: "वध", Mitra: "मित्र", "Ati-mitra": "अति-मित्र",
};
const YOGA_HI: Record<string, string> = {
  Vishkambha: "विष्कम्भ", Priti: "प्रीति", Ayushman: "आयुष्मान", Saubhagya: "सौभाग्य", Shobhana: "शोभन",
  Atiganda: "अतिगण्ड", Sukarma: "सुकर्मा", Dhriti: "धृति", Shula: "शूल", Ganda: "गण्ड", Vriddhi: "वृद्धि",
  Dhruva: "ध्रुव", Vyaghata: "व्याघात", Harshana: "हर्षण", Vajra: "वज्र", Siddhi: "सिद्धि",
  Vyatipata: "व्यतीपात", Variyana: "वरीयान", Parigha: "परिघ", Shiva: "शिव", Siddha: "सिद्ध",
  Sadhya: "साध्य", Shubha: "शुभ", Shukla: "शुक्ल", Brahma: "ब्रह्म", Indra: "इन्द्र", Vaidhriti: "वैधृति",
};
const NAK_HI: Record<string, string> = {
  Ashwini: "अश्विनी", Bharani: "भरणी", Krittika: "कृत्तिका", Rohini: "रोहिणी", Mrigashira: "मृगशिरा",
  Ardra: "आर्द्रा", Punarvasu: "पुनर्वसु", Pushya: "पुष्य", Ashlesha: "आश्लेषा", Magha: "मघा",
  "Purva Phalguni": "पूर्वा फाल्गुनी", "Uttara Phalguni": "उत्तरा फाल्गुनी", Hasta: "हस्त", Chitra: "चित्रा",
  Swati: "स्वाति", Vishakha: "विशाखा", Anuradha: "अनुराधा", Jyeshtha: "ज्येष्ठा", Mula: "मूल",
  "Purva Ashadha": "पूर्वाषाढ़ा", "Uttara Ashadha": "उत्तराषाढ़ा", Shravana: "श्रवण", Dhanishta: "धनिष्ठा",
  Shatabhisha: "शतभिषा", "Purva Bhadrapada": "पूर्वा भाद्रपद", "Uttara Bhadrapada": "उत्तरा भाद्रपद", Revati: "रेवती",
};

const tithi = (paksha: string, name: string) => `${PAKSHA_HI[paksha] ?? paksha} ${TITHI_HI[name] ?? name}`;
const ordHi = (n: number) => `${n}वें`;

/**
 * The engine composes its reasons from a name and a frame ("Hasta nakshatra
 * is recommended"). Translating the frame and looking the name up keeps the
 * engine untouched, so the free muhurat and matching tools are unaffected.
 */
export const PATTERNS_HI: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
  [/^(Shukla|Krishna) ([A-Za-z]+) is a usable tithi$/, (m) => `${tithi(m[1]!, m[2]!)} तिथि इस कार्य के लिए उपयुक्त है`],
  [/^(Shukla|Krishna) ([A-Za-z]+) is a Rikta \(empty\) tithi$/, (m) => `${tithi(m[1]!, m[2]!)} रिक्ता तिथि है`],
  [/^(Shukla|Krishna) ([A-Za-z]+)$/, (m) => tithi(m[1]!, m[2]!)],
  [/^(Purnima|Amavasya)$/, (m) => TITHI_HI[m[1]!]!],
  [/^([A-Za-z]+day) suits this$/, (m) => `${WEEKDAY_HI[m[1]!] ?? m[1]} इस कार्य के लिए अनुकूल है`],
  [/^([A-Za-z]+day) is not preferred for this$/, (m) => `${WEEKDAY_HI[m[1]!] ?? m[1]} इस कार्य के लिए उपयुक्त नहीं`],
  [/^([A-Za-z]+(?: [A-Za-z]+)?) nakshatra is recommended$/, (m) => `${NAK_HI[m[1]!] ?? m[1]} नक्षत्र अनुशंसित है`],
  [/^([A-Za-z]+(?: [A-Za-z]+)?) nakshatra is not among the recommended ones$/, (m) => `${NAK_HI[m[1]!] ?? m[1]} नक्षत्र अनुशंसित नक्षत्रों में नहीं है`],
  [/^([A-Za-z-]+) tara for you$/, (m) => `आपके लिए ${TARA_HI[m[1]!] ?? m[1]} तारा`],
  [/^Chandrabala: the Moon in your (\d+)(?:st|nd|rd|th)$/, (m) => `चन्द्रबल: चन्द्रमा आपके ${ordHi(Number(m[1]))} भाव में`],
  [/^Chandrashtama: the Moon transits your 8th$/, () => "चन्द्राष्टम: चन्द्रमा आपके अष्टम भाव से जा रहा है"],
  [/^([A-Za-z]+) yoga$/, (m) => `${YOGA_HI[m[1]!] ?? m[1]} योग`],
  [/^([A-Za-z]+(?: [A-Za-z]+)?)$/, (m) => NAK_HI[m[1]!] ?? m[1]!],
];

/** Fixed muhurta and matching strings that carry no name. */
export const MESSAGES_HI_EXTRA: Record<string, string> = {
  "Amavasya (new moon)": "अमावस्या",
  "Late Krishna paksha (waning Moon)": "कृष्ण पक्ष का उत्तरार्ध (क्षीण चन्द्रमा)",
  "Vishti (Bhadra) karana at sunrise": "सूर्योदय पर विष्टि (भद्रा) करण",
  "Adhika (Purushottam) maas": "अधिक (पुरुषोत्तम) मास",
  Kharmas: "खरमास",
  Chaturmas: "चातुर्मास",
  "Above average": "औसत से ऊपर",
  "Jupiter's transit supports": "गुरु का गोचर साथ देता है",
  "Close sound": "मिलता-जुलता स्वर",
  "Lucky syllable": "शुभ अक्षर",
  "Rashi letter": "राशि अक्षर",
  "Same nakshatra": "वही नक्षत्र",
  Varna: "वर्ण",
  Vashya: "वश्य",
  Tara: "तारा",
  Yoni: "योनि",
  "Graha Maitri": "ग्रह मैत्री",
  Gana: "गण",
  Bhakoot: "भकूट",
  Nadi: "नाड़ी",
  "Kantaka Shani": "कंटक शनि",
  "Ashtama Shani": "अष्टम शनि",
  "Sade Sati": "साढ़ेसाती",
};

/* The koota descriptions the matcher writes, and the rest of the fixed copy. */
Object.assign(MESSAGES_HI_EXTRA, {
  "Temperament and approach to work, from the Moon sign's element.": "स्वभाव और काम का ढंग, चन्द्र राशि के तत्व से।",
  "Mutual influence and attraction, from the Moon sign's nature.": "आपसी प्रभाव और आकर्षण, चन्द्र राशि के स्वभाव से।",
  "Wellbeing and fortune, by counting nakshatras from each person to the other.": "कुशल और भाग्य, एक-दूसरे के नक्षत्रों की गिनती से।",
  "Physical and instinctive compatibility, from each nakshatra's animal symbol.": "शारीरिक और सहज अनुकूलता, हर नक्षत्र की योनि से।",
  "Mental affinity and friendship, from the lords of the two Moon signs.": "मानसिक मेल और मित्रता, दोनों चन्द्र राशियों के स्वामियों से।",
  "Temperament, from each nakshatra's gana: Deva, Manushya or Rakshasa.": "स्वभाव, हर नक्षत्र के गण से: देव, मनुष्य या राक्षस।",
  "Family welfare and shared prosperity, from the distance between the two Moon signs.": "कुल की कुशलता और साझा समृद्धि, दोनों चन्द्र राशियों की दूरी से।",
  "Constitution (Adi, Madhya, Antya nadi), from the nakshatras.": "प्रकृति (आदि, मध्य, अन्त्य नाड़ी), नक्षत्रों से।",

  "An empty 7th is common and neutral": "सप्तम भाव का खाली होना सामान्य है और तटस्थ भी",
  "Same sign in D1 and D9: extra strength": "लग्न और नवांश में एक ही राशि: अतिरिक्त बल",
  "Mars in an initiative house adds entrepreneurial drive.": "पहल के भाव में मंगल उद्यमशीलता बढ़ाता है।",
  "A sensible path is often to gain experience in a job first, then build your own venture during a strong dasha period.":
    "प्रायः समझदारी इसी में है कि पहले नौकरी में अनुभव लें, फिर किसी प्रबल दशा में अपना उद्यम खड़ा करें।",
  "Invest in skills during quieter periods; they compound in strong ones.": "शांत कालों में कौशल बढ़ाइए; प्रबल कालों में उसी का फल मिलता है।",
  "Astrology shows tendencies. Your skills, network and choices do the rest.": "ज्योतिष प्रवृत्ति बताता है। आगे का काम आपके कौशल, संपर्क और निर्णय करते हैं।",
  "Mars energy in partnership: agree on how you handle disagreements before they arise.":
    "साझेदारी में मंगल की ऊर्जा: मतभेद आने से पहले ही तय कर लीजिए कि उन्हें कैसे सुलझाएँगे।",
  "Jupiter blesses the 7th house.": "गुरु सप्तम भाव को आशीर्वाद देता है।",
  "Mangal dosha present (read calmly inside).": "मंगल दोष है (भीतर शांत मन से पढ़िए)।",
  "Mangal dosha is present": "मंगल दोष है",
  "Within the traditional range": "परंपरागत सीमा के भीतर",
  "Mars sits in one of the traditional houses. In matching, the classical advice is simply to prefer a partner who also has Mangal dosha, or a chart where the same houses are strong. It is a matching factor, not a flaw in you.":
    "मंगल उन्हीं भावों में से एक में बैठा है जिन्हें परंपरा गिनती है। मिलान में शास्त्रीय सलाह बस इतनी है कि ऐसा साथी चुनें जिसकी कुंडली में भी मंगल दोष हो, या जिसमें वही भाव बलवान हों। यह मिलान का एक कारक है, आप में कोई कमी नहीं।",
  "One of three temperament groups every nakshatra belongs to. Despite the name, it means forthright and strong-willed, not malevolent; it is used only for matching, never as a judgement on a child.":
    "हर नक्षत्र तीन गणों में से किसी एक का होता है। नाम से भ्रम न हो — इसका अर्थ है स्पष्टवादी और दृढ़ निश्चय वाला, दुष्ट नहीं; इसका उपयोग केवल मिलान में होता है, किसी बच्चे पर निर्णय के लिए कभी नहीं।",
  "One of three temperament groups every nakshatra belongs to: gentle and cooperative by nature.":
    "हर नक्षत्र तीन गणों में से किसी एक का होता है: यह गण स्वभाव से कोमल और सहयोगी है।",
  "One of three temperament groups every nakshatra belongs to: a balance of warmth and self-interest, the most common group.":
    "हर नक्षत्र तीन गणों में से किसी एक का होता है: यह गण स्नेह और अपने हित के बीच संतुलन रखता है, और सबसे सामान्य है।",
  "Acceptable. 18 of 36 is the traditional threshold.": "स्वीकार्य। परंपरा में 36 में से 18 की सीमा मानी जाती है।",
  "Very good. 18 of 36 is the traditional threshold.": "बहुत अच्छा। परंपरा में 36 में से 18 की सीमा मानी जाती है।",
  "· The D10 Lagna moves about every 12 minutes, so it is time-sensitive.": "· दशमांश लग्न लगभग हर 12 मिनट में बदलता है, इसलिए यह समय के प्रति संवेदनशील है।",
  "A Saturn phase is active for your Moon.": "आपके चन्द्रमा पर शनि का एक चरण चल रहा है।",
  "Griha pravesh": "गृह प्रवेश",
  "Griha pravesh, alternative": "गृह प्रवेश, वैकल्पिक",
  "Engagement / roka": "सगाई / रोका",
  "Engagement, alternative": "सगाई, वैकल्पिक",
  "Venus as Yogakaraka": "योगकारक शुक्र",
  "Raja Yoga (kendra–trikona)": "राजयोग (केन्द्र–त्रिकोण)",
  "Jupiter combust (asta)": "गुरु अस्त",
  "Venus combust (asta)": "शुक्र अस्त",
  "Coiled serpent": "कुंडली मारे सर्प",
  Career: "आजीविका",
  Health: "स्वास्थ्य",
  "Leaning: business.": "झुकाव: व्यापार।",
  "Leaning: employment.": "झुकाव: सेवा।",
});

/** A second pass of patterns, for sentences built around a figure or a month. */
export const PATTERNS_HI_2: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
  [/^Guna Milan ([\d.]+) of 36\.$/, (m) => `गुण मिलान ${m[1]} / 36।`],
  [/^Guna Milan ([\d.]+)\/36$/, (m) => `गुण मिलान ${m[1]}/36`],
  [/^(\d+) names with meanings and numbers\.$/, (m) => `${m[1]} नाम, अर्थ और अंक सहित।`],
  [/^(\d+) names for your baby$/, (m) => `आपके शिशु के लिए ${m[1]} नाम`],
  [/^(\d+) periods to avoid\.$/, (m) => `${m[1]} वर्जित काल।`],
  [/^(\d+) months with usable dates\.$/, (m) => `${m[1]} महीनों में उपयुक्त तिथियाँ।`],
  [/^(\d+) wealth or power yogas\.$/, (m) => `${m[1]} धन या राजयोग।`],
  [/^(\d+) bindus$/, (m) => `${m[1]} बिंदु`],
  [/^Age (\d+)$/, (m) => `आयु ${m[1]}`],
  [/^Age (\d+) · Jupiter's transit supports$/, (m) => `आयु ${m[1]} · गुरु का गोचर साथ देता है`],
  [/^Your dashas in (\d{4})$/, (m) => `${m[1]} की आपकी दशाएँ`],
  [/^Your Varshphal chart for (\d{4})$/, (m) => `${m[1]} की आपकी वर्ष कुंडली`],
  [/^Your (\d{4}) planner$/, (m) => `${m[1]} की योजना`],
  [/^Kantaka Shani in (\d{4})$/, (m) => `${m[1]} में कंटक शनि`],
  [/^Ashtama Shani in (\d{4})$/, (m) => `${m[1]} में अष्टम शनि`],
  [/^Sade Sati in (\d{4})$/, (m) => `${m[1]} में साढ़ेसाती`],
  [/^Saturn and your Moon in (\d{4})$/, (m) => `${m[1]} में शनि और आपका चन्द्रमा`],
  [/^January to December (\d{4})$/, (m) => `जनवरी से दिसम्बर ${m[1]}`],
  [/^Your top (\d+) wedding dates$/, (m) => `आपकी ${m[1]} सर्वोत्तम विवाह तिथियाँ`],
  [/^Compatibility with (.+)$/, (m) => `${m[1]} के साथ गुण मिलान`],
  [/^Wedding in (.+)$/, (m) => `${m[1]} में विवाह`],
  [/^(.+): Moon sign$/, (m) => `${m[1]}: चन्द्र राशि`],
  [/^Top pick: (.+?) \((.+?)\)\.$/, (m) => `सर्वोत्तम चुनाव: ${m[1]} (${MESSAGES_HI_EXTRA[m[2]!] ?? m[2]})।`],
  [/^Top pick: (.+)$/, (m) => `सर्वोत्तम चुनाव: ${m[1]}`],
  [/^Rashi: (.+)\.$/, (m) => `राशि: ${m[1]}।`],
  [/^In the (.+?) house, (.+)$/, (m) => `${m[1]} भाव में, ${m[2]}`],
  [/^In (.+)$/, (m) => `${m[1]} में`],
  [/^Go gently in (.+) and (.+)\.$/, (m) => `${mn(m[1]!)} और ${mn(m[2]!)} में सँभलकर चलिए।`],
  [/^Best months: (.+)\.$/, (m) => `सर्वोत्तम महीने: ${monthList(m[1]!)}।`],
];

const MONTH_HI: Record<string, string> = {
  January: "जनवरी", February: "फ़रवरी", March: "मार्च", April: "अप्रैल", May: "मई", June: "जून",
  July: "जुलाई", August: "अगस्त", September: "सितम्बर", October: "अक्टूबर", November: "नवम्बर", December: "दिसम्बर",
};
const SIGN_EN_HI: Record<string, string> = {
  Aries: "मेष", Taurus: "वृषभ", Gemini: "मिथुन", Cancer: "कर्क", Leo: "सिंह", Virgo: "कन्या",
  Libra: "तुला", Scorpio: "वृश्चिक", Sagittarius: "धनु", Capricorn: "मकर", Aquarius: "कुम्भ", Pisces: "मीन",
};
const PLANET_EN_HI: Record<string, string> = {
  Sun: "सूर्य", Moon: "चन्द्र", Mars: "मंगल", Mercury: "बुध", Jupiter: "गुरु", Venus: "शुक्र", Saturn: "शनि", Rahu: "राहु", Ketu: "केतु",
};
/** A clause the engine or a builder appends whole; looked up with or without
 *  its full stop, so a pattern can hand the tail straight to it. */
const tail = (x: string) => {
  const direct = MESSAGES_HI_EXTRA[x];
  if (direct) return direct;
  const hit = MESSAGES_HI_EXTRA[x.replace(/\.$/, "")];
  return hit ? `${hit}।` : x;
};
const sg = (x: string) => SIGN_EN_HI[x] ?? x;
const pl = (x: string) => PLANET_EN_HI[x] ?? x;
const mn = (x: string) => MONTH_HI[x] ?? x;
const monthList = (s: string) => s.split(/,\s*/).map(mn).join(", ");

/** The last pass: sentences the builders assemble from several values. */
const COLOUR_HI: Record<string, string> = {
  Gold: "सुनहरा", orange: "नारंगी", yellow: "पीला", White: "सफ़ेद", cream: "क्रीम", "light green": "हल्का हरा",
  Yellow: "पीला", purple: "बैंगनी", Blue: "नीला", grey: "धूसर", Green: "हरा", "light grey": "हल्का धूसर",
  Pink: "गुलाबी", white: "सफ़ेद", "light blue": "हल्का नीला", "Dark blue": "गहरा नीला", black: "काला",
  Red: "लाल", coral: "मूँगा",
};
const colourList = (s: string) => s.split(/,\s*/).map((c) => COLOUR_HI[c] ?? c).join(", ");
const dayList = (s: string) => s.split(/,\s*/).map((d) => WEEKDAY_HI[d] ?? d).join(", ");

export const PATTERNS_HI_3: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
  [/^The D10 Lagna moves about every (\d+) minutes, so it is time-sensitive\.$/, (m) => `दशमांश लग्न लगभग हर ${m[1]} मिनट में बदलता है, इसलिए यह समय के प्रति संवेदनशील है।`],
  [/^The D10 Lagna needs an accurate birth time\.$/, () => "दशमांश लग्न के लिए सही जन्म समय चाहिए।"],
  [/^((?:Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)(?:, (?:Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday))*)$/, (m) => dayList(m[1]!)],
  [/^((?:Gold|White|Yellow|Blue|Green|Pink|Red|Dark blue)[A-Za-z ,]*)$/, (m) => colourList(m[1]!)],
  [/^Mars sits in one of the traditional houses\. In matching, the classical advice is simply to prefer a partner who also has Mangal dosha, or a chart where it is cancelled\. It is not a curse; a large share of all charts meet this condition\.$/,
    () => "मंगल उन्हीं भावों में से एक में बैठा है जिन्हें परंपरा गिनती है। मिलान में शास्त्रीय सलाह बस इतनी है कि ऐसा साथी चुनें जिसकी कुंडली में भी मंगल दोष हो, या जिसमें वह निरस्त हो जाता हो। यह कोई श्राप नहीं; बहुत बड़ी संख्या में कुंडलियाँ इस स्थिति में आती हैं।"],
  [/^Every day in your window has been scored for vivah muhurat and checked against both birth stars \(Tarabala and Chandrabala\)\. (\d+) days qualify as good or excellent for both of you\.$/,
    (m) => `आपकी चुनी हुई अवधि का हर दिन विवाह मुहूर्त के लिए आँका गया है और दोनों के जन्म नक्षत्रों (ताराबल और चन्द्रबल) से जाँचा गया है। इनमें ${m[1]} दिन दोनों के लिए शुभ या अत्यंत शुभ निकले।`],
  [/^South Indian Porutham: (\d+) of 10 matched(.*?)\. Mangal: (.+)$/,
    (m) => `दक्षिण भारतीय पोरुथम: 10 में से ${m[1]} मिले${m[2]!.includes("Rajju") ? "; रज्जु या वेध पर ध्यान चाहिए" : ", रज्जु और वेध स्पष्ट"}। मंगल: ${tail(m[3]!)}`],
  [/^Nadi dosha is present\. No Bhakoot dosha\. (.+)$/,
    (m) => `नाड़ी दोष है। भकूट दोष नहीं है। ${tail(m[1]!)}`],
  [/^Houses with more than 28 Sarvashtakavarga bindus give stronger results\. Your 2nd house has (\d+) and your 11th (\d+): (.+)$/,
    (m) => `जिन भावों में सर्वाष्टकवर्ग के 28 से अधिक बिंदु हों, वे अधिक बल देते हैं। आपके द्वितीय भाव में ${m[1]} और एकादश में ${m[2]} बिंदु हैं: ${tail(m[3]!)}`],
  [/^Partnership in your chart is shaped by ([A-Za-z]+) on the 7th house and an? (.+) Venus\.$/,
    (m) => `आपकी कुंडली में साझेदारी सप्तम भाव की ${sg(m[1]!)} राशि और ${m[2]!.replace("balanced", "संतुलित").replace("strong", "बलवान").replace("weak", "क्षीण")} शुक्र से बनती है।`],
  [/^Venus in ([A-Za-z]+) in the D9 colours the inner tone of your marriage\.$/,
    (m) => `नवांश में ${sg(m[1]!)} राशि का शुक्र आपके विवाह का भीतरी रंग तय करता है।`],
  [/^([A-Za-z]+) rules houses (\d+) and (\d+) for an? ([A-Za-z]+) Lagna\.$/,
    (m) => `${sg(m[4]!)} लग्न के लिए ${pl(m[1]!)} ${m[2]} और ${m[3]} भावों का स्वामी है।`],
  /* Yoga evidence is a "; "-joined list of clauses; yogaWhy translates each. */
  [/^([A-Za-z]+) \(lord of (\d+)\)/, (m) => yogaWhy(m.input!)],
  [/^([A-Za-z]+) (\d{4}): A strong month, especially for (money|career|both)\.$/,
    (m) => `${mn(m[1]!)} ${m[2]}: प्रबल महीना, विशेषकर ${m[3] === "money" ? "धन" : m[3] === "career" ? "आजीविका" : "दोनों"} के लिए।`],
  [/^([A-Za-z]+) (\d{4}): A month to consolidate: protect (money|career|both) and avoid big risks\.$/,
    (m) => `${mn(m[1]!)} ${m[2]}: सम्हलने का महीना: ${m[3] === "money" ? "धन" : m[3] === "career" ? "आजीविका" : "दोनों"} की रक्षा कीजिए और बड़े जोखिम से बचिए।`],
  [/^([A-Za-z]+) (\d{4})$/, (m) => `${mn(m[1]!)} ${m[2]}`],
  [/^([A-Za-z]+(?: [A-Za-z]+)?), pada (\d+)$/, (m) => `${NAK_HI[m[1]!] ?? m[1]}, ${m[2]} पाद`],
  [/^(\d{1,2}:\d{2}) local time$/, (m) => `${m[1]} स्थानीय समय`],
  [/^([A-Za-z]+) \(([A-Za-z]+)\)$/, (m) => (SIGN_EN_HI[m[1]!] ? `${sg(m[1]!)} (${m[2]})` : m[0]!)],
  [/^(January|February|March|April|May|June|July|August|September|October|November|December)(, (?:January|February|March|April|May|June|July|August|September|October|November|December))+$/,
    (m) => monthList(m[0]!)],
  [/^Your baby's pada$/, () => "आपके शिशु का पाद"],
  [/^([A-Za-z]+)$/, (m) => SIGN_EN_HI[m[1]!] ?? NAK_HI[m[1]!] ?? m[1]!],
];

/* Baby-name meanings. Short glosses, so they are a lookup rather than prose. */
Object.assign(MESSAGES_HI_EXTRA, {
  Arjuna: "अर्जुन", God: "ईश्वर", "Goddess Durga": "देवी दुर्गा", "Goddess Durga; a raga": "देवी दुर्गा; एक राग",
  "Goddess Lakshmi": "देवी लक्ष्मी", "Goddess Parvati": "देवी पार्वती", "Goddess Saraswati": "देवी सरस्वती",
  "Goddess Sita": "देवी सीता", "I am that": "सोऽहम्", '"I am that"': "सोऽहम्",
  "India; brother of Lord Rama": "भारत; श्रीराम के भाई", "India; brother of Rama": "भारत; राम के भाई",
  Krishna: "कृष्ण", "Krishna's beloved": "कृष्ण की प्रिया", "Krishna, dark as a rain cloud": "कृष्ण, मेघ-श्याम",
  Kunti: "कुन्ती", Lakshmi: "लक्ष्मी", "Lord Ganesha": "श्रीगणेश", "Lord Ganesha; the fourth Veda": "श्रीगणेश; चौथा वेद",
  "Lord Krishna": "श्रीकृष्ण", "Lord Krishna, dark as a cloud": "श्रीकृष्ण, मेघ-श्याम",
  "Lord Krishna, enchanting": "श्रीकृष्ण, मनमोहन", "Lord Krishna, the playful one": "श्रीकृष्ण, लीलाधर",
  "Lord Rama": "श्रीराम", "Lord Shiva": "भगवान शिव", "Lord Shiva, the sun": "भगवान शिव, सूर्य",
  "Lord Vishnu": "भगवान विष्णु", Parvati: "पार्वती", Rama: "राम", Shiva: "शिव", Sita: "सीता",
  "a Bundela king": "एक बुंदेला राजा", "a celestial nymph": "अप्सरा", "a divine part": "दिव्य अंश",
  "a famous king": "एक प्रसिद्ध राजा", "a flowering tree": "एक फूलदार वृक्ष", "a form of Lord Shiva": "शिव का एक रूप",
  "a fragrant flower": "सुगंधित पुष्प", "a glimpse": "एक झलक", "a good friend": "अच्छा मित्र",
  "a great South Indian dynasty": "दक्षिण भारत का एक महान वंश", "a great sage": "एक महान ऋषि",
  "a king of the Mahabharata, father of Bharata": "महाभारत के एक राजा, भरत के पिता",
  "a king of the Raghu dynasty": "रघुवंश के एक राजा", "a king, father of Bharat": "एक राजा, भरत के पिता",
  "a learned Vedic scholar": "वेदों का विद्वान", "a learned sage of the Rigveda": "ऋग्वेद के विद्वान ऋषि",
  "a little lamp": "छोटा दीपक", "a monsoon raga": "वर्षा ऋतु का राग", "a musical instrument": "एक वाद्य यंत्र",
  "a part of God": "ईश्वर का अंश", "a part, a portion": "अंश, भाग", "a raga; a goddess": "एक राग; एक देवी",
  "a ray of light": "प्रकाश की किरण", "a river": "एक नदी", "a sacred altar": "पवित्र वेदी",
  "a sacred mantra": "पवित्र मंत्र", "a saint-poet of Maharashtra": "महाराष्ट्र के संत-कवि",
  "a son of Rama": "राम के पुत्र", "a songbird": "गीत गाने वाला पक्षी", "a star": "एक तारा",
  "a wise warrior of the Mahabharata": "महाभारत का एक विवेकी योद्धा", "a yogi": "एक योगी",
  "abode of Lord Shiva": "शिव का धाम", absorbed: "तल्लीन", "absorbed, devoted": "तल्लीन, समर्पित",
  affectionate: "स्नेही", aim: "लक्ष्य", altar: "वेदी", ambitious: "महत्वाकांक्षी",
  "an ancestor of Rama": "राम के पूर्वज", "an ancient city": "एक प्राचीन नगर", "an ancient king": "एक प्राचीन राजा",
  "an avatar of Lord Vishnu": "विष्णु का अवतार", "an era": "एक युग", "an offering of songs": "गीतों की भेंट",
  anklet: "पायल", "another name of Lakshman": "लक्ष्मण का एक नाम", ascending: "ऊपर उठता हुआ",
  ascetic: "तपस्वी", attracted: "आकर्षित", attractive: "आकर्षक", auspicious: "शुभ",
  "auspicious mark on the forehead": "माथे का शुभ तिलक", awareness: "चेतना", "banner; home": "ध्वज; घर",
  beautiful: "सुंदर", beauty: "सौंदर्य", beloved: "प्रिय", "beloved of Krishna": "कृष्ण की प्रिया",
  blissful: "आनंदमय", blossom: "कली का खिलना", blue: "नीला", "born in Phalgun": "फाल्गुन में जन्मा",
  "born in the month of Phalguna": "फाल्गुन मास में जन्मा", "born of wisdom": "विवेक से उपजा",
  boundless: "असीम", "boundless; mother of the gods": "असीम; देवताओं की माता", bow: "धनुष", braid: "वेणी",
  brass: "पीतल", brave: "वीर", "brave in battle": "रण में वीर", bravery: "वीरता", bright: "तेजस्वी",
  "bright, shining; the hero of the Mahabharata": "तेजस्वी, दीप्त; महाभारत का नायक",
  "bright, the great archer": "तेजस्वी, महान धनुर्धर", brightness: "प्रकाश", brilliance: "तेज",
  "brilliant, radiant": "तेजस्वी, दीप्तिमान", "brother of Lord Rama": "श्रीराम के भाई", bud: "कली",
  butterfly: "तितली", "call of a bird": "पक्षी की बोली", "call of the cuckoo": "कोयल की कूक",
  calm: "शांत", capable: "सक्षम", "capable, skilled": "सक्षम, निपुण", charmed: "मोहित",
  "charming; a name of Krishna": "मनमोहक; कृष्ण का एक नाम", cloud: "मेघ", collection: "संग्रह",
  compassion: "करुणा", complete: "पूर्ण", "conqueror of Indra": "इन्द्र को जीतने वाला",
  "conqueror of the senses": "इन्द्रियों को जीतने वाला", "conscious, alive": "चेतन, जीवंत",
  consciousness: "चेतना", "consort of Krishna": "कृष्ण की संगिनी", "consort of Lord Rama": "श्रीराम की संगिनी",
  "consort of Lord Shiva": "शिव की संगिनी", contentment: "संतोष", "cowherd girl": "गोपी",
  created: "रचित", creation: "सृष्टि", creeper: "लता", "crest jewel": "चूड़ामणि", crown: "मुकुट",
  cuckoo: "कोयल", curiosity: "जिज्ञासा", "daughter of Shukracharya": "शुक्राचार्य की पुत्री",
  "daughter, the sacred cow": "पुत्री, पवित्र गौ", "daughter; the wish-granting cow": "पुत्री; कामधेनु",
  dawn: "उषा", "dawn, morning": "उषा, प्रभात", deer: "मृग", delicate: "सुकोमल", delightful: "आनंददायी",
  "descendant of Puru": "पुरु का वंशज", "descendant of the sage Bhrigu": "भृगु ऋषि का वंशज",
  desire: "इच्छा", dew: "ओस", "diamond, thunderbolt": "वज्र", dignity: "गरिमा", dimple: "गालों का गड्ढा",
  direction: "दिशा", distinguished: "विशिष्ट", divine: "दिव्य", "divine part": "दिव्य अंश",
  "divine play": "लीला", dream: "स्वप्न", "early winter": "हेमंत", east: "पूर्व", eastern: "पूर्वी",
  "eastern; a raga": "पूर्वी; एक राग", "efficient; son of the Buddha": "कुशल; बुद्ध के पुत्र",
  effort: "प्रयास", enchanted: "मोहित", enchanting: "मनमोहक", eternal: "शाश्वत", excellence: "उत्कृष्टता",
  eye: "नेत्र", eyes: "नेत्र", fairy: "परी", faith: "श्रद्धा", fame: "कीर्ति", "fame, glory": "कीर्ति, यश",
  famous: "प्रसिद्ध", "father of Lord Krishna": "श्रीकृष्ण के पिता", "father of Sita": "सीता के पिता",
  feeling: "भाव", feet: "चरण", festival: "उत्सव", "fine snow, mist": "हिमकण, कुहासा", first: "प्रथम",
  "flame, crest": "शिखा", flower: "पुष्प", flute: "बाँसुरी", "flute; Lord Krishna": "बाँसुरी; श्रीकृष्ण",
  fortunate: "भाग्यशाली", fragrance: "सुगंध", "friend of Lord Krishna": "श्रीकृष्ण के मित्र",
  friendly: "मित्रवत", "friendly, warm": "मित्रवत, स्नेही", friendship: "मित्रता",
  "from the heart": "हृदय से", frost: "तुषार", "full moon": "पूर्ण चन्द्र", "full moon night": "पूर्णिमा की रात",
  "full of joy": "आनंद से भरा", "full of knowledge": "ज्ञान से परिपूर्ण", gentle: "सौम्य", gesture: "मुद्रा",
  "giant, supreme": "विराट", glory: "यश", goal: "लक्ष्य", god: "देव", "god of wealth": "धन के देवता",
  "goddess of learning": "विद्या की देवी", "goddess of the forest": "वन की देवी",
  "goddess of wealth": "धन की देवी", "goddess, protector": "देवी, रक्षिका", "goddess, ruler": "देवी, शासिका",
  gold: "स्वर्ण", golden: "सुनहरा", "golden creeper": "स्वर्ण लता", "golden-bodied": "स्वर्ण-देह",
  "golden-eyed": "स्वर्ण-नयनी", "good friend": "अच्छा मित्र", grace: "लावण्य", "grace, beauty": "लावण्य, सौंदर्य",
  "grace, favour": "कृपा", graceful: "लावण्यमय", grand: "भव्य", "great; the poet-saint": "महान; संत-कवि",
  "great; the saint-poet": "महान; संत-कवि", happiness: "सुख", happy: "प्रसन्न", "happy, prosperous": "प्रसन्न, समृद्ध",
  heart: "हृदय", heartfelt: "हार्दिक", henna: "मेहंदी", "holy basil": "तुलसी",
  "holy basil; a name of Radha": "तुलसी; राधा का एक नाम", "holy place": "तीर्थ", "home, banner": "घर, ध्वज",
  human: "मनुष्य", humble: "विनम्र", humility: "विनम्रता", humming: "गुंजन", idea: "विचार",
  "illusion, Goddess Lakshmi": "माया, देवी लक्ष्मी", "image, radiance": "प्रतिमा, आभा", imagination: "कल्पना",
  immense: "विशाल", "inexhaustible; grace": "अक्षय; कृपा", initiation: "दीक्षा", intelligent: "बुद्धिमान",
  interest: "रुचि", jasmine: "चमेली", joy: "आनंद", joyful: "आनंदमय", kind: "दयालु", king: "राजा",
  "king of elephants": "गजराज", "king of kings": "राजाधिराज", "king of men": "नरेश",
  "king of serpents": "नागराज", "king of the earth": "भूपति", "king of the gods": "देवराज",
});

Object.assign(MESSAGES_HI_EXTRA, {
  "king of writing": "लेखन का स्वामी", knowledge: "ज्ञान", kohl: "काजल", lamp: "दीपक", learned: "विद्वान",
  liberation: "मोक्ष", life: "जीवन", light: "प्रकाश", "light of Om": "ॐ का प्रकाश", lightning: "विद्युत",
  line: "रेखा", "line, writing": "रेखा, लेख", "little goddess": "छोटी देवी", "little lamp": "छोटा दीपक",
  "long life": "दीर्घायु", "lord of Durga; Shiva": "दुर्गा के स्वामी; शिव", "lord of beauty": "सौंदर्य के स्वामी",
  "lord of dharma": "धर्म के स्वामी", "lord of forts": "दुर्गों के स्वामी", "lord of gold": "स्वर्ण के स्वामी",
  "lord of kings": "राजाओं के स्वामी", "lord of peace": "शांति के स्वामी", "lord of the Moon": "चन्द्र के स्वामी",
  "lord of the accomplished": "सिद्धों के स्वामी", "lord of the clouds": "मेघों के स्वामी",
  "lord of the ganas": "गणों के स्वामी", "lord of the mind": "मन के स्वामी",
  "lord of the mountains (Shiva)": "पर्वतों के स्वामी (शिव)", "lord of the snow": "हिम के स्वामी",
  "lord of the waters": "जल के स्वामी", "lord of the world": "जगत के स्वामी", "lord of the worlds": "लोकों के स्वामी",
  "lord of truth": "सत्य के स्वामी", "lord of victory": "विजय के स्वामी", "lord of yoga": "योग के स्वामी",
  lotus: "कमल", "lotus stem": "मृणाल", "lotus, Goddess Lakshmi": "कमल, देवी लक्ष्मी",
  "lotus; a bird with beautiful eyes": "कमल; सुंदर नेत्रों वाला पक्षी", "lotus; a sacred lake": "कमल; पवित्र सरोवर",
  lovable: "प्रिय", love: "प्रेम", "love, rain": "प्रेम, वर्षा", "lunar day": "तिथि",
  "master of the right path": "सन्मार्ग के ज्ञाता", mastery: "निपुणता", meaningful: "अर्थपूर्ण", melody: "सुर",
  "method, destiny": "विधि, नियति", "mighty; one of the Pandavas": "बलशाली; पांडवों में से एक",
  "mind, awareness": "मन, चेतना", modest: "विनम्र", moonlight: "चाँदनी", moonstone: "चन्द्रकांत मणि",
  moral: "नैतिक", "mother of Krishna": "कृष्ण की माता", "mother of Lord Rama": "श्रीराम की माता",
  "mother of the Pandavas": "पांडवों की माता", "mother of the gods": "देवताओं की माता", nectar: "अमृत",
  new: "नवीन", "new leaves": "नवपल्लव", "new, innovative": "नवीन, मौलिक", "new, young": "नवीन, युवा",
  night: "रात्रि", "night-blooming lotus": "कुमुद", "of the mind": "मन का",
  "one of the Pandavas": "पांडवों में से एक", "one who has reached his goal; the Buddha": "लक्ष्य पा चुके; बुद्ध",
  "one who is worshipped": "पूज्य", "one with beautiful eyes": "सुंदर नेत्रों वाला",
  "one with few desires": "अल्प इच्छाओं वाला", "one with matted hair (Shiva)": "जटाधारी (शिव)",
  "one with no superior": "जिससे बड़ा कोई नहीं", original: "मौलिक", ornament: "आभूषण",
  "part of Lord Shiva": "शिव का अंश", "part of god": "ईश्वर का अंश", particle: "कण", peaceful: "शांत",
  "peaceful, calm": "शांत, स्थिर", pearl: "मोती", pen: "लेखनी", "picture; a nakshatra": "चित्र; एक नक्षत्र",
  "picture; a star": "चित्र; एक तारा", playful: "क्रीड़ाशील", "playful, graceful": "क्रीड़ाशील, लावण्यमय",
  "playful; a famous mathematician": "क्रीड़ाशील; एक प्रसिद्ध गणितज्ञ", pleasant: "सुखद", poem: "कविता",
  poetry: "काव्य", prayer: "प्रार्थना", "precious stone": "रत्न", pride: "गर्व", "pride, honour": "गर्व, सम्मान",
  prince: "राजकुमार", progress: "प्रगति", "progress, excellence": "प्रगति, उत्कृष्टता", prosperity: "समृद्धि",
  protector: "रक्षक", "protector of brilliance": "तेज का रक्षक", pure: "शुद्ध", "pure gold": "शुद्ध स्वर्ण",
  "pure water": "निर्मल जल", radiance: "आभा", radiant: "दीप्तिमान", "radiant white": "उज्ज्वल श्वेत",
  "radiant, energetic": "दीप्तिमान, ऊर्जावान", "radiant, full of vigour": "दीप्तिमान, ओजस्वी",
  rain: "वर्षा", "rain cloud": "वर्षा का मेघ", "ray of light": "प्रकाश किरण", red: "लाल",
  "red, the rising sun": "लाल, उदित सूर्य", "red; a name of Mars": "लाल; मंगल का एक नाम",
  reflection: "प्रतिबिंब", remembrance: "स्मृति", resplendent: "देदीप्यमान", "rise, dawn": "उदय, उषा",
  risen: "उदित", "rising, dawn": "उदय, उषा", "river bank": "तट", "river water": "नदी जल", role: "भूमिका",
  "sacred grass; a son of Rama": "कुश; राम के पुत्र", "sacred knowledge": "पवित्र ज्ञान",
  "sacred ritual": "पवित्र अनुष्ठान", saffron: "केसर", "sage Vishwamitra": "ऋषि विश्वामित्र",
  salutation: "वंदन", sandalwood: "चंदन", sapphire: "नीलम", script: "लिपि", seasonal: "ऋतु-संबंधी",
  shade: "छाया", "short for Krishna": "कृष्ण का संक्षिप्त नाम", "sight, vision": "दृष्टि", silver: "रजत",
  singer: "गायक", skilled: "निपुण", sky: "आकाश", "small creeper": "छोटी लता", "small, gold": "छोटा, स्वर्ण",
  smile: "मुस्कान", smiling: "मुस्कुराता", snow: "हिम", "snow, Goddess Parvati": "हिम, देवी पार्वती",
  solitary: "एकाकी", son: "पुत्र", "son of Lord Rama": "श्रीराम के पुत्र", "son of Lord Shiva": "शिव के पुत्र",
  "son of the Sun": "सूर्यपुत्र", "son, delight": "पुत्र, आनंद", song: "गीत",
  "song; the Bhagavad Gita": "गीत; श्रीमद्भगवद्गीता", "speech, Goddess Saraswati": "वाणी, देवी सरस्वती",
  "speech; Saraswati": "वाणी; सरस्वती", star: "तारा", stream: "धारा", successful: "सफल",
  "successful, famous": "सफल, प्रसिद्ध", superior: "श्रेष्ठ", swan: "हंस", sweet: "मधुर", sweetness: "माधुर्य",
  symbol: "प्रतीक", tender: "कोमल", "tender, gentle": "कोमल, सौम्य", "the Buddha": "बुद्ध",
  "the Ganga": "गंगा", "the Godavari river": "गोदावरी नदी", "the Moon": "चन्द्रमा", "the Sun": "सूर्य",
  "the Sun; guardian of the north-east": "सूर्य; ईशान के रक्षक", "the bow of Lord Shiva": "शिव का धनुष",
  "the call of the koel": "कोयल की कूक", "the culmination of the Vedas": "वेदों का सार",
  "the devoted archer": "समर्पित धनुर्धर", "the devoted monkey god": "परम भक्त हनुमान",
  "the devotee of Krishna": "कृष्ण के भक्त", "the earth": "पृथ्वी",
  "the earth, Goddess Saraswati": "पृथ्वी, देवी सरस्वती", "the earth; Saraswati": "पृथ्वी; सरस्वती",
  "the eldest Pandava": "ज्येष्ठ पांडव", "the end of the Vedas": "वेदांत", "the first power; Durga": "आदिशक्ति; दुर्गा",
  "the first rays of the sun": "सूर्य की प्रथम किरणें", "the first, Goddess Durga": "प्रथम, देवी दुर्गा",
  "the fourth Veda": "चौथा वेद", "the generous warrior Karna": "दानवीर कर्ण", "the goddess": "देवी",
  "the goddess Durga": "देवी दुर्गा", "the grand elder of the Mahabharata": "महाभारत के पितामह",
  "the holy Gita": "पवित्र गीता", "the holy basil": "तुलसी", "the holy river": "पवित्र नदी",
  "the jewel of Lord Vishnu": "विष्णु का रत्न", "the jingle of anklets": "पायल की झंकार",
  "the king who brought the Ganga": "गंगा को लाने वाले राजा", "the mighty Pandava": "बलशाली पांडव",
  "the month of Kartika; Kartikeya": "कार्तिक मास; कार्तिकेय",
  "the poet-saint devoted to Krishna": "कृष्ण के भक्त संत-कवि", "the sacred Om": "पवित्र ॐ",
  "the sacred bead of Shiva": "शिव की रुद्राक्ष", "the sacred mantra": "पवित्र मंत्र",
  "the sacred mountain": "पवित्र पर्वत", "the sacred sound": "पवित्र नाद", "the sacred syllable Om": "पवित्र ॐ",
  "the three worlds": "त्रिलोक", "the world": "संसार", thrilled: "पुलकित", treasure: "निधि", truth: "सत्य",
  "truth, reality": "सत्य, यथार्थ", truthful: "सत्यवादी", union: "मिलन", unique: "अद्वितीय",
  "unique, non-dual": "अद्वैत", "unique, without equal": "अद्वितीय", unity: "एकता", unstoppable: "अजेय",
  valour: "शौर्य", vast: "विशाल", victorious: "विजयी", victory: "विजय", vision: "दृष्टि",
  "vitality, lustre": "ओज, कांति", wave: "लहर", "wealth, brightness": "धन, प्रकाश", "well-behaved": "सुशील",
  "well-being": "कल्याण", "well-wisher": "शुभचिंतक", white: "श्वेत", "white antelope": "श्वेत मृग",
  "white, pure": "श्वेत, शुद्ध", whole: "सम्पूर्ण", "whole, complete": "सम्पूर्ण", wind: "पवन",
  wisdom: "विवेक", wise: "विवेकी", wish: "कामना", witness: "साक्षी", worship: "पूजा", writing: "लेखन",
  written: "लिखित", young: "युवा", youthful: "तरुण",
});

/* Last stragglers: bare labels and deity names. */
Object.assign(MESSAGES_HI_EXTRA, {
  Love: "प्रेम", Money: "धन", Moon: "चन्द्र", Venus: "शुक्र", Sun: "सूर्य", Mars: "मंगल",
  Mercury: "बुध", Jupiter: "गुरु", Saturn: "शनि", Rahu: "राहु", Ketu: "केतु",
  Nagas: "नाग", Durga: "दुर्गा", None: "कोई नहीं", Rakshasa: "राक्षस", Deva: "देव", Manushya: "मनुष्य",
  Jaimini: "जैमिनि", Work: "कार्य", Family: "परिवार", Home: "घर", Travel: "यात्रा", Study: "अध्ययन",
});

/** "Pada 1" and the like. */
export const PATTERNS_HI_4: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
  [/^Pada (\d+)$/, (m) => `${m[1]} पाद`],
];

/* ------------------------------------------------------------------ */
/* The sentences each report assembles around its own computed values.   */
/* The values arriving here are already Hindi (signs, planets, houses,   */
/* dates); only the English frame around them is left to replace.        */
/* ------------------------------------------------------------------ */

Object.assign(MESSAGES_HI_EXTRA, {
  /* marriage */
  "Present: how to read it calmly.": "उपस्थित है: इसे शांत मन से कैसे पढ़ें।",
  "Rahu in the 5th or 7th house favours an unconventional or self-chosen match.": "पंचम या सप्तम भाव में राहु अपरंपरागत या स्वयं चुने हुए संबंध का संकेत देता है।",
  "A strong Venus: affection and harmony come naturally.": "शुक्र बली है: स्नेह और सामंजस्य सहज आते हैं।",
  "A balanced Venus: love grows with attention and shared experiences.": "शुक्र संतुलित है: ध्यान और साझा अनुभवों से प्रेम बढ़ता है।",
  "A strong Venus brings affection, charm and the capacity for a warm, lasting bond.": "बली शुक्र स्नेह, आकर्षण और एक गर्मजोशी भरे, टिकाऊ बंधन की क्षमता देता है।",
  "Venus needs conscious care: express affection openly and do not take the relationship for granted.": "शुक्र को सचेत देखभाल चाहिए: स्नेह खुलकर व्यक्त कीजिए और रिश्ते को हल्के में मत लीजिए।",
  "Without a birth time the D9 Lagna cannot be fixed, so read planet signs only.": "जन्म समय के बिना नवांश लग्न निश्चित नहीं हो सकता, इसलिए केवल ग्रहों की राशियाँ पढ़िए।",
  "Venus is exalted in the Navamsa (Pisces): a classic sign of a loving, devoted marriage.": "नवांश में शुक्र उच्च का है (मीन): प्रेमपूर्ण और समर्पित विवाह का शास्त्रीय संकेत।",
  "Venus is debilitated in the Navamsa (Virgo): relationships ask for patience and realistic expectations; Venus's sign in D1 still matters most.": "नवांश में शुक्र नीच का है (कन्या): संबंधों में धैर्य और यथार्थ अपेक्षाएँ चाहिए; फिर भी जन्मकुंडली में शुक्र की राशि सबसे अधिक महत्व रखती है।",

  /* career */
  "Your chart leans towards employment.": "आपकी कुंडली नौकरी की ओर झुकी है।",
  "Your chart leans towards business.": "आपकी कुंडली व्यापार की ओर झुकी है।",
  "Your chart leans evenly.": "आपकी कुंडली दोनों ओर समान रूप से झुकी है।",
  "A strong 7th lord supports partnerships and trade.": "बली सप्तमेश साझेदारी और व्यापार को बल देता है।",
  "A strong Mercury favours business sense.": "बली बुध व्यापार-बुद्धि को बढ़ाता है।",
  "Mars in an initiative house adds entrepreneurial drive.": "पहल के भाव में मंगल उद्यम की प्रेरणा जोड़ता है।",
  "The 10th lord in the 7th links career with partnerships.": "सप्तम भाव में दशमेश आजीविका को साझेदारी से जोड़ता है।",
  "A strong 3rd lord gives self-starting courage.": "बली तृतीयेश स्वयं आरंभ करने का साहस देता है।",
  "The 6th–10th link favours service and employment.": "षष्ठ–दशम का संबंध सेवा और नौकरी के अनुकूल है।",
  "A strong Saturn suits structured organisations.": "बली शनि व्यवस्थित संस्थानों के लिए उपयुक्त है।",
  "A strong Sun suits authority within institutions or government.": "बली सूर्य संस्था या शासन में अधिकार के लिए उपयुक्त है।",
  "Sun or Saturn in the 10th favours positions of responsibility.": "दशम भाव में सूर्य या शनि उत्तरदायित्व के पदों के अनुकूल है।",
  "No strong pull either way: you can succeed in a role or in your own venture; let opportunity and temperament decide.": "किसी एक ओर प्रबल खिंचाव नहीं: आप नौकरी में भी सफल हो सकते हैं और अपने उद्यम में भी; अवसर और स्वभाव को निर्णय करने दीजिए।",
  "A sensible path is often to gain experience in a job first, then build your own venture during a strong dasha period.": "समझदारी का रास्ता प्रायः यह है कि पहले नौकरी में अनुभव लीजिए, फिर किसी बली दशा में अपना उद्यम खड़ा कीजिए।",
  "You may do best within an organisation where your skills grow with responsibility; consulting or a side venture can come later.": "आप किसी संस्था में सबसे अच्छा कर सकते हैं, जहाँ उत्तरदायित्व के साथ आपका कौशल बढ़े; परामर्श या अपना कोई उद्यम बाद में भी हो सकता है।",
  "Mars as Yogakaraka": "मंगल योगकारक",
  "Saturn as Yogakaraka": "शनि योगकारक",
  "Venus as Yogakaraka": "शुक्र योगकारक",

  /* year */
  "A Saturn phase is active for you in this year.": "इस वर्ष आपके लिए एक शनि-चरण चल रहा है।",
  "Sade Sati, rising": "साढ़े साती, आरंभिक चरण",
  "Sade Sati, peak": "साढ़े साती, चरम",
  "Sade Sati, setting": "साढ़े साती, अंतिम चरण",
  "Ashtama Shani": "अष्टम शनि",
  "Kantaka Shani": "कंटक शनि",
  "A strong month, especially for money.": "प्रबल महीना, विशेषकर धन के लिए।",
  "A strong month, especially for love.": "प्रबल महीना, विशेषकर प्रेम के लिए।",
  "A strong month, especially for career.": "प्रबल महीना, विशेषकर आजीविका के लिए।",
  "A strong month, especially for health.": "प्रबल महीना, विशेषकर स्वास्थ्य के लिए।",
  "A steady month: career is your best area; go gently with health.": "स्थिर महीना: आजीविका आपका सबसे अच्छा क्षेत्र है; स्वास्थ्य में सँभलकर चलिए।",
  "A steady month: career is your best area; go gently with love.": "स्थिर महीना: आजीविका आपका सबसे अच्छा क्षेत्र है; प्रेम में सँभलकर चलिए।",
  "A steady month: career is your best area; go gently with money.": "स्थिर महीना: आजीविका आपका सबसे अच्छा क्षेत्र है; धन में सँभलकर चलिए।",
  "A steady month: money is your best area; go gently with health.": "स्थिर महीना: धन आपका सबसे अच्छा क्षेत्र है; स्वास्थ्य में सँभलकर चलिए।",
  "A steady month: money is your best area; go gently with love.": "स्थिर महीना: धन आपका सबसे अच्छा क्षेत्र है; प्रेम में सँभलकर चलिए।",
  "A steady month: money is your best area; go gently with career.": "स्थिर महीना: धन आपका सबसे अच्छा क्षेत्र है; आजीविका में सँभलकर चलिए।",
  "A steady month: love is your best area; go gently with career.": "स्थिर महीना: प्रेम आपका सबसे अच्छा क्षेत्र है; आजीविका में सँभलकर चलिए।",
  "A steady month: love is your best area; go gently with health.": "स्थिर महीना: प्रेम आपका सबसे अच्छा क्षेत्र है; स्वास्थ्य में सँभलकर चलिए।",
  "A steady month: love is your best area; go gently with money.": "स्थिर महीना: प्रेम आपका सबसे अच्छा क्षेत्र है; धन में सँभलकर चलिए।",
  "A steady month: health is your best area; go gently with career.": "स्थिर महीना: स्वास्थ्य आपका सबसे अच्छा क्षेत्र है; आजीविका में सँभलकर चलिए।",
  "A steady month: health is your best area; go gently with love.": "स्थिर महीना: स्वास्थ्य आपका सबसे अच्छा क्षेत्र है; प्रेम में सँभलकर चलिए।",
  "A steady month: health is your best area; go gently with money.": "स्थिर महीना: स्वास्थ्य आपका सबसे अच्छा क्षेत्र है; धन में सँभलकर चलिए।",
  "A month to consolidate: protect love and avoid big risks.": "सँभालने का महीना: प्रेम को सुरक्षित रखिए और बड़े जोखिम से बचिए।",
  "A month to consolidate: protect career and avoid big risks.": "सँभालने का महीना: आजीविका को सुरक्षित रखिए और बड़े जोखिम से बचिए।",
  "A month to consolidate: protect money and avoid big risks.": "सँभालने का महीना: धन को सुरक्षित रखिए और बड़े जोखिम से बचिए।",
  "A month to consolidate: protect health and avoid big risks.": "सँभालने का महीना: स्वास्थ्य को सुरक्षित रखिए और बड़े जोखिम से बचिए।",
  "Saturn rewards discipline, honesty and steady work; it is not a time of punishment.": "शनि अनुशासन, ईमानदारी और निरंतर परिश्रम का फल देता है; यह दंड का काल नहीं है।",
  "Both charts show Mangal dosha. Many traditions consider this mutually balancing.": "दोनों कुंडलियों में मंगल दोष है। कई परंपराएँ इसे परस्पर संतुलित मानती हैं।",
  "Nava-panchama (5/9)": "नव-पंचम (5/9)",

  /* baby: the nakshatra symbols, as printed beside the birth star */
  "Horse's head": "अश्व का मस्तक", "Yoni (womb)": "योनि", "Razor or flame": "छुरा अथवा ज्वाला",
  "Ox cart": "बैलगाड़ी", "Deer's head": "मृग का मस्तक", "Teardrop": "अश्रु",
  "Quiver of arrows": "तूणीर", "Cow's udder": "गौ का थन", "Coiled serpent": "कुंडलित सर्प",
  "Royal throne": "राजसिंहासन", "Front legs of a bed": "खाट के अगले पाए", "Back legs of a bed": "खाट के पिछले पाए",
  "Hand": "हस्त", "Bright jewel": "देदीप्यमान रत्न", "Young sprout in the wind": "वायु में हिलता नवांकुर",
  "Triumphal arch": "तोरण", "Lotus": "कमल", "Circular amulet": "गोल कवच",
  "Bundle of roots": "जड़ों का गुच्छा", "Winnowing fan": "सूप", "Elephant tusk": "गज-दंत",
  "Ear": "कर्ण", "Drum (mridanga)": "मृदंग", "Empty circle": "रिक्त वृत्त",
  "Front legs of a funeral cot": "अर्थी के अगले पाए", "Back legs of a funeral cot": "अर्थी के पिछले पाए", "Fish": "मीन",
});

/** The dignity words, as copy.ts prints them, for matching inside a sentence. */
const DIG = "उच्च का|मूलत्रिकोण में|स्वराशि में|मित्र राशि में|सम राशि में|शत्रु राशि में|नीच का";
const VEN: Record<string, string> = { strong: "बली", balanced: "संतुलित", sensitive: "संवेदनशील" };
/** Why a planet is a career signature; the builder joins these with a comma. */
const WHY10: Array<[RegExp, string]> = [
  [/^in your 10th house$/, "आपके दशम भाव में"],
  [/^lord of your 10th house$/, "आपके दशम भाव का स्वामी"],
  [/^your Amatyakaraka$/, "आपका अमात्यकारक"],
  [/^lord of the 10th from your Moon$/, "चन्द्र से दशम का स्वामी"],
  [/^aspects your 10th house$/, "आपके दशम भाव पर दृष्टि"],
];
const why10List = (s: string) => s.split(", ").map((p) => WHY10.find(([re]) => re.test(p))?.[1] ?? p).join(" · ");
/** Gochara benefits, as the career and year reports name them. */
const GAIN: Record<string, string> = {
  "gains and income": "लाभ और आय", "wealth and family": "धन और कुटुंब", work: "कार्य",
  "growth and opportunity": "वृद्धि और अवसर", "career and standing": "आजीविका और प्रतिष्ठा",
  gains: "लाभ", resources: "संसाधन",
};
/** Classical yoga descriptions, which the engine composes from English parts. */
const yogaWhy = (s: string) =>
  s
    .split("; ")
    .map((part) =>
      part
        .replace(/\b(Sun|Moon|Mars|Mercury|Jupiter|Venus|Saturn|Rahu|Ketu)\b/g, (x) => pl(x))
        .replace(/\b(Aries|Taurus|Gemini|Cancer|Leo|Virgo|Libra|Scorpio|Sagittarius|Capricorn|Aquarius|Pisces)\b/g, (x) => sg(x))
        .replace(/\(lord of (\d+)\)/g, (_, n) => `(${n} का स्वामी)`)
        .replace(/ in mutual aspect/, " परस्पर दृष्ट")
        .replace(/ exchanging signs/, " राशि-परिवर्तन में")
        .replace(/ with the Moon/, " चन्द्रमा के साथ")
        .replace(/\) with /, ") के साथ ")
        .replace(/^(.*) together in (.+)$/, "$1 $2 में साथ")
        .replace(/ and /g, " और ")
        .replace(/\.$/, ""),
    )
    .join("; ") + "।";

export const PATTERNS_HI_5: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
  /* ---- marriage ---- */
  [/^Partnership in your chart is shaped by (.+?) on the 7th house and a (strong|balanced|sensitive) Venus\.$/,
    (m) => `आपकी कुंडली में साझेदारी ${m[1]} के सप्तम भाव और ${VEN[m[2]!]} शुक्र से बनती है।`],
  [/^7th house in (.+?), ruled by (.+?) in the (.+?) house\.$/,
    (m) => `सप्तम भाव ${m[1]} में, स्वामी ${m[2]} ${m[3]} भाव में।`],
  [new RegExp(`^Venus (?:in (.+?)|(${DIG})); Darakaraka (.+?)\\.$`),
    (m) => `शुक्र ${m[1] ? `${m[1]} में` : m[2]}; दाराकारक ${m[3]}।`],
  [/^Strongest window begins (.+?)\.$/, (m) => `सबसे प्रबल काल ${m[1]} से आरंभ।`],
  [new RegExp(`^Venus is (?:in )?(${DIG}|.+?): what that means for love\\.$`),
    (m) => `शुक्र ${new RegExp(`^(?:${DIG})$`).test(m[1]!) ? m[1] : `${m[1]} में`}: प्रेम के लिए इसका अर्थ।`],
  [new RegExp(`^Venus is the natural significator \\(karaka\\) of love, marriage and harmony for everyone\\. Yours is in (.+?), in the (.+?) house of (.+?)(?:, and it is (${DIG}))?\\. (.+)$`),
    (m) => `शुक्र सबके लिए प्रेम, विवाह और सामंजस्य का नैसर्गिक कारक है। आपका शुक्र ${m[1]} राशि में, ${m[3]} के ${m[2]} भाव में है${m[4] ? `, और वह ${m[4]} है` : ""}। ${MESSAGES_HI_EXTRA[m[5]!] ?? m[5]}`],
  [new RegExp(`^Classical texts also read Jupiter as the significator of the husband in a woman's chart and of wisdom and blessing for all\\. Your Jupiter is in (.+?) in the (.+?) house(?:, (${DIG}))?\\.$`),
    (m) => `शास्त्रों में गुरु को स्त्री की कुंडली में पति का कारक और सबके लिए ज्ञान तथा आशीर्वाद का कारक कहा गया है। आपका गुरु ${m[1]} राशि में, ${m[2]} भाव में है${m[3] ? `, ${m[3]}` : ""}।`],
  [/^Your Darakaraka is (.+?): the planet that describes your spouse\.$/,
    (m) => `आपका दाराकारक ${m[1]} है: वह ग्रह जो आपके जीवनसाथी का वर्णन करता है।`],
  [/^The 7th lord in (.+?) adds emphasis to these qualities\.$/,
    (m) => `सप्तमेश ${m[1]} में होकर इन्हीं गुणों को और प्रबल करता है।`],
  [/^The 7th lord in (.+?) adds (.+?) qualities\.$/,
    (m) => `सप्तमेश ${m[1]} में होकर ${m[2]} के गुण जोड़ता है।`],
  [/^(\d+) vargottama planets? strengthens? your D9\.$/,
    (m) => `${m[1]} वर्गोत्तम ग्रह आपके नवांश को बल देते हैं।`],
  [/^The Navamsa divides each sign into nine parts and is read for marriage, inner strength and the second half of life\. Your D9 Lagna is (.+?) and its 7th house is (.+?), ruled by (.+?)\.$/,
    (m) => `नवांश हर राशि को नौ भागों में बाँटता है और विवाह, भीतरी बल तथा जीवन के उत्तरार्ध के लिए पढ़ा जाता है। आपका नवांश लग्न ${m[1]} है और उसका सप्तम भाव ${m[2]}, जिसका स्वामी ${m[3]} है।`],
  [/^The Navamsa divides each sign into nine parts and is read for marriage, inner strength and the second half of life\. (.+)$/,
    (m) => `नवांश हर राशि को नौ भागों में बाँटता है और विवाह, भीतरी बल तथा जीवन के उत्तरार्ध के लिए पढ़ा जाता है। ${MESSAGES_HI_EXTRA[m[1]!] ?? m[1]}`],
  [/^Venus in (.+?) in the D9 colours the inner tone of your marriage\.$/,
    (m) => `नवांश में शुक्र ${m[1]} राशि में है, जो आपके विवाह की भीतरी रंगत तय करता है।`],
  [/^(\d+) strong windows? found, the first from (.+?)\.$/,
    (m) => `${m[1]} प्रबल काल मिले, पहला ${m[2]} से।`],
  [/^Marriage tends to happen in the dasha or sub-period of planets connected with the 7th house \(here (.+?), the 7th lord\), Venus, the Darakaraka \((.+?)\) and planets in the 7th, especially when Jupiter's transit touches the 7th house, its lord or the Lagna\. Each sub-period below is scored on those links\.$/,
    (m) => `विवाह प्रायः उन ग्रहों की दशा या अंतर्दशा में होता है जो सप्तम भाव से जुड़े हों — यहाँ सप्तमेश ${m[1]}, शुक्र, दाराकारक ${m[2]} और सप्तम भाव के ग्रह — विशेषकर जब गुरु का गोचर सप्तम भाव, उसके स्वामी या लग्न को स्पर्श करे। नीचे हर अंतर्दशा इन्हीं संबंधों पर आँकी गई है।`],
  [/^(.+?) to (.+?): (.+?)–(.+?) period \(score (\d+)\)(, with Jupiter's transit supporting)?\.$/,
    (m) => `${m[1]} से ${m[2]}: ${m[3]}–${m[4]} की दशा (अंक ${m[5]})${m[6] ? ", गुरु के गोचर के सहयोग के साथ" : ""}।`],
  [/^The 5th and 7th lords are together in (.+?)\.$/,
    (m) => `पंचमेश और सप्तमेश दोनों ${m[1]} में हैं।`],
  [/^For Guna Milan, the Moon signs that avoid Bhakoot dosha with yours \((.+?)\) and so tend to score well are: (.+?)\. A 5\/9 \(nava-pancham\) pair feels harmonious in many ways but scores 0 of 7 on Bhakoot, so it needs the other kootas to be strong\. Add your partner's details to this report for the full 36-guna comparison\.$/,
    (m) => `गुण मिलान में, आपकी चन्द्र राशि (${m[1]}) के साथ भकूट दोष से बचने वाली और इसलिए अच्छे अंक लाने वाली राशियाँ हैं: ${m[2]}। 5/9 (नव-पंचम) जोड़ी कई तरह से सामंजस्यपूर्ण लगती है, पर भकूट में 7 में से 0 अंक लाती है, इसलिए उसमें बाकी कूटों का बली होना ज़रूरी है। पूरे 36 गुण के मिलान के लिए इस रिपोर्ट में अपने साथी का विवरण जोड़िए।`],
  [/^(\d+) strengths? and (\d+) care points? for your marriage\.$/,
    (m) => `आपके विवाह के लिए ${m[1]} बल और ${m[2]} सावधानी के बिंदु।`],
  [/^A strong 7th lord \((.+?)\): partnership is well supported\.$/,
    (m) => `बली सप्तमेश (${m[1]}): साझेदारी को अच्छा सहारा है।`],

  /* ---- career ---- */
  [/^Your career is shaped by (.+?) on the 10th house and its lord (.+?) in the (.+?) house\.$/,
    (m) => `आपकी आजीविका ${m[1]} के दशम भाव और उसके स्वामी ${m[2]} से बनती है, जो ${m[3]} भाव में है।`],
  [/^Strongest period from (.+?)\.$/, (m) => `सबसे प्रबल काल ${m[1]} से।`],
  [/^Your strongest career signature: (.+?)\.$/, (m) => `आपकी आजीविका का सबसे प्रबल संकेत: ${m[1]}।`],
  [/^(\d+) wealth or power yogas? in your chart\.$/, (m) => `आपकी कुंडली में ${m[1]} धन अथवा राजयोग।`],
  [/^(\d+) wealth or power yogas?\.$/, (m) => `${m[1]} धन अथवा राजयोग।`],
  [/^(Sun|Moon|Mars|Mercury|Jupiter|Venus|Saturn|Rahu|Ketu), lord of the (\d+)(?:st|nd|rd|th), is in house (\d+)\.$/,
    (m) => `${pl(m[1]!)}, ${m[2]} भाव का स्वामी, ${m[3]} भाव में है।`],
  [/^(.+?) to (.+?): (.+?) \(score (\d+)\), a strong period for (.+?)\.$/,
    (m) => `${m[1]} से ${m[2]}: ${m[3]} (अंक ${m[4]}), ${m[5]} के लिए प्रबल काल।`],
  [/^Saturn phases ahead from (.+?)\.$/, (m) => `${m[1]} से आगे शनि के चरण।`],
  [/^(.+?): Jupiter enters (.+?), the (.+?) from your Moon: a classically favourable transit for (.+?)\.$/,
    (m) => `${m[1]}: गुरु ${m[2]} में प्रवेश करता है, चन्द्र से ${m[3]} — ${GAIN[m[4]!] ?? m[4]} के लिए शास्त्रीय रूप से शुभ गोचर।`],
  [/^(.+?): Jupiter enters (.+?), the (.+?) from your Lagna: supportive for (.+?)\.$/,
    (m) => `${m[1]}: गुरु ${m[2]} में प्रवेश करता है, लग्न से ${m[3]} — ${GAIN[m[4]!] ?? m[4]} के लिए सहायक।`],
  [/^Explore (.+?) and (.+?): your chart supports them most\.$/,
    (m) => `${m[1]} और ${m[2]} की ओर देखिए: आपकी कुंडली इन्हें सबसे अधिक बल देती है।`],
  [/^Plan major moves for (.+?)\.$/, (m) => `बड़े कदम ${m[1]} के लिए योजना में रखिए।`],
  [/^(.+?) is ((?:in your 10th house|lord of your 10th house|your Amatyakaraka|lord of the 10th from your Moon|aspects your 10th house)(?:, .+)*)$/,
    (m) => `${m[1]}: ${why10List(m[2]!)}`],
  [/^(.+?) \(lord of \d+\) and .+$/, (m) => yogaWhy(m[0])],

  /* ---- year ---- */
  [/^(\d{4}) centres on (.+?) \(Muntha in the (.+?)\), with ([A-Za-z]+) as your strongest month\.$/,
    (m) => `${m[1]} का केंद्र ${m[2]} है (मुन्था ${m[3]} भाव में), और ${mn(m[4]!)} आपका सबसे प्रबल महीना।`],
  [/^(.+?)–(.+?) sets the tone of your year\.$/, (m) => `${m[1]}–${m[2]} आपके वर्ष का स्वर तय करती है।`],
  [/^(.+?) from your Moon · (.+?) from Lagna$/, (m) => `चन्द्र से ${m[1]} · लग्न से ${m[2]}`],
  [/^(.+?) from your Moon$/, (m) => `चन्द्र से ${m[1]}`],
  [/^(.+?) turns direct in (.+)$/, (m) => `${m[1]} ${m[2]} में मार्गी होता है`],
  [/^(.+?) turns retrograde in (.+)$/, (m) => `${m[1]} ${m[2]} में वक्री होता है`],
  [/^(.+?) enters (.+)$/, (m) => `${m[1]} ${m[2]} में प्रवेश करता है`],
  [/^(.+?) house \(favourable\)$/, (m) => `${m[1]} भाव (शुभ)`],
  [/^You are in (.+?)\. Saturn rewards discipline, honesty and steady work; it is not a time of punishment\.$/,
    (m) => `आप ${m[1]} में हैं। शनि अनुशासन, ईमानदारी और निरंतर परिश्रम का फल देता है; यह दंड का काल नहीं है।`],
  [/^From (.+?) you enter (.+?)\. Saturn rewards discipline, honesty and steady work; it is not a time of punishment\.$/,
    (m) => `${m[1]} से आप ${m[2]} में प्रवेश करते हैं। शनि अनुशासन, ईमानदारी और निरंतर परिश्रम का फल देता है; यह दंड का काल नहीं है।`],
  [/^Saturn is not in the 12th, 1st, 2nd, 4th or 8th from your Moon \((.+?)\) in (\d{4})\.$/,
    (m) => `${m[2]} में शनि आपकी चन्द्र राशि (${m[1]}) से द्वादश, प्रथम, द्वितीय, चतुर्थ या अष्टम भाव में नहीं है।`],
  [/^([A-Za-z]+) (\d{4}): (.+)$/, (m) => `${mn(m[1]!)} ${m[2]}: ${MESSAGES_HI_EXTRA[m[3]!] ?? m[3]}`],

  /* ---- baby names ---- */
  [/^Born under (.+?) pada (\d+): names beginning with (.+?) are traditionally lucky\.$/,
    (m) => `${NAK_HI[m[1]!] ?? m[1]} नक्षत्र, ${m[2]} पाद में जन्म: ${m[3]} से आरंभ होने वाले नाम परंपरा में शुभ माने जाते हैं।`],
  [/^First Namkaran date: (.+?)\.$/, (m) => `पहला नामकरण मुहूर्त: ${m[1]}।`],
  [/^Your baby's syllable: (.+)$/, (m) => `आपके शिशु का नामाक्षर: ${m[1]}`],
  [/^By tradition, a name beginning with (.+?) matches (.+?) pada (\d+)\.$/,
    (m) => `परंपरा के अनुसार ${m[1]} से आरंभ होने वाला नाम ${NAK_HI[m[2]!] ?? m[2]} नक्षत्र के ${m[3]} पाद से मेल खाता है।`],
  [/^(\d+) picks from your baby's nakshatra and rashi letters, in numerological harmony\.$/,
    (m) => `आपके शिशु के नक्षत्र और राशि अक्षरों से चुने ${m[1]} नाम, अंक-सामंजस्य के साथ।`],
  [/^Some families choose a name by rashi rather than pada\. For (.+?) the traditional syllables are: (.+?)\.$/,
    (m) => `कुछ परिवार पाद के बजाय राशि से नाम चुनते हैं। ${m[1]} के लिए परंपरागत अक्षर हैं: ${m[2]}।`],
  [/^(\d+) good dates, the first on (.+?)\.$/, (m) => `${m[1]} शुभ तिथियाँ, पहली ${m[2]} को।`],
  [/^Top pick: (.+?) \((.+?)\)\.$/, (m) => `सर्वोत्तम चयन: ${m[1]} (${MESSAGES_HI_EXTRA[m[2]!] ?? m[2]})।`],

  /* ---- wedding muhurat ---- */
  [/^(\d+) good dates for both of you; the best is (.+?)\.$/,
    (m) => `आप दोनों के लिए ${m[1]} शुभ तिथियाँ; सर्वोत्तम ${m[2]}।`],
  [/^(\d+) usable dates across (\d+) months\.$/, (m) => `${m[2]} महीनों में ${m[1]} उपयोगी तिथियाँ।`],
  [/^(\d+) traditional no-wedding periods in your window\.$/, (m) => `आपकी अवधि में ${m[1]} परंपरागत विवाह-वर्जित काल।`],
];

Object.assign(MESSAGES_HI_EXTRA, {
  "Plan major moves for your higher-rated periods.": "बड़े कदम अपने उच्च अंक वाले कालों के लिए योजना में रखिए।",
  "Lean into your strongest planets' qualities.": "अपने सबसे बली ग्रहों के गुणों का सहारा लीजिए।",
  "Invest in skills during quieter periods; they compound in strong ones.": "शांत कालों में कौशल में निवेश कीजिए; प्रबल कालों में उसी का फल मिलता है।",
  "Astrology shows tendencies. Your skills, network and choices do the rest.": "ज्योतिष प्रवृत्ति दिखाता है। बाकी आपका कौशल, संपर्क और आपके निर्णय करते हैं।",
  "Jupiter's growth transits fall outside this window.": "गुरु के वृद्धिदायक गोचर इस अवधि के बाहर पड़ते हैं।",
  "Timing windows ranked inside.": "समय-काल भीतर क्रम से दिए हैं।",
  "15-year timeline inside.": "पंद्रह वर्ष की समय-रेखा भीतर है।",
  "Your best fields, ranked.": "आपके सर्वोत्तम क्षेत्र, क्रम से।",
  "Top picks inside.": "सर्वोत्तम चयन भीतर हैं।",
  "Naming dates inside.": "नामकरण की तिथियाँ भीतर हैं।",
  "Top dates inside.": "सर्वोत्तम तिथियाँ भीतर हैं।",
  "Dashas inside.": "दशाएँ भीतर हैं।",
  "Fields ranked inside.": "क्षेत्र क्रम से भीतर हैं।",
  "Every sub-period rated.": "हर अंतर्दशा का मूल्यांकन।",
  "Your window has few dates good for both; consider other months.": "आपकी अवधि में दोनों के लिए शुभ तिथियाँ कम हैं; अन्य महीनों पर भी विचार कीजिए।",
  "No sub-period stands out strongly in this window; marriage can still happen in any period when the wider chart and your circumstances support it.": "इस अवधि में कोई अंतर्दशा विशेष रूप से प्रबल नहीं है; फिर भी विवाह किसी भी काल में हो सकता है, जब पूरी कुंडली और परिस्थितियाँ साथ दें।",
  "Your dasha and transit windows, ranked.": "आपकी दशा और गोचर की अवधियाँ, क्रम से।",
  "Venus, the 7th lord and Jupiter in your marriage chart.": "आपकी विवाह कुंडली में शुक्र, सप्तमेश और गुरु।",
  "No Sade Sati this year.": "इस वर्ष साढ़े साती नहीं है।",
  "A Saturn phase is active for your Moon.": "आपकी चन्द्र राशि पर एक शनि-चरण चल रहा है।",
});

/** The Nadi and Bhakoot verdicts, which the report prints as one paragraph. */
const NADI_HI: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
  [/^Nadi dosha is present: both charts fall in the same nadi, the constitutional group counted from the birth star, which tradition reads as a caution about health and children\. It is cancelled here by: (.+?)\.$/,
    (m) => `नाड़ी दोष है: दोनों कुंडलियाँ एक ही नाड़ी में पड़ती हैं — जन्म नक्षत्र से गिना जाने वाला प्रकृति-वर्ग — जिसे परंपरा स्वास्थ्य और संतान के विषय में सावधानी के रूप में पढ़ती है। यहाँ यह इन कारणों से निरस्त है: ${excList(m[1]!)}।`],
  [/^Nadi dosha is present: both charts fall in the same nadi, the constitutional group counted from the birth star, which tradition reads as a caution about health and children\. Classical texts cancel it when the Moon signs differ, the birth stars differ or the rashi lords are the same, and many families weigh the whole chart rather than this one factor\.$/,
    () => "नाड़ी दोष है: दोनों कुंडलियाँ एक ही नाड़ी में पड़ती हैं — जन्म नक्षत्र से गिना जाने वाला प्रकृति-वर्ग — जिसे परंपरा स्वास्थ्य और संतान के विषय में सावधानी के रूप में पढ़ती है। शास्त्र इसे तब निरस्त मानते हैं जब चन्द्र राशियाँ भिन्न हों, जन्म नक्षत्र भिन्न हों अथवा राशि-स्वामी एक ही हो; और बहुत से परिवार इस एक कारक के बजाय पूरी कुंडली को तौलते हैं।"],
  [/^No Nadi dosha: the two charts fall in different nadis, which is what tradition looks for\.$/,
    () => "नाड़ी दोष नहीं है: दोनों कुंडलियाँ भिन्न नाड़ियों में पड़ती हैं, जो परंपरा में अपेक्षित है।"],
  [/^Bhakoot dosha \((.+?)\) is present: the distance between the two Moon signs is one tradition reads as a strain on harmony\. It is relaxed by: (.+?)\.$/,
    (m) => `भकूट दोष (${MESSAGES_HI_EXTRA[m[1]!] ?? m[1]}) है: दोनों चन्द्र राशियों के बीच की दूरी ऐसी है जिसे परंपरा सामंजस्य पर दबाव मानती है। यह इन कारणों से शिथिल हो जाता है: ${excList(m[2]!)}।`],
  [/^Bhakoot dosha \((.+?)\) is present: the distance between the two Moon signs is one tradition reads as a strain on harmony\.$/,
    (m) => `भकूट दोष (${MESSAGES_HI_EXTRA[m[1]!] ?? m[1]}) है: दोनों चन्द्र राशियों के बीच की दूरी ऐसी है जिसे परंपरा सामंजस्य पर दबाव मानती है।`],
  [/^No Bhakoot dosha: the Moon signs sit at a distance tradition considers harmonious\.$/,
    () => "भकूट दोष नहीं है: दोनों चन्द्र राशियों की दूरी वह है जिसे परंपरा सामंजस्यपूर्ण मानती है।"],
];
const nadiBhakoot = (s: string) => {
  const cut = s.search(/(?:No Bhakoot dosha|Bhakoot dosha \()/);
  const parts = cut > 0 ? [s.slice(0, cut).trim(), s.slice(cut).trim()] : [s];
  return parts
    .map((part) => {
      for (const [re, out] of NADI_HI) {
        const m = part.match(re);
        if (m) return out(m);
      }
      return part;
    })
    .join(" ");
};

PATTERNS_HI_5.push(
  [/^(?:Nadi dosha is present|No Nadi dosha):.*Bhakoot dosha.*$/, (m) => nadiBhakoot(m[0])],
  [/^(?:No Nadi dosha|Nadi dosha is present)(?:, with exceptions \(.+?\))?\. (?:No Bhakoot dosha|Bhakoot dosha(?: is relaxed by classical exceptions| is present))\. (.+)$/,
    (m) => {
      const s = m[0]!;
      const nadi = /^No Nadi dosha/.test(s)
        ? "नाड़ी दोष नहीं है"
        : `नाड़ी दोष है${/with exceptions \((.+?)\)/.exec(s) ? `, अपवादों सहित (${excList(/with exceptions \((.+?)\)/.exec(s)![1]!)})` : ""}`;
      const bh = /No Bhakoot dosha/.test(s)
        ? "भकूट दोष नहीं है"
        : /relaxed by classical exceptions/.test(s)
          ? "भकूट दोष शास्त्रीय अपवादों से शिथिल है"
          : "भकूट दोष है";
      return `${nadi}। ${bh}। ${MESSAGES_HI_EXTRA[m[1]!] ?? m[1]}`;
    }],
  [/^Guna Milan: (\d+) of 36\.$/, (m) => `गुण मिलान: 36 में से ${m[1]}।`],
  [/^Guna Milan (\d+) of 36\.$/, (m) => `गुण मिलान: 36 में से ${m[1]}।`],
  [/^Guna Milan (\d+)\/36$/, (m) => `गुण मिलान ${m[1]}/36`],
  [/^(\d+) months with usable dates\.$/, (m) => `${m[1]} महीनों में उपयोगी तिथियाँ।`],
  [/^(\d+) periods to avoid\.$/, (m) => `${m[1]} वर्जित काल।`],
);

/** Dosha exceptions and cancellations, which the engine composes from names. */
const EXC_HI: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
  [/^Same nakshatra but different padas\.$/, () => "नक्षत्र एक है पर पाद भिन्न हैं"],
  [/^Same Moon sign but different nakshatras\.$/, () => "चन्द्र राशि एक है पर नक्षत्र भिन्न हैं"],
  [/^Same nakshatra but different Moon signs\.$/, () => "नक्षत्र एक है पर चन्द्र राशियाँ भिन्न हैं"],
  [/^Both Moon signs are ruled by (\w+)\.$/, (m) => `दोनों चन्द्र राशियों का स्वामी ${pl(m[1]!)} है`],
  [/^The sign lords (\w+) and (\w+) are natural friends\.$/, (m) => `राशि-स्वामी ${pl(m[1]!)} और ${pl(m[2]!)} नैसर्गिक मित्र हैं`],
  [/^Mars is in its own sign \(Aries or Scorpio\)\.$/, () => "मंगल अपनी ही राशि में है (मेष अथवा वृश्चिक)"],
  [/^Mars is exalted in Capricorn\.$/, () => "मंगल मकर में उच्च का है"],
];
/** A "; "-joined list of them, as the report prints it. */
const excList = (s: string) =>
  s
    .split("; ")
    .map((part) => {
      const one = part.replace(/\.$/, "") + ".";
      for (const [re, out] of EXC_HI) {
        const m = one.match(re);
        if (m) return out(m);
      }
      return part;
    })
    .join("; ");

PATTERNS_HI_5.push(
  [/^Classical cancellations apply: (.+?)\.$/, (m) => `शास्त्रीय निरसन लागू होते हैं: ${excList(m[1]!)}।`],
  [/^It is cancelled here by: (.+?)\.$/, (m) => `यहाँ यह इन कारणों से निरस्त है: ${excList(m[1]!)}।`],
);

Object.assign(MESSAGES_HI_EXTRA, {
  /* table heads and short cells the reports print as they are */
  From: "से", To: "तक", Yes: "हाँ", No: "नहीं", Age: "आयु",
  /* yoga names, as the engine composes them */
  "Sunapha Yoga": "सुनफा योग", "Anapha Yoga": "अनफा योग", "Durudhara Yoga": "दुरुधरा योग",
  "Kemadruma Yoga": "केमद्रुम योग", "Gajakesari Yoga": "गजकेसरी योग", "Budhaditya Yoga": "बुधादित्य योग",
  "Chandra-Mangala Yoga": "चन्द्र-मंगल योग", "Dhana Yoga": "धन योग",
  "Parivartana Yoga (sign exchange)": "परिवर्तन योग (राशि-परिवर्तन)",
  "Raja Yoga (kendra–trikona)": "राज योग (केन्द्र–त्रिकोण)",
  "Harsha Yoga (Viparita Raja)": "हर्ष योग (विपरीत राज)",
  "Sarala Yoga (Viparita Raja)": "सरल योग (विपरीत राज)",
  "Vimala Yoga (Viparita Raja)": "विमल योग (विपरीत राज)",
  /* nakshatra deities, printed beside the birth star */
  "Ashwini Kumaras": "अश्विनी कुमार", Yama: "यम", Agni: "अग्नि", "Brahma (Prajapati)": "ब्रह्मा (प्रजापति)",
  Soma: "सोम", Rudra: "रुद्र", Aditi: "अदिति", Brihaspati: "बृहस्पति", Nagas: "नाग",
  "Pitris (ancestors)": "पितर", Bhaga: "भग", Aryaman: "अर्यमा", Savitr: "सविता",
  "Tvashtr (Vishvakarma)": "त्वष्टा (विश्वकर्मा)", Vayu: "वायु", "Indra and Agni": "इन्द्र और अग्नि",
  Mitra: "मित्र", Indra: "इन्द्र", Nirriti: "निऋति", "Apas (waters)": "आपः (जल)",
  Vishvedevas: "विश्वेदेवा", Vishnu: "विष्णु", "Eight Vasus": "अष्ट वसु", Varuna: "वरुण",
  "Aja Ekapada": "अज एकपाद", "Ahir Budhnya": "अहिर्बुध्न्य", Pushan: "पूषा",
});

PATTERNS_HI_5.push(
  [new RegExp(`^(\\S+) is (${DIG})$`), (m) => `${m[1]} ${m[2]} है`],
  [/^Age (\d+)$/, (m) => `आयु ${m[1]}`],
  [/^Age (\d+) · Jupiter's transit supports$/, (m) => `आयु ${m[1]} · गुरु का गोचर सहायक`],
  [/^Top fields: (.+)\.$/, (m) => `सर्वोत्तम क्षेत्र: ${m[1]}।`],
  [/^D10 Lagna (.+)\.$/, (m) => `दशमांश लग्न ${m[1]}।`],
  [/^Strongest period: (.+?) from (.+?)\.$/, (m) => `सबसे प्रबल काल: ${m[1]}, ${m[2]} से।`],
  [/^Year Ahead (\d{4}) Report$/, (m) => `वर्षफल ${m[1]} रिपोर्ट`],
  [/^Dasha: (.+?), then (.+?) from (.+?)\.$/, (m) => `दशा: ${m[1]}, फिर ${m[3]} से ${m[2]}।`],
  [/^Dasha: (.+?)\.$/, (m) => `दशा: ${m[1]}।`],
  [/^Annual chart \(Tajik\) · (.+)$/, (m) => `वार्षिक कुंडली (ताजिक) · ${m[1]}`],
  [/^Varshphal, (.+)$/, (m) => `वर्षफल, ${m[1]}`],
  [/^Tajik · (.+)$/, (m) => `ताजिक · ${m[1]}`],
  [/^Lord (.+)$/, (m) => `स्वामी ${m[1]}`],
  [/^Ruled by (.+)$/, (m) => `स्वामी ${m[1]}`],
  [/^(.+?) on 1 January$/, (m) => `${m[1]}, 1 जनवरी को`],
  [/^Moolank (\d+), Bhagyank (\d+)\.$/, (m) => `मूलांक ${m[1]}, भाग्यांक ${m[2]}।`],
  [/^Best date: (.+?)\.$/, (m) => `सर्वोत्तम तिथि: ${m[1]}।`],
  [/^([\d.]+) of 36 gunas\.$/, (m) => `36 में से ${m[1]} गुण।`],
  [/^([\d.]+) of 36$/, (m) => `36 में से ${m[1]}`],
  [/^Guna Milan: ([\d.]+) of 36\.$/, (m) => `गुण मिलान: 36 में से ${m[1]}।`],
  [/^Guna Milan ([\d.]+) of 36\.$/, (m) => `गुण मिलान: 36 में से ${m[1]}।`],
  [/^Guna Milan ([\d.]+)\/36$/, (m) => `गुण मिलान ${m[1]}/36`],
  [/^(\d+) months from (.+)$/, (m) => `${m[2]} से ${m[1]} महीने`],
  [/^(.+?) onwards, (\d+) months$/, (m) => `${m[1]} से, ${m[2]} महीने`],
  /* "Purva Phalguni (पूर्व फाल्गुनी)", "Ta (टा)": Devanagari leads in Hindi. */
  [/^([A-Za-z][A-Za-z ]*) \(([ऀ-ॿ][ऀ-ॿ ‍]*)\)$/, (m) => `${m[2]} (${m[1]})`],
  /* "नवम house", "मेष, पंचम house" */
  [/^(.+?) house$/, (m) => `${m[1]} भाव`],
);

PATTERNS_HI_5.push(
  [/^स्वामी (.+?) · देवता (.+)$/, (m) => `स्वामी ${m[1]} · देवता ${MESSAGES_HI_EXTRA[m[2]!] ?? m[2]}`],
  [/^This varsha runs (.+)$/, (m) => `यह वर्ष ${m[1]} चलता है`],
);

/* The branch-specific lines: verdicts and notes that only some charts reach. */
Object.assign(MESSAGES_HI_EXTRA, {
  "Mangal dosha present but cancelled.": "मंगल दोष है पर निरस्त हो गया।",
  "Mangal dosha present (read calmly inside).": "मंगल दोष है (भीतर शांत मन से पढ़िए)।",
  "Mangal dosha is present but cancelled": "मंगल दोष है पर निरस्त हो गया",
  "Present but cancelled by classical rules.": "है, पर शास्त्रीय नियमों से निरस्त।",
  "Not present in your chart.": "आपकी कुंडली में नहीं है।",
  "No Mangal dosha.": "मंगल दोष नहीं है।",
  "No Mangal dosha": "मंगल दोष नहीं",
  "Birth time not known": "जन्म समय ज्ञात नहीं",
  "Needs birth time": "जन्म समय चाहिए",
  "Needs birth time.": "जन्म समय चाहिए।",
  "Saturn's influence: build trust patiently; maturity is your marriage's strength.": "शनि का प्रभाव: विश्वास धैर्य से बनाइए; परिपक्वता ही आपके विवाह का बल है।",
  "Venus is vargottama: love is a stable strength.": "शुक्र वर्गोत्तम है: प्रेम आपकी स्थिर शक्ति है।",
  "A node on the 7th axis: keep expectations realistic and communication very clear.": "सप्तम अक्ष पर राहु-केतु: अपेक्षाएँ यथार्थ रखिए और संवाद बिलकुल स्पष्ट।",
  "A balanced 7th house: steady effort brings a steady marriage.": "संतुलित सप्तम भाव: निरंतर प्रयास से विवाह भी स्थिर रहता है।",
  "No major stress factors on the 7th house: keep nurturing the bond.": "सप्तम भाव पर कोई बड़ा दबाव नहीं: बस संबंध को सींचते रहिए।",
  "Combust Venus: plan time for romance deliberately.": "अस्त शुक्र: प्रेम के लिए समय सोच-समझकर निकालिए।",
  "No Saturn phase for your Moon this year.": "इस वर्ष आपकी चन्द्र राशि पर कोई शनि-चरण नहीं है।",
  "Below the traditional threshold of 18 of 36. Tradition weighs Nadi, Bhakoot and Mangal alongside the total, so read the rows below before drawing a conclusion.":
    "36 में से 18 की परंपरागत सीमा से नीचे। परंपरा कुल अंक के साथ नाड़ी, भकूट और मंगल को भी तौलती है, इसलिए कोई निष्कर्ष निकालने से पहले नीचे की पंक्तियाँ पढ़िए।",
  "Very good. 18 of 36 is the traditional threshold.": "बहुत अच्छा। 36 में से 18 परंपरागत सीमा है।",
  "Acceptable. 18 of 36 is the traditional threshold.": "स्वीकार्य। 36 में से 18 परंपरागत सीमा है।",
  "Within the traditional range": "परंपरागत सीमा के भीतर",
  "Below the traditional 18": "परंपरागत 18 से नीचे",
  "Neither chart shows Mangal dosha after commonly cited cancellations.": "सामान्यतः उद्धृत निरसनों के बाद किसी भी कुंडली में मंगल दोष नहीं रहता।",
  "One chart shows Mangal dosha and the other does not. Traditions differ on how much weight to give this; discuss it with an astrologer you trust if it matters to your family.":
    "एक कुंडली में मंगल दोष है, दूसरी में नहीं। इसे कितना महत्व देना है, इस पर परंपराएँ अलग-अलग हैं; यदि यह आपके परिवार के लिए मायने रखता है तो किसी विश्वसनीय ज्योतिषी से चर्चा कीजिए।",
  "gains come relatively easily": "लाभ अपेक्षाकृत सहज आते हैं",
  "gains grow through steady, planned effort": "लाभ निरंतर और सुनियोजित परिश्रम से बढ़ते हैं",
  /* the houses Mangal dosha is counted from */
  Lagna: "लग्न", Moon: "चन्द्र", Venus: "शुक्र",
  /* dignity, as the engine's yoga evidence names it */
  unassessed: "अनाँका",
});

/** The points Mangal dosha is counted from, as the report joins them. */
const FROM_HI: Record<string, string> = { Lagna: "लग्न", Moon: "चन्द्र", Venus: "शुक्र" };
const fromList = (s: string) => s.split(/,\s*/).map((x) => FROM_HI[x] ?? x).join(", ");
const DIG_KEY_HI: Record<string, string> = {
  exalted: "उच्च का", moolatrikona: "मूलत्रिकोण", own: "स्वराशि", friendly: "मित्र राशि",
  neutral: "सम राशि", enemy: "शत्रु राशि", debilitated: "नीच का", unassessed: "अनाँका",
};

PATTERNS_HI_5.push(
  [/^Venus occupies the (.+?) house\.$/, (m) => `शुक्र ${m[1]} भाव में है।`],
  [/^The (\d+)(?:st|nd|rd|th) lord \((.+?)\) sits in the (\d+)(?:st|nd|rd|th) house\.$/,
    (m) => `${m[1]} भाव का स्वामी (${m[2]}) ${m[3]} भाव में बैठा है।`],
  [/^(Sun|Moon|Mars|Mercury|Jupiter|Venus|Saturn|Rahu|Ketu) is in ([A-Za-z]+) \((.+?)\), house (\d+)\.$/,
    (m) => `${pl(m[1]!)} ${sg(m[2]!)} में है (${DIG_KEY_HI[m[3]!] ?? m[3]}), ${m[4]} भाव।`],
  [/^One of these (\d+) picks starts with (.+?); the rest come from the same nakshatra and rashi\.$/,
    (m) => `इन ${m[1]} नामों में से एक ${m[2]} से आरंभ होता है; बाकी उसी नक्षत्र और राशि के अक्षरों से हैं।`],
  [/^(\d+) of these (\d+) picks start with (.+?); the rest come from the same nakshatra and rashi\.$/,
    (m) => `इन ${m[2]} नामों में से ${m[1]} ${m[3]} से आरंभ होते हैं; बाकी उसी नक्षत्र और राशि के अक्षरों से हैं।`],
  [/^Mars is not in the 1st, 2nd, 4th, 7th, 8th or 12th house from your (.+?)\.( Without a birth time the Lagna cannot be checked\.)?$/,
    (m) => `मंगल आपके ${fromList(m[1]!)} से प्रथम, द्वितीय, चतुर्थ, सप्तम, अष्टम या द्वादश भाव में नहीं है।${m[2] ? " जन्म समय न होने के कारण लग्न की जाँच नहीं हो सकी।" : ""}`],
);

Object.assign(MESSAGES_HI_EXTRA, {
  "Dwi-dwadasha (2/12)": "द्वि-द्वादश (2/12)",
  "Shadashtaka (6/8)": "षडाष्टक (6/8)",
  "Above average": "औसत से ऊपर",
  "Below average (28)": "औसत (28) से नीचे",
});

PATTERNS_HI_5.push([/^(\d+) bindus$/, (m) => `${m[1]} बिंदु`]);

Object.assign(MESSAGES_HI_EXTRA, {
  /* the sub-heads that break the longer sections */
  Strengths: "बल",
  "Care points": "सावधानी के बिंदु",
  Guidance: "मार्गदर्शन",
  "The strongest windows": "सबसे प्रबल काल",
  "Porutham and Mangal": "पोरुत्तम और मंगल",
  "Why the chart leans this way": "कुंडली इस ओर क्यों झुकती है",
  "The major transits, in order": "मुख्य गोचर, क्रम से",
});

Object.assign(MESSAGES_HI_EXTRA, {
  "Each career signature below is a planet that rules or influences your 10th house, weighted by how strong it is in your chart. The fields under it are the ones classical texts give that planet; read them as the shape of the work, not as a job title.":
    "नीचे दिया हर आजीविका-संकेत वह ग्रह है जो आपके दशम भाव का स्वामी है या उस पर प्रभाव रखता है, और उसका क्रम कुंडली में उसके बल से तय हुआ है। उसके नीचे दिए क्षेत्र वही हैं जो शास्त्र उस ग्रह को देते हैं; इन्हें पद का नाम नहीं, काम का स्वरूप मानकर पढ़िए।",
  "What it classically promises": "शास्त्र में इसका फल",
  "In your chart": "आपकी कुंडली में",
});

Object.assign(MESSAGES_HI_EXTRA, {
  "What each koota is measuring": "हर कूट क्या माप रहा है",
  "The dasha your baby is born into": "वह दशा जिसमें आपके शिशु का जन्म हुआ",
  "Yoni (animal)": "योनि (पशु)",
  "What a date is judged on": "तिथि किन बातों पर परखी जाती है",
  "A muhurta is the five limbs of the panchang checked together, and then checked again against each of you. A date has to pass both.":
    "मुहूर्त पंचांग के पाँचों अंगों को एक साथ जाँचना है, और फिर उन्हें आप दोनों के विरुद्ध दोबारा जाँचना। तिथि को दोनों परीक्षाओं में खरा उतरना होता है।",
  "Tarabala and Chandrabala": "ताराबल और चन्द्रबल",
  /* the yoni animals, as the birth-star panel names them */
  Horse: "अश्व", Elephant: "गज", Sheep: "मेष", Serpent: "सर्प", Dog: "श्वान", Cat: "मार्जार",
  Rat: "मूषक", Cow: "गौ", Buffalo: "महिष", Tiger: "व्याघ्र", Deer: "मृग", Monkey: "वानर",
  Mongoose: "नकुल", Lion: "सिंह",
});

PATTERNS_HI_5.push(
  [/^(.+?) · ([\d.]+) of (\d+)$/, (m) => `${MESSAGES_HI[m[1]!] ?? MESSAGES_HI_EXTRA[m[1]!] ?? m[1]} · ${m[3]} में से ${m[2]}`],
  [/^(.+?) Mahadasha$/, (m) => `${m[1]} महादशा`],
  [/^(\d+) years (\d+) months$/, (m) => `${m[1]} वर्ष ${m[2]} माह`],
  [/^Vimshottari counts from the birth star, so the chapter a child begins life in is decided by the nakshatra lord\. (.+?) starts in the (.+?) mahadasha with (.+?) of it still to run\.$/,
    (m) => `विंशोत्तरी की गणना जन्म नक्षत्र से होती है, इसलिए बच्चा जीवन का आरंभ किस अध्याय से करेगा यह नक्षत्र के स्वामी से तय होता है। ${m[1]} ${m[2]} महादशा में आरंभ कर रहे हैं, जिसमें ${m[3]} अभी शेष है।`],
);
