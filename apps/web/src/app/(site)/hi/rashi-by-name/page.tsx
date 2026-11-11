import { ToolPage } from "@/components/site/tool-page";
import { RashiByNameTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "नाम से राशि: नाम के पहले अक्षर से राशि और नक्षत्र जानें", description: "नाम के पहले अक्षर से अपनी नाम राशि और नक्षत्र जानें। हिंदी या अंग्रेज़ी में नाम लिखें, पारंपरिक नामाक्षर तालिका के आधार पर।", path: "/hi/rashi-by-name", absolute: true, languages: { en: "/rashi-by-name", hi: "/hi/rashi-by-name" }, locale: "hi_IN" });

export default function Page() {
  return (
    <ToolPage
      lang="hi"
      path="/rashi-by-name"
      crumb={"नाम से राशि"}
      eyebrow={"नाम राशि"}
      title={"नाम से अपनी राशि जानें"}
      description={"नाम के पहले अक्षर से अपनी नाम राशि और नक्षत्र जानें। हिंदी या अंग्रेज़ी में नाम लिखें, पारंपरिक नामाक्षर तालिका के आधार पर।"}
      intro={"परंपरा में नाम उस अक्षर से रखा जाता है जो जन्म नक्षत्र के चरण से जुड़ा होता है, और उसी से राशि भी तय होती है। अपना नाम हिंदी या अंग्रेज़ी में लिखिए और देखिए कि वह किस राशि की ओर इशारा करता है।"}
      tool={<RashiByNameTool lang="hi" />}
      explain={[{ title: "नाम राशि कब देखें", body: <><p>{"जिन्हें अपना जन्म विवरण नहीं पता, उनके लिए पंचांग नाम राशि से राशिफल देखने की सलाह देते हैं। अगर आपके पास जन्म की तारीख़ और समय है, तो कुंडली से निकली चंद्र राशि ही असली राशि है।"}</p></> }]}
      faqs={[{"q": "क्या नाम राशि और जन्म राशि एक ही होती है?", "a": "तभी, जब नाम जन्म नक्षत्र के अक्षर से रखा गया हो। नहीं तो दोनों अलग हो सकती हैं।"}, {"q": "कुछ नामों पर दो राशियाँ क्यों दिखती हैं?", "a": "अंग्रेज़ी स्पेलिंग से कई बार सही अक्षर तय नहीं हो पाता, जैसे Ka से ‘क’ भी हो सकता है और ‘का’ भी। हिंदी में लिखा नाम ज़्यादा सटीक परिणाम देता है।"}]}
      related={["/baby-names", "/moon-sign-calculator", "/rashifal", "/numerology-calculator", "/nakshatra-calculator", "/kundli-matching"]}
    />
  );
}
