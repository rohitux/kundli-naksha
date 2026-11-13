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
  [/^Wedding in (.+)$/, (m) => `विवाह, ${m[1]} में`],
  [/^(.+): Moon sign$/, (m) => `${m[1]}: चन्द्र राशि`],
  [/^Top pick: (.+)$/, (m) => `सर्वोत्तम चुनाव: ${m[1]}`],
  [/^Rashi: (.+)\.$/, (m) => `राशि: ${m[1]}।`],
  [/^In (.+)$/, (m) => `${m[1]} में`],
  [/^Go gently in (.+) and (.+)\.$/, (m) => `${m[1]} और ${m[2]} में सम्हलकर चलिए।`],
  [/^Best months: (.+)\.$/, (m) => `सर्वोत्तम महीने: ${m[1]}।`],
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
    (m) => `दक्षिण भारतीय पोरुथम: 10 में से ${m[1]} मिले${m[2]!.includes("Rajju") ? "; रज्जु या वेध पर ध्यान चाहिए" : ", रज्जु और वेध स्पष्ट"}। मंगल: ${m[3]!.replace("Both charts show Mangal dosha.", "दोनों कुंडलियों में मंगल दोष है।").replace("Many traditions consider this mutually balancing.", "कई परंपराएँ इसे परस्पर संतुलित मानती हैं।")}`],
  [/^Nadi dosha is present\. No Bhakoot dosha\. (.+)$/,
    (m) => `नाड़ी दोष है। भकूट दोष नहीं है। ${m[1]!.replace("Both charts show Mangal dosha.", "दोनों कुंडलियों में मंगल दोष है।").replace("Many traditions consider this mutually balancing.", "कई परंपराएँ इसे परस्पर संतुलित मानती हैं।")}`],
  [/^Houses with more than 28 Sarvashtakavarga bindus give stronger results\. Your 2nd house has (\d+) and your 11th (\d+): (.+)$/,
    (m) => `जिन भावों में सर्वाष्टकवर्ग के 28 से अधिक बिंदु हों, वे अधिक बल देते हैं। आपके द्वितीय भाव में ${m[1]} और एकादश में ${m[2]} बिंदु हैं: ${m[3]!.replace("gains come relatively easily.", "लाभ अपेक्षाकृत सहज मिलता है।").replace("gains need steady effort.", "लाभ के लिए निरंतर प्रयास चाहिए।")}`],
  [/^Partnership in your chart is shaped by ([A-Za-z]+) on the 7th house and an? (.+) Venus\.$/,
    (m) => `आपकी कुंडली में साझेदारी सप्तम भाव की ${sg(m[1]!)} राशि और ${m[2]!.replace("balanced", "संतुलित").replace("strong", "बलवान").replace("weak", "क्षीण")} शुक्र से बनती है।`],
  [/^Venus in ([A-Za-z]+) in the D9 colours the inner tone of your marriage\.$/,
    (m) => `नवांश में ${sg(m[1]!)} राशि का शुक्र आपके विवाह का भीतरी रंग तय करता है।`],
  [/^([A-Za-z]+) rules houses (\d+) and (\d+) for an? ([A-Za-z]+) Lagna\.$/,
    (m) => `${sg(m[4]!)} लग्न के लिए ${pl(m[1]!)} ${m[2]} और ${m[3]} भावों का स्वामी है।`],
  [/^([A-Za-z]+) \(lord of (\d+)\) and ([A-Za-z]+) \(lord of (\d+)\) together in ([A-Za-z]+)(.*)$/,
    (m) => `${pl(m[1]!)} (${m[2]} का स्वामी) और ${pl(m[3]!)} (${m[4]} का स्वामी) ${sg(m[5]!)} में साथ${m[6]!.replace(/;\s*/, "; ").replace(/\.$/, "।")}`],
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
