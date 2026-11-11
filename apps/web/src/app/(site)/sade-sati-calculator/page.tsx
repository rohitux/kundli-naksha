import { ToolPage } from "@/components/site/tool-page";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Sade Sati Calculator: Shani Sade Sati Start and End Dates", description: "Find your Shani Sade Sati start and end dates with its three phases (rising, peak, setting) from your Moon sign, for your whole life.", path: "/sade-sati-calculator", absolute: true, languages: { en: "/sade-sati-calculator", hi: "/hi/sade-sati-calculator" } });

export default function Page() {
  return (
    <ToolPage
      path="/sade-sati-calculator"
      crumb={"Sade Sati Calculator"}
      eyebrow={"Shani \u00b7 \u0938\u093e\u0922\u093c\u0947\u0938\u093e\u0924\u0940"}
      title={"Sade Sati Calculator: your Saturn phases"}
      description={"Find your Shani Sade Sati start and end dates with its three phases (rising, peak, setting) from your Moon sign, for your whole life."}
      intro={"Sade Sati is the roughly seven and a half years Saturn spends in the 12th, 1st and 2nd signs from your Moon. See every Sade Sati in your life with exact dates and which phase is running now."}
      tool={<BirthTool kind="sade-sati" />}
      explain={[{ title: "The three phases", body: <><p>{"Rising (Saturn in the 12th from the Moon), Peak (over the Moon sign) and Setting (2nd from the Moon), each about two and a half years. Retrograde motion can make Saturn re-enter a sign, so we merge short exits for clear dates."}</p></> },{ title: "Beyond fear", body: <><p>{"Tradition reads Sade Sati as a time of responsibility, effort and maturing. Many people do well in it; how it feels depends on the whole chart and the running dasha."}</p></> }]}
      faqs={[{"q": "How long is Sade Sati?", "a": "About 7\u00bd years in total, in three phases of roughly 2\u00bd years."}, {"q": "How many times does Sade Sati come?", "a": "Saturn returns about every 29\u00bd years, so most people see two or three in a lifetime."}, {"q": "Is Dhaiya the same as Sade Sati?", "a": "No. Dhaiya (Kantaka or Ashtama Shani) is Saturn in the 4th or 8th from the Moon, about 2\u00bd years each."}]}
      related={["/moon-sign-calculator", "/gochar", "/dasha-calculator", "/rashifal", "/free-kundli", "/mangal-dosha-calculator"]}
      proExtras={[{"title": "Saturn across your whole chart", "body": "Each Sade Sati read with your Lagna, Saturn's Ashtakavarga points in each sign and the dashas running alongside."}]}
    />
  );
}
