import { SIGNS } from "@naksha/engine";
import { HOUSE_KB } from "@naksha/core/kb";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlanetOrb } from "@/components/charts/charts";
import { Faq, PageIntro, RelatedTools, Section, SIGN_SLUGS, SIGN_WESTERN, SitePage } from "@/components/site/site-chrome";
import { ZodiacIcon } from "@/components/ui/primitives";
import { planetName } from "@/lib/format";
import { ordHi } from "@/lib/site/hi-data";
import { type Lang, lp, tr } from "@/lib/site/lang";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/site/seo";
import { yearlyTeasers } from "@/lib/site/pro-teasers";
import { ProInsights } from "@/components/site/promo";
import { YEARLY_YEAR, yearOutlook } from "@/lib/site/yearly";

const Y = YEARLY_YEAR;
const langs = (path: string) => ({ en: path, hi: `/hi${path}` });
const monthName = (m: number, lang: Lang, style: "short" | "long" = "short") => new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { month: style, timeZone: "UTC" }).format(new Date(Date.UTC(Y, m, 1)));
const dateL = (iso: string, lang: Lang) => new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(new Date(iso));
const ord = (n: number) => `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`;

/** "All year", "Until 25 Jan", "From 26 Nov" or "25 Jan – 26 Jun" for a span inside the year. */
function spanL(from: string, to: string, lang: Lang, year: number) {
  const start = new Date(Date.UTC(year, 0, 1)).toISOString();
  const end = new Date(Date.UTC(year + 1, 0, 1)).toISOString();
  const hi = lang === "hi";
  if (from <= start && to >= end) return hi ? "पूरे साल" : "All year";
  if (from <= start) return hi ? `${dateL(to, lang)} तक` : `Until ${dateL(to, lang)}`;
  if (to >= end) return hi ? `${dateL(from, lang)} से साल के अंत तक` : `From ${dateL(from, lang)} to the end of the year`;
  return `${dateL(from, lang)} – ${dateL(to, lang)}`;
}
const tone = (score: number) => (score >= 65 ? "var(--mint)" : score >= 50 ? "var(--sky)" : "var(--rose)");

export function yearlyIndexMeta(lang: Lang): Metadata {
  return lang === "hi"
    ? pageMeta({ title: `राशिफल ${Y}: सभी 12 राशियों का वार्षिक राशिफल`, description: `${Y} का वार्षिक राशिफल: गुरु, शनि और राहु-केतु का गोचर, हर महीने की स्थिति, शुभ महीने और साढ़ेसाती, सभी 12 राशियों के लिए।`, path: `/hi/rashifal-${Y}`, absolute: true, languages: langs(`/rashifal-${Y}`), locale: "hi_IN" })
    : pageMeta({ title: `Rashifal ${Y}: Yearly Horoscope ${Y} for All 12 Moon Signs`, description: `Horoscope ${Y} for every Moon sign: Jupiter, Saturn and Rahu-Ketu transits, a month-by-month outlook, best months and Sade Sati, explained with the transits behind them.`, path: `/rashifal-${Y}`, absolute: true, languages: langs(`/rashifal-${Y}`) });
}

