import { ToolPage } from "@/components/site/tool-page";
import { PlanetSignTool } from "@/components/world/western";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Black Moon Lilith Calculator: Find Your Lilith Sign", description: "Find your Black Moon Lilith sign from your birth date: your untamed side, what you refuse to suppress and where you reclaim your power. Free calculator.", path: "/lilith-sign-calculator", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/lilith-sign-calculator"
      crumb={"Lilith Sign"}
      eyebrow={"Black Moon Lilith"}
      title={"Lilith sign calculator"}
      description={"Find your Black Moon Lilith sign from your birth date: your untamed side, what you refuse to suppress and where you reclaim your power. Free calculator."}
      intro={"Black Moon Lilith is a calculated point linked with your raw, untamed side. Enter your date of birth to find your Lilith sign."}
      tool={<PlanetSignTool body="lilith" />}
      art="venus"
      explain={[{ title: "What Black Moon Lilith is", body: <><p>{"Black Moon Lilith is not a planet. It is the lunar apogee, the point where the Moon's orbit is farthest from Earth. We use the mean apogee, the most common choice. Astrologically it is read as the part of you that refuses to be tamed: desires, anger or truths you may have been taught to hide."}</p><p>{"Lilith spends about nine months in each sign, so people born within the same months share a Lilith sign."}</p></> }]}
      faqs={[{ q: "Is Lilith bad in a chart?", a: "No. Lilith shows where you reclaim your power and authenticity; it can feel uncomfortable, but it is not a bad omen." }, { q: "Mean or true Lilith?", a: "We use mean Lilith, the smoothed average position that most astrologers use." }, { q: "Do I need my birth time?", a: "No. Lilith moves only about a third of a degree a day." }]}
      related={["/venus-sign-calculator", "/mars-sign-calculator", "/birth-chart-calculator", "/rising-sign-calculator", "/human-design-chart", "/tarot-reading"]}
    />
  );
}
