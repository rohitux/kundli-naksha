import { ToolPage } from "@/components/site/tool-page";
import { SynastryTool } from "@/components/world/western";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Synastry Chart Calculator: Compare Two Birth Charts for Love", description: "Free synastry calculator: compare two birth charts planet by planet, see Sun-Moon and Venus-Mars aspects, an aspect grid and a connection score.", path: "/synastry-chart", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/synastry-chart"
      crumb={"Synastry Chart"}
      eyebrow={"Two charts \u00b7 one connection"}
      title={"Synastry chart"}
      description={"Free synastry calculator: compare two birth charts planet by planet, see Sun-Moon and Venus-Mars aspects, an aspect grid and a connection score."}
      intro={"Enter two birth dates (times are optional) to compare your planets with theirs. See which connections flow easily, which ones push you to grow, and your overall connection score."}
      tool={<SynastryTool />}
      explain={[{ title: "What synastry is", body: <><p>{"Synastry compares two birth charts by looking at the aspects between one person's planets and the other's. Your Venus trine their Mars suggests easy attraction; your Moon square their Saturn can feel restrictive until you understand each other's needs."}</p><p>{"Astrologers pay special attention to Sun\u2013Moon contacts (core compatibility), Venus\u2013Mars (attraction), Moon\u2013Moon (emotional rhythm), Mercury\u2013Mercury (communication) and contacts to Saturn (commitment)."}</p></> }, { title: "Reading the score", body: <><p>{"The connection score weighs each aspect by how personal the planets are and how tight the angle is. Challenging aspects lower it slightly, but they are not bad news: many lasting couples have plenty of squares, which keep the relationship growing."}</p></> }]}
      faqs={[{ q: "Do I need birth times for synastry?", a: "No. Times make the Moon exact and add the Ascendant, but the planets work from the date alone." }, { q: "What are the best synastry aspects?", a: "Sun\u2013Moon, Venus\u2013Mars and Moon\u2013Venus trines, sextiles and conjunctions are traditionally the most harmonious." }, { q: "Is synastry better than Sun-sign compatibility?", a: "It's much more detailed, because it uses every personal planet, not just the Sun." }, { q: "How is this different from Kundli matching?", a: "Kundli matching uses the Vedic Moon nakshatras and the 36-guna system; synastry is the Western method of comparing planet-to-planet aspects." }]}
      related={["/zodiac-compatibility", "/kundli-matching", "/birth-chart-calculator", "/venus-sign-calculator", "/life-path-number-calculator", "/human-design-chart"]}
    />
  );
}
