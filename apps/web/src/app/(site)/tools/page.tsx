import { PageIntro, SitePage, ToolCard, TOOLS } from "@/components/site/site-chrome";
import { GlassIcon } from "@/components/ui/primitives";
import { pageMeta } from "@/lib/site/seo";
import { Passport } from "@/components/world/kit";

export const metadata = pageMeta({
  title: "40 Free Astrology Tools: Kundli, Tarot, Horoscope, Numerology",
  description: "Every free tool in one place: Kundli, Kundli Milan, Panchang and rashifal, plus tarot, daily horoscope, birth chart, numerology, angel numbers and Chinese zodiac.",
  path: "/tools",
  absolute: true,
});

const GROUPS = [
  { id: "daily", title: "Every day", hi: "रोज़ के लिए", body: "Panchang, rashifal, good times and festivals for your city." },
  { id: "kundli", title: "Your Kundli and matching", hi: "कुंडली और मिलान", body: "Your chart, your signs, your dashas and Kundli Milan." },
  { id: "dosha", title: "Doshas and Saturn", hi: "दोष और शनि", body: "Honest checks with the rules and cancellations shown." },
  { id: "names", title: "Names and numbers", hi: "नाम और अंक", body: "Namakshar, rashi by name and numerology." },
  { id: "western", title: "Western astrology", hi: "पश्चिमी ज्योतिष", body: "Horoscopes, birth charts, compatibility and the sky right now." },
  { id: "tarot", title: "Tarot and the mystic arts", hi: "टैरो और रहस्य विद्या", body: "Tarot, angel numbers, dreams and palmistry." },
  { id: "numbers", title: "Numerology and Chinese zodiac", hi: "अंक ज्योतिष और चीनी राशि", body: "Life path, name numbers, Lo Shu and your Chinese sign." },
] as const;

export default function Page() {
  return (
    <SitePage crumbs={[{ name: "Free tools", href: "/tools" }]}>
      <PageIntro eyebrow="मुफ़्त ज्योतिष टूल" title="Free astrology tools" art={<GlassIcon name="kundli" size={84} />} tone="var(--violet)">
        Every tool is free, needs no sign-up and shows how it reached its result. Try them all to fill your cosmic passport.
      </PageIntro>
      {GROUPS.map((g, gi) => (
        <section key={g.id} className="rise-in mt-12" style={{ animationDelay: `${gi * 80}ms` }}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-title-2">
              {g.title} <span className="text-body text-ink-3">· {g.hi}</span>
            </h2>
            <p className="text-body-sm text-ink-2">{g.body}</p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.filter((t) => t.group === g.id).map((t) => (
              <ToolCard key={t.href} t={t} />
            ))}
          </div>
        </section>
      ))}
      <Passport />
    </SitePage>
  );
}
