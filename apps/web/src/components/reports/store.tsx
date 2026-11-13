/**
 * The report store: the hub page and the five report landing pages.
 * Server-rendered for SEO (Product, FAQ and Breadcrumb schema); the builder
 * and the sample document are client components loaded inside.
 */
import { ArrowRight, Check, Clock, Download, FileText, Lock, ShieldCheck, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq, PageIntro, RelatedTools, Section, SitePage } from "@/components/site/site-chrome";
import { WorldIcon } from "@/components/world/world-icon";
import { BUNDLE, REPORTS, type ReportInfo, reportBySlug } from "@/lib/reports/catalog";
import { breadcrumbLd, faqLd, pageMeta, productLd } from "@/lib/site/seo";
import { sampleReport } from "@/lib/reports/sample";
import { ReportDoc } from "./report-doc";
import { CHECKOUT, ReportBuilder, ThankYou, UnlockButton } from "./report-tool";

const crumbs = (extra?: Array<{ name: string; href: string }>, locale: "en" | "hi" = "en") => [
  { name: locale === "hi" ? "रिपोर्ट" : "Reports", href: "/reports" },
  ...(extra ?? []),
];

function PriceTag({ price, className }: { price: number; className?: string }) {
  return (
    <span className={className}>
      <span className="text-title-2">₹{price}</span>
      <span className="ms-1.5 text-body-sm text-ink-2">one-time</span>
    </span>
  );
}

function ReportCard({ r }: { r: ReportInfo }) {
  return (
    <Link href={`/reports/${r.slug}`} className="tool-card surface flex flex-col gap-4 rounded-[26px] p-5" style={{ ["--tone" as string]: r.tone }}>
      <div className="flex items-start gap-3.5">
        <WorldIcon name={r.icon} size={56} className="tool-icon shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-title-3 leading-tight">{r.title}</p>
          <p className="mt-0.5 text-caption text-ink-3">{r.pages}</p>
        </div>
      </div>
      <p className="text-body-sm text-ink-2">{r.tagline}</p>
      <div className="mt-auto flex items-center justify-between border-t border-line pt-3">
        <PriceTag price={r.price} />
        <span className="text-body-sm font-semibold text-violet">Free preview →</span>
      </div>
    </Link>
  );
}

const TRUST = [
  { icon: ShieldCheck, title: "Calculated, not guessed", body: "Every line comes from your own chart with the same engine as our free tools, tested against Swiss Ephemeris." },
  { icon: Clock, title: "Ready in seconds", body: "No waiting for an astrologer to write it. See a free preview instantly, unlock the rest and read it now." },
  { icon: Download, title: "Yours to keep", body: "Read it in your browser and save it as a PDF. Nothing is uploaded: your birth details stay on your device." },
  { icon: FileText, title: "Plain language", body: "Sanskrit terms explained as they appear, no fear language and never a gemstone or remedy to buy." },
];

/* ------------------------------------------------------------------ */
/* Hub                                                                   */
/* ------------------------------------------------------------------ */

export const storeMeta = (): Metadata =>
  pageMeta({
    title: "Astrology Reports: Marriage, Career, 2027 and Baby Names",
    description: "Detailed personal Vedic reports from your own birth chart: marriage and compatibility, career and money, Year Ahead 2027, baby names and wedding muhurat.",
    path: "/reports",
    absolute: true,
  });

const HUB_FAQS = [
  { q: "What is in a Kundli Naksha report?", a: "Each report is 10 to 25 printed pages depending on which one you choose, built from your own birth chart: charts, tables, timelines and plain-language explanations of what every placement means for that part of life. You see a free preview of the first sections before you pay." },
  { q: "How are the reports delivered?", a: "Instantly in your browser. Enter your birth details, read the free preview, unlock the full report and save it as a PDF. Nothing is emailed and nothing is uploaded: the chart is calculated on your device." },
  { q: "Are the calculations accurate?", a: "Yes. Planet positions come from the same engine as our free tools (Astronomy Engine, VSOP87), tested against Swiss Ephemeris to within a quarter of an arc-minute, using the sidereal zodiac with the Lahiri ayanamsha." },
  { q: "Do you recommend gemstones or remedies?", a: "Never. Kundli Naksha does not sell gemstones, yantras or puja packages, and no report ends with something to buy. Guidance is practical and calm." },
  { q: "Do I need my exact birth time?", a: "For most reports, yes: the Lagna, houses and divisional charts depend on it. Without a time we count houses from the Moon and say clearly which sections are less precise." },
  { q: "Can I buy a report as a gift?", a: "Yes. Enter the other person's birth details and save the PDF to send them. Please ask their permission first: a birth chart is personal." },
];

