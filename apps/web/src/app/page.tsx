import { type BirthDetails, computeChart, currentDasha, matchCharts, NAKSHATRAS, vimshottari } from "@naksha/engine";
import { ArrowRight, ArrowUp } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { GunaGauge, NorthChart, PlanetOrb } from "@/components/charts/charts";
import { LiveSky } from "@/components/landing/live-sky";
import { Wordmark } from "@/components/shell/brand";
import { GlassIcon, type GlassIconName, Ring } from "@/components/ui/primitives";

export const metadata = {
  title: { absolute: "Naksha: free Kundli, explained in plain language" },
  description:
    "Create an accurate Vedic Kundli for free, understand every placement in simple words or full detail, ask questions about your own chart in English or Hindi, and match two Kundlis with all 36 gunas explained.",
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

function Tile({ icon, eyebrow, title, body, children, className = "" }: { icon: GlassIconName; eyebrow: string; title: string; body?: string; children?: ReactNode; className?: string }) {
  return (
    <article className={`surface relative flex flex-col overflow-hidden rounded-[32px] p-6 sm:p-7 ${className}`}>
      <div className="flex items-center gap-3">
        <GlassIcon name={icon} size={44} />
        <p className="text-caption font-semibold text-ink-3">{eyebrow}</p>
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
      {/* Hero: always the night sky */}
      <header className="relative isolate overflow-hidden bg-bg text-ink" data-theme="dark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/sky-dark.jpg" alt="" aria-hidden className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-bg to-transparent" aria-hidden />
        <nav className="mx-auto max-w-6xl px-4 pt-4 sm:px-8" aria-label="Main">
          <div className="glass flex h-16 items-center justify-between rounded-full ps-5 pe-2">
            <Link href="/" aria-label="Naksha home">
              <Wordmark />
            </Link>
            <div className="flex items-center gap-1 text-body-sm font-semibold">
              <a href="#matching" className="hidden rounded-full px-3.5 py-2 text-ink-2 hover:bg-hover hover:text-ink md:inline">
                Matching
              </a>
              <Link href="/learn" className="hidden rounded-full px-3.5 py-2 text-ink-2 hover:bg-hover hover:text-ink md:inline">
                Learn
              </Link>
              <Link href="/about#methodology" className="hidden rounded-full px-3.5 py-2 text-ink-2 hover:bg-hover hover:text-ink lg:inline">
                How it&rsquo;s calculated
              </Link>
              <Link href="/start" className="pressable ms-1 inline-flex h-12 items-center rounded-full bg-primary px-5 text-on-primary">
                Open Naksha
              </Link>
            </div>
          </div>
        </nav>

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pt-16 lg:pb-28">
          <div>
            <p className="glass inline-flex h-9 items-center gap-2 rounded-full ps-1.5 pe-3.5 text-caption font-semibold">
              <span className="rounded-full bg-primary px-2 py-0.5 text-on-primary">Free</span>
              No sign-up. Your data stays on your device.
            </p>
            <h1 className="mt-6 max-w-[13ch] text-[3rem] leading-[0.98] font-semibold tracking-[-0.05em] sm:text-[4.6rem]">
              Your Kundli. Your life.{" "}
              <span className="bg-gradient-to-r from-violet via-rose to-sun bg-clip-text text-transparent">Better understood.</span>
            </h1>
            <p className="mt-6 max-w-[44ch] text-body-lg text-ink-2">Discover your birth chart, understand Vedic astrology and get answers to your personal questions, in English or Hindi.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/start" className="pressable inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-7 text-body-lg font-semibold text-on-primary">
                Create my free Kundli
                <ArrowRight className="size-5" strokeWidth={2.2} aria-hidden />
              </Link>
              <Link href="/match" className="pressable glass inline-flex h-14 items-center justify-center gap-2 rounded-full px-6 text-body font-semibold">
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
          <div className="mt-10 grid gap-4 lg:grid-cols-6">
            <Tile icon="kundli" eyebrow="Your Kundli" title="Every part of your chart, in plain words." body="Tap any planet, house or nakshatra to see what it means. Switch between two levels whenever you like." className="lg:col-span-4">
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

            <Tile icon="today" eyebrow="Today" title="A daily brief to start your morning." className="lg:col-span-2">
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

            <Tile icon="ask" eyebrow="Ask" title="Ask about your own chart." body="Answers come from your calculated placements and show their working. Ask in English or Hindi." className="lg:col-span-3">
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

        {/* Matching */}
        <section id="matching" className="relative isolate overflow-hidden" data-theme="dark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/art/sky-dark.jpg" alt="" aria-hidden className="absolute inset-0 -z-10 size-full object-cover opacity-80" />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 text-ink sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:py-28">
            <div>
              <GlassIcon name="match" size={56} />
              <h2 className="mt-5 max-w-[16ch] text-[2.2rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3.2rem]">Kundli matching you can actually read.</h2>
              <p className="mt-5 max-w-[50ch] text-body-lg text-ink-2">All eight kootas with their inputs and reasons, Nadi and Bhakoot doshas with the exceptions tradition lists, Mangal dosha for both charts, and a clear note that the score is a traditional index, not a verdict.</p>
              <Link href="/match" className="pressable mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-primary px-7 text-body font-semibold text-on-primary">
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
            <Link href="/start" className="pressable mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-primary px-7 text-body-lg font-semibold text-on-primary">
              Create my free Kundli
              <ArrowRight className="size-5" strokeWidth={2.2} aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-body-sm text-ink-2 sm:px-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Wordmark />
            <p className="mt-3 max-w-[48ch]">Astrology is a traditional system of interpretation, not a science. Naksha does not predict guaranteed outcomes.</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <Link href="/start" className="hover:text-ink">
              Free Kundli
            </Link>
            <Link href="/match" className="hover:text-ink">
              Kundli matching
            </Link>
            <Link href="/learn" className="hover:text-ink">
              Learn
            </Link>
            <Link href="/calendar" className="hover:text-ink">
              Panchang
            </Link>
            <Link href="/about" className="hover:text-ink">
              About and credits
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
