import { ToolPage } from "@/components/site/tool-page";
import { PlanetSignTool } from "@/components/world/western";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Mars Sign Calculator: Your Drive, Energy and Desire", description: "Find your Mars sign from your birth date: how you take action, handle conflict and pursue what you want, with your Venus and Lilith signs alongside. Free.", path: "/mars-sign-calculator", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/mars-sign-calculator"
      crumb={"Mars Sign"}
      eyebrow={"Drive \u00b7 desire \u00b7 action"}
      title={"Mars sign calculator"}
      description={"Find your Mars sign from your birth date: how you take action, handle conflict and pursue what you want, with your Venus and Lilith signs alongside. Free."}
      intro={"Mars describes your drive: how you act, compete, desire and handle anger. Enter your date of birth to find your Mars sign."}
      tool={<PlanetSignTool body="mars" />}
      art="venus"
      explain={[{ title: "What your Mars sign means", body: <><p>{"Mars is the planet of energy, courage, ambition and desire. Its sign shows how you go after goals, what motivates you, how you express anger and what you find physically attractive."}</p><p>{"Mars spends about six to seven weeks in each sign, but during its retrograde it can stay in one sign for six months or more."}</p></> }]}
      faqs={[{ q: "Is Mars about anger?", a: "Partly. Mars is your energy and assertiveness, which includes how you handle conflict, but also courage, sport and ambition." }, { q: "Where is Mars strongest?", a: "Traditionally in Aries and Scorpio (its own signs) and Capricorn (exalted)." }, { q: "Is this the same as Mangal dosha?", a: "No. Mangal dosha is a Vedic marriage-matching rule about Mars's house. Use our Mangal dosha calculator for that." }]}
      related={["/venus-sign-calculator", "/lilith-sign-calculator", "/mangal-dosha-calculator", "/synastry-chart", "/birth-chart-calculator", "/zodiac-compatibility"]}
    />
  );
}
