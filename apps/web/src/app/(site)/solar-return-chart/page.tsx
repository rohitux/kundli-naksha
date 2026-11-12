import { ToolPage } from "@/components/site/tool-page";
import { SolarReturnTool } from "@/components/world/western";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Solar Return Chart: Your Birthday Chart and Year Ahead", description: "Free solar return calculator: the exact moment the Sun returns to its birth position, your year's Rising sign, its main focus and the Moon's mood.", path: "/solar-return-chart", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/solar-return-chart"
      crumb={"Solar Return"}
      eyebrow={"Your year ahead"}
      title={"Solar return chart"}
      description={"Free solar return calculator: the exact moment the Sun returns to its birth position, your year's Rising sign, its main focus and the Moon's mood."}
      intro={"Every year, around your birthday, the Sun comes back to the exact degree it occupied when you were born. The chart for that moment describes the themes of your year ahead."}
      tool={<SolarReturnTool />}
      explain={[{ title: "How a solar return works", body: <><p>{"The solar return chart is cast for the exact minute the Sun returns to its natal position, which can fall a day before or after your birthday. Astrologers read its Rising sign for the tone of the year, the Sun's house for the main area of focus and the Moon for the emotional weather."}</p><p>{"Traditionally the chart is cast for where you are on your birthday, which is why some people travel for their birthday to get a better chart. You can choose a different location above."}</p></> }, { title: "Solar return and Varshphal", body: <><p>{"Vedic astrology has its own annual chart, Varshphal (the Tajik system), cast for the same solar return moment but in the sidereal zodiac. Kundli Pro includes your Varshphal."}</p></> }]}
      faqs={[{ q: "Is the solar return always on my birthday?", a: "Within a day of it. The exact moment depends on the year and your time zone." }, { q: "Where should the chart be cast?", a: "Traditionally where you spend your birthday. Choose the location in the tool." }, { q: "Do I need my birth time?", a: "Yes, for the year's Rising sign and houses. Without it you still get the Sun and Moon." }]}
      related={["/birth-chart-calculator", "/saturn-return-calculator", "/rising-sign-calculator", "/rashifal-2027", "/life-path-number-calculator", "/horoscope"]}
    />
  );
}
