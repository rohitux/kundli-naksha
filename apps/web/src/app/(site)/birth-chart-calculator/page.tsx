import { ToolPage } from "@/components/site/tool-page";
import { BirthChartTool } from "@/components/world/western";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Free Birth Chart Calculator: Natal Chart Wheel with Houses and Aspects", description: "Free Western birth chart calculator: natal chart wheel with Sun, Moon, Rising, all ten planets, Placidus houses, aspects and a reading of each placement.", path: "/birth-chart-calculator", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/birth-chart-calculator"
      crumb={"Birth Chart"}
      eyebrow={"Western natal chart"}
      title={"Birth chart calculator"}
      description={"Free Western birth chart calculator: natal chart wheel with Sun, Moon, Rising, all ten planets, Placidus houses, aspects and a reading of each placement."}
      intro={"Enter your birth date, time and place to draw your natal chart wheel. Tap any planet for its sign and house reading, and see your balance of elements and aspects."}
      tool={<BirthChartTool />}
      explain={[{ title: "What a birth chart shows", body: <><p>{"A birth chart is a map of the sky at the moment you were born, seen from your birthplace. Each planet sits in a zodiac sign (how it expresses itself) and a house (where in life it plays out). The angles between planets, called aspects, show how those energies work together."}</p><p>{"The Ascendant (Rising sign) is the sign rising on the eastern horizon at your birth; it starts the first house and changes about every two hours, which is why the birth time matters."}</p></> }, { title: "How this chart is calculated", body: <><p>{"We use the tropical zodiac, as Western astrology does, with Placidus houses (Porphyry near the poles, where Placidus is undefined), the true lunar node and mean Black Moon Lilith. Planet positions come from the same astronomy engine as our Vedic Kundli, accurate to about an arcminute."}</p><p>{"Western and Vedic charts differ by about 24\u00b0 because Vedic astrology uses the sidereal zodiac. That's why your Western Sun sign is often one sign later than your Vedic Sun sign. For the Vedic chart, use our free Kundli."}</p></> }]}
      faqs={[{ q: "Do I need my exact birth time?", a: "For the Rising sign and houses, yes. Without it you still get every planet's sign and the aspects." }, { q: "Which house system is used?", a: "Placidus, the most common system in Western astrology. Near the poles we fall back to Porphyry." }, { q: "Why is my Western chart different from my Kundli?", a: "Western astrology uses the tropical zodiac; Vedic astrology uses the sidereal zodiac, currently about 24\u00b0 behind. Both are valid within their own traditions." }, { q: "What are aspects?", a: "Angles between planets: conjunction (0\u00b0), sextile (60\u00b0), square (90\u00b0), trine (120\u00b0) and opposition (180\u00b0)." }, { q: "Is this birth chart free?", a: "Yes, completely, with no sign-up." }]}
      related={["/rising-sign-calculator", "/free-kundli", "/synastry-chart", "/solar-return-chart", "/venus-sign-calculator", "/human-design-chart"]}
    />
  );
}
