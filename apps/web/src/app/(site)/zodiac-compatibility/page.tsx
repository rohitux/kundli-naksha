import Link from "next/link";

import { Section } from "@/components/site/site-chrome";
import { ToolPage } from "@/components/site/tool-page";
import { pairSlug, WSIGNS } from "@/lib/world/zodiac";
import { CompatibilityTool } from "@/components/world/western";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Zodiac Compatibility: Love Match for Every Sun Sign Pair", description: "Free zodiac compatibility checker: pick two Sun signs for love, friendship, work and communication scores, strengths, challenges and tips for all 78 pairs.", path: "/zodiac-compatibility", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/zodiac-compatibility"
      crumb={"Zodiac Compatibility"}
      eyebrow={"Love \u00b7 friendship \u00b7 work"}
      title={"Zodiac compatibility"}
      description={"Free zodiac compatibility checker: pick two Sun signs for love, friendship, work and communication scores, strengths, challenges and tips for all 78 pairs."}
      intro={"Pick your sign and theirs. You'll see a compatibility score with love, friendship, work and communication meters, plus what makes the pair work and where it needs care."}
      tool={<CompatibilityTool />}
      after={
        /* All 78 pairs as real links. The picker above is interactive, so
           without this the pair pages had no crawlable link from their own
           index, and a reader could not browse them either. */
        <Section title="Every sign pair">
          {WSIGNS.map((a, i) => (
            <div key={a.slug} className="mt-4">
              <h3 className="text-body font-semibold">{a.name}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {WSIGNS.map((b, j) => (
                  <Link key={b.slug} href={`/zodiac-compatibility/${pairSlug(i, j)}`} className="rounded-full bg-fill-2 px-3 py-1.5 text-caption font-semibold hover:bg-fill">
                    {a.name} &amp; {b.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </Section>
      }
      explain={[{ title: "How sign compatibility is worked out", body: <><p>{"Classic Sun-sign compatibility looks at how far apart two signs are on the zodiac wheel. Signs of the same element (four apart, a trine) usually understand each other easily. Signs two apart (a sextile) make easy friends. Signs three apart (a square) bring chemistry and friction. Opposite signs attract and balance each other."}</p><p>{"We combine that geometry with the elements (fire, earth, air, water) and the modes (cardinal, fixed, mutable) to score love, friendship, work and communication separately."}</p></> }, { title: "Beyond Sun signs", body: <><p>{"Sun signs are only the start. Real compatibility involves the Moon, Venus, Mars and the Ascendant too. For a deeper comparison, use the synastry chart; for the Vedic method of Kundli matching, use our 36-guna calculator."}</p></> }]}
      faqs={[{ q: "Which zodiac signs are most compatible?", a: "Signs of the same element, such as Aries with Leo and Sagittarius, or Taurus with Virgo and Capricorn, usually score highest." }, { q: "Can incompatible signs have a good relationship?", a: "Absolutely. Sun-sign scores are a fun starting point; communication, values and the whole chart matter far more." }, { q: "What is the difference from Kundli matching?", a: "Kundli matching (Guna Milan) compares the two Moons' nakshatras in the Vedic system. This tool compares Western Sun signs." }, { q: "How accurate is zodiac compatibility?", a: "It reflects traditional astrological ideas, not scientific prediction. Use it for insight and conversation." }]}
      related={["/synastry-chart", "/kundli-matching", "/venus-sign-calculator", "/rising-sign-calculator", "/chinese-zodiac", "/life-path-number-calculator"]}
    />
  );
}
