import { ToolPage } from "@/components/site/tool-page";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Dasha Calculator: Vimshottari Mahadasha and Antardasha Dates", description: "Calculate your Vimshottari mahadasha and antardasha dates for your whole life from your birth details, with the period running now highlighted.", path: "/dasha-calculator", absolute: true, languages: { en: "/dasha-calculator", hi: "/hi/dasha-calculator" } });

export default function Page() {
  return (
    <ToolPage
      path="/dasha-calculator"
      crumb={"Dasha Calculator"}
      eyebrow={"Vimshottari \u00b7 \u0935\u093f\u0902\u0936\u094b\u0924\u094d\u0924\u0930\u0940 \u0926\u0936\u093e"}
      title={"Dasha Calculator: Vimshottari mahadasha dates"}
      description={"Calculate your Vimshottari mahadasha and antardasha dates for your whole life from your birth details, with the period running now highlighted."}
      intro={"The Vimshottari dasha divides life into planetary periods totalling 120 years, starting from the lord of your birth nakshatra. See every mahadasha with dates and the period you are in now."}
      tool={<BirthTool kind="dasha" />}
      explain={[{ title: "How the dasha sequence is set", body: <><p>{"The first mahadasha is ruled by your birth nakshatra's lord, and only the unelapsed part of it remains at birth. The order then follows Ketu, Venus, Sun, Moon, Mars, Rahu, Jupiter, Saturn and Mercury, with periods of 7, 20, 6, 10, 7, 18, 16, 19 and 17 years."}</p></> }]}
      faqs={[{"q": "What is the difference between mahadasha and antardasha?", "a": "A mahadasha is a major period; each is divided into nine antardashas (sub-periods) in the same order."}, {"q": "Which year length do you use?", "a": "365.25 days, the most common software default."}]}
      related={["/free-kundli", "/nakshatra-calculator", "/sade-sati-calculator", "/gochar", "/ascendant-calculator", "/moon-sign-calculator"]}
      proExtras={[{"title": "Your full life timeline", "body": "Every antardasha with dates, what each period's lord means in your chart, and Yogini dasha alongside."}]}
    />
  );
}
