import { ToolPage } from "@/components/site/tool-page";
import { NameNumerologyTool } from "@/components/world/numbers";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Name Numerology Calculator: Pythagorean and Chaldean, Letter by Letter", description: "Free name numerology calculator: your name number in Pythagorean and Chaldean systems, letter by letter, with up to three spellings compared.", path: "/name-numerology-calculator", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/name-numerology-calculator"
      crumb={"Name Numerology"}
      eyebrow={"Name number \u00b7 spellings"}
      title={"Name numerology calculator"}
      description={"Free name numerology calculator: your name number in Pythagorean and Chaldean systems, letter by letter, with up to three spellings compared."}
      intro={"Type a name and watch every letter light up with its value in both systems. Add up to three spellings to compare them, and your date of birth to check each one against your birth numbers."}
      tool={<NameNumerologyTool />}
      explain={[{ title: "Pythagorean and Chaldean systems", body: <><p>{"The Pythagorean system, popular in the West, gives the letters A to I the values 1 to 9 and repeats the cycle. The Chaldean system, widely used in India for name corrections, assigns values from 1 to 8 by sound, and never uses 9, which is considered sacred."}</p><p>{"Because the systems differ, the same name can give two different numbers. We show both, with the compound (unreduced) Chaldean total that many numerologists read."}</p></> }, { title: "A note on name changes", body: <><p>{"Changing the spelling of a name for numerological reasons is a personal choice. Use this tool to explore freely; we don't recommend paying for a name change on numerology alone."}</p></> }]}
      faqs={[{ q: "Which system is more accurate?", a: "Neither is scientifically accurate; they are different traditions. Indian name numerology usually uses Chaldean." }, { q: "Should I use my full name or nickname?", a: "Your full birth name shows your core expression; the name you use day to day shows how you present yourself now." }, { q: "What is a compound number?", a: "The total before reducing to a single digit. Chaldean numerology gives meanings to compound numbers too." }]}
      related={["/life-path-number-calculator", "/numerology-calculator", "/rashi-by-name", "/baby-names", "/lo-shu-grid-calculator", "/angel-numbers"]}
    />
  );
}
