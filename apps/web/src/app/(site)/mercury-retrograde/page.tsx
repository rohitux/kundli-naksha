import { ToolPage } from "@/components/site/tool-page";
import { MercuryNow } from "@/components/world/sky";
import { MercuryTable } from "@/components/world/server";
import { pageMeta } from "@/lib/site/seo";

export const metadata = pageMeta({ title: "Is Mercury in Retrograde? Mercury Retrograde Dates 2026, 2027, 2028", description: "Is Mercury retrograde right now? Live answer plus every Mercury retrograde date for 2026, 2027 and 2028 with pre-shadow and post-shadow periods and signs.", path: "/mercury-retrograde", absolute: true });

export default function Page() {
  return (
    <ToolPage
      path="/mercury-retrograde"
      crumb={"Mercury Retrograde"}
      eyebrow={"Is Mercury retrograde now?"}
      title={"Mercury retrograde"}
      description={"Is Mercury retrograde right now? Live answer plus every Mercury retrograde date for 2026, 2027 and 2028 with pre-shadow and post-shadow periods and signs."}
      intro={"A live answer to the question everyone asks, a countdown to the next change, and every Mercury retrograde period for the next three years with its shadow dates."}
      tool={<MercuryNow />}
      after={<MercuryTable />}
      explain={[{ title: "What Mercury retrograde means", body: <><p>{"Three or four times a year, Mercury appears to move backwards through the zodiac for about three weeks. It doesn't really reverse: Earth is overtaking it, just as a car you pass seems to slip backwards."}</p><p>{"Astrologically, Mercury rules communication, travel, contracts and technology, so its retrograde is traditionally a time to review, revise and reconnect rather than launch, sign or buy new gadgets. The 're-' words are the theme: reflect, renegotiate, return."}</p></> }, { title: "Shadow periods", body: <><p>{"The pre-shadow begins when Mercury first reaches the degree where it will later turn direct; the post-shadow ends when it moves past the degree where it turned retrograde. Many astrologers feel the retrograde's themes building and fading across these weeks."}</p></> }, { title: "Mercury retrograde in Vedic astrology", body: <><p>{"In Jyotish a retrograde (vakri) planet is considered strong rather than troublesome, and Mercury retrograde isn't feared the way it is in Western pop astrology. The dates are the same in both systems; only the sign names can differ."}</p></> }]}
      faqs={[{ q: "How often is Mercury retrograde?", a: "Three or four times a year, for about three weeks each time." }, { q: "What should I avoid during Mercury retrograde?", a: "Traditionally: signing important contracts in a rush, launching new projects and buying electronics. Back up your data and double-check travel plans." }, { q: "Is Mercury retrograde bad?", a: "It is traditionally a time for review rather than new starts, not a disaster. Many people find it useful for finishing old business." }, { q: "Do the dates differ in Vedic astrology?", a: "No, the dates are identical. Vedic astrology uses the sidereal zodiac, so the signs are usually one earlier." }]}
      related={["/gochar", "/moon-phase-today", "/horoscope", "/saturn-return-calculator", "/birth-chart-calculator", "/rashifal"]}
    />
  );
}
