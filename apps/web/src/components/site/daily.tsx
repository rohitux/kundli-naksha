import { type DayDetails, type FestivalEvent, LUNAR_MONTHS, RITUS, SIGNS, type TimeWindow } from "@naksha/engine";
import { choghadiyaHi, karanaHi, tithiHi, WEEKDAY_HI, YOGA_HI } from "@naksha/core/panchang-names";
import { Moon, MoonStar, Sunrise, Sunset } from "lucide-react";
import Link from "next/link";
import { ZodiacIcon } from "@/components/ui/primitives";
import { formatTime, nakshatraName, planetName } from "@/lib/format";
import type { SiteCity } from "@/lib/site/cities";
import { type Lang, longDateL, lp, tr } from "@/lib/site/lang";
import { DayRuler, MoonDisc, moonLit, type Tone } from "./instruments";
import { NowNeedle } from "./live";
import { NowStatus } from "./now-status";

const span = (w: TimeWindow | null, tz: string, lang: Lang = "en") => (w ? `${formatTime(w.start, lang, tz)} – ${formatTime(w.end, lang, tz)}` : "—");
export const longDate = (date: string) => longDateL(date, "en");

const SIGN_SLUG = ["mesha", "vrishabha", "mithuna", "karka", "simha", "kanya", "tula", "vrishchika", "dhanu", "makara", "kumbha", "meena"];

/** One of the five limbs of the day. */
function Limb({ n, k, hint, v, until }: { n: number; k: string; hint: string; v: string; until?: string }) {
  return (
    <div className="limb relative flex flex-col overflow-hidden rounded-[22px] bg-fill p-4">
      <span aria-hidden className="absolute -end-2 -top-5 text-[4.2rem] leading-none font-semibold text-violet/10 tnum">
        {n}
      </span>
      <span className="text-caption font-semibold text-violet">{k}</span>
      <span className="text-caption text-ink-3">{hint}</span>
      <span className="mt-3 text-title-3 leading-tight">{v}</span>
      {until ? <span className="mt-1 text-caption text-ink-2 tnum">{until}</span> : null}
    </div>
  );
}

function TimeRow({ dot, k, hint, v }: { dot: string; k: string; hint?: string; v: string }) {
  return (
    <li className="flex items-start justify-between gap-4 py-2.5">
      <span className="min-w-0">
        <span className="flex items-center gap-2 text-body font-medium">
          <span className={`size-2.5 shrink-0 rounded-full ${dot}`} aria-hidden />
          {k}
        </span>
        {hint ? <span className="mt-0.5 block ps-[18px] text-caption text-ink-3">{hint}</span> : null}
      </span>
      <span className="shrink-0 text-body font-semibold tnum">{v}</span>
    </li>
  );
}