export function YearlyIndexBody({ lang }: { lang: Lang }) {
  const base = `${lp(lang)}/rashifal-${Y}`;
  return (
    <SitePage lang={lang} alternate={lang === "hi" ? { href: `/rashifal-${Y}`, label: "Read in English" } : { href: `/hi/rashifal-${Y}`, label: "हिन्दी में पढ़ें" }} crumbs={[{ name: tr(lang, `Rashifal ${Y}`, `राशिफल ${Y}`), href: base }]}>
      <PageIntro eyebrow={`राशिफल ${Y}`} title={tr(lang, `Rashifal ${Y}: your year ahead`, `राशिफल ${Y}: आपका आने वाला साल`)} art={<PlanetOrb id="jupiter" size={104} />} tone="var(--sun)">
        {tr(lang, `Choose your Moon sign to see how Jupiter, Saturn and Rahu move through your chart in ${Y}, month by month.`, `अपनी चंद्र राशि चुनें और जानें कि ${Y} में गुरु, शनि और राहु आपकी राशि से किन भावों में रहेंगे, और हर महीना कैसा रहेगा।`)}
      </PageIntro>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SIGNS.map((s, i) => {
          const o = yearOutlook(i);
          const avg = Math.round(o.months.reduce((a, m) => a + m.score, 0) / 12);
          return (
            <Link key={s.en} href={`${base}/${SIGN_SLUGS[i]}`} style={{ ["--tone" as string]: tone(avg) }} className="tool-card surface flex flex-col gap-3 rounded-[24px] p-4">
              <div className="flex items-center gap-3">
                <ZodiacIcon sign={i} size={48} className="tool-icon" />
                <div className="min-w-0 flex-1">
                  <p className="text-body font-semibold">{lang === "hi" ? s.hi : s.sa}</p>
                  <p className="text-caption text-ink-3">{lang === "hi" ? s.sa : `${SIGN_WESTERN[i]} · ${s.hi}`}</p>
                </div>
                <span className="tool-arrow text-ink-3" aria-hidden>
                  →
                </span>
              </div>
              <div className="flex h-10 items-end gap-1" aria-hidden>
                {o.months.map((m) => (
                  <span key={m.month} className="flex-1 rounded-t-[4px]" style={{ height: `${m.score}%`, background: tone(m.score), opacity: 0.85 }} />
                ))}
              </div>
              <p className="text-caption text-ink-2">
                {tr(lang, "Best months", "शुभ महीने")}: {o.best.map((m) => monthName(m, lang)).join(", ")}
              </p>
            </Link>
          );
        })}
      </div>
      <RelatedTools hrefs={["/rashifal", "/gochar", "/sade-sati-calculator", "/moon-sign-calculator", "/free-kundli", "/festivals/2026"]} lang={lang} />
    </SitePage>
  );
}

export function yearlySignMeta(sign: string, lang: Lang): Metadata {
  const i = SIGN_SLUGS.indexOf(sign);
  if (i < 0) return {};
  const s = SIGNS[i]!;
  const path = `/rashifal-${Y}/${sign}`;
  return lang === "hi"
    ? pageMeta({ title: `${s.hi} राशिफल ${Y}: वार्षिक भविष्यफल, गुरु-शनि गोचर और शुभ महीने`, description: `${s.hi} राशि का ${Y} राशिफल: गुरु, शनि और राहु-केतु का गोचर किस भाव में, हर महीने की स्थिति, शुभ और सावधानी वाले महीने, साढ़ेसाती की स्थिति।`, path: `/hi${path}`, absolute: true, languages: langs(path), locale: "hi_IN" })
    : pageMeta({ title: `${s.sa} Rashifal ${Y} (${SIGN_WESTERN[i]} Horoscope ${Y}): Yearly Predictions`, description: `${s.sa} (${s.hi}) horoscope ${Y}: which houses Jupiter, Saturn and Rahu-Ketu transit, a month-by-month outlook, best and careful months, and Sade Sati status.`, path, absolute: true, languages: langs(path) });
}

