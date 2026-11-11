import { ToolPage } from "@/components/site/tool-page";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Kaal Sarp Dosh Calculator: Check Your Kundli Free", description: "Check if your Kundli has Kaal Sarp yoga (all planets between Rahu and Ketu), its direction, and an honest note on its classical basis.", path: "/kaal-sarp-dosh-calculator", absolute: true, languages: { en: "/kaal-sarp-dosh-calculator", hi: "/hi/kaal-sarp-dosh-calculator" } });

export default function Page() {
  return (
    <ToolPage
      path="/kaal-sarp-dosh-calculator"
      crumb={"Kaal Sarp Dosh Calculator"}
      eyebrow={"Kaal Sarp \u00b7 \u0915\u093e\u0932 \u0938\u0930\u094d\u092a"}
      title={"Kaal Sarp Dosh Calculator"}
      description={"Check if your Kundli has Kaal Sarp yoga (all planets between Rahu and Ketu), its direction, and an honest note on its classical basis."}
      intro={"Kaal Sarp is said to form when all seven planets fall on one side of the Rahu\u2013Ketu axis. Check your chart in seconds, with an honest note on what the classical texts say."}
      tool={<BirthTool kind="kaal-sarp" />}
      explain={[{ title: "An honest note", body: <><p>{"Kaal Sarp does not appear in Brihat Parashara Hora Shastra or other classical texts; it became popular in the last century. Many astrologers give it little weight, so be wary of fear-based claims or expensive remedies."}</p></> }]}
      faqs={[{"q": "Is Kaal Sarp dosh dangerous?", "a": "There is no classical basis for treating it as dangerous. Read it, if at all, together with the whole chart."}, {"q": "Does partial Kaal Sarp exist?", "a": "Some astrologers describe partial forms; we report only the strict condition."}]}
      related={["/mangal-dosha-calculator", "/sade-sati-calculator", "/free-kundli", "/dasha-calculator", "/moon-sign-calculator", "/gochar"]}
    />
  );
}
