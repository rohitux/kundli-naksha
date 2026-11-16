import Link from "next/link";
import type { ReactNode } from "react";
import { SIGNS } from "@naksha/engine";
import { AppPromo } from "./promo";
import { SiteNav } from "./site-nav";
import { CITIES } from "@/lib/site/cities";
import { REPORTS } from "@/lib/reports/catalog";
import { breadcrumbLd, ldJson } from "@/lib/site/seo";


export { hiHref, type SiteTool, toneOf, TOOLS } from "@/lib/site/tools-data";
import { hiHref, type SiteTool, toneOf, TOOLS } from "@/lib/site/tools-data";
import { ToolGlyph } from "./tool-glyph";
export { ToolGlyph } from "./tool-glyph";

/** A tool as a living card: glass icon tile, hover glow in the tool's colour, sliding arrow. */
export function ToolCard({ t, lang = "en", compact = false }: { t: SiteTool; lang?: "en" | "hi"; compact?: boolean }) {
  const hi = lang === "hi";
  return (
    <Link href={hi ? hiHref(t.href) : t.href} style={{ ["--tone" as string]: toneOf(t.icon) }} className={`tool-card surface flex items-start gap-3.5 rounded-[24px] ${compact ? "p-3.5" : "p-4 sm:p-5"}`}>
      <span className={`tool-tile grid shrink-0 place-items-center rounded-[18px] ${compact ? "size-12" : "size-14"}`}>
        <ToolGlyph t={t} size={compact ? 34 : 40} className="tool-icon" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2">
          <span className="text-body font-semibold">{hi ? t.hi : t.title}</span>
          <span className="tool-arrow text-ink-3" aria-hidden>
            →
          </span>
        </span>
        {t.art ? null : <span className="block text-caption text-ink-3">{hi ? t.title : t.hi}</span>}
        {compact ? null : <span className="mt-1.5 block text-body-sm text-ink-2">{hi ? t.bodyHi : t.body}</span>}
      </span>
    </Link>
  );
}

/** Page wrapper for public pages: background, header, breadcrumbs, footer. */
export function SitePage({ children, crumbs, jsonLd, alternate, lang = "en", appPromo = true }: { children: ReactNode; crumbs?: Array<{ name: string; href: string }>; jsonLd?: unknown[]; alternate?: { href: string; label: string }; lang?: "en" | "hi"; appPromo?: boolean }) {
  const hasOwnCrumbLd = (jsonLd ?? []).some((d) => (d as { "@type"?: string } | null)?.["@type"] === "BreadcrumbList");
  const autoCrumbLd =
    crumbs?.length && !hasOwnCrumbLd
      ? breadcrumbLd([{ name: lang === "hi" ? "होम" : "Home", path: lang === "hi" ? "/hi" : "/" }, ...crumbs.map((c) => ({ name: c.name, path: c.href }))])
      : null;
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-bg">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_20%_0%,color-mix(in_oklab,var(--violet)_26%,transparent),transparent),radial-gradient(50%_50%_at_90%_10%,color-mix(in_oklab,var(--sky)_18%,transparent),transparent)]" aria-hidden />
      <SiteNav altHref={alternate?.href} />
      <main lang={lang === "hi" ? "hi" : undefined} className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        {crumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mt-6 text-caption text-ink-3">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href={lang === "hi" ? "/hi" : "/"} className="inline-flex min-h-6 items-center hover:text-ink">
                  {lang === "hi" ? "होम" : "Home"}
                </Link>
              </li>
              {crumbs.map((c, i) => {
                // A parent crumb that points at this same page (no index page exists) is shown as text, not a link.
                const here = i === crumbs.length - 1 || c.href === crumbs[crumbs.length - 1]!.href;
                return (
                  <li key={`${i}-${c.href}`} className="flex items-center gap-1.5">
                    <span aria-hidden>›</span>
                    {here ? <span className={i === crumbs.length - 1 ? "text-ink-2" : undefined}>{c.name}</span> : <Link href={c.href} className="inline-flex min-h-6 items-center hover:text-ink">{c.name}</Link>}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}
        {children}
        {appPromo ? <AppPromo lang={lang} /> : null}
      </main>
      <SiteFooter lang={lang} />
      {jsonLd?.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(d) }} />)}
      {/* The visual breadcrumb and its schema used to be passed separately, so
          they drifted: 14 pages rendered crumbs, only 9 described them. This
          derives the schema from the crumbs actually on the page, unless the
          page already supplied its own BreadcrumbList. */}
      {autoCrumbLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(autoCrumbLd) }} /> : null}
    </div>
  );
}

