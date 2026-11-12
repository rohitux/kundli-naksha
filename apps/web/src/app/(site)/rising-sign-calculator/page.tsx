import { ToolPage } from "@/components/site/tool-page";
import { BigThreeTool } from "@/components/world/western";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Rising Sign Calculator: Find Your Sun, Moon and Rising (Big Three)", description: "Free rising sign calculator: find your Ascendant, Moon sign and Sun sign (your astrological Big Three) from birth date, time and place, with meanings.", path: "/rising-sign-calculator", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/rising-sign-calculator"
      crumb={"Rising Sign (Big Three)"}
      eyebrow={"Sun \u00b7 Moon \u00b7 Rising"}
      title={"Rising sign calculator"}
      description={"Free rising sign calculator: find your Ascendant, Moon sign and Sun sign (your astrological Big Three) from birth date, time and place, with meanings."}
      intro={"Your Big Three are the core of your chart: the Sun (who you are), the Moon (what you need) and the Rising sign (how you come across). Enter your birth details to find all three."}
      tool={<BigThreeTool />}
      explain={[{ title: "Sun, Moon and Rising explained", body: <><p>{"Your Sun sign is the one most people know: it depends only on your birthday and describes your core identity. Your Moon sign changes every two to three days and describes your emotional needs and instincts. Your Rising sign, or Ascendant, changes about every two hours and describes your outer style, first impressions and approach to life."}</p><p>{"Together they explain why two people with the same Sun sign can seem so different."}</p></> }, { title: "Why the birth time matters", body: <><p>{"The Rising sign is the zodiac sign on the eastern horizon at your birth, so even 15 minutes can change it near a sign boundary. Use the time on your birth certificate if you can. Without a time we still show your Sun and Moon; if the Moon changed sign on your birthday, we tell you both possibilities."}</p></> }]}
      faqs={[{ q: "What is my rising sign?", a: "The zodiac sign rising on the eastern horizon at the moment you were born. It needs your birth time and place." }, { q: "Can I find my rising sign without a birth time?", a: "Not reliably: it changes about every two hours. Try your birth certificate or ask family." }, { q: "Is the rising sign more important than the Sun sign?", a: "Many astrologers consider it just as important, because it sets up the houses of your whole chart." }, { q: "Is this the same as the Vedic Lagna?", a: "It's the same idea, but the Vedic Lagna uses the sidereal zodiac, so it is often one sign earlier. Try our Lagna calculator for the Vedic version." }]}
      related={["/birth-chart-calculator", "/ascendant-calculator", "/moon-sign-calculator", "/venus-sign-calculator", "/zodiac-compatibility", "/horoscope"]}
    />
  );
}
