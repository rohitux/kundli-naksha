/**
 * Page bodies and metadata shared by the English and Hindi routes, so each
 * URL file only picks a language.
 */
import { dayDetails, LUNAR_MONTHS, SIGNS } from "@naksha/engine";
import { choghadiyaHi, tithiHi } from "@naksha/core/panchang-names";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CityGrid } from "@/components/site/city-grid";
import { PanchangView } from "@/components/site/daily";
import { FestivalMonths } from "@/components/site/festival-list";
import { CityPicker } from "@/components/site/city-picker";
import { DayRuler, RahuWeekdayGrid, SunArc } from "@/components/site/instruments";
import { ArcSun, ChogNow, ChogTimeline, NowNeedle, WindowStatus } from "@/components/site/live";
import { ProInsights } from "@/components/site/promo";
import { RashifalBest, RashifalDetail, RashifalSummary, SignStrip } from "@/components/site/rashifal-card";
import { Faq, PageIntro, RelatedTools, Section, SIGN_SLUGS, SIGN_WESTERN, SitePage } from "@/components/site/site-chrome";
import { GlassIcon, ZodiacIcon } from "@/components/ui/primitives";
import { formatTime, nakshatraName } from "@/lib/format";
import { cityBySlug, cityPlace, DEFAULT_CITY } from "@/lib/site/cities";
import { FESTIVAL_ABOUT, FESTIVAL_ABOUT_HI, FESTIVAL_YEARS, yearEvents } from "@/lib/site/festivals";
import { type Lang, longDateL, lp, midDateL, shortDateL, tr } from "@/lib/site/lang";
import { panchangTeasers, rashifalTeasers } from "@/lib/site/pro-teasers";
import { breadcrumbLd, faqLd, pageMeta, SITE_URL } from "@/lib/site/seo";
import { cityToday, cityWeek, rashifalToday } from "@/lib/site/today";

const other = (lang: Lang, path: string) => (lang === "hi" ? { href: path, label: "Read in English" } : { href: `/hi${path}`, label: "हिन्दी में पढ़ें" });
const langs = (path: string) => ({ en: path, hi: `/hi${path}` });
const tithiLabel = (lang: Lang, index: number, paksha: string, name: string) => (lang === "hi" ? tithiHi(index) : `${paksha === "shukla" ? "Shukla" : "Krishna"} ${name}`);

/* ------------------------------------------------------------------ */
/* Panchang                                                            */
/* ------------------------------------------------------------------ */

export async function panchangCityMeta(slug: string, lang: Lang): Promise<Metadata> {
  const c = cityBySlug(slug);
  if (!c) return {};
  const { date, d } = await cityToday(slug);
  const p = d.panchang;
  const path = `/panchang/${slug}`;
  return lang === "hi"
    ? pageMeta({ title: `आज का पंचांग ${c.hi || c.name}, ${midDateL(date, "hi")}: तिथि, राहु काल`, description: `${c.hi || c.name} का आज का पंचांग: ${tithiHi(p.tithi.index)}, ${nakshatraName(p.nakshatra.index, "hi")} नक्षत्र, सूर्योदय, राहु काल, अभिजित मुहूर्त, चौघड़िया और होरा, ${c.hi || c.name} के लिए गणना।`, path: `/hi${path}`, absolute: true, languages: langs(path), locale: "hi_IN" })
    : pageMeta({ title: `Aaj Ka Panchang ${c.name}, ${midDateL(date, "en")}: Tithi & Rahu Kaal`, description: `Today's Panchang for ${c.name}: ${tithiLabel("en", p.tithi.index, p.tithi.paksha, p.tithi.name)}, ${p.nakshatra.name} nakshatra, sunrise, Rahu Kaal, Abhijit muhurat and Choghadiya from local sunrise.`, path, absolute: true, languages: langs(path) });
}

