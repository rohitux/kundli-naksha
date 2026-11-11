import { ToolPage } from "@/components/site/tool-page";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "काल सर्प दोष: अपनी कुंडली मुफ़्त जाँचें", description: "जाँचें कि आपकी कुंडली में काल सर्प योग है या नहीं (सातों ग्रह राहु-केतु के बीच), किस दिशा में है, और शास्त्रों में इसका क्या आधार है।", path: "/hi/kaal-sarp-dosh-calculator", absolute: true, languages: { en: "/kaal-sarp-dosh-calculator", hi: "/hi/kaal-sarp-dosh-calculator" }, locale: "hi_IN" });

export default function Page() {
  return (
    <ToolPage
      lang="hi"
      path="/kaal-sarp-dosh-calculator"
      crumb={"काल सर्प दोष"}
      eyebrow={"काल सर्प"}
      title={"काल सर्प दोष जाँच"}
      description={"जाँचें कि आपकी कुंडली में काल सर्प योग है या नहीं (सातों ग्रह राहु-केतु के बीच), किस दिशा में है, और शास्त्रों में इसका क्या आधार है।"}
      intro={"कहा जाता है कि जब सातों ग्रह राहु और केतु के एक ही ओर हों, तो काल सर्प योग बनता है। कुछ ही सेकंड में अपनी कुंडली जाँचिए, और यह भी जानिए कि शास्त्र इस बारे में क्या कहते हैं।"}
      tool={<BirthTool kind="kaal-sarp" lang="hi" />}
      explain={[{ title: "शास्त्र क्या कहते हैं", body: <><p>{"काल सर्प योग का उल्लेख बृहत् पाराशर होरा शास्त्र या किसी अन्य प्राचीन ग्रंथ में नहीं मिलता। यह पिछली सदी में प्रचलित हुआ। बहुत-से ज्योतिषी इसे विशेष महत्व नहीं देते, इसलिए डराने वाली बातों और महँगे उपायों से सावधान रहें।"}</p></> }]}
      faqs={[{"q": "क्या काल सर्प दोष ख़तरनाक है?", "a": "इसे ख़तरनाक मानने का कोई शास्त्रीय आधार नहीं है। अगर देखना ही हो, तो पूरी कुंडली के साथ देखें, अकेले नहीं।"}, {"q": "क्या आंशिक काल सर्प भी होता है?", "a": "कुछ ज्योतिषी आंशिक काल सर्प की बात करते हैं। हम केवल तभी काल सर्प बताते हैं जब सातों ग्रह पूरी तरह राहु-केतु के एक ओर हों।"}]}
      related={["/mangal-dosha-calculator", "/sade-sati-calculator", "/free-kundli", "/dasha-calculator", "/moon-sign-calculator", "/gochar"]}
    />
  );
}
