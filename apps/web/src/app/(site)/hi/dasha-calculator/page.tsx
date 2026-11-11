import { ToolPage } from "@/components/site/tool-page";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "दशा कैलकुलेटर: विंशोत्तरी महादशा और अंतर्दशा", description: "जन्म विवरण से जीवन भर की विंशोत्तरी महादशा और अंतर्दशा की तारीख़ें निकालें, अभी चल रही दशा को अलग से दिखाते हुए।", path: "/hi/dasha-calculator", absolute: true, languages: { en: "/dasha-calculator", hi: "/hi/dasha-calculator" }, locale: "hi_IN" });

export default function Page() {
  return (
    <ToolPage
      lang="hi"
      path="/dasha-calculator"
      crumb={"दशा कैलकुलेटर"}
      eyebrow={"विंशोत्तरी दशा"}
      title={"आपकी विंशोत्तरी महादशा"}
      description={"जन्म विवरण से जीवन भर की विंशोत्तरी महादशा और अंतर्दशा की तारीख़ें निकालें, अभी चल रही दशा को अलग से दिखाते हुए।"}
      intro={"विंशोत्तरी दशा 120 वर्षों के जीवन को नौ ग्रहों की अवधियों में बाँटती है, जिसकी शुरुआत आपके जन्म नक्षत्र के स्वामी से होती है। यहाँ देखिए हर महादशा की तारीख़ें और यह भी कि अभी कौन-सी दशा चल रही है।"}
      tool={<BirthTool kind="dasha" lang="hi" />}
      explain={[{ title: "दशा का क्रम कैसे तय होता है", body: <><p>{"पहली महादशा जन्म नक्षत्र के स्वामी ग्रह की होती है, और जन्म के समय उसका केवल बचा हुआ भाग ही भोगना होता है। इसके बाद दशाएँ इस क्रम में आती हैं: केतु 7 वर्ष, शुक्र 20, सूर्य 6, चंद्र 10, मंगल 7, राहु 18, गुरु 16, शनि 19 और बुध 17 वर्ष।"}</p></> }]}
      faqs={[{"q": "महादशा और अंतर्दशा में क्या अंतर है?", "a": "महादशा किसी ग्रह की बड़ी अवधि है। हर महादशा उसी क्रम में नौ छोटी अवधियों में बँटी होती है, जिन्हें अंतर्दशा कहते हैं।"}, {"q": "वर्ष की कौन-सी लंबाई ली गई है?", "a": "365.25 दिन का वर्ष, जो अधिकतर ज्योतिष सॉफ़्टवेयर में मानक है।"}]}
      related={["/free-kundli", "/nakshatra-calculator", "/sade-sati-calculator", "/gochar", "/ascendant-calculator", "/moon-sign-calculator"]}
      proExtras={[{"title": "जीवन भर की पूरी दशाएँ", "body": "हर अंतर्दशा तारीख़ों के साथ, आपकी कुंडली में उस ग्रह का अर्थ, और साथ में योगिनी दशा भी।"}]}
    />
  );
}