export async function PanchangCityBody({ slug, lang }: { slug: string; lang: Lang }) {
  const c = cityBySlug(slug);
  if (!c) notFound();
  const data = await cityToday(slug);
  const name = lang === "hi" ? c.hi || c.name : c.name;
  const p = data.d.panchang;
  const rk = data.d.windows.rahuKaal;
  const ft = (iso: string) => formatTime(iso, lang, c.tz);
  const faqs =
    lang === "hi"
      ? [
          { q: `आज ${name} में कौन-सी तिथि है?`, a: `${name} में आज सूर्योदय के समय ${tithiHi(p.tithi.index)} तिथि है। यह तिथि कब तक रहेगी, उसका स्थानीय समय ऊपर दिया गया है।` },
          { q: `आज ${name} में राहु काल कब है?`, a: rk ? `आज राहु काल ${ft(rk.start)} से ${ft(rk.end)} तक रहेगा।` : "आज का राहु काल निकाला नहीं जा सका।" },
          { q: "हर शहर का पंचांग अलग क्यों होता है?", a: "हर शहर में सूर्योदय और सूर्यास्त का समय अलग होता है, और पंचांग की गणना स्थानीय सूर्योदय से ही होती है। इसलिए राहु काल, चौघड़िया और मुहूर्त का समय शहर के साथ बदल जाता है।" },
        ]
      : [
          { q: `What is today's tithi in ${c.name}?`, a: `${tithiLabel("en", p.tithi.index, p.tithi.paksha, p.tithi.name)} at sunrise in ${c.name}. Tithi end times are shown above in local time.` },
          { q: `What time is Rahu Kaal today in ${c.name}?`, a: rk ? `Rahu Kaal is from ${ft(rk.start)} to ${ft(rk.end)}.` : "Rahu Kaal could not be calculated for today." },
          { q: "Why are Panchang timings different for each city?", a: "Sunrise and sunset change with latitude and longitude, and the tithi, Rahu Kaal and Choghadiya are all counted from local sunrise, so each city gets its own timings." },
        ];
  const base = `${lp(lang)}/panchang`;
  return (
    <SitePage
      lang={lang}
      alternate={other(lang, `/panchang/${slug}`)}
      crumbs={[{ name: tr(lang, "Panchang", "पंचांग"), href: base }, { name, href: `${base}/${slug}` }]}
      jsonLd={[faqLd(faqs), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Panchang", path: base }, { name, path: `${base}/${slug}` }])]}
    >
      <PageIntro
        eyebrow={tr(lang, "Aaj ka Panchang · today", "आज का पंचांग")}
        title={
          lang === "hi" ? (
            <>
              <CityPicker current={slug} base={base} lang={lang} /> का आज का पंचांग
            </>
          ) : (
            <>
              Today&apos;s Panchang for <CityPicker current={slug} base={base} lang={lang} />
            </>
          )
        }
        art={<GlassIcon name="panchang" size={84} />}
        tone="var(--sun)"
      >
        {lang === "hi"
          ? `${longDateL(data.date, "hi")}। ${cityPlace(c, "hi")} के लिए तिथि, नक्षत्र, योग, करण, सूर्योदय, राहु काल, शुभ मुहूर्त, चौघड़िया और होरा।`
          : `${longDateL(data.date, "en")}. Tithi, nakshatra, yoga, karana, sunrise, Rahu Kaal, muhurat, Choghadiya and Hora, calculated for ${cityPlace(c)}.`}
      </PageIntro>
      <PanchangView {...data} lang={lang} />
      <ProInsights items={panchangTeasers(lang)} lang={lang} title={tr(lang, "Make today personal", "आपके लिए आज का दिन")} className="mt-8" />
      <Faq items={faqs} lang={lang} />
      <CityGrid base={base} label={tr(lang, "Panchang", "पंचांग")} lang={lang} />
      <RelatedTools hrefs={["/rashifal", "/muhurat", "/rahu-kaal/delhi", "/festivals/2026", "/gochar", "/free-kundli"]} lang={lang} />
    </SitePage>
  );
}

export function panchangIndexMeta(lang: Lang): Metadata {
  return lang === "hi"
    ? pageMeta({ title: "आज का पंचांग: तिथि, नक्षत्र, राहु काल और शुभ मुहूर्त", description: "आज का हिंदू पंचांग: तिथि, नक्षत्र, योग, करण, सूर्योदय, राहु काल, अभिजित मुहूर्त, चौघड़िया, होरा और पर्व, नई दिल्ली और 80 भारतीय शहरों के लिए।", path: "/hi/panchang", absolute: true, languages: langs("/panchang"), locale: "hi_IN" })
    : pageMeta({ title: "Aaj Ka Panchang: Today's Panchang, Tithi, Rahu Kaal and Shubh Muhurat", description: "Today's Hindu Panchang with tithi, nakshatra, yoga, karana, sunrise, Rahu Kaal, Abhijit muhurat, Choghadiya, Hora and festivals, for New Delhi and 80 Indian cities.", path: "/panchang", absolute: true, languages: langs("/panchang") });
}

export async function PanchangIndexBody({ lang }: { lang: Lang }) {
  const data = await cityToday(DEFAULT_CITY.slug);
  const base = `${lp(lang)}/panchang`;
  return (
    <SitePage lang={lang} alternate={other(lang, "/panchang")} crumbs={[{ name: tr(lang, "Panchang", "पंचांग"), href: base }]}>
      <PageIntro eyebrow={tr(lang, "Aaj ka Panchang · today", "आज का पंचांग")} title={tr(lang, "Today's Panchang", "आज का पंचांग")} art={<GlassIcon name="panchang" size={84} />} tone="var(--sun)">
        {tr(lang, `${longDateL(data.date, "en")}. Showing New Delhi; pick your city for timings from your own sunrise.`, `${longDateL(data.date, "hi")}। यहाँ नई दिल्ली का पंचांग है; अपने शहर का सही समय देखने के लिए शहर बदलें।`)}
        <span className="mt-4 block">
          <CityPicker current={DEFAULT_CITY.slug} base={base} lang={lang} variant="chip" />
        </span>
      </PageIntro>
      <PanchangView {...data} lang={lang} />
      <ProInsights items={panchangTeasers(lang)} lang={lang} title={tr(lang, "Make today personal", "आपके लिए आज का दिन")} className="mt-8" />
      <CityGrid base={base} label={tr(lang, "Panchang", "पंचांग")} lang={lang} />
      <RelatedTools hrefs={["/rashifal", "/muhurat", "/choghadiya/delhi", "/rahu-kaal/delhi", "/festivals/2026", "/gochar"]} lang={lang} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Rahu Kaal and Choghadiya                                            */
/* ------------------------------------------------------------------ */

export function rahuKaalMeta(slug: string, lang: Lang): Metadata {
  const c = cityBySlug(slug);
  if (!c) return {};
  const path = `/rahu-kaal/${slug}`;
  return lang === "hi"
    ? pageMeta({ title: `आज का राहु काल ${c.hi || c.name}: राहु काल, यमगंड और गुलिक काल का समय`, description: `${c.hi || c.name} में आज राहु काल कब है, और अगले सात दिनों के राहु काल, यमगंड, गुलिक काल व अभिजित मुहूर्त का समय, स्थानीय सूर्योदय के अनुसार।`, path: `/hi${path}`, absolute: true, languages: langs(path), locale: "hi_IN" })
    : pageMeta({ title: `Rahu Kaal Today in ${c.name}: Yamaganda & Gulika Timings`, description: `Today's Rahu Kaal in ${c.name}, with Yamaganda, Gulika Kaal and Abhijit muhurat for the next seven days, from local sunrise and sunset.`, path, absolute: true, languages: langs(path) });
}

const WEEKDAY_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WEEKDAY_HI = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];

export async function RahuKaalBody({ slug, lang }: { slug: string; lang: Lang }) {
  const c = cityBySlug(slug);
  if (!c) notFound();
  const week = await cityWeek(slug);
  const hi = lang === "hi";
  const t = (w: { start: string; end: string } | null) => (w ? `${formatTime(w.start, lang, c.tz)} – ${formatTime(w.end, lang, c.tz)}` : "—");
  const faqs =
    lang === "hi"
      ? [
          { q: "राहु काल क्या है?", a: "सूर्योदय से सूर्यास्त तक के दिनमान को आठ बराबर भागों में बाँटने पर एक भाग राहु का होता है, यही राहु काल है। इस समय कोई नया या शुभ कार्य शुरू नहीं किया जाता। सोमवार को यह दिन का दूसरा भाग होता है, शनिवार को तीसरा, शुक्रवार को चौथा, बुधवार को पाँचवाँ, गुरुवार को छठा, मंगलवार को सातवाँ और रविवार को आठवाँ।" },
          { q: "राहु काल रोज़ क्यों बदलता है?", a: "राहु काल दिनमान का आठवाँ भाग है। दिन की लंबाई मौसम और शहर के साथ घटती-बढ़ती है, इसलिए राहु काल का समय भी रोज़ थोड़ा बदल जाता है।" },
        ]
      : [
          { q: "What is Rahu Kaal?", a: "Rahu Kaal is one eighth of the daytime (sunrise to sunset) ruled by Rahu. Tradition avoids starting new work in it. Its place in the day depends on the weekday: Monday 2nd part, Saturday 3rd, Friday 4th, Wednesday 5th, Thursday 6th, Tuesday 7th and Sunday 8th." },
          { q: "Why does Rahu Kaal change every day?", a: "It is a fraction of the day's length, so it shifts with sunrise and sunset through the year and between cities." },
          { q: "Is Yamaganda the same as Rahu Kaal?", a: "No. Yamaganda and Gulika Kaal are separate eighths of the day, also avoided for new beginnings." },
        ];
  const base = `${lp(lang)}/rahu-kaal`;
  const name = hi ? c.hi || c.name : c.name;
  const today = week[0]!;
  const bands = (d: (typeof week)[number]) =>
    [
      d.rahu ? { ...d.rahu, tone: "rahu" as const, label: tr(lang, "Rahu Kaal", "राहु काल") } : null,
      d.yama ? { ...d.yama, tone: "yama" as const, label: tr(lang, "Yamaganda", "यमगंड") } : null,
      d.gulika ? { ...d.gulika, tone: "gulika" as const, label: tr(lang, "Gulika", "गुलिक") } : null,
      d.abhijit && d.weekday !== 3 ? { ...d.abhijit, tone: "abhijit" as const, label: tr(lang, "Abhijit", "अभिजित") } : null,
    ].filter((x): x is NonNullable<typeof x> => !!x);
  // One shared clock axis for the week (minutes after local midnight), so the bars line up and the pattern shows.
  const clock = (iso: string) => {
    const [h, m] = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: c.tz }).format(new Date(iso)).split(":").map(Number);
    return h! * 60 + m!;
  };
  const axisA = Math.floor(Math.min(...week.map((d) => clock(d.sunrise!))) / 60) * 60;
  const axisB = Math.ceil(Math.max(...week.map((d) => clock(d.sunset!))) / 60) * 60;
  const pos = (iso: string) => ((clock(iso) - axisA) / (axisB - axisA)) * 100;
  const legend: Array<[string, string, string]> = [
    ["bg-rose", tr(lang, "Rahu Kaal", "राहु काल"), t(today.rahu)],
    ["bg-sun", tr(lang, "Yamaganda", "यमगंड"), t(today.yama)],
    ["bg-violet", tr(lang, "Gulika Kaal", "गुलिक काल"), t(today.gulika)],
    ["bg-mint", tr(lang, "Abhijit (good)", "अभिजित (शुभ)"), today.weekday === 3 ? tr(lang, "Not used on Wednesdays", "बुधवार को नहीं") : t(today.abhijit)],
  ];
  return (
    <SitePage lang={lang} alternate={other(lang, `/rahu-kaal/${slug}`)} crumbs={[{ name: tr(lang, "Rahu Kaal", "राहु काल"), href: `${base}/${slug}` }, { name, href: `${base}/${slug}` }]} jsonLd={[faqLd(faqs)]}>
      <PageIntro
        eyebrow={tr(lang, "Rahu Kaal · daily timings", "राहु काल · आज और आने वाले दिन")}
        title={
          hi ? (
            <>
              <CityPicker current={slug} base={base} lang={lang} /> में आज का राहु काल
            </>
          ) : (
            <>
              Rahu Kaal today in <CityPicker current={slug} base={base} lang={lang} />
            </>
          )
        }
        art={<GlassIcon name="shield" size={84} />}
        tone="var(--rose)"
      >
        {tr(lang, `${longDateL(today.date, "en")}. The times to avoid starting something new, from local sunrise in ${cityPlace(c)}.`, `${longDateL(today.date, "hi")}। ${cityPlace(c, "hi")} के सूर्योदय पर आधारित वह समय, जिसमें नया काम शुरू करने से बचना चाहिए।`)}
      </PageIntro>

      <section className="instrument mt-8 rounded-[32px] p-5 sm:p-7">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{tr(lang, "Today's Rahu Kaal", "आज का राहु काल")}</p>
            <p className="mt-2 text-[2.4rem] leading-none font-semibold tracking-tight text-rose tnum sm:text-[3.2rem]">{t(today.rahu)}</p>
            <div className="mt-4">
              <WindowStatus w={today.rahu} lang={lang} what={{ en: "Rahu Kaal", hi: "राहु काल" }} />
            </div>
            <p className="mt-4 max-w-[46ch] text-body text-ink-2">{tr(lang, "Avoid starting new work, journeys or purchases in this window. Work already under way can carry on.", "इस समय कोई नया काम, यात्रा या ख़रीदारी शुरू न करें। जो काम पहले से चल रहा है, उसे जारी रखने में कोई दोष नहीं।")}</p>
          </div>
          <dl className="grid grid-cols-2 gap-2.5">
            {legend.map(([cls, k, v]) => (
              <div key={k} className="rounded-[18px] bg-fill p-3.5">
                <dt className="flex items-center gap-2 text-caption font-semibold text-ink-2">
                  <span className={`size-2.5 rounded-full ${cls}`} aria-hidden />
                  {k}
                </dt>
                <dd className="mt-1 text-body-sm font-semibold tnum">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-7">
          <div className="mb-2 flex justify-between text-caption font-semibold text-ink-3">
            <span>☀ {tr(lang, "Sunrise", "सूर्योदय")} {formatTime(today.sunrise!, lang, c.tz)}</span>
            <span>{tr(lang, "Sunset", "सूर्यास्त")} {formatTime(today.sunset!, lang, c.tz)} ☾</span>
          </div>
          <DayRuler start={today.sunrise!} end={today.sunset!} bands={bands(today)} tz={c.tz} lang={lang} height="h-16">
            <NowNeedle start={today.sunrise!} end={today.sunset!} lang={lang} />
          </DayRuler>
        </div>
      </section>

      <Section title={tr(lang, "The next seven days", "अगले सात दिन")}>
        <p className="-mt-2 mb-4 max-w-[60ch] text-body text-ink-2">{tr(lang, "Each bar is one day from sunrise to sunset. The red block is Rahu Kaal: watch it move through the week.", "हर पट्टी एक दिन है, सूर्योदय से सूर्यास्त तक। लाल हिस्सा राहु काल है, देखिए हफ़्ते भर में यह कैसे आगे-पीछे होता है।")}</p>
        <ol className="surface flex flex-col divide-y divide-line rounded-[28px] px-4 sm:px-6">
          {week.map((d, i) => (
            <li key={d.date} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-4 sm:grid-cols-[9rem_minmax(0,1fr)_10.5rem]">
              <p className="text-body font-semibold">
                {(hi ? WEEKDAY_HI : WEEKDAY_EN)[d.weekday]}
                <span className="block text-caption font-normal text-ink-3">
                  {shortDateL(d.date, lang)}
                  {i === 0 ? ` · ${tr(lang, "Today", "आज")}` : ""}
                </span>
              </p>
              <p className="text-end text-body-sm font-semibold text-rose tnum sm:order-3">{t(d.rahu)}</p>
              <div aria-hidden className="relative col-span-2 h-7 rounded-full bg-fill sm:order-2 sm:col-span-1">
                <span className="absolute inset-y-0 rounded-full bg-[linear-gradient(90deg,color-mix(in_oklab,var(--sun)_22%,transparent),color-mix(in_oklab,var(--sky)_16%,transparent),color-mix(in_oklab,var(--sun)_22%,transparent))]" style={{ left: `${pos(d.sunrise!)}%`, width: `${pos(d.sunset!) - pos(d.sunrise!)}%` }} />
                {d.rahu ? <span className="absolute inset-y-1 rounded-full bg-rose shadow-[0_4px_14px_-6px_var(--rose)]" style={{ left: `${pos(d.rahu.start)}%`, width: `${pos(d.rahu.end) - pos(d.rahu.start)}%` }} /> : null}
              </div>
            </li>
          ))}
        </ol>
        <details className="mt-3">
          <summary className="cursor-pointer text-body-sm font-semibold text-violet">{tr(lang, "Show Yamaganda, Gulika and Abhijit for each day", "हर दिन के यमगंड, गुलिक और अभिजित देखें")}</summary>
          <div className="mt-3 overflow-x-auto rounded-[20px] border border-line">
            <table className="w-full min-w-[560px] text-body-sm">
              <thead className="bg-fill text-caption text-ink-3">
                <tr>
                  {[tr(lang, "Date", "तारीख"), tr(lang, "Yamaganda", "यमगंड"), tr(lang, "Gulika Kaal", "गुलिक काल"), tr(lang, "Abhijit", "अभिजित")].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-start font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {week.map((d) => (
                  <tr key={d.date}>
                    <td className="px-4 py-2.5 font-semibold">{shortDateL(d.date, lang)}</td>
                    <td className="px-4 py-2.5 tnum">{t(d.yama)}</td>
                    <td className="px-4 py-2.5 tnum">{t(d.gulika)}</td>
                    <td className="px-4 py-2.5 text-mint tnum">{d.weekday === 3 ? "—" : t(d.abhijit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </Section>

      <Section title={tr(lang, "Why it moves: one eighth of the day", "राहु काल रोज़ क्यों बदलता है")}>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="surface rounded-[28px] p-5 sm:p-6">
            <RahuWeekdayGrid today={today.weekday} lang={lang} />
          </div>
          <div className="prose-read">
            <p>{tr(lang, "The daytime, from sunrise to sunset, is divided into eight equal parts. Rahu rules a different part on each weekday, so Rahu Kaal moves through the day across the week.", "सूर्योदय से सूर्यास्त तक के समय को आठ बराबर भागों में बाँटा जाता है। हर वार को इनमें से एक अलग भाग राहु का होता है, इसलिए राहु काल हफ़्ते के हर दिन अलग समय पर पड़ता है।")}</p>
            <p>{tr(lang, "Because the parts follow the length of the day, the exact times change with the season and from city to city. That is why each city has its own page.", "ये भाग दिन की लंबाई के अनुसार छोटे-बड़े होते हैं, इसलिए सही समय मौसम और शहर के साथ बदलता है। यही कारण है कि हर शहर का राहु काल अलग दिया गया है।")}</p>
          </div>
        </div>
      </Section>

      <Faq items={faqs} lang={lang} />
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <p className="text-body font-semibold">{tr(lang, "Another city?", "कोई और शहर?")}</p>
        <CityPicker current={slug} base={base} lang={lang} variant="chip" />
      </div>
      <CityGrid base={base} label={tr(lang, "Rahu Kaal", "राहु काल")} lang={lang} />
      <RelatedTools hrefs={["/panchang", "/choghadiya/delhi", "/muhurat", "/rashifal", "/festivals/2026", "/gochar"]} lang={lang} />
    </SitePage>
  );
}

export function choghadiyaMeta(slug: string, lang: Lang): Metadata {
  const c = cityBySlug(slug);
  if (!c) return {};
  const path = `/choghadiya/${slug}`;
  return lang === "hi"
    ? pageMeta({ title: `आज का चौघड़िया ${c.hi || c.name}: शुभ चौघड़िया का समय`, description: `${c.hi || c.name} में आज दिन और रात का चौघड़िया: अमृत, शुभ, लाभ, चर, उद्वेग, रोग और काल किस समय हैं, स्थानीय सूर्योदय-सूर्यास्त के अनुसार।`, path: `/hi${path}`, absolute: true, languages: langs(path), locale: "hi_IN" })
    : pageMeta({ title: `Aaj Ka Choghadiya ${c.name}: Today's Shubh Choghadiya Timings`, description: `Today's day and night Choghadiya for ${c.name}: Amrit, Shubh, Labh and every other period from local sunrise, with a live "good time now" check.`, path, absolute: true, languages: langs(path) });
}

export async function ChoghadiyaBody({ slug, lang }: { slug: string; lang: Lang }) {
  const c = cityBySlug(slug);
  if (!c) notFound();
  const { date, d } = await cityToday(slug);
  const hi = lang === "hi";
  const name = hi ? c.hi || c.name : c.name;
  const faqs =
    lang === "hi"
      ? [
          { q: "चौघड़िया क्या है?", a: "चौघड़िया में दिन और रात को आठ-आठ भागों में बाँटा जाता है, और हर भाग का स्वामी एक ग्रह होता है। अमृत, शुभ और लाभ चौघड़िया शुभ कार्यों के लिए उत्तम माने जाते हैं, चर यात्रा के लिए ठीक है, जबकि उद्वेग, रोग और काल में नया काम टाला जाता है।" },
          { q: "चौघड़िया कैसे निकाला जाता है?", a: "सूर्योदय से सूर्यास्त तक के दिनमान और सूर्यास्त से अगले सूर्योदय तक की रात को आठ-आठ बराबर भागों में बाँटा जाता है। दिन का पहला चौघड़िया उस वार के स्वामी ग्रह का होता है।" },
        ]
      : [
          { q: "What is Choghadiya?", a: "Choghadiya divides the day and the night into eight parts each, ruled in turn by the seven grahas. Amrit, Shubh and Labh are good for important work, Char is fine for travel, and Udveg, Rog and Kaal are avoided." },
          { q: "How is Choghadiya calculated?", a: "Daytime (sunrise to sunset) and night (sunset to next sunrise) are each split into eight equal parts. The first part of the day is ruled by the weekday lord, and the sequence follows a fixed order." },
        ];
  const base = `${lp(lang)}/choghadiya`;
  const all = [...d.choghadiya.day, ...d.choghadiya.night];
  const nm = (n: string) => (hi ? choghadiyaHi(n) : n);
  const sunrise = d.panchang.sunrise!;
  const sunset = d.panchang.sunset!;
  const groups: Array<[string, string, string[], string]> = [
    ["bg-mint", tr(lang, "Good", "शुभ"), ["Amrit", "Shubh", "Labh"], tr(lang, "Start important work, ceremonies, purchases.", "शुभ कार्य, मांगलिक काम और ख़रीदारी के लिए उत्तम।")],
    ["bg-sky", tr(lang, "Travel", "यात्रा"), ["Char"], tr(lang, "Fine for journeys and errands.", "यात्रा और बाहर के कामों के लिए ठीक।")],
    ["bg-rose", tr(lang, "Avoid", "अशुभ"), ["Udveg", "Rog", "Kaal"], tr(lang, "Avoid starting anything new.", "नया काम शुरू करने से बचें।")],
  ];
  return (
    <SitePage lang={lang} alternate={other(lang, `/choghadiya/${slug}`)} crumbs={[{ name: tr(lang, "Choghadiya", "चौघड़िया"), href: `${base}/${slug}` }, { name, href: `${base}/${slug}` }]} jsonLd={[faqLd(faqs)]}>
      <PageIntro
        eyebrow={tr(lang, "Choghadiya · good times today", "चौघड़िया · आज के शुभ समय")}
        title={
          hi ? (
            <>
              <CityPicker current={slug} base={base} lang={lang} /> का आज का चौघड़िया
            </>
          ) : (
            <>
              Today&apos;s Choghadiya in <CityPicker current={slug} base={base} lang={lang} />
            </>
          )
        }
        art={<GlassIcon name="dasha" size={84} />}
        tone="var(--teal)"
      >
        {tr(lang, `${longDateL(date, "en")}. Day and night periods from local sunrise in ${cityPlace(c)}.`, `${longDateL(date, "hi")}। ${cityPlace(c, "hi")} के सूर्योदय से गिने गए दिन और रात के चौघड़िया।`)}
      </PageIntro>

      <section className="instrument mt-8 grid items-center gap-6 rounded-[32px] p-5 sm:p-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <ChogNow slots={all} tz={c.tz} lang={lang} date={longDateL(date, lang)} />
          <ul className="mt-6 grid gap-2">
            {groups.map(([cls, label, names, use]) => (
              <li key={label} className="flex items-start gap-3 rounded-[16px] bg-fill p-3">
                <span className={`mt-1 size-3 shrink-0 rounded-full ${cls}`} aria-hidden />
                <span className="text-body-sm">
                  <span className="font-semibold">{label}</span> <span className="text-ink-2">· {names.map(nm).join(", ")}</span>
                  <span className="block text-caption text-ink-3">{use}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SunArc slots={d.choghadiya.day} sunrise={sunrise} sunset={sunset} tz={c.tz} lang={lang} names={nm}>
            <ArcSun sunrise={sunrise} sunset={sunset} />
          </SunArc>
          {d.nextSunrise ? (
            <div className="mt-4">
              <p className="mb-1.5 text-caption font-semibold text-ink-3">☾ {tr(lang, "Tonight, sunset to sunrise", "आज रात, सूर्यास्त से सूर्योदय")}</p>
              <DayRuler start={sunset} end={d.nextSunrise} bands={d.choghadiya.night.map((s) => ({ start: s.start, end: s.end, tone: s.quality, label: nm(s.name) }))} tz={c.tz} lang={lang} height="h-10" every={3}>
                <NowNeedle start={sunset} end={d.nextSunrise} lang={lang} />
              </DayRuler>
            </div>
          ) : null}
        </div>
      </section>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="chog-day">
          <h2 id="chog-day" className="flex items-baseline justify-between gap-3 text-title-2">
            {tr(lang, "Day", "दिन")}
            <span className="text-body-sm font-medium text-ink-3 tnum">
              {formatTime(sunrise, lang, c.tz)} – {formatTime(sunset, lang, c.tz)}
            </span>
          </h2>
          <div className="surface mt-3 rounded-[26px] p-2">
            <ChogTimeline slots={d.choghadiya.day} tz={c.tz} lang={lang} />
          </div>
        </section>
        <section aria-labelledby="chog-night">
          <h2 id="chog-night" className="flex items-baseline justify-between gap-3 text-title-2">
            {tr(lang, "Night", "रात")}
            <span className="text-body-sm font-medium text-ink-3 tnum">
              {formatTime(sunset, lang, c.tz)} – {d.nextSunrise ? formatTime(d.nextSunrise, lang, c.tz) : ""}
            </span>
          </h2>
          <div className="surface mt-3 rounded-[26px] p-2">
            <ChogTimeline slots={d.choghadiya.night} tz={c.tz} lang={lang} />
          </div>
        </section>
      </div>

      <Faq items={faqs} lang={lang} />
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <p className="text-body font-semibold">{tr(lang, "Another city?", "कोई और शहर?")}</p>
        <CityPicker current={slug} base={base} lang={lang} variant="chip" />
      </div>
      <CityGrid base={base} label={tr(lang, "Choghadiya", "चौघड़िया")} lang={lang} />
      <RelatedTools hrefs={["/panchang", "/rahu-kaal/delhi", "/muhurat", "/rashifal", "/festivals/2026", "/gochar"]} lang={lang} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Rashifal                                                            */
/* ------------------------------------------------------------------ */

export function rashifalIndexMeta(lang: Lang): Metadata {
  return lang === "hi"
    ? pageMeta({ title: "आज का राशिफल: सभी 12 राशियों का दैनिक राशिफल", description: "मेष से मीन तक बारहों राशियों का आज का राशिफल, दिन के ग्रह गोचर पर आधारित और हर बात के ज्योतिषीय कारण के साथ।", path: "/hi/rashifal", absolute: true, languages: langs("/rashifal"), locale: "hi_IN" })
    : pageMeta({ title: "Aaj Ka Rashifal: Today's Horoscope for All 12 Rashis", description: "Today's rashifal (daily horoscope) for all 12 Moon signs, Mesha to Meena: career, money, love and health from the day's planetary transits.", path: "/rashifal", absolute: true, languages: langs("/rashifal") });
}

export async function RashifalIndexBody({ lang }: { lang: Lang }) {
  const { date, forecasts, sky } = await rashifalToday();
  const moon = sky.find((p) => p.id === "moon")!;
  return (
    <SitePage lang={lang} alternate={other(lang, "/rashifal")} crumbs={[{ name: tr(lang, "Rashifal", "राशिफल"), href: `${lp(lang)}/rashifal` }]}>
      <PageIntro eyebrow="आज का राशिफल" title={tr(lang, "Today's Rashifal for all 12 signs", "आज का राशिफल: बारहों राशियों का दैनिक फल")} art={<GlassIcon name="today" size={84} />} tone="var(--coral)">
        {tr(lang, `${longDateL(date, "en")}. Choose your Moon sign (Rashi). Each reading shows the transits it comes from.`, `${longDateL(date, "hi")}। अपनी चंद्र राशि चुनें। हर फल के साथ लिखा है कि वह किस ग्रह गोचर से आया।`)}
      </PageIntro>
      <section className="instrument mt-8 grid items-center gap-6 rounded-[32px] p-5 sm:p-7 lg:grid-cols-[auto_minmax(0,1fr)]">
        <div className="flex items-center gap-4">
          <ZodiacIcon sign={moon.sign} size={72} />
          <div>
            <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{tr(lang, "Today the Moon is in", "आज चंद्रमा")}</p>
            <p className="text-title-1 leading-tight">{lang === "hi" ? `${SIGNS[moon.sign]!.hi} में` : SIGNS[moon.sign]!.sa}</p>
            <p className="text-body-sm text-ink-2">{tr(lang, "It moves to a new sign every two and a half days.", "चंद्रमा लगभग सवा दो दिन में राशि बदलता है।")}</p>
          </div>
        </div>
        <div className="lg:justify-self-end">
          <p className="mb-2 text-micro font-semibold tracking-wide text-ink-3 uppercase">{tr(lang, "Strongest today", "आज सबसे अनुकूल")}</p>
          <RashifalBest forecasts={forecasts} lang={lang} />
        </div>
      </section>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {forecasts.map((f) => (
          <RashifalSummary key={f.sign} f={f} lang={lang} />
        ))}
      </div>
      <RelatedTools hrefs={["/moon-sign-calculator", "/rashi-by-name", "/panchang", "/gochar", "/sade-sati-calculator", "/free-kundli"]} lang={lang} />
    </SitePage>
  );
}

export async function rashifalSignMeta(sign: string, lang: Lang): Promise<Metadata> {
  const i = SIGN_SLUGS.indexOf(sign);
  if (i < 0) return {};
  const s = SIGNS[i]!;
  const { date } = await rashifalToday();
  const path = `/rashifal/${sign}`;
  return lang === "hi"
    ? pageMeta({ title: `आज का ${s.hi} राशिफल, ${midDateL(date, "hi")}`, description: `${s.hi} राशि का आज का राशिफल: नौकरी-व्यापार, धन, प्रेम और सेहत का हाल, उसके पीछे का ग्रह गोचर, शुभ रंग-अंक और साढ़ेसाती की स्थिति।`, path: `/hi${path}`, absolute: true, languages: langs(path), locale: "hi_IN" })
    : pageMeta({ title: `Aaj Ka ${s.sa} Rashifal, ${midDateL(date, "en")}: ${SIGN_WESTERN[i]} Horoscope`, description: `Today's ${s.sa} (${SIGN_WESTERN[i]}) rashifal: career, money, love and health with the transits behind each line, plus lucky colour, number and Sade Sati status.`, path, absolute: true, languages: langs(path) });
}

export async function RashifalSignBody({ sign, lang }: { sign: string; lang: Lang }) {
  const i = SIGN_SLUGS.indexOf(sign);
  if (i < 0) notFound();
  const s = SIGNS[i]!;
  const { date, forecasts } = await rashifalToday();
  const base = `${lp(lang)}/rashifal`;
  const faqs =
    lang === "hi"
      ? [
          { q: `${s.hi} राशिफल किसे पढ़ना चाहिए?`, a: `जिनकी जन्म राशि (चंद्र राशि) ${s.hi} है। वैदिक ज्योतिष में राशिफल जन्म के समय चंद्रमा की राशि से देखा जाता है, पश्चिमी सूर्य राशि से नहीं।` },
          { q: `${s.hi} राशि का स्वामी कौन है?`, a: `${s.hi} राशि का स्वामी ${({ sun: "सूर्य", moon: "चंद्र", mars: "मंगल", mercury: "बुध", jupiter: "गुरु", venus: "शुक्र", saturn: "शनि", rahu: "राहु", ketu: "केतु" } as Record<string, string>)[s.lord]} है।` },
        ]
      : [
          { q: `Who should read ${s.sa} rashifal?`, a: `People whose Moon sign (Rashi) is ${s.sa}, ${s.hi}. In Vedic astrology the rashifal is read for the Moon sign, not the Western Sun sign (${SIGN_WESTERN[i]} by date).` },
          { q: `Which planet rules ${s.sa}?`, a: `${s.sa} is ruled by ${s.lord.charAt(0).toUpperCase() + s.lord.slice(1)}.` },
        ];
  return (
    <SitePage lang={lang} alternate={other(lang, `/rashifal/${sign}`)} crumbs={[{ name: tr(lang, "Rashifal", "राशिफल"), href: base }, { name: lang === "hi" ? s.hi : s.sa, href: `${base}/${sign}` }]} jsonLd={[faqLd(faqs)]}>
      <PageIntro eyebrow={`आज का ${s.hi} राशिफल`} title={tr(lang, `${s.sa} Rashifal today (${SIGN_WESTERN[i]})`, `${s.hi} राशिफल आज`)} art={<ZodiacIcon sign={i} size={96} />} tone="var(--violet)">
        {tr(lang, `${longDateL(date, "en")}. Read for your Moon sign.`, `${longDateL(date, "hi")}। जिनकी जन्म राशि ${s.hi} है, उनके लिए आज का फल।`)}{" "}
        {lang === "en" ? (
          <Link href={`/rashi/${sign}`} className="text-violet hover:underline">
            About {s.sa}
          </Link>
        ) : null}
      </PageIntro>
      <div className="mt-6">
        <SignStrip current={i} lang={lang} base={base} />
      </div>
      <RashifalDetail f={forecasts[i]!} lang={lang} />
      <ProInsights items={rashifalTeasers({ en: s.sa, hi: s.hi }, lang)} lang={lang} className="mt-8" />
      <Faq items={faqs} lang={lang} />
      <RelatedTools hrefs={["/moon-sign-calculator", "/sade-sati-calculator", "/gochar", "/panchang", "/free-kundli", "/rashi-by-name"]} lang={lang} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Festivals                                                           */
/* ------------------------------------------------------------------ */

export function festivalYearMeta(year: string, lang: Lang): Metadata {
  const path = `/festivals/${year}`;
  return lang === "hi"
    ? pageMeta({ title: `त्योहार ${year}: हिंदू पर्व और व्रत कैलेंडर, तिथि सहित`, description: `${year} का पूरा हिंदू त्योहार कैलेंडर: मकर संक्रांति, होली, नवरात्रि, रक्षा बंधन, जन्माष्टमी, गणेश चतुर्थी, दशहरा, दीपावली, हर एकादशी, पूर्णिमा, अमावस्या और प्रदोष।`, path: `/hi${path}`, absolute: true, languages: langs(path), locale: "hi_IN" })
    : pageMeta({ title: `Hindu Festivals ${year}: Festival and Vrat Calendar with Dates`, description: `Hindu festival calendar ${year} with dates and timings: Makar Sankranti, Holi, Navratri, Raksha Bandhan, Diwali, every Ekadashi, Purnima and Pradosh.`, path, absolute: true, languages: langs(path) });
}

export function FestivalYearBody({ year, lang }: { year: string; lang: Lang }) {
  const y = Number(year);
  if (!FESTIVAL_YEARS.includes(y)) notFound();
  const events = yearEvents(y);
  const faqs =
    lang === "hi"
      ? [
          { q: `${y} के त्योहारों की तिथियाँ कैसे तय होती हैं?`, a: "हर पर्व अपनी तिथि से तय होता है, और यह भी देखा जाता है कि वह तिथि दिन के किस काल में होनी चाहिए: सूर्योदय, मध्याह्न, अपराह्न, प्रदोष, निशीथ या चंद्रोदय। तिथियाँ उत्तर भारत के स्मार्त नियमों से, नई दिल्ली के लिए निकाली गई हैं। होलिका दहन और रक्षा बंधन में भद्रा का त्याग किया गया है।" },
          { q: "कुछ कैलेंडरों में तारीख़ एक दिन अलग क्यों होती है?", a: "अमांत या सौर पंचांग मानने वाले क्षेत्रों और वैष्णव परंपरा में कई पर्व एक दिन आगे-पीछे पड़ते हैं। साथ ही, समय हर शहर के सूर्योदय के साथ बदलता है।" },
        ]
      : [
          { q: `How are festival dates for ${y} decided?`, a: "Each festival is set by its tithi and the time of day the tithi must prevail (sunrise, midday, afternoon, evening, midnight or moonrise), following North Indian Smarta almanac rules, for New Delhi. Bhadra is avoided for Holika Dahan and Raksha Bandhan." },
          { q: "Why do some calendars show a different date?", a: "Regional (Amanta or solar) calendars and Vaishnava rules can differ by a day, and timings change with your city's sunrise." },
        ];
  const base = `${lp(lang)}/festivals`;
  return (
    <SitePage lang={lang} alternate={other(lang, `/festivals/${y}`)} crumbs={[{ name: tr(lang, `Festivals ${y}`, `त्योहार ${y}`), href: `${base}/${y}` }]} jsonLd={[faqLd(faqs)]}>
      <PageIntro eyebrow={`त्योहार ${y}`} title={tr(lang, `Hindu festivals and vrats ${y}`, `हिंदू पर्व और व्रत ${y}`)} art={<GlassIcon name="bell" size={84} />} tone="var(--sun)">
        {tr(lang, `Every major festival, Ekadashi, Purnima, Amavasya, Pradosh, Sankashti and Sankranti in ${y}, with the rule behind each date. Timings for New Delhi.`, `${y} के सभी प्रमुख पर्व, एकादशी, पूर्णिमा, अमावस्या, प्रदोष, संकष्टी और संक्रांति, तिथि-निर्णय के नियम के साथ। समय नई दिल्ली के अनुसार।`)}{" "}
        {lang === "en" ? (
          <Link href={`/ekadashi/${y}`} className="text-violet hover:underline">
            Ekadashi {y} list
          </Link>
        ) : null}
      </PageIntro>
      <nav className="mt-6 flex gap-2">
        {FESTIVAL_YEARS.map((yy) => (
          <Link key={yy} href={`${base}/${yy}`} className={`rounded-full px-4 py-2 text-body-sm font-semibold ${yy === y ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2"}`}>
            {yy}
          </Link>
        ))}
      </nav>
      <FestivalMonths events={events} year={y} lang={lang} />
      <Faq items={faqs} lang={lang} />
      <RelatedTools hrefs={["/panchang", "/muhurat", "/gochar", "/rashifal", "/free-kundli", "/kundli-matching"]} lang={lang} />
    </SitePage>
  );
}

function findFestival(year: string, festival: string) {
  const y = Number(year);
  if (!FESTIVAL_YEARS.includes(y)) return null;
  return yearEvents(y).find((e) => e.id === festival && e.kind === "festival") ?? null;
}
const shortName = (s: string) => s.split(" (")[0]!.split(" ·")[0]!;

export function festivalDetailMeta(year: string, festival: string, lang: Lang): Metadata {
  const e = findFestival(year, festival);
  if (!e) return {};
  const path = `/festivals/${year}/${festival}`;
  return lang === "hi"
    ? pageMeta({ title: `${shortName(e.name.hi)} ${year} कब है? ${midDateL(e.date, "hi")}, शुभ मुहूर्त`, description: `${shortName(e.name.hi)} ${year} में ${longDateL(e.date, "hi")} को है। जानिए यही तिथि क्यों, उस दिन का पंचांग, सूर्योदय, राहु काल, शुभ मुहूर्त और पर्व का महत्व।`, path: `/hi${path}`, absolute: true, languages: langs(path), locale: "hi_IN" })
    : pageMeta({ title: `${shortName(e.name.en)} ${year} Date and Time: ${longDateL(e.date, "en")}`, description: `${shortName(e.name.en)} ${year} (${e.name.hi}) falls on ${longDateL(e.date, "en")}. Why this date, the tithi, sunrise, Rahu Kaal and muhurat for the day, and what the festival celebrates.`, path, absolute: true, languages: langs(path) });
}

export function FestivalDetailBody({ year, festival, lang }: { year: string; festival: string; lang: Lang }) {
  const e = findFestival(year, festival);
  if (!e) notFound();
  const c = DEFAULT_CITY;
  const d = dayDetails(e.date, c.lat, c.lon, c.tz);
  const p = d.panchang;
  const hi = lang === "hi";
  const t = (iso: string | null | undefined) => (iso ? formatTime(iso, lang, c.tz) : "—");
  const short = shortName(hi ? e.name.hi : e.name.en);
  const about = (hi ? FESTIVAL_ABOUT_HI : FESTIVAL_ABOUT)[e.id] ?? "";
  const base = `${lp(lang)}/festivals`;
  const others = yearEvents(Number(year)).filter((x) => x.kind === "festival" && x.id !== e.id && Math.abs(Date.parse(x.date) - Date.parse(e.date)) < 45 * 86400000);
  const eventLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${shortName(e.name.en)} ${year}`,
    startDate: e.date,
    endDate: e.date,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "Place", name: "India", address: { "@type": "PostalAddress", addressCountry: "IN" } },
    description: FESTIVAL_ABOUT[e.id] ?? e.rule,
    url: `${SITE_URL}${base}/${year}/${festival}`,
    organizer: { "@type": "Organization", name: "Kundli Naksha", url: SITE_URL },
  };
  const rows: Array<[string, string]> = [
    [tr(lang, "Tithi at sunrise", "सूर्योदय पर तिथि"), `${tithiLabel(lang, p.tithi.index, p.tithi.paksha, p.tithi.name)}${p.tithi.endsAt ? tr(lang, `, until ${t(p.tithi.endsAt)}`, `, ${t(p.tithi.endsAt)} तक`) : ""}`],
    [tr(lang, "Nakshatra", "नक्षत्र"), `${nakshatraName(p.nakshatra.index, lang)}${p.nakshatra.endsAt ? tr(lang, `, until ${t(p.nakshatra.endsAt)}`, `, ${t(p.nakshatra.endsAt)} तक`) : ""}`],
    [tr(lang, "Lunar month", "चंद्र मास"), hi ? `${LUNAR_MONTHS[d.calendar.amantaMonth]!.hi} (अमांत)` : `${LUNAR_MONTHS[d.calendar.amantaMonth]!.en} (Amanta)`],
    [tr(lang, "Sunrise · Sunset", "सूर्योदय · सूर्यास्त"), `${t(p.sunrise)} · ${t(p.sunset)}`],
    [tr(lang, "Abhijit muhurat", "अभिजित मुहूर्त"), d.windows.abhijit ? `${t(d.windows.abhijit.start)} – ${t(d.windows.abhijit.end)}` : "—"],
    [tr(lang, "Rahu Kaal", "राहु काल"), d.windows.rahuKaal ? `${t(d.windows.rahuKaal.start)} – ${t(d.windows.rahuKaal.end)}` : "—"],
  ];
  return (
    <SitePage
      lang={lang}
      alternate={other(lang, `/festivals/${year}/${festival}`)}
      crumbs={[{ name: tr(lang, `Festivals ${year}`, `त्योहार ${year}`), href: `${base}/${year}` }, { name: short, href: `${base}/${year}/${festival}` }]}
      jsonLd={[eventLd, breadcrumbLd([{ name: "Home", path: "/" }, { name: `Festivals ${year}`, path: `${base}/${year}` }, { name: short, path: `${base}/${year}/${festival}` }])]}
    >
      <PageIntro eyebrow={hi ? `त्योहार ${year}` : e.name.hi} title={`${short} ${year}: ${longDateL(e.date, lang)}`} art={<GlassIcon name="bell" size={84} />} tone="var(--sun)">
        {about}
      </PageIntro>
      <div className="mt-8 grid items-start gap-5 lg:grid-cols-2">
        <section className="surface rounded-[28px] p-5 sm:p-6">
          <h2 className="text-title-3">{tr(lang, "Why this date", "यही तिथि क्यों?")}</h2>
          {hi ? <p className="mt-2 text-body text-ink-2">यह तिथि उत्तर भारत के स्मार्त पंचांग नियमों से तय की गई है: पर्व की तिथि अपने निर्धारित काल में जिस दिन पड़ती है, वही दिन लिया गया है।</p> : <p className="mt-2 text-body text-ink-2">{e.rule}.</p>}
          {e.at && (e.id === "karva-chauth" || e.id.includes("sankranti")) ? (
            <p className="mt-2 text-body font-semibold">
              {e.id === "karva-chauth" ? tr(lang, `Moonrise: ${t(e.at)}`, `चंद्रोदय: ${t(e.at)}`) : tr(lang, `Sankranti moment: ${t(e.at)}`, `संक्रांति का समय: ${t(e.at)}`)} {tr(lang, "(New Delhi)", "(नई दिल्ली)")}
            </p>
          ) : null}
          <p className="mt-3 text-caption text-ink-3">{tr(lang, "North Indian Smarta rules, calculated for New Delhi. Regional calendars can differ by a day.", "उत्तर भारत के स्मार्त नियम, गणना नई दिल्ली के लिए। स्थानीय पंचांग में एक दिन का अंतर संभव है।")}</p>
        </section>
        <section className="surface rounded-[28px] p-5 sm:p-6">
          <h2 className="text-title-3">{tr(lang, "Panchang for the day (New Delhi)", "उस दिन का पंचांग (नई दिल्ली)")}</h2>
          <dl className="mt-3 divide-y divide-line text-body-sm">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 py-2.5">
                <dt className="text-ink-2">{k}</dt>
                <dd className="text-end font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <Link href={`${lp(lang)}/panchang`} className="mt-3 inline-block text-body-sm font-semibold text-violet hover:underline">
            {tr(lang, "Panchang for your city →", "अपने शहर का पंचांग →")}
          </Link>
        </section>
      </div>
      {others.length ? (
        <Section title={tr(lang, "Festivals around this time", "इसके आसपास के पर्व")}>
          <ul className="grid gap-2 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.id + o.date}>
                <Link href={`${base}/${year}/${o.id}`} className="surface flex justify-between rounded-[16px] p-3 text-body-sm hover:bg-card-2">
                  <span className="font-semibold">{hi ? o.name.hi : o.name.en}</span>
                  <span className="text-ink-2">{shortDateL(o.date, lang)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
      <RelatedTools hrefs={["/panchang", "/muhurat", "/rashifal", "/gochar", "/free-kundli", "/kundli-matching"]} lang={lang} />
    </SitePage>
  );
}
