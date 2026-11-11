import { ToolPage } from "@/components/site/tool-page";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "लग्न कैलकुलेटर: अपना जन्म लग्न जानें", description: "सटीक जन्म समय और स्थान से अपना वैदिक जन्म लग्न, उसके अंश और नक्षत्र के साथ जानें। मुफ़्त, निरयन पद्धति और लाहिड़ी अयनांश से।", path: "/hi/ascendant-calculator", absolute: true, languages: { en: "/ascendant-calculator", hi: "/hi/ascendant-calculator" }, locale: "hi_IN" });

export default function Page() {
  return (
    <ToolPage
      lang="hi"
      path="/ascendant-calculator"
      crumb={"लग्न कैलकुलेटर"}
      eyebrow={"जन्म लग्न"}
      title={"अपना जन्म लग्न जानें"}
      description={"सटीक जन्म समय और स्थान से अपना वैदिक जन्म लग्न, उसके अंश और नक्षत्र के साथ जानें। मुफ़्त, निरयन पद्धति और लाहिड़ी अयनांश से।"}
      intro={"जन्म के क्षण पूर्वी क्षितिज पर जो राशि उदित हो रही थी, वही आपका लग्न है। लग्न ही कुंडली का प्रथम भाव बनता है और इसी से बाकी ग्यारह भाव तय होते हैं, इसलिए पूरी कुंडली का फल लग्न से ही पढ़ा जाता है।"}
      tool={<BirthTool kind="ascendant" lang="hi" />}
      explain={[{ title: "जन्म का सही समय क्यों ज़रूरी है", body: <><p>{"लग्न एक दिन में बारहों राशियों से गुज़रता है, यानी लगभग हर दो घंटे में एक राशि। राशि की सीमा के पास जन्म हो तो कुछ ही मिनट का अंतर लग्न बदल सकता है। ऐसी कुंडलियों में हम साफ़ बता देते हैं कि लग्न सीमा के पास है।"}</p></> }]}
      faqs={[{"q": "क्या लग्न और उदय राशि एक ही हैं?", "a": "हाँ। लग्न को ही उदय राशि या जन्म लग्न कहते हैं।"}, {"q": "अगर जन्म का समय पता न हो तो?", "a": "जन्म समय के बिना लग्न नहीं निकाला जा सकता। ऐसे में ज्योतिषी चंद्र राशि को ही लग्न मानकर कुंडली देखते हैं, जिसे चंद्र लग्न कहते हैं।"}]}
      related={["/free-kundli", "/moon-sign-calculator", "/dasha-calculator", "/mangal-dosha-calculator", "/nakshatra-calculator", "/kundli-matching"]}
    />
  );
}
