import { ToolPage } from "@/components/site/tool-page";
import { LoShuTool } from "@/components/world/numbers";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Lo Shu Grid Calculator: Missing Numbers, Planes and Kua Number", description: "Free Lo Shu grid calculator: your 3×3 grid from your birth date, missing and repeated numbers, planes (Raj Yog), driver, conductor and Kua number.", path: "/lo-shu-grid-calculator", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/lo-shu-grid-calculator"
      crumb={"Lo Shu Grid"}
      eyebrow={"Numerology magic square"}
      title={"Lo Shu grid calculator"}
      description={"Free Lo Shu grid calculator: your 3×3 grid from your birth date, missing and repeated numbers, planes (Raj Yog), driver, conductor and Kua number."}
      intro={"Enter your date of birth to light up your Lo Shu square. See which numbers are strong, which are missing, which planes are complete, and your driver, conductor and Kua numbers."}
      tool={<LoShuTool />}
      explain={[{ title: "What the Lo Shu grid is", body: <><p>{"The Lo Shu square is an ancient Chinese magic square in which every row, column and diagonal adds up to 15. In numerology, each digit of your date of birth is placed in its cell (4 9 2 / 3 5 7 / 8 1 6), with your driver (Moolank) and conductor (Bhagyank) added, following the method popular in Indian numerology."}</p><p>{"Repeated numbers are strong qualities, sometimes too strong; missing numbers are areas to develop."}</p></> }, { title: "Planes and arrows", body: <><p>{"Three numbers in a line form a plane. The mental (4-9-2), emotional (3-5-7) and practical (8-1-6) rows, the thought, will and action columns, and the diagonals, the golden plane (4-5-6, often called Raj Yog) and the silver plane (2-5-8), each describe a strength. Tap a plane to highlight it."}</p></> }, { title: "Kua number", body: <><p>{"The Kua number comes from feng shui and depends on your birth year and gender in the traditional formula. It places you in the East or West group, with four favourable directions for your desk or bed."}</p></> }]}
      faqs={[{ q: "Why is the driver added to the grid?", a: "Most teachers add the driver and conductor; when the birth day is 1\u20139, 10, 20 or 30 the driver digit is already in the date, so it isn't added twice." }, { q: "Is a missing number bad?", a: "No. It simply marks a quality to develop; almost everyone has missing numbers." }, { q: "What is Raj Yog in the Lo Shu grid?", a: "Having 4, 5 and 6 all present: the golden plane, traditionally linked with success." }]}
      related={["/numerology-calculator", "/life-path-number-calculator", "/name-numerology-calculator", "/chinese-zodiac", "/angel-numbers", "/muhurat"]}
    />
  );
}
