"use client";

import {
  ashtakavarga, type Chart, computeTransits, jaimini, KARAKA_INFO, SEVEN, type SevenPlanet, upagrahas, varshaphal, YOGINIS, yoginiDasha,
} from "@naksha/engine";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { dms, formatDate, formatSpan, nakshatraName, ordinal, planetName, signName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { NorthChart, PlanetOrb } from "../charts/charts";
import { cx, GlassIcon, Tag, ZodiacIcon } from "../ui/primitives";

const L = (locale: Locale, en: string, hi: string) => (locale === "hi" ? hi : en);
const within = (s: string, e: string, now: number) => Date.parse(s) <= now && now < Date.parse(e);
const houseLabel = (n: number, locale: Locale) => (locale === "hi" ? `भाव ${n}` : `${ordinal(n, locale)} house`);
const refSign = (chart: Chart) => chart.lagna?.sign ?? chart.planets.find((p) => p.id === "moon")!.sign;

function Card({ title, icon, children, note }: { title: string; icon?: Parameters<typeof GlassIcon>[0]["name"]; children: React.ReactNode; note?: React.ReactNode }) {
  return (
    <section className="surface rounded-[var(--radius-xl)] p-5 sm:p-6">
      <div className="flex items-center gap-3">
        {icon ? <GlassIcon name={icon} size={40} /> : null}
        <h2 className="text-title-3">{title}</h2>
      </div>
      {note ? <p className="mt-1.5 text-caption text-ink-2">{note}</p> : null}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function AshtakavargaPanel({ chart, now }: { chart: Chart; now: Date | null }) {
  const { locale } = useT();
  const av = useMemo(() => ashtakavarga(chart), [chart]);
  const [pick, setPick] = useState<SevenPlanet | "sav">("sav");
  const ref = refSign(chart);
  const row = pick === "sav" ? av.sav : av.bav[pick];
  const tone = (v: number) => (pick === "sav" ? (v >= 30 ? "var(--mint)" : v >= 25 ? "var(--sky)" : "var(--rose)") : v >= 5 ? "var(--mint)" : v >= 4 ? "var(--sky)" : "var(--rose)");
  const transits = useMemo(() => (now ? computeTransits(chart, now).filter((p) => ["saturn", "jupiter", "mars", "sun"].includes(p.id)) : []), [chart, now]);
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <Card
        title={L(locale, "Strength of each house", "हर भाव की शक्ति")}
        icon="yoga"
        note={
          pick === "sav"
            ? L(locale, "Sarvashtakavarga: bindus each house receives from the seven planets and the Lagna (total 337). 28 is average; above 30 is strong.", "सर्वाष्टकवर्ग: सातों ग्रहों और लग्न से हर भाव को मिले बिंदु (कुल 337)। 28 औसत; 30 से ऊपर प्रबल।")
            : L(locale, `${planetName(pick, locale)}'s own Ashtakavarga: 4 is average; its transits through signs with 5 or more tend to go well.`, `${planetName(pick, locale)} का भिन्नाष्टकवर्ग: 4 औसत; 5 या अधिक बिंदु वाली राशि में गोचर शुभ।`)
        }
      >
        <div className="flex flex-wrap gap-1.5">
          {(["sav", ...SEVEN] as const).map((p) => (
            <button key={p} onClick={() => setPick(p)} className={cx("h-8 rounded-full px-3 text-caption font-semibold transition-colors", p === pick ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2 hover:text-ink")}>
              {p === "sav" ? L(locale, "All (SAV)", "सर्व") : planetName(p, locale)}
            </button>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {Array.from({ length: 12 }, (_, i) => {
            const sign = (ref + i) % 12;
            const v = row[sign]!;
            return (
              <div key={i} className="flex flex-col items-center rounded-[18px] py-3" style={{ background: `color-mix(in oklab, ${tone(v)} 15%, transparent)` }}>
                <span className="text-micro text-ink-3">{houseLabel(i + 1, locale)}</span>
                <span className="text-title-2 tnum" style={{ color: tone(v) }}>
                  {v}
                </span>
                <span className="text-micro text-ink-2">{signName(sign, locale)}</span>
              </div>
            );
          })}
        </div>
        {av.approximate ? <p className="mt-3 text-micro text-ink-3">{L(locale, "Birth time unknown: houses are counted from the Moon.", "जन्म समय अज्ञात: भाव चंद्र से गिने गए हैं।")}</p> : null}
      </Card>
      <Card title={L(locale, "Transits through your bindus now", "अभी गोचर और आपके बिंदु")} icon="transit">
        <ul className="flex flex-col gap-3">
          {transits.map((p) => {
            const v = av.bav[p.id as SevenPlanet][p.sign]!;
            const col = v >= 5 ? "var(--mint)" : v >= 4 ? "var(--sky)" : "var(--rose)";
            return (
              <li key={p.id} className="flex items-center gap-3">
                <PlanetOrb id={p.id} size={36} />
                <span className="min-w-0 flex-1">
                  <span className="block text-body-sm font-semibold">
                    {planetName(p.id, locale)} {L(locale, "in", "")} {signName(p.sign, locale)}
                  </span>
                  <span className="block text-caption text-ink-2">{v >= 5 ? L(locale, "Supportive transit", "सहायक गोचर") : v >= 4 ? L(locale, "Average transit", "सामान्य गोचर") : L(locale, "Testing transit; go steady", "परीक्षा का गोचर")}</span>
                </span>
                <span className="rounded-full px-2.5 py-1 text-caption font-bold tnum" style={{ color: col, background: `color-mix(in oklab, ${col} 16%, transparent)` }}>
                  {v} / 8
                </span>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}

export function JaiminiPanel({ chart }: { chart: Chart }) {
  const { locale } = useT();
  const [scheme, setScheme] = useState<7 | 8>(7);
  const j = useMemo(() => jaimini(chart, scheme), [chart, scheme]);
  const u = useMemo(() => upagrahas(chart), [chart]);
  const ref = refSign(chart);
  const pos = (sign: number) => `${signName(sign, locale)} · ${houseLabel(((sign - ref + 12) % 12) + 1, locale)}`;
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card title={L(locale, "Chara karakas", "चर कारक")} icon="nakshatra">
        <button onClick={() => setScheme((s) => (s === 7 ? 8 : 7))} className="mb-3 h-8 rounded-full bg-fill-2 px-3 text-caption font-semibold">
          {scheme === 7 ? L(locale, "7 karakas · switch to 8", "7 कारक · 8 देखें") : L(locale, "8 karakas (with Rahu) · switch to 7", "8 कारक · 7 देखें")}
        </button>
        <ul className="flex flex-col gap-3">
          {j.karakas.map((k) => (
            <li key={k.code} className="flex items-center gap-3">
              <PlanetOrb id={k.planet} size={36} />
              <span className="min-w-0 flex-1">
                <span className="block text-body-sm font-semibold">
                  {locale === "hi" ? KARAKA_INFO[k.code].hi : KARAKA_INFO[k.code].name} · {planetName(k.planet, locale)}
                </span>
                <span className="block text-caption text-ink-2">{KARAKA_INFO[k.code].signifies}</span>
              </span>
              <span className="text-caption text-ink-3 tnum">{dms(k.degree)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center gap-3 rounded-[18px] bg-fill p-3">
          <ZodiacIcon sign={j.karakamsha} size={40} />
          <p className="text-caption text-ink-2">
            <span className="block text-body-sm font-semibold text-ink">
              {L(locale, "Karakamsha", "कारकांश")}: {signName(j.karakamsha, locale)}
            </span>
            {L(locale, "The Atmakaraka's navamsa sign: the soul's deeper calling in Jaimini astrology.", "आत्मकारक की नवांश राशि: आत्मा की गहरी पुकार।")}
          </p>
        </div>
      </Card>
      <div className="flex flex-col gap-5">
        <Card title={L(locale, "Arudha padas", "आरूढ़ पद")} icon="insight" note={L(locale, "How each area of life appears to the world. The Arudha Lagna is your image; the Upapada describes marriage.", "जीवन का हर क्षेत्र दुनिया को कैसा दिखता है।")}>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-body-sm">
            {j.arudhas.map((a, h) => (
              <div key={h} className="contents">
                <dt className="text-ink-2">{h === 0 ? L(locale, "Arudha Lagna (A1)", "आरूढ़ लग्न (A1)") : h === 11 ? L(locale, "Upapada (A12)", "उपपद (A12)") : `A${h + 1}`}</dt>
                <dd className="text-end font-semibold">{pos(a)}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <Card title={L(locale, "Special points", "विशेष बिंदु")} icon="shield">
          <dl className="flex flex-col gap-3 text-body-sm">
            {(
              [
                [L(locale, "Gulika", "गुलिक"), u.gulika, L(locale, "Ascendant at the start of Saturn's portion of the day or night", "शनि भाग के आरंभ का लग्न")],
                [L(locale, "Mandi", "मांदी"), u.mandi, L(locale, "Ascendant at the middle of Saturn's portion", "शनि भाग के मध्य का लग्न")],
                [L(locale, "Bhrigu Bindu", "भृगु बिंदु"), u.bhriguBindu, L(locale, "Midpoint of Rahu and the Moon", "राहु और चंद्र का मध्य")],
              ] as const
            ).map(([name, p, note]) => (
              <div key={name}>
                <div className="flex justify-between gap-3">
                  <dt className="font-semibold">{name}</dt>
                  <dd className="text-ink-2">{p ? `${signName(p.sign, locale)} ${dms(p.degreeInSign)} · ${nakshatraName(p.nakshatra, locale)}` : L(locale, "Needs birth time", "जन्म समय चाहिए")}</dd>
                </div>
                <p className="text-micro text-ink-3">{note}</p>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </div>
  );
}

export function YoginiPanel({ chart, now }: { chart: Chart; now: Date | null }) {
  const { locale } = useT();
  const y = useMemo(() => yoginiDasha(chart.planets.find((p) => p.id === "moon")!.longitude, new Date(chart.utc), chart.config.dashaYearDays), [chart]);
  const t = now?.getTime() ?? 0;
  const current = y.periods.find((p) => within(p.start, p.end, t));
  const [open, setOpen] = useState<string | null>(current?.start ?? null);
  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-caption text-ink-2">{L(locale, "Yogini dasha runs in 36-year cycles of eight Yoginis. Read it alongside Vimshottari to confirm timing.", "योगिनी दशा आठ योगिनियों का 36 वर्ष का चक्र है।")}</p>
      {y.periods.map((p) => {
        const active = within(p.start, p.end, t);
        const info = YOGINIS.find((x) => x.name === p.yogini)!;
        const isOpen = open === p.start;
        return (
          <div key={p.start} className={cx("surface overflow-hidden rounded-[24px]", active && "ring-1 ring-now/50")}>
            <button onClick={() => setOpen(isOpen ? null : p.start)} aria-expanded={isOpen} className="flex w-full items-center gap-3.5 p-3.5 pe-4 text-start">
              <PlanetOrb id={p.lord} size={40} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-body font-semibold">
                  {locale === "hi" ? info.hi : p.yogini}
                  <span className="text-caption font-normal text-ink-3">
                    {planetName(p.lord, locale)} · {info.years} {L(locale, info.years === 1 ? "year" : "years", "वर्ष")}
                  </span>
                  {active ? <Tag tone="now">{L(locale, "Now", "अभी")}</Tag> : null}
                </span>
                <span className="text-caption text-ink-2 tnum">{formatSpan(p.start, p.end, locale)}</span>
              </span>
              <ChevronDown className={cx("size-5 text-ink-3 transition-transform", isOpen && "rotate-180")} />
            </button>
            {isOpen && p.children ? (
              <ul className="grid gap-1.5 px-3.5 pb-3.5 sm:grid-cols-2">
                {p.children.map((ch) => (
                  <li key={ch.start} className={cx("flex items-center gap-2.5 rounded-[14px] p-2", within(ch.start, ch.end, t) ? "bg-fill-2 font-semibold" : "bg-fill")}>
                    <PlanetOrb id={ch.lord} size={22} />
                    <span className="flex-1 text-body-sm">{locale === "hi" ? YOGINIS.find((x) => x.name === ch.yogini)!.hi : ch.yogini}</span>
                    <span className="text-caption text-ink-3 tnum">{formatDate(ch.start, locale, undefined, { day: undefined })}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export function VarshaphalPanel({ chart, now }: { chart: Chart; now: Date | null }) {
  const { locale } = useT();
  const birthYear = Number(chart.birth.date.slice(0, 4));
  const current = useMemo(() => {
    const n = now ?? new Date();
    const y = n.getUTCFullYear();
    return Date.parse(varshaphal(chart, y).returnUtc) <= n.getTime() ? y : y - 1;
  }, [chart, now]);
  const [year, setYear] = useState<number | null>(null);
  const yr = Math.max(birthYear, year ?? current);
  const v = useMemo(() => varshaphal(chart, yr), [chart, yr]);
  const yl = v.chart.lagna?.sign ?? v.chart.planets.find((p) => p.id === "moon")!.sign;
  const t = now?.getTime() ?? 0;
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <Card title={L(locale, "Annual chart (Varshaphal)", "वर्षफल कुंडली")} icon="kundli">
        <div className="flex items-center justify-between">
          <button aria-label={L(locale, "Previous year", "पिछला वर्ष")} onClick={() => setYear(Math.max(birthYear, yr - 1))} className="grid size-9 place-items-center rounded-full bg-fill-2">
            <ChevronLeft className="size-4" />
          </button>
          <div className="text-center">
            <p className="text-title-3 tnum">
              {yr}–{String(yr + 1).slice(2)}
            </p>
            <p className="text-caption text-ink-3">{L(locale, `Year ${v.age + 1} of life`, `जीवन का ${v.age + 1}वाँ वर्ष`)}</p>
          </div>
          <button aria-label={L(locale, "Next year", "अगला वर्ष")} onClick={() => setYear(yr + 1)} className="grid size-9 place-items-center rounded-full bg-fill-2">
            <ChevronRight className="size-4" />
          </button>
        </div>
        <NorthChart className="mx-auto mt-4 w-full max-w-[420px]" lagnaSign={v.chart.lagna?.sign ?? null} fallbackSign={yl} placements={v.chart.planets.map((p) => ({ id: p.id, sign: p.sign, longitude: p.longitude, retrograde: p.retrograde }))} locale={locale} mode="simple" />
        <dl className="mt-4 grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-body-sm">
          <dt className="text-ink-2">{L(locale, "Solar return", "सौर प्रत्यावर्तन")}</dt>
          <dd className="text-end font-semibold">{formatDate(v.returnUtc, locale, chart.birth.timeZone, { hour: "numeric", minute: "2-digit" })}</dd>
          <dt className="text-ink-2">{L(locale, "Year Lagna", "वर्ष लग्न")}</dt>
          <dd className="text-end font-semibold">
            {signName(yl, locale)} · {planetName(v.yearLagnaLord, locale)}
          </dd>
          <dt className="text-ink-2">{L(locale, "Muntha", "मुंथा")}</dt>
          <dd className="text-end font-semibold">
            {signName(v.muntha.sign, locale)} · {houseLabel(v.muntha.house, locale)} · {planetName(v.muntha.lord, locale)}
          </dd>
        </dl>
        <p className="mt-3 text-micro text-ink-3">
          {[6, 8, 12].includes(v.muntha.house)
            ? L(locale, "Muntha in the 6th, 8th or 12th is traditionally a year to go carefully with health and spending.", "मुंथा 6, 8 या 12वें भाव में: सावधानी का वर्ष।")
            : [1, 9, 10, 11].includes(v.muntha.house)
              ? L(locale, "Muntha in the 1st, 9th, 10th or 11th is traditionally a progressive year.", "मुंथा 1, 9, 10 या 11वें भाव में: प्रगति का वर्ष।")
              : L(locale, "Muntha shows the year's focus; read it with the year Lagna lord.", "मुंथा वर्ष का केंद्र दिखाता है।")}
        </p>
      </Card>
      <Card title={L(locale, "Mudda dasha for the year", "वर्ष की मुद्दा दशा")} icon="dasha" note={L(locale, "Vimshottari compressed into 360 days from the solar return.", "सौर प्रत्यावर्तन से 360 दिनों में संक्षिप्त विंशोत्तरी।")}>
        <ul className="flex flex-col gap-1.5">
          {v.mudda.map((m) => {
            const on = within(m.start, m.end, t);
            return (
              <li key={m.start} className={cx("flex items-center gap-3 rounded-[14px] p-2", on && "bg-fill-2")}>
                <PlanetOrb id={m.lord} size={28} />
                <span className={cx("flex-1 text-body-sm", on && "font-semibold")}>{planetName(m.lord, locale)}</span>
                <span className="text-caption text-ink-2 tnum">
                  {formatDate(m.start, locale, chart.birth.timeZone, { year: undefined })} – {formatDate(m.end, locale, chart.birth.timeZone, { year: undefined })}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-micro text-ink-3">{L(locale, "Cast for the birthplace in the sidereal (Lahiri) zodiac.", "जन्म स्थान के लिए, निरयण (लाहिड़ी) राशिचक्र में।")}</p>
      </Card>
    </div>
  );
}
