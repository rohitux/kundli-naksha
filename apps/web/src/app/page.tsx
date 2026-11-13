import { type BirthDetails, computeChart, currentDasha, matchCharts, NAKSHATRAS, vimshottari } from "@naksha/engine";
import { ArrowRight, ArrowUp, Sparkles } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { GunaGauge, NorthChart, PlanetOrb } from "@/components/charts/charts";
import { LiveSky } from "@/components/landing/live-sky";
import { GlassIcon, type GlassIconName, Ring } from "@/components/ui/primitives";
import { ProDashboard, ProFeatureGrid } from "@/components/site/pro";
import { AppPromo } from "@/components/site/promo";
import { SiteFooter, ToolCard, TOOLS } from "@/components/site/site-chrome";
import { REPORTS } from "@/lib/reports/catalog";
import { WorldIcon } from "@/components/world/world-icon";
import { SiteNav } from "@/components/site/site-nav";
import { ldJson, SITE_URL } from "@/lib/site/seo";

export const metadata = {
  title: { absolute: "Kundli Naksha: Free Janam Kundli, Panchang & Kundli Milan" },
  description:
    "Free Vedic Kundli, Kundli Milan, Panchang and rashifal in English and Hindi, calculated accurately and explained clearly. Go deeper with Kundli Pro.",
  alternates: { canonical: "/", languages: { "en-IN": "/", "hi-IN": "/hi", "x-default": "/" } },
};

const FIXED_NOW = new Date("2026-01-01T00:00:00Z");
const example: BirthDetails = { date: "1990-08-15", time: "06:30:00", timeAccuracy: "exact", latitude: 28.6139, longitude: 77.209, timeZone: "Asia/Kolkata" };
const partner: BirthDetails = { date: "1988-02-03", time: "21:10:00", timeAccuracy: "exact", latitude: 19.076, longitude: 72.8777, timeZone: "Asia/Kolkata" };

// Measured by packages/engine/test/astro.test.ts: worst case across 80 charts, 1900–2050.
const CALIBRATION: Array<[string, string]> = [
  ["Sun", "0.03′"],
  ["Moon", "0.16′"],
  ["Mars", "0.12′"],
  ["Jupiter", "0.16′"],
  ["Saturn", "0.21′"],
  ["Lagna", "0.001′"],
];

function Tile({ icon, eyebrow, title, body, children, className = "", pro = false }: { icon: GlassIconName; eyebrow: string; title: string; body?: string; children?: ReactNode; className?: string; pro?: boolean }) {
  return (
    <article className={`surface relative flex flex-col overflow-hidden rounded-[32px] p-6 sm:p-7 ${className}`}>
      <div className="flex items-center gap-3">
        <GlassIcon name={icon} size={44} />
        <p className="flex items-center gap-2 text-caption font-semibold text-ink-3">
          {pro ? <span className="pro-chip">PRO</span> : null}
          {eyebrow}
        </p>
      </div>
      <h3 className="mt-4 max-w-[20ch] text-title-1">{title}</h3>
      {body ? <p className="mt-2 max-w-[48ch] text-body text-ink-2">{body}</p> : null}
      {children}
    </article>
  );
}

