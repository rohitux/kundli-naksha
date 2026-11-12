import { ToolPage } from "@/components/site/tool-page";
import { PlanetSignTool } from "@/components/world/western";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Venus Sign Calculator: How You Love (Free)", description: "Find your Venus sign from your birth date: your love language, what attracts you and what you value in relationships, plus your Mars and Lilith signs.", path: "/venus-sign-calculator", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/venus-sign-calculator"
      crumb={"Venus Sign"}
      eyebrow={"Love \u00b7 values \u00b7 attraction"}
      title={"Venus sign calculator"}
      description={"Find your Venus sign from your birth date: your love language, what attracts you and what you value in relationships, plus your Mars and Lilith signs."}
      intro={"Venus describes how you love, what you find beautiful and what you value. Enter your date of birth to find your Venus sign, with your Mars and Lilith signs alongside."}
      tool={<PlanetSignTool body="venus" />}
      explain={[{ title: "What your Venus sign means", body: <><p>{"Venus is the planet of love, pleasure, beauty and values. Its sign in your chart describes your love language, the qualities you are drawn to, how you show affection and how you spend money on what you enjoy."}</p><p>{"Venus never strays more than about 47\u00b0 from the Sun, so your Venus sign is always your Sun sign or one of the two signs on either side."}</p></> }, { title: "Venus and Mars together", body: <><p>{"Astrologers often read Venus with Mars: Venus is what attracts you and how you receive love; Mars is how you pursue what you want. Comparing your Venus with a partner's Mars is a classic synastry check."}</p></> }]}
      faqs={[{ q: "Do I need my birth time for Venus?", a: "Usually not. Venus moves slowly enough that the date is enough, unless it changed sign that day; we tell you if it did." }, { q: "What is the best Venus sign?", a: "None is best. Venus is traditionally strongest in Taurus, Libra and Pisces, but every placement has its own way of loving." }, { q: "Is Venus sign the same in Vedic astrology?", a: "Vedic astrology uses the sidereal zodiac, so your Vedic Venus (Shukra) is often one sign earlier." }]}
      related={["/mars-sign-calculator", "/lilith-sign-calculator", "/synastry-chart", "/zodiac-compatibility", "/birth-chart-calculator", "/rising-sign-calculator"]}
    />
  );
}