export function StoreHub() {
  return (
    <SitePage
      crumbs={crumbs()}
      jsonLd={[
        faqLd(HUB_FAQS),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Reports", path: "/reports" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Kundli Naksha astrology reports",
          itemListElement: REPORTS.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.title, url: `https://kundlinaksha.com/reports/${r.slug}` })),
        },
      ]}
    >
      <PageIntro eyebrow="Personal reports" title="Astrology reports built from your own chart" art={<WorldIcon name="reports" size={84} />} tone="var(--violet)">
        Detailed, beautifully laid out reports for the questions people actually ask: marriage, career, the year ahead, naming a baby and choosing a wedding date. See a free preview of any report before you pay.
      </PageIntro>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {REPORTS.map((r) => (
          <ReportCard key={r.slug} r={r} />
        ))}
      </div>

      <section className="instrument mt-6 flex flex-col items-start gap-5 rounded-[28px] p-6 sm:flex-row sm:items-center sm:p-7">
        <WorldIcon name="reports" size={64} className="shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">Best value</p>
          <h2 className="mt-1 text-title-2">The life bundle: marriage, career and 2027</h2>
          <p className="mt-1 text-body-sm text-ink-2">All three of our most detailed reports together, about 50 to 70 printed pages in all.</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <PriceTag price={BUNDLE.price} />
          <span className="text-caption text-ink-3">Buy each report separately to start</span>
        </div>
      </section>

      <Section title="Why these reports are different">
        <div className="grid gap-3 sm:grid-cols-2">
          {TRUST.map((t) => (
            <div key={t.title} className="surface flex items-start gap-3.5 rounded-[22px] p-5">
              <t.icon className="mt-0.5 size-6 shrink-0 text-violet" aria-hidden />
              <div>
                <p className="text-body font-semibold">{t.title}</p>
                <p className="mt-1 text-body-sm text-ink-2">{t.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="How it works">
        <ol className="grid gap-3 sm:grid-cols-3">
          {[
            { n: "01", t: "Enter your birth details", b: "Date, time and place. Everything is calculated in your browser." },
            { n: "02", t: "Read the free preview", b: "The opening sections open straight away, with every other section listed and priced." },
            { n: "03", t: "Unlock and keep it", b: "Pay once to open every section, then save the whole report as a PDF." },
          ].map((s) => (
            <li key={s.n} className="surface rounded-[22px] p-5">
              <span className="text-title-2 text-violet tabular-nums">{s.n}</span>
              <p className="mt-2 text-body font-semibold">{s.t}</p>
              <p className="mt-1 text-body-sm text-ink-2">{s.b}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Faq items={HUB_FAQS} />
      <RelatedTools hrefs={["/free-kundli", "/kundli-matching", "/dasha-calculator", "/muhurat", "/baby-names", "/rashifal-2027"]} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Landing page                                                          */
/* ------------------------------------------------------------------ */

export function reportMeta(slug: string): Metadata {
  const r = reportBySlug(slug);
  if (!r) return {};
  return pageMeta({ title: r.seoTitle, description: r.seoDescription, path: `/reports/${r.slug}`, absolute: true });
}

export function ReportLanding({ slug }: { slug: string }) {
  const r = reportBySlug(slug);
  if (!r) notFound();
  const others = REPORTS.filter((x) => x.slug !== r.slug).slice(0, 4);
  return (
    <SitePage
      crumbs={crumbs([{ name: r.short, href: `/reports/${r.slug}` }])}
      jsonLd={[
        productLd({ name: r.title, description: r.seoDescription, path: `/reports/${r.slug}`, price: r.price, image: "/opengraph-image", available: Boolean(CHECKOUT[r.kind]) }),
        faqLd(r.faqs),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Reports", path: "/reports" },
          { name: r.short, path: `/reports/${r.slug}` },
        ]),
      ]}
    >
      <PageIntro eyebrow="Personal report" title={r.title} art={<WorldIcon name={r.icon} size={84} />} tone={r.tone}>
        {r.tagline}
      </PageIntro>

      {/* The calculator leads. Someone who has landed here already knows what
          they want; the explaining belongs underneath it, not in front of it.
          The builder brings its own panel and heading, so this is only the
          price and the way out to a sample — no second header over the top. */}
      <section id="build" className="mt-8 scroll-mt-24">
        {/* The offer, not a price label: what it costs, what arrives for it,
            and the two things that stop people buying — subscriptions and
            buying blind. */}
        <div className="surface flex flex-wrap items-center gap-x-6 gap-y-4 rounded-[22px] px-5 py-4">
          <p className="flex items-baseline gap-1.5">
            <span className="text-[2rem] leading-none font-semibold tracking-[-0.03em]">₹{r.price}</span>
            <span className="text-body-sm text-ink-2">one-time</span>
          </p>
          <div className="min-w-0 flex-1 basis-full sm:basis-0">
            <p className="text-body-sm font-medium">{r.pages} · yours to keep as a PDF</p>
            <p className="mt-0.5 text-caption text-ink-3">No subscription. Read the opening sections free before you pay.</p>
          </div>
          {/* The free sample is the only proof on this page that costs the
              reader nothing, so it is a button and not a grey pill. */}
          <Link
            href={`/reports/${r.slug}/sample`}
            className="pressable inline-flex h-11 w-full shrink-0 items-center justify-center gap-1.5 rounded-full border border-line-2 bg-fill-2 px-5 text-body-sm font-semibold text-ink hover:bg-hover sm:w-auto"
          >
            Read a full sample free <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
        {/* Before the form, not after it: nobody is reassured about their
            birth details by a line they meet below the submit button. */}
        <p className="mt-4 flex items-center gap-2 px-1 text-caption text-ink-3">
          <Lock className="size-3.5 shrink-0" aria-hidden /> Calculated in your browser. Your birth details never leave this device.
        </p>
        <div className="mt-2">
          <ReportBuilder kind={r.kind} />
        </div>
      </section>

      <Section title="What is inside">
        <ol className="grid gap-3 sm:grid-cols-2">
          {r.inside.map((sec, i) => (
            <li key={sec.title} className="surface flex items-start gap-3.5 rounded-[22px] p-5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-violet/12 text-body-sm font-bold text-violet tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <p className="text-body font-semibold">{sec.title}</p>
                <p className="mt-1 text-body-sm text-ink-2">{sec.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 flex items-center gap-2 text-body-sm text-ink-2">
          <Sparkles className="size-4 text-violet" aria-hidden /> Every section is written in plain English, with Sanskrit terms explained where they appear.
        </p>
      </Section>

      <Section title="What you get when you unlock">
        <div className="surface flex flex-col gap-4 rounded-[26px] p-6 sm:flex-row sm:items-center">
          <WorldIcon name={r.icon} size={72} className="shrink-0" />
          <ul className="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
            {["Every section of your report", "Charts, tables and timelines", "Save as a PDF and keep it", "Re-open it any time on this device"].map((x) => (
              <li key={x} className="flex items-start gap-2 text-body-sm">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                {x}
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
            <PriceTag price={r.price} />
            <UnlockButton kind={r.kind} />
          </div>
        </div>
        <p className="mt-3 flex items-center gap-2 text-caption text-ink-3">
          <Lock className="size-3.5" aria-hidden /> Your birth details never leave your device; the payment page only confirms the purchase.
        </p>
      </Section>

      <Faq items={r.faqs} />

      <Section title="Other reports">
        <div className="grid gap-3 sm:grid-cols-2">
          {others.map((o) => (
            <ReportCard key={o.slug} r={o} />
          ))}
        </div>
      </Section>

      <RelatedTools hrefs={r.kind === "marriage" ? ["/kundli-matching", "/mangal-dosha-calculator", "/free-kundli", "/dasha-calculator", "/zodiac-compatibility", "/synastry-chart"] : r.kind === "career" ? ["/free-kundli", "/dasha-calculator", "/sade-sati-calculator", "/gochar", "/birth-chart-calculator", "/numerology-calculator"] : r.kind === "year-2027" ? ["/rashifal-2027", "/gochar", "/sade-sati-calculator", "/dasha-calculator", "/panchang", "/solar-return-chart"] : r.kind === "baby-name" ? ["/baby-names", "/nakshatra-calculator", "/numerology-calculator", "/rashi-by-name", "/muhurat", "/name-numerology-calculator"] : ["/muhurat", "/kundli-matching", "/panchang", "/festivals/2026", "/choghadiya/delhi", "/mangal-dosha-calculator"]} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Sample and thank-you                                                  */
/* ------------------------------------------------------------------ */

export function sampleMeta(slug: string): Metadata {
  const r = reportBySlug(slug);
  if (!r) return {};
  return pageMeta({
    title: `Sample ${r.short}: See Every Page Before You Buy`,
    description: `A complete sample ${r.title.toLowerCase()} for a fictional birth chart: every section, chart and table exactly as your own report would look.`,
    path: `/reports/${r.slug}/sample`,
    absolute: true,
  });
}

const SAMPLE_UI = {
  en: {
    lead: "This is a complete sample",
    leadRest: " for a fictional person, so you can see every page before you buy. Your own report uses your chart.",
    create: (p: number) => `Create mine · ₹${p}`,
    createMine: (what: string) => `Create my own ${what}`,
    sample: "Sample",
    reports: "Reports",
    home: "Home",
  },
  hi: {
    lead: "यह पूरी नमूना रिपोर्ट है",
    leadRest: " — एक काल्पनिक जन्म विवरण पर, ताकि ख़रीदने से पहले आप हर पन्ना देख सकें। आपकी अपनी रिपोर्ट आपकी कुंडली से बनेगी।",
    create: (p: number) => `मेरी रिपोर्ट बनाएँ · ₹${p}`,
    createMine: (what: string) => `मेरी अपनी ${what} बनाएँ`,
    sample: "नमूना",
    reports: "रिपोर्ट",
    home: "मुखपृष्ठ",
  },
} as const;

export async function ReportSamplePage({ slug, locale = "en" }: { slug: string; locale?: "en" | "hi" }) {
  const r = reportBySlug(slug);
  if (!r) notFound();
  const report = await sampleReport(r.kind, locale);
  const t = SAMPLE_UI[locale];
  const base = locale === "hi" ? "/hi" : "";
  const short = locale === "hi" ? (r.shortHi ?? r.short) : r.short;
  return (
    <SitePage
      lang={locale === "hi" ? "hi" : undefined}
      alternate={locale === "hi" ? { href: `/reports/${r.slug}/sample`, label: "English" } : { href: `/hi/reports/${r.slug}/sample`, label: "हिन्दी" }}
      crumbs={crumbs(
        [
          { name: short, href: `${base}/reports/${r.slug}` },
          { name: t.sample, href: `${base}/reports/${r.slug}/sample` },
        ],
        locale,
      )}
      jsonLd={[
        breadcrumbLd([
          { name: t.home, path: `${base}/` },
          { name: t.reports, path: `${base}/reports` },
          { name: short, path: `${base}/reports/${r.slug}` },
          { name: t.sample, path: `${base}/reports/${r.slug}/sample` },
        ]),
      ]}
    >
      <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[22px] bg-sun/12 px-5 py-4">
        <p className="text-body-sm">
          <span className="font-semibold">{t.lead}</span>
          {t.leadRest}
        </p>
        <Link href={`/reports/${r.slug}#build`} className="pressable inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-body-sm font-semibold text-on-primary">
          {t.create(r.price)}
        </Link>
      </div>
      <div className="mt-6">
        <ReportDoc report={report} unlocked sample variant="patri" locale={locale} />
      </div>
      <div className="no-print mt-8 flex justify-center">
        <Link href={`/reports/${r.slug}#build`} className="pro-glow pressable inline-flex h-13 min-h-12 items-center gap-2 rounded-full px-7 text-body font-semibold">
          <Sparkles className="size-4" aria-hidden /> {t.createMine(short.toLowerCase())}
        </Link>
      </div>
    </SitePage>
  );
}

export const thankYouMeta: Metadata = { title: "Thank you", robots: { index: false, follow: false } };

export function ThankYouPage() {
  const slugs = Object.fromEntries([...REPORTS.map((r) => [r.slug, [r.kind]]), ["bundle", BUNDLE.kinds]]);
  return (
    <SitePage appPromo={false}>
      <section className="mx-auto mt-14 flex max-w-xl flex-col items-center text-center">
        <WorldIcon name="reports" size={96} />
        <h1 className="mt-6 text-[2.2rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[2.8rem]">Thank you. Your report is unlocked.</h1>
        <p className="mt-4 text-body-lg text-ink-2">Every section is now open on this device. Open your report, read it all and save it as a PDF.</p>
        <div className="mt-8">
          <ThankYou slugs={slugs} />
        </div>
        <p className="mt-6 text-caption text-ink-3">
          Trouble opening it? Write to{" "}
          <a href="mailto:hello@kundlinaksha.com" className="text-violet hover:underline">
            hello@kundlinaksha.com
          </a>{" "}
          and we will sort it out.
        </p>
      </section>
    </SitePage>
  );
}

export const REPORT_SLUGS = REPORTS.map((r) => r.slug);