export function PageIntro({ eyebrow, title, children, art, tone }: { eyebrow?: string; title: ReactNode; children?: ReactNode; art?: ReactNode; tone?: string }) {
  return (
    <div className="mt-8 flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-3xl">
        {eyebrow ? <p className="text-caption font-semibold tracking-wide text-violet uppercase">{eyebrow}</p> : null}
        <h1 className="mt-2 text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.03em] sm:text-[2.9rem]">{title}</h1>
        {children ? <div className="mt-4 max-w-[62ch] text-body-lg text-ink-2">{children}</div> : null}
      </div>
      {art ? (
        <div className="relative grid size-24 shrink-0 place-items-center sm:size-40" style={tone ? { ["--tone" as string]: tone } : undefined} aria-hidden>
          <span className="halo halo-pulse absolute inset-0 rounded-full" />
          <span className="orbit-spin absolute inset-1 rounded-full border border-dashed border-line-2" />
          <span className="float-a relative">{art}</span>
        </div>
      ) : null}
    </div>
  );
}

export function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="mt-12">
      <h2 className="text-title-2">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function Faq({ items, lang = "en" }: { items: Array<{ q: string; a: string }>; lang?: "en" | "hi" }) {
  return (
    <Section title={lang === "hi" ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently asked questions"}>
      <div className="flex flex-col gap-2">
        {items.map((f) => (
          <details key={f.q} className="surface group rounded-[20px] px-5 py-4">
            <summary className="cursor-pointer list-none text-body font-semibold marker:hidden">
              <span className="flex items-center justify-between gap-4">
                {f.q}
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-fill-2 text-ink-2 transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </span>
            </summary>
            <p className="prose-read mt-3 pb-1">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

/** What Kundli Pro adds on top of a free tool, with a way to see it in the live demo. */
export function ProExtras({ items, lang = "en" }: { items: Array<{ title: string; body: string }>; lang?: "en" | "hi" }) {
  const hi = lang === "hi";
  const demo = hi ? "/hi/kundli-pro#demo" : "/kundli-pro#demo";
  return (
    <Section title={hi ? "कुंडली प्रो में और विस्तार से" : "Go deeper with Kundli Pro"}>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((it) => (
          <Link key={it.title} href={demo} className="pro-card block rounded-[22px] p-4">
            <span className="flex items-center justify-between gap-3">
              <span className="text-body font-semibold">{it.title}</span>
              <span className="pro-chip shrink-0">PRO</span>
            </span>
            <span className="mt-1 block text-body-sm text-ink-2">{it.body}</span>
          </Link>
        ))}
      </div>
      <p className="mt-3 text-caption text-ink-3">
        {hi ? "ऊपर दी गई हर जानकारी मुफ़्त है और हमेशा मुफ़्त रहेगी। कुंडली प्रो एक कुंडली के लिए ₹251 का एकमुश्त शुल्क है।" : "Everything above this section is free and stays free. Kundli Pro is ₹251 for one Kundli, paid once."}{" "}
        <Link href={demo} className="font-semibold text-violet hover:underline">
          {hi ? "डेमो देखें" : "Try the live demo"}
        </Link>
      </p>
    </Section>
  );
}

export function RelatedTools({ hrefs, lang = "en" }: { hrefs: string[]; lang?: "en" | "hi" }) {
  const list = TOOLS.filter((t) => hrefs.includes(t.href));
  return (
    <Section title={lang === "hi" ? "ये टूल भी देखें" : "More free tools"}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => (
          <ToolCard key={t.href} t={t} lang={lang} compact />
        ))}
      </div>
    </Section>
  );
}

const TOP_CITIES = ["delhi", "mumbai", "bengaluru", "kolkata", "chennai", "hyderabad", "pune", "ahmedabad", "jaipur", "lucknow", "varanasi", "patna"];

export function SiteFooter({ lang = "en" }: { lang?: "en" | "hi" }) {
  const hi = lang === "hi";
  const L = (en: string, h: string) => (hi ? h : en);
  const cities = TOP_CITIES.map((s) => CITIES.find((c) => c.slug === s)!).filter(Boolean);
  const tool = (t: SiteTool): [string, string] => [hi ? hiHref(t.href) : t.href, hi ? t.hi : t.title];
  const cols: Array<{ title: string; links: Array<[string, string]> }> = [
    { title: L("Daily and dates", "पंचांग और तिथियाँ"), links: TOOLS.filter((t) => t.group === "daily").map(tool) },
    { title: L("Calculators", "कुंडली और गणना"), links: TOOLS.filter((t) => t.group !== "daily" && !t.art).map(tool) },
    ...(hi ? [] : [{ title: "World astrology", links: TOOLS.filter((t) => t.art).map(tool) }]),
    ...(hi ? [] : [{ title: "Reports", links: [["/reports", "All reports"] as [string, string], ...REPORTS.map((r): [string, string] => [`/reports/${r.slug}`, r.title])] }]),
    { title: L("Panchang by city", "शहरों का पंचांग"), links: [...cities.map((c): [string, string] => [`${hi ? "/hi" : ""}/panchang/${c.slug}`, hi ? `${c.hi} पंचांग` : `${c.name} Panchang`]), [hi ? "/hi/panchang" : "/panchang", L("All cities", "सभी शहर")]] },
    { title: L("Rashifal", "राशिफल"), links: SIGNS.map((s, i): [string, string] => [`${hi ? "/hi" : ""}/rashifal/${SIGN_SLUGS[i]}`, hi ? `${s.hi} राशिफल` : `${s.en} (${s.sa}) rashifal`]) },
    {
      title: L("Kundli Naksha", "कुंडली नक्शा"),
      links: [
        [hi ? "/hi/kundli-pro" : "/kundli-pro", L("Kundli Pro · ₹251", "कुंडली प्रो · ₹251")],
        [hi ? "/hi/festivals/2026" : "/festivals/2026", L("Festivals 2026", "त्योहार 2026")],
        [hi ? "/hi/festivals/2027" : "/festivals/2027", L("Festivals 2027", "त्योहार 2027")],
        ["/ekadashi/2026", L("Ekadashi 2026", "एकादशी 2026")],
        ["/rashi/mesha", L("The 12 rashis", "12 राशियाँ")],
        ["/nakshatra/ashwini", L("The 27 nakshatras", "27 नक्षत्र")],
        ["/grahas/sun", L("The 9 grahas", "नवग्रह")],
        ["/blog", L("Astrology guides (blog)", "ज्योतिष लेख (अंग्रेज़ी में)")],
        ["/about", L("How we calculate", "गणना कैसे होती है")],
        ["/editorial-policy", L("Editorial policy", "संपादकीय नीति")],
        ["/contact", L("Contact", "संपर्क")],
        ["/privacy", L("Privacy Policy", "गोपनीयता नीति")],
        ["/terms", L("Terms of Use", "उपयोग की शर्तें")],
        ["/disclaimer", L("Disclaimer", "अस्वीकरण")],
      ],
    },
  ];
  return (
    <footer lang={hi ? "hi" : undefined} className="relative mt-10 border-t border-line">
      <div className={`mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 sm:px-8 ${cols.length > 5 ? "lg:grid-cols-6" : "lg:grid-cols-5"}`}>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="text-body-sm font-semibold">{c.title}</p>
            <ul className="mt-2 flex flex-col gap-0.5">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-7 items-center text-caption text-ink-2 hover:text-ink">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 pb-10 text-caption text-ink-3 sm:px-8">
        <p>© {COPYRIGHT_YEAR} Kundli Naksha · kundlinaksha.com</p>
        <p>{L("Astrology is a traditional system of interpretation, not a science. Calculations: Lahiri ayanamsha, checked against Swiss Ephemeris.", "ज्योतिष एक पारंपरिक विद्या है, विज्ञान नहीं। हमारी गणना लाहिड़ी अयनांश पर आधारित है और स्विस एफ़ेमेरिस से मिलाकर जाँची गई है।")}</p>
      </div>
    </footer>
  );
}

const COPYRIGHT_YEAR = 2026;

export const SIGN_SLUGS = ["mesha", "vrishabha", "mithuna", "karka", "simha", "kanya", "tula", "vrishchika", "dhanu", "makara", "kumbha", "meena"];
export const SIGN_WESTERN = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];

/** Shown for a moment while a page streams in: the header and a skeleton, in no particular language. */
export function PageFallback() {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-bg">
      <SiteNav />
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-4 px-5 sm:px-8" aria-busy>
        <div className="skeleton h-10 w-2/3" />
        <div className="skeleton h-5 w-1/2" />
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="skeleton h-72" />
          <div className="skeleton h-72" />
        </div>
      </div>
    </div>
  );
}