export function YearlySignBody({ sign, lang }: { sign: string; lang: Lang }) {
  const i = SIGN_SLUGS.indexOf(sign);
  if (i < 0) notFound();
  const s = SIGNS[i]!;
  const o = yearOutlook(i);
  const hi = lang === "hi";
  const base = `${lp(lang)}/rashifal-${Y}`;
  const name = hi ? s.hi : s.sa;
  const faqs = hi
    ? [
        { q: `${s.hi} राशि के लिए ${Y} कैसा रहेगा?`, a: `${Y} में ${s.hi} राशि के लिए सबसे अच्छे महीने ${o.best.map((m) => monthName(m, "hi", "long")).join(", ")} हैं, और ${o.careful.map((m) => monthName(m, "hi", "long")).join(", ")} में सावधानी रखें। यह आकलन गुरु, शनि, राहु और अन्य ग्रहों के गोचर पर आधारित है।` },
        { q: `क्या ${Y} में ${s.hi} राशि पर साढ़ेसाती है?`, a: o.sadeSati ? `हाँ। ${Y} में शनि ${s.hi} राशि से द्वादश, प्रथम या द्वितीय भाव में रहेगा, इसलिए इस वर्ष साढ़ेसाती का प्रभाव है।` : `नहीं, ${Y} में ${s.hi} राशि पर साढ़ेसाती नहीं है।` },
      ]
    : [
        { q: `How will ${Y} be for ${s.sa}?`, a: `For ${s.sa} Moon sign, the strongest months of ${Y} are ${o.best.map((m) => monthName(m, "en", "long")).join(", ")}, and ${o.careful.map((m) => monthName(m, "en", "long")).join(" and ")} call for more care. The outlook comes from the transits of Jupiter, Saturn, Rahu and the faster planets.` },
        { q: `Is Sade Sati running for ${s.sa} in ${Y}?`, a: o.sadeSati ? `Yes. Saturn transits the 12th, 1st or 2nd sign from ${s.sa} during ${Y}, which is Sade Sati.` : `No, Sade Sati is not running for ${s.sa} in ${Y}.` },
      ];
  return (
    <SitePage
      lang={lang}
      alternate={hi ? { href: `/rashifal-${Y}/${sign}`, label: "Read in English" } : { href: `/hi/rashifal-${Y}/${sign}`, label: "हिन्दी में पढ़ें" }}
      crumbs={[{ name: tr(lang, `Rashifal ${Y}`, `राशिफल ${Y}`), href: base }, { name, href: `${base}/${sign}` }]}
      jsonLd={[faqLd(faqs), breadcrumbLd([{ name: "Home", path: "/" }, { name: `Rashifal ${Y}`, path: base }, { name, path: `${base}/${sign}` }])]}
    >
      <PageIntro eyebrow={`${s.hi} राशिफल ${Y}`} title={tr(lang, `${s.sa} Rashifal ${Y} (${SIGN_WESTERN[i]})`, `${s.hi} राशिफल ${Y}`)} art={<ZodiacIcon sign={i} size={96} />} tone="var(--violet)">
        {tr(lang, `Your year by Moon sign: the big transits, how each month looks, and the reason behind every line.`, `आपकी राशि के लिए पूरा वर्ष: बड़े ग्रह गोचर, हर महीने का हाल और हर बात का ज्योतिषीय कारण।`)}
      </PageIntro>

      <Section title={tr(lang, "Month by month", "महीने-दर-महीने")}>
        <div className="surface rounded-[28px] p-5 sm:p-6">
          <div className="flex h-48 items-end gap-1.5 sm:gap-3">
            {o.months.map((m) => (
              <div key={m.month} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-micro font-semibold text-ink-2 tnum opacity-0 transition-opacity group-hover:opacity-100">{m.score}</span>
                <span className="rise-in w-full rounded-t-[8px] transition-[filter] group-hover:brightness-125" style={{ height: `${m.score}%`, background: tone(m.score), animationDelay: `${m.month * 40}ms` }} title={`${monthName(m.month, lang, "long")}: ${m.score}`} />
                <span className="text-micro text-ink-3">{monthName(m.month, lang)}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[18px] bg-mint/10 p-4">
              <p className="text-caption font-semibold text-mint">{tr(lang, "Best months", "शुभ महीने")}</p>
              <p className="mt-1 text-body font-semibold">{o.best.map((m) => monthName(m, lang, "long")).join(", ")}</p>
            </div>
            <div className="rounded-[18px] bg-rose/10 p-4">
              <p className="text-caption font-semibold text-rose">{tr(lang, "Go carefully", "सावधानी")}</p>
              <p className="mt-1 text-body font-semibold">{o.careful.map((m) => monthName(m, lang, "long")).join(", ")}</p>
            </div>
          </div>
          <p className="mt-4 text-caption text-ink-3">
            {tr(lang, "Monthly score from the mid-month positions of the Sun, Mars, Mercury, Jupiter, Venus, Saturn and Rahu, counted from your Moon sign with the classical gochara rules (Jupiter and Saturn weigh most).", "हर महीने के मध्य में सूर्य, मंगल, बुध, गुरु, शुक्र, शनि और राहु की स्थिति देखकर, चंद्र राशि से शास्त्रीय गोचर नियमों के अनुसार। इसमें गुरु और शनि को सबसे अधिक महत्व दिया गया है।")}
          </p>
        </div>
      </Section>

      <Section title={tr(lang, "The big transits of the year", "साल के बड़े गोचर")}>
        <div className="grid gap-3 md:grid-cols-2">
          {o.slow.map((x) => {
            const h = HOUSE_KB[x.house - 1]!;
            return (
              <div key={x.planet + x.from} style={{ ["--tone" as string]: x.good ? "var(--mint)" : "var(--rose)" }} className="tool-card surface flex gap-4 rounded-[24px] p-4">
                <PlanetOrb id={x.planet} size={48} className="tool-icon shrink-0" />
                <div className="min-w-0">
                  <p className="text-body font-semibold">
                    {hi
                      ? `${planetName(x.planet, "hi")} ${SIGNS[x.sign]!.hi} में · आपका ${ordHi(x.house)} भाव (${h.name.hi})`
                      : `${planetName(x.planet, "en")} in ${SIGNS[x.sign]!.sa} · your ${ord(x.house)} house (${h.name.en.charAt(0).toLowerCase()}${h.name.en.slice(1)})`}
                  </p>
                  <p className="text-caption text-ink-3 tnum">
                    {spanL(x.from, x.to, lang, Y)}
                  </p>
                  <p className="mt-1.5 text-body-sm text-ink-2">
                    {hi ? h.simple.hi : h.simple.en}
                  </p>
                  <p className={`mt-1 text-caption font-semibold ${x.good ? "text-mint" : "text-rose"}`}>{x.good ? tr(lang, "Traditionally favourable", "परंपरागत रूप से शुभ") : tr(lang, "Traditionally demanding", "परंपरागत रूप से चुनौतीपूर्ण")}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-caption text-ink-3">{o.sadeSati ? tr(lang, `Sade Sati is running for ${s.sa} during part or all of ${Y}.`, `${Y} में ${s.hi} राशि पर साढ़ेसाती का प्रभाव है।`) : tr(lang, `Sade Sati is not running for ${s.sa} in ${Y}.`, `${Y} में ${s.hi} राशि पर साढ़ेसाती नहीं है।`)}</p>
      </Section>

      <ProInsights items={yearlyTeasers({ en: s.sa, hi: s.hi }, Y, lang)} lang={lang} className="mt-10" />

      <nav className="mt-10 flex flex-wrap gap-2" aria-label="Other signs">
        {SIGN_SLUGS.map((slug, j) => (
          <Link key={slug} href={`${base}/${slug}`} className={`rounded-full px-3.5 py-2 text-body-sm font-semibold ${j === i ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2 hover:text-ink"}`}>
            {hi ? SIGNS[j]!.hi : SIGNS[j]!.sa}
          </Link>
        ))}
      </nav>
      <Faq items={faqs} lang={lang} />
      <RelatedTools hrefs={["/rashifal", "/gochar", "/sade-sati-calculator", "/free-kundli", "/moon-sign-calculator", "/dasha-calculator"]} lang={lang} />
    </SitePage>
  );
}