export default function Landing() {
  const chart = computeChart(example, undefined, FIXED_NOW);
  const match = matchCharts(chart, computeChart(partner, undefined, FIXED_NOW));
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const md = currentDasha(vimshottari(moon.longitude, new Date(chart.utc)), FIXED_NOW)?.mahadasha;
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  return (
    <div className="bg-bg">
      <div className="sticky top-0 z-40 h-0">
        <SiteNav />
      </div>
      {/* Hero: always the night sky */}
      <header className="relative isolate overflow-hidden bg-bg text-ink" data-theme="dark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/sky-dark.jpg" alt="" aria-hidden className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-bg to-transparent" aria-hidden />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-32 pb-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pt-36 lg:pb-28">
          <div>
            <p className="glass inline-flex h-9 items-center gap-2 rounded-full ps-1.5 pe-3.5 text-caption font-semibold">
              <span className="rounded-full bg-primary px-2 py-0.5 text-on-primary">Free</span>
              No sign-up. Your data stays on your device.
            </p>
            <h1 className="mt-6 max-w-[13ch] text-[3rem] leading-[0.98] font-semibold tracking-[-0.05em] sm:text-[4.6rem]">
              Your Kundli. Your life.{" "}
              <span className="bg-gradient-to-r from-violet via-rose to-sun bg-clip-text text-transparent">Better understood.</span>
            </h1>
            <p className="mt-6 max-w-[44ch] text-body-lg text-ink-2">Free Kundli, matching, Panchang and rashifal, explained clearly in English or Hindi. When you want the whole picture, Kundli Pro reads your entire chart.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/free-kundli" className="pressable inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-7 text-body-lg font-semibold text-on-primary">
                Create my free Kundli
                <ArrowRight className="size-5" strokeWidth={2.2} aria-hidden />
              </Link>
              <Link href="/kundli-matching" className="pressable glass inline-flex h-14 items-center justify-center gap-2 rounded-full px-6 text-body font-semibold">
                <GlassIcon name="match" size={28} />
                Match two Kundlis
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <LiveSky />
            <div className="float-a glass absolute -start-2 top-[8%] hidden items-center gap-2.5 rounded-[20px] p-2.5 pe-4 sm:flex">
              <PlanetOrb id="moon" size={36} />
              <span>
                <span className="block text-micro font-semibold text-ink-3">Example nakshatra</span>
                <span className="block text-body-sm font-semibold">
                  {NAKSHATRAS[moon.nakshatra]!.sa}, pada {moon.pada}
                </span>
              </span>
            </div>
            <div className="float-b glass absolute -end-3 top-[42%] hidden items-center gap-2.5 rounded-[20px] p-2.5 pe-4 sm:flex">
              <GlassIcon name="dasha" size={36} />
              <span>
                <span className="block text-micro font-semibold text-ink-3">Example Mahadasha</span>
                <span className="block text-body-sm font-semibold">{md ? `${cap(md.lord)}, to ${new Date(md.end).getUTCFullYear()}` : "Vimshottari"}</span>
              </span>
            </div>
            <div className="float-c glass absolute start-[10%] bottom-[12%] hidden items-center gap-2.5 rounded-[20px] p-2.5 pe-4 sm:flex">
              <GlassIcon name="match" size={36} />
              <span>
                <span className="block text-micro font-semibold text-ink-3">Example Guna Milan</span>
                <span className="block text-body-sm font-semibold tnum">{match.total} / 36</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Bento */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <h2 className="max-w-[18ch] text-[2.2rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3.2rem]">Everything your chart has to say, made clear.</h2>
          <p className="mt-4 max-w-[56ch] text-body-lg text-ink-2">Start free with your Kundli, matching and daily Panchang. Tiles marked PRO are part of Kundli Pro, ₹251 for one Kundli.</p>
          <div className="mt-10 grid gap-4 lg:grid-cols-6">
            <Tile pro icon="kundli" eyebrow="Your Kundli" title="Every part of your chart, in plain words." body="Tap any planet, house or nakshatra to see what it means. Switch between two levels whenever you like." className="lg:col-span-4">
              <div className="mt-6 grid items-center gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div className="rounded-[24px] bg-card-2 p-3">
                  <NorthChart lagnaSign={chart.lagna!.sign} fallbackSign={0} placements={chart.planets} locale="en" mode="simple" className="w-full" title="Example North Indian chart" />
                </div>
                <div className="flex flex-col gap-2.5">
                  <div className="rounded-[20px] bg-card-2 p-4">
                    <p className="text-micro font-semibold text-ink-3">Simple</p>
                    <p className="mt-1 text-body-sm">Saturn is in Sagittarius, your 5th house of children and creativity, in a neutral sign.</p>
                  </div>
                  <div className="rounded-[20px] bg-card-2 p-4">
                    <p className="text-micro font-semibold text-ink-3">Advanced</p>
                    <p className="mt-1 text-body-sm">Shani in Dhanu 26°09′, Purva Ashadha pada 4, 5th bhava, retrograde; lord of the 6th and 7th.</p>
                  </div>
                </div>
              </div>
            </Tile>

            <Tile pro icon="today" eyebrow="Today" title="A daily brief to start your morning." className="lg:col-span-2">
              <div className="mt-6 flex justify-between gap-2">
                {(
                  [
                    [0.82, "var(--mint)", "Moon"],
                    [0.64, "var(--sky)", "Tara"],
                    [0.48, "var(--sun)", "Tithi"],
                  ] as const
                ).map(([v, c, l]) => (
                  <div key={l} className="flex flex-col items-center gap-2">
                    <Ring value={v} size={76} stroke={8} color={c} label={`${l} ${Math.round(v * 100)}%`}>
                      <span className="text-body font-semibold tnum">{Math.round(v * 100)}</span>
                    </Ring>
                    <span className="text-caption font-semibold text-ink-2">{l}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-body-sm text-ink-2">Moon strength, your star for the day and the lunar phase, with the reasons behind each.</p>
            </Tile>

            <Tile pro icon="ask" eyebrow="Ask AI" title="Ask about your own chart." body="Answers come from your calculated placements and show their working. Ask in English or Hindi." className="lg:col-span-3">
              <div className="mt-6 flex flex-col gap-3 rounded-[24px] bg-card-2 p-4" lang="hi">
                <p className="ms-auto w-fit max-w-[85%] rounded-[20px] rounded-ee-[6px] bg-primary px-4 py-2.5 text-body-sm text-on-primary">मेरा सप्तम भाव क्या दर्शाता है?</p>
                <div className="flex gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/art/orb.png" alt="" aria-hidden width={28} height={28} className="size-7 shrink-0" />
                  <p className="text-body-sm">
                    आपका 7वाँ भाव कुंभ है। इसका स्वामी <strong>शनि 5वें भाव</strong> में है, धनु 26°09′, वक्री।
                  </p>
                </div>
                <div className="mt-1 flex items-center gap-2 rounded-full bg-card py-1.5 ps-4 pe-1.5 text-body-sm text-ink-3">
                  <span className="flex-1">Ask a question about your chart</span>
                  <span className="grid size-8 place-items-center rounded-full bg-primary text-on-primary" aria-hidden>
                    <ArrowUp className="size-4" strokeWidth={2.4} />
                  </span>
                </div>
              </div>
            </Tile>

            <Tile icon="shield" eyebrow="Accuracy" title="Calculated, never guessed." body="Lahiri ayanamsha, tested against Swiss Ephemeris. Largest difference across 80 charts, in arc-minutes:" className="lg:col-span-3">
              <dl className="mt-5 grid grid-cols-3 gap-2">
                {CALIBRATION.map(([k, v]) => (
                  <div key={k} className="rounded-[18px] bg-card-2 px-3.5 py-3">
                    <dt className="text-micro font-semibold text-ink-3">{k}</dt>
                    <dd className="text-title-3 tnum">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-caption text-ink-3">One arc-minute is 1/60 of a degree. A nakshatra pada spans 200.</p>
            </Tile>
          </div>
        </section>

        {/* Kundli Pro: the flagship */}
        <section id="kundli-pro" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 lg:pb-28" aria-labelledby="pro-title">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div>
              <p className="pro-frame inline-flex h-9 items-center gap-2 rounded-full ps-1.5 pe-3.5 text-caption font-semibold">
                <span className="pro-chip">PRO</span>
                Our flagship · ₹251 for one Kundli
              </p>
              <h2 id="pro-title" className="mt-5 max-w-[16ch] text-[2.2rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3.2rem]">
                Kundli Pro: <span className="pro-shimmer bg-[linear-gradient(90deg,var(--sun),var(--rose),var(--violet),var(--sun))] bg-clip-text text-transparent">your whole chart, read for you.</span>
              </h2>
              <p className="mt-5 max-w-[46ch] text-body-lg text-ink-2">The complete dashboard with divisional charts, strength, Jaimini and Varshaphal, a life timeline for every dasha, and AI that answers from your own placements.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/kundli-pro" className="pro-glow pressable inline-flex h-14 items-center justify-center gap-2 rounded-full px-7 text-body-lg font-semibold">
                  <Sparkles className="size-5" strokeWidth={2.4} aria-hidden />
                  Explore Kundli Pro
                </Link>
                <Link href="/kundli-pro#demo" className="pressable inline-flex h-14 items-center justify-center gap-2 rounded-full bg-fill-2 px-6 text-body font-semibold hover:bg-hover">
                  Try the live demo
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
            <ProDashboard />
          </div>
          <div className="mt-10">
            <ProFeatureGrid />
          </div>
        </section>

        {/* Matching */}
        <section id="matching" className="relative isolate overflow-hidden" data-theme="dark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/art/sky-dark.jpg" alt="" aria-hidden className="absolute inset-0 -z-10 size-full object-cover opacity-80" />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 text-ink sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:py-28">
            <div>
              <GlassIcon name="match" size={56} />
              <h2 className="mt-5 max-w-[16ch] text-[2.2rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3.2rem]">Kundli matching you can actually read.</h2>
              <p className="mt-5 max-w-[50ch] text-body-lg text-ink-2">All eight kootas with their inputs and reasons, Nadi and Bhakoot doshas with the exceptions tradition lists, Mangal dosha for both charts, and a clear note that the score is a traditional index, not a verdict.</p>
              <Link href="/kundli-matching" className="pressable mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-primary px-7 text-body font-semibold text-on-primary">
                Match two Kundlis
                <ArrowRight className="size-5" strokeWidth={2.2} aria-hidden />
              </Link>
            </div>
            <figure className="glass-strong rounded-[32px] p-6">
              <div className="flex justify-center">
                <GunaGauge score={match.total} locale="en" label="Example Guna Milan score" />
              </div>
              <ol className="mt-4 grid gap-2.5">
                {match.kootas.map((k) => (
                  <li key={k.id} className="flex items-center gap-3 text-body-sm">
                    <span className="w-24 shrink-0 font-semibold">{k.name}</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-card-3" aria-hidden>
                      <span className="block h-full rounded-full bg-gradient-to-r from-rose via-violet to-sky" style={{ width: `${Math.max(3, (k.score / k.max) * 100)}%` }} />
                    </span>
                    <span className="w-10 text-end text-ink-2 tnum">
                      {k.score}/{k.max}
                    </span>
                  </li>
                ))}
              </ol>
              <figcaption className="mt-4 text-center text-caption text-ink-3">Example match between two sample charts</figcaption>
            </figure>
          </div>
        </section>

        {/* Promises */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <h2 className="max-w-[20ch] text-[2.2rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3.2rem]">Built on three promises.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {(
              [
                ["shield", "Private by default", "Charts are calculated on your device. When you ask the AI something, it receives calculated placements only: never your name, birth date, time or place."],
                ["yoga", "Tradition, clearly labelled", "Every interpretation is presented as a traditional perspective, with its rule and source. Where schools disagree, we say so."],
                ["learn", "Understanding over dependence", "We explain why a placement matters so you can learn your own chart, one small lesson a day."],
              ] as const
            ).map(([icon, title, body]) => (
              <div key={title} className="surface rounded-[28px] p-6">
                <GlassIcon name={icon} size={52} />
                <h3 className="mt-5 text-title-2">{title}</h3>
                <p className="mt-2 text-body text-ink-2">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final call */}
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <div className="relative isolate flex flex-col items-center overflow-hidden rounded-[40px] px-6 py-16 text-center text-ink" data-theme="dark">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/art/sky-dark.jpg" alt="" aria-hidden className="absolute inset-0 -z-10 size-full object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/art/orb.png" alt="" aria-hidden width={160} height={160} className="float-a size-40 drop-shadow-[0_20px_50px_rgb(155_140_255/0.5)]" />
            <h2 className="mt-6 max-w-[18ch] text-[2rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3rem]">Meet your chart in under a minute.</h2>
            <Link href="/free-kundli" className="pressable mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-primary px-7 text-body-lg font-semibold text-on-primary">
              Create my free Kundli
              <ArrowRight className="size-5" strokeWidth={2.2} aria-hidden />
            </Link>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8" aria-labelledby="free-tools">
          <h2 id="free-tools" className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] sm:text-[2.6rem]">
            Free astrology tools
          </h2>
          <p className="mt-3 max-w-[60ch] text-body-lg text-ink-2">Panchang, rashifal, muhurat, festival dates and calculators. Free, no sign-up, and every result shows its working.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.filter((t) => !t.art).map((t) => (
              <ToolCard key={t.href} t={t} compact />
            ))}
          </div>
          <h3 className="mt-12 text-title-1">Tarot, horoscopes and numerology</h3>
          <p className="mt-2 max-w-[60ch] text-body text-ink-2">Western astrology, tarot, angel numbers, dream meanings, Chinese zodiac and more, built with the same care.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.filter((t) => t.art).map((t) => (
              <ToolCard key={t.href} t={t} compact />
            ))}
          </div>
          <h3 className="mt-12 text-title-1">Personal reports</h3>
          <p className="mt-2 max-w-[60ch] text-body text-ink-2">Detailed reports built from your own chart, for the questions people actually ask. Free preview first, then one payment, no subscription.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {REPORTS.map((r) => (
              <Link key={r.slug} href={`/reports/${r.slug}`} style={{ ["--tone" as string]: r.tone }} className="tool-card surface flex flex-col gap-2.5 rounded-[24px] p-4">
                <WorldIcon name={r.icon} size={44} className="tool-icon" />
                <span className="text-body font-semibold">{r.title}</span>
                <span className="mt-auto text-body-sm text-ink-2">₹{r.price} · free preview</span>
              </Link>
            ))}
          </div>
          <AppPromo />
        </section>
      </main>

      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldJson([
            { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Kundli Naksha", alternateName: "कुंडली नक्शा", url: SITE_URL, inLanguage: ["en-IN", "hi-IN"], publisher: { "@id": `${SITE_URL}/#organization` } },
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "Kundli Naksha",
              alternateName: "कुंडली नक्शा",
              url: SITE_URL,
              logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.svg` },
              description: "Kundli Naksha is a free Vedic astrology site and app for India, in English and Hindi: Janam Kundli, Kundli matching, nakshatras, dashas and daily Panchang, calculated accurately and explained in plain language.",
              slogan: "Astrology you can actually understand.",
              areaServed: { "@type": "Country", name: "India" },
              knowsAbout: ["Vedic astrology", "Jyotisha", "Janam Kundli", "Kundli matching", "Nakshatra", "Vimshottari dasha", "Panchang"],
            },
          ]),
        }}
      />
    </div>
  );
}
