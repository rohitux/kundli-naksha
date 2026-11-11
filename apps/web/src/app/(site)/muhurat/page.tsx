import { ToolPage } from "@/components/site/tool-page";
import { MuhuratTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Shubh Muhurat 2026-27: Marriage, Griha Pravesh, Vehicle Purchase Dates", description: "Find shubh muhurat dates and clean time windows for marriage (vivah), griha pravesh, vehicle and property purchase, business, naming and more, for your city.", path: "/muhurat", absolute: true, languages: { en: "/muhurat", hi: "/hi/muhurat" } });

export default function Page() {
  return (
    <ToolPage
      path="/muhurat"
      crumb={"Shubh Muhurat"}
      eyebrow={"Muhurat finder \u00b7 \u0936\u0941\u092d \u092e\u0941\u0939\u0942\u0930\u094d\u0924"}
      title={"Shubh Muhurat Finder: best days and times"}
      description={"Find shubh muhurat dates and clean time windows for marriage (vivah), griha pravesh, vehicle and property purchase, business, naming and more, for your city."}
      intro={"Pick what you are planning and your city. Each of the next 90 days is checked against the classical muhurat rules for that activity, and clean time windows avoiding Rahu Kaal, Yamaganda, Gulika and Varjyam are listed."}
      tool={<MuhuratTool />}
      explain={[{ title: "What we check", body: <><p>{"Tithi (avoiding Rikta tithis and Amavasya), weekday, the nakshatras recommended for the activity, inauspicious yogas such as Vyatipata and Vaidhriti, Vishti (Bhadra) karana, and for weddings and other samskaras: Adhika maas, Kharmas, Chaturmas and combust Venus or Jupiter. Time windows fall in an Amrit, Shubh or Labh Choghadiya."}</p></> },{ title: "Final confirmation", body: <><p>{"For a wedding or griha pravesh, confirm the final time with your family astrologer, who can also check the Lagna and both charts."}</p></> }]}
      faqs={[{"q": "Why are there no wedding dates in some months?", "a": "Weddings are traditionally avoided during Chaturmas, Kharmas (Sun in Dhanu or Meena), Adhika maas and when Venus or Jupiter is combust."}, {"q": "Is Abhijit muhurat always good?", "a": "Abhijit is a strong midday window on most days but is not used on Wednesdays."}]}
      related={["/panchang", "/choghadiya/delhi", "/rahu-kaal/delhi", "/festivals/2026", "/kundli-matching", "/free-kundli"]}
    />
  );
}
