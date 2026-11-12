import { ToolPage } from "@/components/site/tool-page";
import { SaturnReturnTool } from "@/components/world/western";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Saturn Return Calculator: When Is My Saturn Return?", description: "Free Saturn return calculator: find exactly when your first, second and third Saturn returns begin, peak and end, with a live countdown and what each one means.", path: "/saturn-return-calculator", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/saturn-return-calculator"
      crumb={"Saturn Return"}
      eyebrow={"Ages 29, 58 and 87"}
      title={"Saturn return calculator"}
      description={"Free Saturn return calculator: find exactly when your first, second and third Saturn returns begin, peak and end, with a live countdown and what each one means."}
      intro={"Saturn takes about 29.5 years to circle the zodiac and come back to where it was when you were born. Enter your birth date to see the dates of each Saturn return."}
      tool={<SaturnReturnTool />}
      explain={[{ title: "What a Saturn return is", body: <><p>{"Your Saturn return happens when transiting Saturn reaches the exact position it held at your birth, around ages 29\u201330, 58\u201359 and 87\u201388. Astrologers see these as coming-of-age milestones: the first often brings career, relationship or identity decisions that define your thirties; the second is a time to consolidate and reassess."}</p><p>{"Saturn moves slowly and often loops back retrograde, so it can cross your natal degree once or three times. We show each exact pass, plus when Saturn enters and leaves your natal Saturn sign, the window many people feel."}</p></> }, { title: "Saturn return and Sade Sati", body: <><p>{"In Vedic astrology, Saturn's passage over your Moon sign is Sade Sati, a different but related cycle. Both remind us that Saturn rewards patience, responsibility and honest effort. Check Sade Sati with our Vedic calculator."}</p></> }]}
      faqs={[{ q: "At what age is the Saturn return?", a: "The first is around 29\u201330, the second around 58\u201359 and the third around 87\u201388." }, { q: "How long does a Saturn return last?", a: "Saturn spends about two and a half years in each sign, and the exact passes usually fall within about a year." }, { q: "Is a Saturn return bad?", a: "It can be demanding, but it is traditionally a time of maturity and building lasting foundations." }, { q: "Do I need my birth time?", a: "No. Saturn moves slowly, so the date is enough." }]}
      related={["/sade-sati-calculator", "/solar-return-chart", "/birth-chart-calculator", "/mercury-retrograde", "/gochar", "/life-path-number-calculator"]}
    />
  );
}
