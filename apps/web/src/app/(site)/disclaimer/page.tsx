import { LegalPage } from "@/components/site/legal";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Disclaimer", description: "Kundli Naksha presents astrology as a traditional system of interpretation, not a science, with no guaranteed outcomes.", path: "/disclaimer" });

export default function Page() {
  return (
    <LegalPage
      title="Disclaimer"
      path="/disclaimer"
      intro="We want you to use astrology thoughtfully. Please read this before relying on anything you see here."
      sections={[
        { h: "A tradition, not a science", body: <p>Jyotish (Vedic astrology) is a centuries-old tradition of interpretation. There is no strong scientific evidence that it predicts personality or events. We present it as a cultural and reflective practice and explain how each result is reached.</p> },
        { h: "No guaranteed outcomes", body: <p>Rashifal, matching scores, doshas, muhurat and dasha readings describe traditional interpretations. They do not guarantee any outcome and should not cause fear. We do not sell gemstones or “remedies”.</p> },
        { h: "Health, money and safety", body: <p>For health, mental health, legal or financial matters, please consult a qualified professional. If you are in crisis, contact local emergency services or a helpline such as Tele-MANAS (14416 in India).</p> },
        { h: "Calculation conventions", body: <p>We use the sidereal zodiac with the Lahiri ayanamsha, whole-sign houses and North Indian Smarta festival rules by default, as documented on the About page. Other traditions may give different results.</p> },
      ]}
    />
  );
}
