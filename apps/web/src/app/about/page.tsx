import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Wordmark } from "@/components/shell/brand";
import { Aurora, GlassIcon, type GlassIconName } from "@/components/ui/primitives";

export const metadata = { title: "About, methodology and credits", description: "How Naksha calculates Kundlis, which conventions it uses, and the open data and software it relies on." };

const ROWS: Array<[GlassIconName, string, string]> = [
  ["transit", "Zodiac", "Sidereal. Default ayanamsha Lahiri (Chitrapaksha); Raman and Krishnamurti available. Ayanamsha includes nutation, matching Swiss Ephemeris."],
  ["kundli", "Planet positions", "Astronomy Engine 2.1.19 (MIT licence; VSOP87 and NOVAS C 3.1 models), apparent geocentric longitudes. Tested against Swiss Ephemeris: worst case 0.21 arc-minutes across 80 charts."],
  ["dasha", "Rahu and Ketu", "Mean node by default (Meeus, eq. 47.7). True (osculating) node optional. Ketu is exactly opposite Rahu."],
  ["today", "Lagna", "Computed from apparent sidereal time, true obliquity and birthplace latitude."],
  ["kundli", "Houses", "Whole-sign houses from the Lagna. When birth time is unknown, from the Moon (Chandra Lagna), clearly marked."],
  ["panchang", "Time zones", "IANA time-zone database, including historical Indian offsets (for example war time, UTC+6:30, 1942–45). Manual offsets supported for local times not in the database."],
  ["dasha", "Dashas", "Vimshottari, 120-year cycle, year of 365.25 days, three levels (mahadasha, antardasha, pratyantardasha)."],
  ["yoga", "Divisional charts", "D1 to D60 per Brihat Parashara Hora Shastra, including Parashari Hora and unequal Trimshamsha."],
  ["match", "Matching", "Ashtakoota (36 points), North Indian tables, Moon-based. Nadi and Bhakoot exceptions are shown separately and never added back silently."],
  ["nakshatra", "Panchang", "Five limbs evaluated at local sunrise (upper limb with refraction). Rahu Kaal by weekday eighths of daylight."],
];

export default function AboutPage() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-bg">
      <Aurora tone="violet" />
      <div className="relative mx-auto max-w-3xl px-5 pt-5 pb-20 sm:px-8">
        <nav className="flex items-center justify-between">
          <Link href="/" aria-label="Naksha home">
            <Wordmark />
          </Link>
          <Link href="/today" className="pressable glass inline-flex h-11 items-center gap-2 rounded-full px-4 text-body-sm font-semibold">
            <ArrowLeft className="size-4" strokeWidth={2.2} aria-hidden />
            Back to app
          </Link>
        </nav>

        <h1 className="mt-14 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-[3.6rem]">About Naksha</h1>
        <p className="mt-5 max-w-[60ch] text-body-lg text-ink-2">
          Naksha helps people understand their Kundli, explore their astrological traditions and ask good questions about their own chart. It presents astrology as a traditional system of interpretation, not a scientific method of predicting outcomes.
        </p>

        <h2 id="methodology" className="mt-14 scroll-mt-6 text-title-1">
          How calculations work
        </h2>
        <dl className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {ROWS.map(([icon, k, v]) => (
            <div key={k} className="surface flex gap-3.5 rounded-[24px] p-4">
              <GlassIcon name={icon} size={40} />
              <div>
                <dt className="text-body font-semibold">{k}</dt>
                <dd className="mt-1 text-body-sm text-ink-2">{v}</dd>
              </div>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-body-sm text-ink-3">Interpretation rules and matching tables are documented in full in the project&rsquo;s methodology document and are awaiting review by qualified Jyotish practitioners before public launch.</p>

        <section className="surface mt-14 flex gap-4 rounded-[28px] p-5 sm:p-6">
          <GlassIcon name="shield" size={52} />
          <div>
            <h2 className="text-title-2">Privacy</h2>
            <p className="mt-2 text-body text-ink-2">
              Profiles, charts, conversations and uploaded files are stored only in your browser on this device. If the AI assistant is enabled on the server, a question sends the calculated chart facts of the active profile, never your name, birth date, birth time or birthplace. You can export or delete everything from Settings.
            </p>
          </div>
        </section>

        <h2 className="mt-14 text-title-1">Credits</h2>
        <ul className="surface mt-5 divide-y divide-line overflow-hidden rounded-[24px] text-body-sm">
          {[
            "Place data from GeoNames (geonames.org), licensed under Creative Commons Attribution 4.0.",
            "Astronomy Engine by Don Cross, MIT licence.",
            "Typefaces: Figtree by Erik Kennedy and Poppins by Indian Type Foundry, SIL Open Font License.",
            "Glass icons, zodiac, planet and sky artwork made for Naksha with AI image generation.",
            "Interface icons: Lucide, ISC licence.",
          ].map((c) => (
            <li key={c} className="px-5 py-3.5 text-ink-2">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
