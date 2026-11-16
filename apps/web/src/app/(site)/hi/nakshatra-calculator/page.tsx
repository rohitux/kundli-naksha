import Link from "next/link";
import { NAKSHATRAS } from "@naksha/engine";

import { Section } from "@/components/site/site-chrome";
import { ToolPage } from "@/components/site/tool-page";
import { NAK_SLUGS } from "@/lib/site/guides";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "नक्षत्र कैलकुलेटर: अपना जन्म नक्षत्र और चरण जानें", description: "जन्म विवरण से अपना जन्म नक्षत्र, चरण, नक्षत्र स्वामी, देवता, गण और नामकरण का शुभ अक्षर जानें।", path: "/hi/nakshatra-calculator", absolute: true, languages: { en: "/nakshatra-calculator", hi: "/hi/nakshatra-calculator" }, locale: "hi_IN" });

export default function Page() {
  return (
    <ToolPage
      lang="hi"
      path="/nakshatra-calculator"
      crumb={"नक्षत्र कैलकुलेटर"}
      eyebrow={"जन्म नक्षत्र"}
      title={"अपना जन्म नक्षत्र जानें"}
      description={"जन्म विवरण से अपना जन्म नक्षत्र, चरण, नक्षत्र स्वामी, देवता, गण और नामकरण का शुभ अक्षर जानें।"}
      intro={"जन्म के समय चंद्रमा जिस नक्षत्र में था, वही आपका जन्म नक्षत्र है। इसी से विंशोत्तरी दशा का क्रम तय होता है, नामकरण का अक्षर निकलता है, और कुंडली मिलान में भी इसकी अहम भूमिका है।"}
      tool={<BirthTool kind="nakshatra" lang="hi" />}
      after={
        /* Each nakshatra page links only to three siblings, so the set sat
           about nine clicks deep. This gives all 27 a link from the hub. */
        <Section title="सभी 27 नक्षत्र">
          <div className="flex flex-wrap gap-2">
            {NAKSHATRAS.map((n, i) => (
              <Link key={NAK_SLUGS[i]} href={`/hi/nakshatra/${NAK_SLUGS[i]}`} className="rounded-full bg-fill-2 px-3 py-1.5 text-caption font-semibold hover:bg-fill">
                {n.hi}
              </Link>
            ))}
          </div>
        </Section>
      }
      explain={[{ title: "27 नक्षत्र", body: <><p>{"पूरे राशिचक्र को 13°20′ के 27 नक्षत्रों में बाँटा गया है, और हर नक्षत्र को 3°20′ के चार चरणों में। हर नक्षत्र का एक स्वामी ग्रह, एक अधिष्ठाता देवता, एक गण (देव, मनुष्य या राक्षस) और एक योनि होती है, जिसका उपयोग कुंडली मिलान में होता है।"}</p></> }]}
      faqs={[{"q": "नक्षत्र का चरण क्या होता है?", "a": "नक्षत्र का चौथाई भाग, यानी 3°20′। हर चरण का एक अक्षर होता है, जिससे नामकरण किया जाता है, और हर चरण एक नवांश राशि से भी जुड़ा होता है।"}, {"q": "क्या नक्षत्र और राशि एक ही हैं?", "a": "नहीं। एक राशि 30° की होती है और उसमें सवा दो नक्षत्र आते हैं।"}, {"q": "क्या जन्म समय के बिना नक्षत्र पता चल सकता है?", "a": "अधिकतर हाँ। बस जिस दिन चंद्रमा नक्षत्र बदलता है, उस दिन जन्म का समय देखना ज़रूरी होता है।"}]}
      related={["/baby-names", "/moon-sign-calculator", "/dasha-calculator", "/kundli-matching", "/free-kundli", "/rashi-by-name"]}
    />
  );
}
