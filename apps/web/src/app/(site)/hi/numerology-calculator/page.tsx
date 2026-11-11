import { ToolPage } from "@/components/site/tool-page";
import { NumerologyTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "अंक ज्योतिष कैलकुलेटर: मूलांक, भाग्यांक और नामांक", description: "मुफ़्त अंक ज्योतिष कैलकुलेटर: अपना मूलांक, भाग्यांक और नामांक जानें, उनके स्वामी ग्रह, शुभ दिन और शुभ रंगों के साथ।", path: "/hi/numerology-calculator", absolute: true, languages: { en: "/numerology-calculator", hi: "/hi/numerology-calculator" }, locale: "hi_IN" });

export default function Page() {
  return (
    <ToolPage
      lang="hi"
      path="/numerology-calculator"
      crumb={"अंक ज्योतिष"}
      eyebrow={"अंक ज्योतिष"}
      title={"अपना मूलांक, भाग्यांक और नामांक जानें"}
      description={"मुफ़्त अंक ज्योतिष कैलकुलेटर: अपना मूलांक, भाग्यांक और नामांक जानें, उनके स्वामी ग्रह, शुभ दिन और शुभ रंगों के साथ।"}
      intro={"भारतीय अंक ज्योतिष में 1 से 9 तक के अंक नवग्रहों से जुड़े हैं। मूलांक आपकी जन्म तारीख़ से, भाग्यांक पूरी जन्म तिथि से और नामांक आपके नाम के अक्षरों से निकलता है।"}
      tool={<NumerologyTool lang="hi" />}
      explain={[{ title: "अंक कैसे निकाले जाते हैं", body: <><p>{"मूलांक: जन्म की तारीख़ के अंकों को तब तक जोड़ें जब तक एक अंक न बच जाए। जैसे 29 तारीख़ हो तो 2 + 9 = 11, फिर 1 + 1 = 2। भाग्यांक: पूरी जन्म तिथि (दिन, महीना, वर्ष) के सभी अंक इसी तरह जोड़ें।"}</p><p>{"नामांक: अंग्रेज़ी में लिखे नाम के हर अक्षर का कैल्डियन मान जोड़ें (A, I, J, Q, Y = 1; B, K, R = 2; C, G, L, S = 3; D, M, T = 4; E, H, N, X = 5; U, V, W = 6; O, Z = 7; F, P = 8)।"}</p></> }]}
      faqs={[{"q": "मूलांक और भाग्यांक में क्या अंतर है?", "a": "मूलांक जन्म की तारीख़ से निकलता है और आपके स्वभाव को दर्शाता है। भाग्यांक पूरी जन्म तिथि से निकलता है और जीवन की दिशा बताता है।"}, {"q": "क्या नाम की स्पेलिंग बदलनी चाहिए?", "a": "अंक ज्योतिष एक पारंपरिक पद्धति है, विज्ञान नहीं। इसे रुचि से देखें, पर सिर्फ़ इसके आधार पर पैसे देकर नाम बदलवाने की हम सलाह नहीं देते।"}]}
      related={["/rashi-by-name", "/baby-names", "/free-kundli", "/moon-sign-calculator", "/rashifal", "/nakshatra-calculator"]}
    />
  );
}