export function PanchangView({ city, date, d, today, upcoming, lang = "en" }: { city: SiteCity; date: string; d: DayDetails; today: FestivalEvent[]; upcoming: FestivalEvent[]; lang?: Lang }) {
  const p = d.panchang;
  const tz = city.tz;
  const hi = lang === "hi";
  const t = (iso: string | null) => (iso ? formatTime(iso, lang, tz) : "—");
  const ends = (iso: string | null) => (iso ? tr(lang, `until ${t(iso)}`, `${t(iso)} तक`) : "");
  const f = d.calendar;
  const month = (i: number) => (hi ? LUNAR_MONTHS[i]!.hi : LUNAR_MONTHS[i]!.en);
  const adhika = f.adhika ? tr(lang, "Adhika ", "अधिक ") : "";
  const tithiName = hi ? tithiHi(p.tithi.index) : `${p.tithi.paksha === "shukla" ? "Shukla" : "Krishna"} ${p.tithi.name}`;
  const day = new Date(`${date}T00:00:00Z`);
  const intl = hi ? "hi-IN" : "en-IN";
  const wed = p.vara.index === 3;
  const w = d.windows;

  const good: Array<{ k: string; hint: string; win: TimeWindow | null; tone: Tone }> = [
    ...(wed ? [] : [{ k: tr(lang, "Abhijit Muhurat", "अभिजित मुहूर्त"), hint: tr(lang, "The midday window", "मध्याह्न का शुभ काल"), win: w.abhijit, tone: "good" as Tone }]),
    { k: tr(lang, "Brahma Muhurat", "ब्रह्म मुहूर्त"), hint: tr(lang, "Before dawn: prayer and study", "सूर्योदय से पहले, साधना और अध्ययन का समय"), win: w.brahmaMuhurta, tone: "good" },
    ...w.amritKaal.map((x) => ({ k: tr(lang, "Amrit Kaal", "अमृत काल"), hint: tr(lang, "The nectar window of the nakshatra", "शुभ कार्यों के लिए उत्तम"), win: x, tone: "good" as Tone })),
  ];
  const avoid: Array<{ k: string; win: TimeWindow | null; tone: Tone; dot: string }> = [
    { k: tr(lang, "Rahu Kaal", "राहु काल"), win: w.rahuKaal, tone: "rahu", dot: "bg-rose" },
    { k: tr(lang, "Yamaganda", "यमगंड"), win: w.yamaganda, tone: "yama", dot: "bg-sun" },
    { k: tr(lang, "Gulika Kaal", "गुलिक काल"), win: w.gulikaKaal, tone: "gulika", dot: "bg-violet" },
    ...w.durmuhurta.map((x) => ({ k: tr(lang, "Durmuhurta", "दुर्मुहूर्त"), win: x, tone: "bad" as Tone, dot: "bg-rose/60" })),
    ...w.varjyam.map((x) => ({ k: tr(lang, "Varjyam", "वर्ज्यम्"), win: x, tone: "bad" as Tone, dot: "bg-rose/60" })),
  ];
  const bands = [...good, ...avoid].filter((x) => x.win).map((x) => ({ start: x.win!.start, end: x.win!.end, tone: x.tone, label: x.k }));

  return (
    <div className="mt-8 flex flex-col gap-6">
      {/* The day card */}
      <section className="instrument grid items-center gap-6 rounded-[32px] p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <div className="flex items-center gap-5">
          <div className="grid w-24 shrink-0 place-items-center rounded-[24px] bg-card-2 py-3 text-center shadow-[inset_0_0_0_1px_var(--line)]">
            <span className="text-micro font-semibold tracking-wide text-violet uppercase">{new Intl.DateTimeFormat(intl, { weekday: "short", timeZone: "UTC" }).format(day)}</span>
            <span className="text-[3rem] leading-none font-semibold tracking-tight tnum">{day.getUTCDate()}</span>
            <span className="text-caption font-medium text-ink-2">{new Intl.DateTimeFormat(intl, { month: "short", year: "numeric", timeZone: "UTC" }).format(day)}</span>
          </div>
          <div className="min-w-0">
            <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{tr(lang, "Hindu date", "हिंदू तिथि")}</p>
            <p className="mt-1 text-title-2 leading-tight">
              {adhika}
              {month(f.amantaMonth)} {hi ? tithiHi(p.tithi.index) : tithiName}
            </p>
            <p className="mt-1 text-body-sm text-ink-2">
              {tr(lang, "Vikram Samvat", "विक्रम संवत")} {f.vikramSamvat} · {tr(lang, "Shaka", "शक")} {f.shakaSamvat}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 justify-self-center">
          <MoonDisc tithi={p.tithi.index} size={104} label={tr(lang, `Moon phase: ${tithiName}`, `चंद्र कला: ${tithiName}`)} />
          <div>
            <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">
              {p.tithi.paksha === "shukla" ? tr(lang, "Waxing Moon", "शुक्ल पक्ष") : tr(lang, "Waning Moon", "कृष्ण पक्ष")} · {tr(lang, `${moonLit(p.tithi.index)}% lit`, `${moonLit(p.tithi.index)}% प्रकाशित`)}
            </p>
            <Link href={`${lp(lang)}/rashifal/${SIGN_SLUG[p.moonSign]}`} className="mt-1 flex items-center gap-2 text-body font-semibold hover:underline">
              <ZodiacIcon sign={p.moonSign} size={28} />
              {tr(lang, `Moon in ${SIGNS[p.moonSign]!.sa}`, `चंद्र ${SIGNS[p.moonSign]!.hi} में`)}
            </Link>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-2.5">
          {(
            [
              [Sunrise, tr(lang, "Sunrise", "सूर्योदय"), t(p.sunrise), "text-sun"],
              [Sunset, tr(lang, "Sunset", "सूर्यास्त"), t(p.sunset), "text-coral"],
              [MoonStar, tr(lang, "Moonrise", "चंद्रोदय"), t(p.moonrise), "text-sky"],
              [Moon, tr(lang, "Moonset", "चंद्रास्त"), t(p.moonset), "text-violet"],
            ] as const
          ).map(([Icon, k, v, cls]) => (
            <div key={k} className="rounded-[18px] bg-fill p-3">
              <dt className="flex items-center gap-1.5 text-caption font-semibold text-ink-3">
                <Icon className={`size-4 ${cls}`} aria-hidden />
                {k}
              </dt>
              <dd className="mt-0.5 text-body font-semibold tnum">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <NowStatus tz={tz} choghadiya={[...d.choghadiya.day, ...d.choghadiya.night]} rahu={w.rahuKaal} date={date} lang={lang} />

      {/* Pancha-anga */}
      <section aria-labelledby="limbs">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="limbs" className="text-title-2">
            {tr(lang, "The five limbs of the day", "पंचांग के पाँच अंग")}
          </h2>
          <p className="text-body-sm text-ink-3">{tr(lang, "Pancha-anga: what “Panchang” means", "तिथि, वार, नक्षत्र, योग और करण, इन्हीं पाँच अंगों से बना है पंचांग")}</p>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          <Limb n={1} k={tr(lang, "Tithi", "तिथि")} hint={tr(lang, "Lunar day", "चंद्र दिवस")} v={tithiName} until={ends(p.tithi.endsAt)} />
          <Limb n={2} k={tr(lang, "Vara", "वार")} hint={tr(lang, "Weekday", "सप्ताह का दिन")} v={hi ? WEEKDAY_HI[p.vara.index]! : p.vara.sa} />
          <Limb n={3} k={tr(lang, "Nakshatra", "नक्षत्र")} hint={tr(lang, "The Moon's star", "चंद्रमा जिस नक्षत्र में है")} v={`${nakshatraName(p.nakshatra.index, lang)} ${p.nakshatra.pada}`} until={ends(p.nakshatra.endsAt)} />
          <Limb n={4} k={tr(lang, "Yoga", "योग")} hint={tr(lang, "Sun and Moon together", "सूर्य और चंद्र के योग से")} v={hi ? YOGA_HI[p.yoga.index]! : p.yoga.name} until={ends(p.yoga.endsAt)} />
          <Limb n={5} k={tr(lang, "Karana", "करण")} hint={tr(lang, "Half a lunar day", "तिथि का आधा भाग")} v={hi ? karanaHi(p.karana.name) : p.karana.name} until={ends(p.karana.endsAt)} />
        </div>
      </section>

      {/* Good and bad times on one ruler */}
      <section className="surface rounded-[30px] p-5 sm:p-7" aria-labelledby="times">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="times" className="text-title-2">
            {tr(lang, "Good and bad times today", "आज के शुभ और अशुभ समय")}
          </h2>
          <p className="text-body-sm text-ink-3 tnum">
            {t(p.sunrise)} – {t(p.sunset)}
          </p>
        </div>
        {p.sunrise && p.sunset ? (
          <DayRuler start={p.sunrise} end={p.sunset} bands={bands} tz={tz} lang={lang} height="h-16" className="mt-5">
            <NowNeedle start={p.sunrise} end={p.sunset} lang={lang} />
          </DayRuler>
        ) : null}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <p className="w-fit rounded-full bg-mint/14 px-3 py-1 text-caption font-semibold text-mint">{tr(lang, "Good for starting something", "शुभ काम शुरू करने के लिए")}</p>
            <ul className="mt-2 divide-y divide-line">
              {wed ? <TimeRow dot="bg-mint/50" k={tr(lang, "Abhijit Muhurat", "अभिजित मुहूर्त")} hint={tr(lang, "Not used on Wednesdays", "बुधवार को नहीं माना जाता")} v={span(w.abhijit, tz, lang)} /> : null}
              {good.map((g) => (
                <TimeRow key={g.k + g.win?.start} dot="bg-mint" k={g.k} hint={g.hint} v={span(g.win, tz, lang)} />
              ))}
            </ul>
          </div>
          <div>
            <p className="w-fit rounded-full bg-rose/14 px-3 py-1 text-caption font-semibold text-rose">{tr(lang, "Best avoided for new work", "नया काम शुरू न करें")}</p>
            <ul className="mt-2 divide-y divide-line">
              {avoid.map((a) => (
                <TimeRow key={a.k + a.win?.start} dot={a.dot} k={a.k} v={span(a.win, tz, lang)} />
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        {/* Choghadiya at a glance */}
        <section className="surface rounded-[30px] p-5 sm:p-6" aria-labelledby="chog">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="chog" className="text-title-2">
              {tr(lang, "Choghadiya", "चौघड़िया")}
            </h2>
            <Link href={`${lp(lang)}/choghadiya/${city.slug}`} className="text-body-sm font-semibold text-violet hover:underline">
              {tr(lang, "Full Choghadiya →", "पूरा चौघड़िया →")}
            </Link>
          </div>
          {p.sunrise && p.sunset ? (
            <>
              <p className="mt-4 mb-1.5 text-caption font-semibold text-ink-3">☀ {tr(lang, "Day", "दिन")}</p>
              <DayRuler start={p.sunrise} end={p.sunset} bands={d.choghadiya.day.map((s) => ({ start: s.start, end: s.end, tone: s.quality, label: hi ? choghadiyaHi(s.name) : s.name }))} tz={tz} lang={lang} height="h-11" every={3}>
                <NowNeedle start={p.sunrise} end={p.sunset} lang={lang} />
              </DayRuler>
            </>
          ) : null}
          {p.sunset && d.nextSunrise ? (
            <>
              <p className="mt-4 mb-1.5 text-caption font-semibold text-ink-3">☾ {tr(lang, "Night", "रात")}</p>
              <DayRuler start={p.sunset} end={d.nextSunrise} bands={d.choghadiya.night.map((s) => ({ start: s.start, end: s.end, tone: s.quality, label: hi ? choghadiyaHi(s.name) : s.name }))} tz={tz} lang={lang} height="h-11" every={3}>
                <NowNeedle start={p.sunset} end={d.nextSunrise} lang={lang} />
              </DayRuler>
            </>
          ) : null}
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-caption text-ink-2">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-mint" aria-hidden />
              {tr(lang, "Good", "शुभ")}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-sky" aria-hidden />
              {tr(lang, "Travel", "यात्रा")}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-rose" aria-hidden />
              {tr(lang, "Avoid", "अशुभ")}
            </span>
          </p>
        </section>

        {/* Festivals */}
        <section className="surface rounded-[30px] p-5 sm:p-6" aria-labelledby="fest">
          <h2 id="fest" className="text-title-2">
            {tr(lang, "Festivals and vrats", "पर्व और व्रत")}
          </h2>
          {today.length ? (
            <ul className="mt-4 flex flex-col gap-2">
              {today.map((e) => (
                <li key={e.id} className="rounded-[18px] bg-sun/12 p-3.5 ring-1 ring-sun/30">
                  <span className="text-micro font-semibold tracking-wide text-sun uppercase">{tr(lang, "Today", "आज")}</span>
                  <span className="block text-body font-semibold">{hi ? e.name.hi : e.name.en}</span>
                  {hi ? null : <span className="block text-caption text-ink-2">{e.rule}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-body-sm text-ink-2">{tr(lang, "No major festival today.", "आज कोई प्रमुख पर्व या व्रत नहीं है।")}</p>
          )}
          {upcoming.length ? (
            <ul className="mt-4 flex flex-col gap-1">
              {upcoming.map((e) => {
                const dd = new Date(`${e.date}T00:00:00Z`);
                return (
                  <li key={e.id + e.date} className="flex items-center gap-3 rounded-[14px] px-1 py-1.5">
                    <span className="grid w-12 shrink-0 place-items-center rounded-[12px] bg-fill py-1 text-center">
                      <span className="text-body font-semibold leading-tight tnum">{dd.getUTCDate()}</span>
                      <span className="text-[10px] font-semibold text-ink-3 uppercase">{new Intl.DateTimeFormat(intl, { month: "short", timeZone: "UTC" }).format(dd)}</span>
                    </span>
                    <span className="min-w-0 flex-1 text-body-sm font-medium">{hi ? e.name.hi : e.name.en}</span>
                  </li>
                );
              })}
            </ul>
          ) : null}
          <Link href={`${lp(lang)}/festivals/${date.slice(0, 4)}`} className="mt-4 inline-block text-body-sm font-semibold text-violet hover:underline">
            {tr(lang, "Full festival calendar →", "पूरा त्योहार कैलेंडर →")}
          </Link>
        </section>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        {/* Almanac */}
        <section className="surface rounded-[30px] p-5 sm:p-6" aria-labelledby="alm">
          <h2 id="alm" className="text-title-2">
            {tr(lang, "Hindu calendar", "हिंदू पंचांग")}
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-2.5">
            {(
              [
                [tr(lang, "Month (Amanta)", "मास (अमांत)"), `${adhika}${month(f.amantaMonth)}`],
                [tr(lang, "Month (Purnimanta)", "मास (पूर्णिमांत)"), `${adhika}${month(f.purnimantaMonth)}`],
                [tr(lang, "Paksha", "पक्ष"), p.tithi.paksha === "shukla" ? tr(lang, "Shukla (waxing)", "शुक्ल") : tr(lang, "Krishna (waning)", "कृष्ण")],
                [tr(lang, "Ritu (season)", "ऋतु"), hi ? RITUS[f.ritu]!.hi : RITUS[f.ritu]!.en],
                [tr(lang, "Ayana", "अयन"), f.ayana === "uttarayana" ? tr(lang, "Uttarayana", "उत्तरायण") : tr(lang, "Dakshinayana", "दक्षिणायन")],
                [tr(lang, "Vikram Samvat", "विक्रम संवत"), String(f.vikramSamvat)],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="rounded-[16px] bg-fill p-3">
                <dt className="text-caption text-ink-3">{k}</dt>
                <dd className="mt-0.5 text-body font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
        <HoraTable d={d} tz={tz} lang={lang} />
      </div>
    </div>
  );
}

function HoraTable({ d, tz, lang }: { d: DayDetails; tz: string; lang: Lang }) {
  const day = d.hora.slice(0, 12);
  const night = d.hora.slice(12);
  return (
    <section className="surface rounded-[30px] p-5 sm:p-6" aria-labelledby="hora">
      <h2 id="hora" className="text-title-2">
        {tr(lang, "Hora (planetary hours)", "होरा")}
      </h2>
      <p className="mt-1 text-body-sm text-ink-2">{tr(lang, "Each hour from sunrise is ruled by a planet. Times show when each hora starts.", "सूर्योदय से हर होरा (लगभग एक घंटा) का स्वामी एक ग्रह होता है। सामने दिया समय होरा के शुरू होने का है।")}</p>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {[
          [tr(lang, "Day", "दिन"), day],
          [tr(lang, "Night", "रात"), night],
        ].map(([label, list]) => (
          <div key={label as string}>
            <p className="mb-1.5 text-caption font-semibold text-ink-3">{label as string}</p>
            <ul className="flex flex-col gap-0.5 text-body-sm">
              {(list as DayDetails["hora"]).map((h) => (
                <li key={h.start} className="flex justify-between gap-3 rounded-[10px] px-2 py-1 odd:bg-fill">
                  <span className="font-medium">{planetName(h.lord, lang)}</span>
                  <span className="text-ink-2 tnum">{formatTime(h.start, lang, tz)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
