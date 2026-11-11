import { ToolPage } from "@/components/site/tool-page";
import { NumerologyTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Numerology Calculator: Moolank, Bhagyank and Name Number (Free)", description: "Free Indian numerology calculator: find your Moolank (psychic number), Bhagyank (destiny number) and name number (Chaldean), with ruling planets, lucky days and colours.", path: "/numerology-calculator", absolute: true, languages: { en: "/numerology-calculator", hi: "/hi/numerology-calculator" } });

export default function Page() {
  return (
    <ToolPage
      path="/numerology-calculator"
      crumb={"Numerology Calculator"}
      eyebrow={"Ank Jyotish \u00b7 \u0905\u0902\u0915 \u091c\u094d\u092f\u094b\u0924\u093f\u0937"}
      title={"Numerology Calculator: Moolank, Bhagyank and name number"}
      description={"Free Indian numerology calculator: find your Moolank (psychic number), Bhagyank (destiny number) and name number (Chaldean), with ruling planets, lucky days and colours."}
      intro={"Indian numerology links numbers 1 to 9 with the nine grahas. Your Moolank comes from your birth day, your Bhagyank from your full date of birth, and your name number from the letters of your name."}
      tool={<NumerologyTool />}
      explain={[{ title: "How the numbers are found", body: <><p>{"Moolank: add the digits of your birth day until one digit remains (the 29th gives 2 + 9 = 11, then 1 + 1 = 2). Bhagyank: add every digit of your full date of birth. Name number: add the Chaldean values of each letter (A, I, J, Q, Y = 1; B, K, R = 2; C, G, L, S = 3; D, M, T = 4; E, H, N, X = 5; U, V, W = 6; O, Z = 7; F, P = 8)."}</p></> }]}
      faqs={[{"q": "What is the difference between Moolank and Bhagyank?", "a": "Moolank reflects your nature and comes from the day of birth; Bhagyank reflects your path and comes from the whole date."}, {"q": "Should I change my name spelling?", "a": "Numerology is a traditional system, not a science. Many people enjoy it; we don't recommend paid name changes based on it alone."}]}
      related={["/rashi-by-name", "/baby-names", "/free-kundli", "/moon-sign-calculator", "/rashifal", "/nakshatra-calculator"]}
    />
  );
}
