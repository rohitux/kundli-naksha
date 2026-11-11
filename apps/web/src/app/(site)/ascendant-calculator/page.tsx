import { ToolPage } from "@/components/site/tool-page";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Lagna Calculator: Find Your Ascendant (Rising Sign) in Vedic Astrology", description: "Find your Vedic Lagna (Ascendant, rising sign) with degree and nakshatra from your exact birth time and place. Free, sidereal (Lahiri).", path: "/ascendant-calculator", absolute: true, languages: { en: "/ascendant-calculator", hi: "/hi/ascendant-calculator" } });

export default function Page() {
  return (
    <ToolPage
      path="/ascendant-calculator"
      crumb={"Lagna Calculator"}
      eyebrow={"Ascendant \u00b7 \u0932\u0917\u094d\u0928"}
      title={"Lagna (Ascendant) Calculator"}
      description={"Find your Vedic Lagna (Ascendant, rising sign) with degree and nakshatra from your exact birth time and place. Free, sidereal (Lahiri)."}
      intro={"The Lagna is the sign rising on the eastern horizon at the moment of birth. It becomes your 1st house and sets all 12 houses, so it shapes how the whole Kundli is read."}
      tool={<BirthTool kind="ascendant" />}
      explain={[{ title: "Why the birth time matters", body: <><p>{"The Lagna moves through all 12 signs in a day, about one sign every two hours, so even a few minutes can change it near a sign boundary. We flag charts where the Lagna is close to a boundary."}</p></> }]}
      faqs={[{"q": "Is Lagna the same as the rising sign?", "a": "Yes, Lagna is the Vedic (sidereal) Ascendant or rising sign."}, {"q": "What if I don't know my birth time?", "a": "The Lagna can't be found without it; astrologers then use the Moon sign as the reference (Chandra Lagna)."}]}
      related={["/free-kundli", "/moon-sign-calculator", "/dasha-calculator", "/mangal-dosha-calculator", "/nakshatra-calculator", "/kundli-matching"]}
    />
  );
}
