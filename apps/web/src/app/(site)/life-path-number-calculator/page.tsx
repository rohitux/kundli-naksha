import { ToolPage } from "@/components/site/tool-page";
import { LifePathTool } from "@/components/world/numbers";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Life Path Number Calculator: Free Numerology Reading", description: "Free life path number calculator: your life path, expression, soul urge, personality, birthday and personal year numbers, with the working shown.", path: "/life-path-number-calculator", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/life-path-number-calculator"
      crumb={"Life Path Number"}
      eyebrow={"Pythagorean numerology"}
      title={"Life path number calculator"}
      description={"Free life path number calculator: your life path, expression, soul urge, personality, birthday and personal year numbers, with the working shown."}
      intro={"Your life path number comes from your full date of birth and describes the main themes of your life. Add your birth name for your expression, soul urge and personality numbers."}
      tool={<LifePathTool />}
      explain={[{ title: "How the life path number is calculated", body: <><p>{"Reduce the month, the day and the year of your birth to single digits separately, then add them and reduce again. Master numbers 11, 22 and 33 are kept, not reduced. For 29 April 1995: month 4; day 29 \u2192 11 (a master number); year 1995 \u2192 24 \u2192 6. Then 4 + 11 + 6 = 21 \u2192 3. We show every step."}</p></> }, { title: "Your other core numbers", body: <><p>{"Your expression (destiny) number comes from all the letters of your full birth name, using Pythagorean values (A=1, B=2 \u2026 I=9, J=1). Your soul urge comes from the vowels and describes inner desires; your personality number comes from the consonants and describes how others see you. Your personal year shows the theme of the current year in a nine-year cycle."}</p></> }, { title: "Western and Indian numerology", body: <><p>{"This tool uses Western (Pythagorean) numerology. Indian numerology (Ank Jyotish) uses the Moolank and Bhagyank with Chaldean letter values and the nine grahas; try our Indian numerology calculator for that."}</p></> }]}
      faqs={[{ q: "What is the luckiest life path number?", a: "None is luckier than another. Each number has its own strengths and challenges." }, { q: "What are master numbers?", a: "11, 22 and 33: numbers with an intensified version of 2, 4 and 6's energy, kept unreduced in a life path." }, { q: "Is the life path the same as Bhagyank?", a: "They are close cousins. Both come from the full birth date, but master numbers and the calculation method can make them differ." }, { q: "Which name should I use?", a: "Traditionally your full birth name as on your birth certificate. Try your current name too to compare." }]}
      related={["/name-numerology-calculator", "/numerology-calculator", "/lo-shu-grid-calculator", "/angel-numbers", "/chinese-zodiac", "/human-design-chart"]}
    />
  );
}
