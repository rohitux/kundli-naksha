import Link from "next/link";
import { NAKSHATRAS } from "@naksha/engine";

import { Section } from "@/components/site/site-chrome";
import { ToolPage } from "@/components/site/tool-page";
import { NAK_SLUGS } from "@/lib/site/guides";
import { BirthTool } from "@/components/site/tools";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Nakshatra Calculator: Find Your Birth Nakshatra and Pada", description: "Find your birth nakshatra (janma nakshatra), pada, nakshatra lord, deity, gana and lucky first syllable for names from your birth details.", path: "/nakshatra-calculator", absolute: true, languages: { en: "/nakshatra-calculator", hi: "/hi/nakshatra-calculator" } });

export default function Page() {
  return (
    <ToolPage
      path="/nakshatra-calculator"
      crumb={"Nakshatra Calculator"}
      eyebrow={"Birth star \u00b7 \u091c\u0928\u094d\u092e \u0928\u0915\u094d\u0937\u0924\u094d\u0930"}
      title={"Nakshatra Calculator: find your birth star"}
      description={"Find your birth nakshatra (janma nakshatra), pada, nakshatra lord, deity, gana and lucky first syllable for names from your birth details."}
      intro={"Your birth nakshatra is the lunar mansion the Moon was in at birth. It decides your Vimshottari dasha sequence, your name syllable (Namakshar) and is central to Kundli matching."}
      tool={<BirthTool kind="nakshatra" />}
      after={
        /* Each nakshatra page links only to three siblings, so the set sat
           about nine clicks deep. This gives all 27 a link from the hub. */
        <Section title="All 27 nakshatras">
          <div className="flex flex-wrap gap-2">
            {NAKSHATRAS.map((n, i) => (
              <Link key={NAK_SLUGS[i]} href={`/nakshatra/${NAK_SLUGS[i]}`} className="rounded-full bg-fill-2 px-3 py-1.5 text-caption font-semibold hover:bg-fill">
                {n.sa}
              </Link>
            ))}
          </div>
        </Section>
      }
      explain={[{ title: "The 27 nakshatras", body: <><p>{"The zodiac is divided into 27 nakshatras of 13\u00b020\u2032 each, and each into four padas of 3\u00b020\u2032. Every nakshatra has a ruling planet, a presiding deity, a gana (Deva, Manushya or Rakshasa) and an animal symbol (yoni) used in matching."}</p></> }]}
      faqs={[{"q": "What is a nakshatra pada?", "a": "A quarter of a nakshatra (3\u00b020\u2032). Each pada maps to a syllable used for naming and to a navamsa sign."}, {"q": "Is my nakshatra the same as my Rashi?", "a": "No. A Rashi spans 30\u00b0 and contains two and a quarter nakshatras."}, {"q": "Can I find my nakshatra without a birth time?", "a": "Usually yes; on days the Moon changes nakshatra the time decides it."}]}
      related={["/baby-names", "/moon-sign-calculator", "/dasha-calculator", "/kundli-matching", "/free-kundli", "/rashi-by-name"]}
    />
  );
}
