import { ToolPage } from "@/components/site/tool-page";
import { RashiByNameTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Rashi by Name: Find Your Rashi and Nakshatra from Your Name", description: "Find your rashi (zodiac sign) and nakshatra from the first letter of your name, in English or Hindi, using the traditional Namakshar syllable table.", path: "/rashi-by-name", absolute: true, languages: { en: "/rashi-by-name", hi: "/hi/rashi-by-name" } });

export default function Page() {
  return (
    <ToolPage
      path="/rashi-by-name"
      crumb={"Rashi by Name"}
      eyebrow={"Naam se rashi \u00b7 \u0928\u093e\u092e \u0938\u0947 \u0930\u093e\u0936\u093f"}
      title={"Rashi by Name: find your sign from your name"}
      description={"Find your rashi (zodiac sign) and nakshatra from the first letter of your name, in English or Hindi, using the traditional Namakshar syllable table."}
      intro={"Traditional names begin with a syllable tied to a nakshatra pada, and through it to a rashi. Type a name in English or Hindi to see which rashi it points to."}
      tool={<RashiByNameTool />}
      explain={[{ title: "When to use a name rashi", body: <><p>{"If you don't know your birth details, almanacs suggest reading the rashifal of your name rashi. If you have your birth details, your Moon sign from the Kundli is the accurate one."}</p></> }]}
      faqs={[{"q": "Is name rashi the same as Moon sign?", "a": "Only if the name was chosen from your birth nakshatra. Otherwise they can differ."}, {"q": "Why do some names show two rashis?", "a": "Some English spellings are ambiguous (for example 'Ka' and 'Kaa'); the Hindi spelling is more precise."}]}
      related={["/baby-names", "/moon-sign-calculator", "/rashifal", "/numerology-calculator", "/nakshatra-calculator", "/kundli-matching"]}
    />
  );
}
