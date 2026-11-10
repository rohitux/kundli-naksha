"use client";

import {
  type Chart,
  computeTransits,
  computeVarga,
  type DashaPeriod,
  NAKSHATRAS,
  periodProgress,
  type PlanetId,
  saturnPhases,
  VARGAS,
  type VargaId,
  type YogaResult,
} from "@naksha/engine";
import { ChevronDown, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { useCurrentDasha, useDashas, useDoshas, useYogas } from "@/lib/chart-hooks";
import { dms, formatDate, formatDuration, formatSpan, nakshatraName, ordinal, planetName, signName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { DIGNITY_LABEL, GLOSSARY, HOUSE_KB, pick, PLANET_KB } from "@/lib/kb";
import { observations } from "@/lib/observations";
import { store, useAppState } from "@/lib/store";
import type { ChartStyle } from "@/lib/types";
import { NorthChart, PlanetOrb, SkyDial, SouthChart } from "../charts/charts";
import { cx, GlassIcon, type GlassIconName, Tag, ZodiacIcon } from "../ui/primitives";
import { HouseSheet, NakshatraSheet, PlanetSheet, TermSheet } from "./detail-sheets";

export type SheetState =
  | null
  | { kind: "planet"; id: PlanetId }
  | { kind: "house"; n: number }
  | { kind: "nakshatra"; index: number; who?: string }
  | { kind: "term"; key: keyof typeof GLOSSARY };

export function Sheets({ chart, sheet, close }: { chart: Chart; sheet: SheetState; close: () => void }) {
  if (!sheet) return null;
  if (sheet.kind === "planet") return <PlanetSheet chart={chart} id={sheet.id} onClose={close} />;
  if (sheet.kind === "house") return <HouseSheet chart={chart} house={sheet.n} onClose={close} />;
  if (sheet.kind === "nakshatra") return <NakshatraSheet index={sheet.index} who={sheet.who} onClose={close} />;
  return <TermSheet termKey={sheet.key} onClose={close} />;
}

const dignityTone = (d: string | null) => (d === "exalted" || d === "own" || d === "moolatrikona" ? "mint" : d === "debilitated" ? "rose" : "neutral") as "mint" | "rose" | "neutral";

/* ---------------------------------------------------------------- */
/* Chart card                                                        */
/* ---------------------------------------------------------------- */

export function ChartView({
  chart,
  open,
  placements,
  lagnaSign,
  title,
  allowDial = true,
  highlight,
}: {
  chart: Chart;
  open: (s: SheetState) => void;
  placements?: Array<{ id: PlanetId; sign: number; longitude?: number; retrograde?: boolean }>;
  lagnaSign?: number | null;
  title?: string;
  allowDial?: boolean;
  highlight?: PlanetId | null;
}) {
  const { t, locale } = useT();
  const settings = useAppState((s) => s.settings);
  const [view, setView] = useState<ChartStyle | "dial">(settings.chartStyle);
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const pl = placements ?? chart.planets;
  const lag = lagnaSign !== undefined ? lagnaSign : (chart.lagna?.sign ?? null);
  const common = {
    lagnaSign: lag,
    fallbackSign: moon.sign,
    placements: pl,
    locale,
    mode: settings.mode,
    highlight,
    onPlanet: (id: PlanetId) => open({ kind: "planet", id }),
    onHouse: (n: number) => open({ kind: "house", n }),
    className: "w-full",
    title,
  };
  const options: Array<[ChartStyle | "dial", string]> = [
    ["north", t("kundli.north")],
    ["south", t("kundli.south")],
    ...(allowDial ? ([["dial", t("kundli.dial")]] as Array<[ChartStyle | "dial", string]>) : []),
  ];
  return (
    <div className="surface rounded-[var(--radius-xl)] p-4 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="ps-1 text-title-3">{title ?? (locale === "hi" ? "जन्म कुंडली" : "Birth chart")}</p>
        <div className="relative flex rounded-full bg-card-2 p-1" role="radiogroup" aria-label={t("kundli.chartStyle")}>
          {options.map(([v, label]) => (
            <button
              key={v}
              role="radio"
              aria-checked={view === v}
              onClick={() => {
                setView(v);
                if (v !== "dial") store.setSettings({ chartStyle: v });
              }}
              className={cx("relative isolate h-8 rounded-full px-3 text-caption font-semibold whitespace-nowrap transition-colors", view === v ? "text-on-primary" : "text-ink-2 hover:text-ink")}
            >
              {view === v ? <motion.span layoutId={`chartstyle-${title ?? "d1"}`} className="absolute inset-0 -z-10 rounded-full bg-primary" transition={{ type: "spring", duration: 0.4, bounce: 0.15 }} /> : null}
              {label}
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={view} initial={{ opacity: 0, scale: 0.97, filter: "blur(4px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }} transition={{ duration: 0.22 }}>
          {view === "north" ? <NorthChart {...common} /> : view === "south" ? <SouthChart {...common} /> : (
            <SkyDial lagnaLongitude={chart.lagna?.longitude ?? null} placements={pl} locale={locale} mode={settings.mode} highlight={highlight} onPlanet={(id) => open({ kind: "planet", id })} className="w-full" />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Big three tiles                                                   */
/* ---------------------------------------------------------------- */

export function BigThree({ chart, open }: { chart: Chart; open: (s: SheetState) => void }) {
  const { t, locale } = useT();
  const mode = useAppState((s) => s.settings.mode);
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const sun = chart.planets.find((p) => p.id === "sun")!;
  const tiles = [
    chart.lagna
      ? { label: t("kundli.lagna"), sign: chart.lagna.sign, sub: mode === "advanced" ? dms(chart.lagna.degreeInSign) : (locale === "hi" ? "स्वभाव" : "Your temperament"), onClick: () => open({ kind: "term", key: "lagna" }) }
      : null,
    { label: t("kundli.moonSign"), sign: moon.sign, sub: locale === "hi" ? `भाव ${moon.house}` : `${ordinal(moon.house, locale)} house`, onClick: () => open({ kind: "planet", id: "moon" }) },
    { label: t("kundli.sunSign"), sign: sun.sign, sub: locale === "hi" ? `भाव ${sun.house}` : `${ordinal(sun.house, locale)} house`, onClick: () => open({ kind: "planet", id: "sun" }) },
  ].filter(Boolean) as Array<{ label: string; sign: number; sub: string; onClick: () => void }>;
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {tiles.map((x, i) => (
        <motion.button
          key={x.label}
          onClick={x.onClick}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", duration: 0.6, bounce: 0.2, delay: 0.05 + i * 0.06 }}
          whileHover={{ y: -2 }}
          className="pressable surface flex flex-col items-start rounded-[24px] p-3.5 text-start hover:bg-card-2"
        >
          <ZodiacIcon sign={x.sign} size={44} />
          <span className="mt-3 text-caption font-semibold text-ink-3">{x.label}</span>
          <span className="text-title-3 leading-tight">{signName(x.sign, locale)}</span>
          <span className="mt-0.5 text-caption text-ink-2">{x.sub}</span>
        </motion.button>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Overview                                                          */
/* ---------------------------------------------------------------- */

export function OverviewPanel({ chart, open, now }: { chart: Chart; open: (s: SheetState) => void; now: Date | null }) {
  const { t, locale } = useT();
  const mode = useAppState((s) => s.settings.mode);
  const yogas = useYogas(chart);
  const doshas = useDoshas(chart)!;
  const cur = useCurrentDasha(chart, now);
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const obs = useMemo(() => observations(chart, yogas, doshas.mangal, locale), [chart, yogas, doshas.mangal, locale]);

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
      <div className="lg:sticky lg:top-6">
        <ChartView chart={chart} open={open} />
      </div>
      <div className="flex flex-col gap-5">
        <BigThree chart={chart} open={open} />

        <button onClick={() => open({ kind: "nakshatra", index: moon.nakshatra, who: t("kundli.birthNakshatra") })} className="pressable relative flex items-center gap-4 overflow-hidden rounded-[26px] bg-gradient-to-br from-violet/25 via-blue/15 to-card p-4 text-start surface">
          <GlassIcon name="nakshatra" size={56} />
          <span className="min-w-0 flex-1">
            <span className="block text-caption font-semibold text-ink-3">{t("kundli.birthNakshatra")}</span>
            <span className="block text-title-2">{nakshatraName(moon.nakshatra, locale)}</span>
            <span className="block text-body-sm text-ink-2">
              {t("common.pada")} {moon.pada}
              {mode === "advanced" ? `, ${NAKSHATRAS[moon.nakshatra]!.deity}` : ""}
            </span>
          </span>
          <ChevronRight className="size-5 text-ink-3" />
        </button>

        {chart.quality.notes.length ? (
          <div className="flex gap-3 rounded-[22px] bg-now/10 p-4 text-body-sm text-ink">
            <GlassIcon name="shield" size={28} />
            <div>
              {chart.quality.notes.map((n) => (
                <p key={n}>{n}</p>
              ))}
            </div>
          </div>
        ) : null}

        {cur && now ? (
          <section className="surface rounded-[26px] p-5">
            <div className="flex items-center gap-3">
              <GlassIcon name="dasha" size={40} />
              <h2 className="text-title-3">{t("kundli.currentDasha")}</h2>
            </div>
            <div className="mt-5 flex flex-col gap-5">
              <PeriodBar label={t("kundli.mahadasha")} period={cur.mahadasha} now={now} color="from-sun to-coral" />
              {cur.antardasha ? <PeriodBar label={t("kundli.antardasha")} period={cur.antardasha} now={now} color="from-violet to-rose" /> : null}
              {mode === "advanced" && cur.pratyantardasha ? <PeriodBar label={t("kundli.pratyantardasha")} period={cur.pratyantardasha} now={now} color="from-sky to-teal" /> : null}
            </div>
          </section>
        ) : null}

        <section>
          <h2 className="mb-3 text-title-2">{t("kundli.observations")}</h2>
          <ul className="flex flex-col gap-2.5">
            {obs.map((o, i) => (
              <ObservationRow key={o.id} delay={i * 0.05} planet={o.planet} text={o.text} why={o.why} tone={o.tone} onOpen={() => (o.planet ? open({ kind: "planet", id: o.planet }) : undefined)} />
            ))}
          </ul>
        </section>
        <MethodNote chart={chart} />
      </div>
    </div>
  );
}

function ObservationRow({ planet, text, why, tone, onOpen, delay }: { planet?: PlanetId; text: string; why: string; tone: string; onOpen: () => void; delay: number }) {
  const [open, setOpen] = useState(false);
  const { t } = useT();
  return (
    <motion.li initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ type: "spring", duration: 0.5, bounce: 0.1, delay }} className="surface rounded-[22px] p-3.5">
      <div className="flex items-center gap-3.5">
        <button onClick={onOpen} className="pressable shrink-0" aria-label="Open planet">
          {planet ? <PlanetOrb id={planet} size={44} /> : <GlassIcon name="insight" size={44} />}
        </button>
        <p className="min-w-0 flex-1 text-body font-medium">{text}</p>
        <span className={cx("size-2 shrink-0 rounded-full", tone === "strength" ? "bg-mint" : tone === "note" ? "bg-now" : "bg-sun")} aria-hidden />
      </div>
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="mt-2 ms-[58px] text-caption font-semibold text-ink-3 hover:text-ink">
        {t("common.why")}
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden ps-[58px] pt-1.5 text-body-sm text-ink-2">
            {why}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </motion.li>
  );
}

export function MethodNote({ chart }: { chart: Chart }) {
  const { t, locale } = useT();
  return (
    <div className="rounded-[20px] bg-card-2 px-4 py-3.5 text-caption text-ink-2">
      <p>
        <span className="font-semibold text-ink">{t("kundli.method")}: </span>
        {t("kundli.methodLine", {
          ayanamsha: chart.config.ayanamsha === "lahiri" ? "Lahiri" : chart.config.ayanamsha === "raman" ? "Raman" : "KP",
          node: chart.config.node === "mean" ? t("kundli.meanNode") : t("kundli.trueNode"),
        })}
        . {locale === "hi" ? "अयनांश" : "Ayanamsha"} {dms(chart.ayanamshaValue)}.
      </p>
      <p className="mt-1 text-ink-3">
        {chart.engine.name} {chart.engine.version}, {chart.engine.ephemeris}. UTC {chart.utc.replace("T", " ").slice(0, 16)}.
      </p>
    </div>
  );
}

function PeriodBar({ label, period, now, color }: { label: string; period: DashaPeriod; now: Date; color: string }) {
  const { locale } = useT();
  const pct = periodProgress(period, now);
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2.5">
          <PlanetOrb id={period.lord} size={28} />
          <span>
            <span className="block text-caption font-semibold text-ink-3">{label}</span>
            <span className="block text-body font-semibold">{planetName(period.lord, locale)}</span>
          </span>
        </span>
        <span className="text-caption font-semibold text-ink-2 tnum">{formatSpan(period.start, period.end, locale)}</span>
      </div>
      <div className="relative mt-2.5 h-2.5 overflow-hidden rounded-full bg-card-3" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct * 100)} aria-label={`${label} ${planetName(period.lord, locale)}`}>
        <motion.div className={cx("absolute inset-y-0 start-0 rounded-full bg-gradient-to-r", color)} initial={{ width: 0 }} animate={{ width: `${pct * 100}%` }} transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }} />
      </div>
      <p className="mt-1.5 text-caption text-ink-3">
        {formatDuration(Date.parse(period.end) - now.getTime(), locale)} {locale === "hi" ? "शेष" : "remaining"}
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Planets                                                           */
/* ---------------------------------------------------------------- */

export function PlanetsPanel({ chart, open }: { chart: Chart; open: (s: SheetState) => void }) {
  const { t, locale } = useT();
  const mode = useAppState((s) => s.settings.mode);
  return (
    <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {chart.planets.map((p, i) => (
        <motion.li key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", duration: 0.55, bounce: 0.15, delay: i * 0.04 }}>
          <button onClick={() => open({ kind: "planet", id: p.id })} className="pressable surface group flex w-full items-center gap-4 rounded-[26px] p-4 text-start hover:bg-card-2">
            <motion.span whileHover={{ rotate: 8, scale: 1.06 }} transition={{ type: "spring", bounce: 0.4 }} className="shrink-0">
              <PlanetOrb id={p.id} size={64} glow />
            </motion.span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2">
                <span className="text-title-3">{planetName(p.id, locale, mode)}</span>
                {p.retrograde && p.id !== "rahu" && p.id !== "ketu" ? <Tag tone="now">R</Tag> : null}
              </span>
              <span className="mt-0.5 block text-body-sm text-ink-2">
                {locale === "hi" ? `${signName(p.sign, locale)}, भाव ${p.house}` : `${signName(p.sign, locale)}, ${ordinal(p.house, locale)} house`}
                {mode === "advanced" ? `, ${dms(p.degreeInSign)}` : ""}
              </span>
              {mode === "advanced" ? (
                <span className="mt-0.5 block text-caption text-ink-3">
                  {nakshatraName(p.nakshatra, locale)} {t("common.pada")} {p.pada}
                </span>
              ) : (
                <span className="mt-0.5 line-clamp-1 block text-caption text-ink-3">{pick(PLANET_KB[p.id].signifies, locale)}</span>
              )}
            </span>
            {p.dignity ? <Tag tone={dignityTone(p.dignity)}>{pick(DIGNITY_LABEL[p.dignity]!, locale)}</Tag> : null}
          </button>
        </motion.li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------- */
/* Houses                                                            */
/* ---------------------------------------------------------------- */

export function HousesPanel({ chart, open }: { chart: Chart; open: (s: SheetState) => void }) {
  const { locale } = useT();
  return (
    <ol className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
      {chart.houses.map((h, i) => (
        <motion.li key={h.number} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", duration: 0.5, bounce: 0.2, delay: i * 0.03 }}>
          <button onClick={() => open({ kind: "house", n: h.number })} className="pressable surface flex h-full min-h-[176px] w-full flex-col rounded-[26px] p-4 text-start hover:bg-card-2">
            <span className="flex items-start justify-between">
              <span className="text-[2.1rem] leading-none font-semibold tracking-[-0.04em] text-ink-3 tnum">{h.number}</span>
              <ZodiacIcon sign={h.sign} size={34} />
            </span>
            <span className="mt-auto pt-4 text-body font-semibold leading-tight">{pick(HOUSE_KB[h.number - 1]!.name, locale)}</span>
            <span className="text-caption text-ink-2">
              {signName(h.sign, locale)}, {locale === "hi" ? "स्वामी" : "lord"} {planetName(h.lord, locale)}
            </span>
            {h.occupants.length ? (
              <span className="mt-2 flex -space-x-1.5">
                {h.occupants.map((o) => (
                  <PlanetOrb key={o} id={o} size={24} />
                ))}
              </span>
            ) : null}
          </button>
        </motion.li>
      ))}
    </ol>
  );
}

/* ---------------------------------------------------------------- */
/* Nakshatras                                                        */
/* ---------------------------------------------------------------- */

export function NakshatrasPanel({ chart, open }: { chart: Chart; open: (s: SheetState) => void }) {
  const { t, locale } = useT();
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const n = NAKSHATRAS[moon.nakshatra]!;
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="relative isolate overflow-hidden rounded-[var(--radius-xl)] p-6 surface sm:p-8">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet/30 via-blue/15 to-transparent" />
        <GlassIcon name="nakshatra" size={72} />
        <p className="mt-6 text-caption font-semibold text-ink-3">{t("kundli.birthNakshatra")}</p>
        <p className="text-display">{nakshatraName(moon.nakshatra, locale)}</p>
        <p className="mt-1 text-body text-ink-2">
          {t("common.pada")} {moon.pada}, {signName(moon.sign, locale)} {dms(moon.degreeInSign)}
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-2">
          {[
            [locale === "hi" ? "देवता" : "Deity", n.deity],
            [locale === "hi" ? "प्रतीक" : "Symbol", n.symbol],
            [locale === "hi" ? "स्वामी" : "Ruler", planetName(n.lord, locale)],
            [locale === "hi" ? "गण" : "Gana", n.gana],
            [locale === "hi" ? "योनि" : "Yoni", n.yoni],
            [locale === "hi" ? "नाड़ी" : "Nadi", n.nadi],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[18px] bg-card-2/80 px-3.5 py-3">
              <dt className="text-caption font-semibold text-ink-3">{k}</dt>
              <dd className="mt-0.5 text-body-sm font-semibold capitalize">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-body-sm text-ink-2">
          {locale === "hi"
            ? `आपकी विंशोत्तरी दशा ${planetName(n.lord, locale)} से शुरू हुई, क्योंकि ${nakshatraName(moon.nakshatra, locale)} का स्वामी ${planetName(n.lord, locale)} है।`
            : `Your Vimshottari dashas began with ${planetName(n.lord, locale)}, because ${n.sa} is ruled by ${planetName(n.lord, locale)}.`}
        </p>
      </div>
      <ul className="flex flex-col gap-2.5">
        {chart.planets.map((p) => (
          <li key={p.id}>
            <button onClick={() => open({ kind: "nakshatra", index: p.nakshatra, who: planetName(p.id, locale) })} className="pressable surface flex w-full items-center gap-3.5 rounded-[22px] p-3 pe-4 text-start hover:bg-card-2">
              <PlanetOrb id={p.id} size={40} />
              <span className="flex-1 font-semibold">{planetName(p.id, locale)}</span>
              <span className="text-body-sm text-ink-2 tnum">
                {nakshatraName(p.nakshatra, locale)}, {t("common.pada")} {p.pada}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Dashas                                                            */
/* ---------------------------------------------------------------- */

export const LORD_GRAD: Record<PlanetId, string> = {
  sun: "#ffb14a",
  moon: "#b9c4d9",
  mars: "#ff7a52",
  mercury: "#5fc9a8",
  jupiter: "#f2b46b",
  venus: "#ffd27a",
  saturn: "#9b8cff",
  rahu: "#7a5cff",
  ketu: "#7aa6c9",
};

export function DashasPanel({ chart, now }: { chart: Chart; now: Date | null }) {
  const { t, locale } = useT();
  const mode = useAppState((s) => s.settings.mode);
  const dashas = useDashas(chart)!;
  const cur = useCurrentDasha(chart, now);
  const [openMd, setOpenMd] = useState<string | null>(cur?.mahadasha.start ?? null);
  const birth = Date.parse(chart.utc);
  const span = 120 * 365.25 * 86400000;

  return (
    <div className="flex flex-col gap-6">
      <section className="surface rounded-[var(--radius-xl)] p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <GlassIcon name="dasha" size={44} />
          <div>
            <h2 className="text-title-3">{locale === "hi" ? "जीवन की दशाएँ" : "Your life in chapters"}</h2>
            <p className="text-caption text-ink-2">
              {locale === "hi"
                ? `जन्म के समय ${planetName(dashas.startingLord, locale)} महादशा के ${dashas.balanceYears.toFixed(1)} वर्ष शेष थे।`
                : `At birth, ${dashas.balanceYears.toFixed(1)} years of the ${planetName(dashas.startingLord, locale)} period remained.`}
            </p>
          </div>
        </div>
        <div className="relative mt-5 flex h-14 gap-1 overflow-hidden rounded-[18px]">
          {dashas.mahadashas.map((md, i) => {
            const s = Math.max(birth, Date.parse(md.start));
            const e = Math.min(birth + span, Date.parse(md.end));
            if (e <= s) return null;
            const width = ((e - s) / span) * 100;
            const active = cur?.mahadasha.start === md.start;
            return (
              <motion.div
                key={md.start}
                initial={{ scaleY: 0.3, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ type: "spring", duration: 0.6, bounce: 0.2, delay: i * 0.04 }}
                className={cx("relative flex items-end overflow-hidden rounded-[10px] px-1.5 pb-1.5", active && "ring-2 ring-ink")}
                style={{ width: `${width}%`, background: `color-mix(in oklab, ${LORD_GRAD[md.lord]} ${active ? 80 : 38}%, transparent)` }}
                title={`${planetName(md.lord, locale)}: ${formatSpan(md.start, md.end, locale)}`}
              >
                <span className={cx("truncate text-micro font-bold", active ? "text-[#0b0b12]" : "text-ink")}>{width > 5 ? planetName(md.lord, locale).slice(0, 3) : ""}</span>
              </motion.div>
            );
          })}
          {now ? <div className="pointer-events-none absolute inset-y-0 w-[3px] rounded-full bg-now shadow-[0_0_10px_var(--now)]" style={{ insetInlineStart: `${((now.getTime() - birth) / span) * 100}%` }} aria-hidden /> : null}
        </div>
        <div className="mt-2 flex justify-between text-caption font-semibold text-ink-3 tnum">
          <span>{formatDate(chart.utc, locale, undefined, { year: "numeric", month: undefined, day: undefined })}</span>
          <span>{locale === "hi" ? "+120 वर्ष" : "+120 years"}</span>
        </div>
      </section>

      <ol className="flex flex-col gap-2.5">
        {dashas.mahadashas.map((md) => {
          const isOpen = openMd === md.start;
          const active = cur?.mahadasha.start === md.start;
          const past = now ? Date.parse(md.end) < now.getTime() : false;
          return (
            <li key={md.start} className={cx("surface overflow-hidden rounded-[24px]", active && "ring-1 ring-now/50", past && "opacity-60")}>
              <button aria-expanded={isOpen} onClick={() => setOpenMd(isOpen ? null : md.start)} className="flex w-full items-center gap-3.5 p-3.5 pe-4 text-start">
                <PlanetOrb id={md.lord} size={44} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="text-body font-semibold">
                      {planetName(md.lord, locale, mode)} {t("kundli.mahadasha")}
                    </span>
                    {active ? <Tag tone="now">{t("common.now")}</Tag> : null}
                  </span>
                  <span className="text-caption text-ink-2 tnum">{formatSpan(md.start, md.end, locale)}</span>
                </span>
                <ChevronDown className={cx("size-5 text-ink-3 transition-transform duration-300", isOpen && "rotate-180")} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && md.children ? (
                  <motion.ol initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }} className="overflow-hidden px-3.5 pb-3.5">
                    {md.children.map((ad) => {
                      const adActive = cur?.antardasha?.start === ad.start;
                      return (
                        <li key={ad.start} className={cx("rounded-[16px] px-3 py-2.5", adActive && "bg-now/10")}>
                          <div className="flex items-center justify-between gap-3 text-body-sm">
                            <span className={cx("flex items-center gap-2 font-medium", adActive && "text-now")}>
                              <PlanetOrb id={ad.lord} size={20} />
                              {planetName(md.lord, locale)} / {planetName(ad.lord, locale)}
                            </span>
                            <span className="text-ink-2 tnum">{formatSpan(ad.start, ad.end, locale)}</span>
                          </div>
                          {mode === "advanced" && adActive && ad.children ? (
                            <ol className="mt-2 grid gap-1 ps-7 text-caption text-ink-2">
                              {ad.children.map((pd) => (
                                <li key={pd.start} className={cx("flex justify-between gap-3 tnum", cur?.pratyantardasha?.start === pd.start && "font-semibold text-now")}>
                                  <span>{planetName(pd.lord, locale)}</span>
                                  <span>
                                    {formatDate(pd.start, locale)} – {formatDate(pd.end, locale)}
                                  </span>
                                </li>
                              ))}
                            </ol>
                          ) : null}
                        </li>
                      );
                    })}
                  </motion.ol>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
      <p className="text-caption text-ink-3">{pick(GLOSSARY.dasha!.meaning, locale)}</p>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Yogas                                                             */
/* ---------------------------------------------------------------- */

const YOGA_ICON: Record<string, GlassIconName> = { lunar: "nakshatra", solar: "today", mahapurusha: "shield", raja: "insight", dhana: "yoga", other: "transit" };

function YogaCard({ y, i }: { y: YogaResult; i: number }) {
  const { t } = useT();
  return (
    <motion.li initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", duration: 0.55, bounce: 0.12, delay: i * 0.05 }} className="surface rounded-[26px] p-5">
      <div className="flex items-center gap-3.5">
        <GlassIcon name={YOGA_ICON[y.category] ?? "insight"} size={46} />
        <div className="min-w-0 flex-1">
          <h3 className="text-title-3">{y.name}</h3>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {y.planets.slice(0, 4).map((p) => (
              <PlanetOrb key={p} id={p} size={20} />
            ))}
          </div>
        </div>
        {y.cancelled ? <Tag tone="sun">{t("kundli.cancelled")}</Tag> : null}
      </div>
      <p className="mt-4 text-body-sm">
        <span className="font-semibold text-ink-3">{t("kundli.evidence")}: </span>
        {y.evidence}
      </p>
      <p className="mt-1.5 text-body-sm text-ink-2">
        <span className="font-semibold text-ink-3">{t("kundli.rule")}: </span>
        {y.rule}
      </p>
      <p className="mt-1.5 text-caption text-ink-3">{y.source}</p>
      {y.caveat ? <p className="mt-3 rounded-[16px] bg-card-2 px-3.5 py-2.5 text-body-sm text-ink-2">{y.caveat}</p> : null}
    </motion.li>
  );
}

export function YogasPanel({ chart }: { chart: Chart }) {
  const { t } = useT();
  const mode = useAppState((s) => s.settings.mode);
  const yogas = useYogas(chart);
  const present = yogas.filter((y) => y.present);
  const absent = yogas.filter((y) => !y.present);
  return (
    <div className="flex flex-col gap-8">
      <section>
        <h2 className="mb-3 text-title-2">{t("kundli.present")}</h2>
        <ul className="grid gap-3 lg:grid-cols-2">{present.map((y, i) => <YogaCard key={y.id} y={y} i={i} />)}</ul>
        {!chart.lagna ? <p className="mt-4 text-body-sm text-now">{t("kundli.noLagna")}</p> : null}
      </section>
      <section>
        <h2 className="mb-3 text-title-2">{t("kundli.notPresent")}</h2>
        {mode === "advanced" ? (
          <ul className="grid gap-3 lg:grid-cols-2">{absent.map((y, i) => <YogaCard key={y.id} y={y} i={i} />)}</ul>
        ) : (
          <div className="flex flex-wrap gap-2">
            {absent.map((y) => (
              <Tag key={y.id}>{y.name}</Tag>
            ))}
          </div>
        )}
        <p className="mt-5 text-caption text-ink-3">{t("common.traditionalNote")}</p>
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Doshas                                                            */
/* ---------------------------------------------------------------- */

export function DoshasPanel({ chart, now }: { chart: Chart; now: Date | null }) {
  const { t, locale } = useT();
  const doshas = useDoshas(chart)!;
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const phases = useMemo(() => {
    const birth = new Date(chart.utc);
    return saturnPhases(moon.sign, birth, new Date(birth.getTime() + 95 * 365.25 * 86400000), chart.config.ayanamsha);
  }, [chart, moon.sign]);
  const sadeSati = phases.filter((p) => p.kind === "sade-sati");
  const activeNow = now ? phases.find((p) => p.start <= now.toISOString() && now.toISOString() < p.end) : null;
  const m = doshas.mangal;
  const refLabel = { lagna: t("kundli.lagna"), moon: locale === "hi" ? "चंद्रमा" : "Moon", venus: locale === "hi" ? "शुक्र" : "Venus" };

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <section className="surface rounded-[var(--radius-xl)] p-5 sm:p-6">
          <div className="flex items-center gap-3.5">
            <PlanetOrb id="mars" size={56} glow />
            <div>
              <h2 className="text-title-2">{locale === "hi" ? "मंगल दोष" : "Mangal dosha"}</h2>
              <p className="text-body-sm text-ink-2">{locale === "hi" ? `भाव ${m.houses.join(", ")}` : `Houses ${m.houses.join(", ")}, from three points`}</p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            {m.checks.map((c) => (
              <div key={c.from} className={cx("rounded-[18px] px-3 py-3", c.present ? "bg-now/12" : "bg-card-2")}>
                <p className="text-caption font-semibold text-ink-3">{locale === "hi" ? `${refLabel[c.from]} से` : `From ${refLabel[c.from]}`}</p>
                <p className="mt-1 text-title-3 tnum">{locale === "hi" ? `भाव ${c.house}` : `House ${c.house}`}</p>
                <p className={cx("text-caption font-semibold", c.present ? "text-now" : "text-ink-3")}>{c.present ? (locale === "hi" ? "गिना जाता है" : "Counts") : locale === "hi" ? "नहीं" : "No"}</p>
              </div>
            ))}
          </div>
          {m.cancellations.length ? (
            <div className="mt-4 rounded-[18px] bg-mint/10 p-3.5 text-body-sm">
              <p className="font-semibold text-mint">{t("match.exceptions")}</p>
              <ul className="mt-1 list-disc ps-5 text-ink-2">
                {m.cancellations.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <p className="mt-4 text-body-sm text-ink-2">
            {locale === "hi"
              ? "मंगल दोष मुख्यतः विवाह मिलान में देखा जाता है। इसके नियम परंपराओं में भिन्न हैं, और बड़ी संख्या में कुंडलियों में यह स्थिति बनती है।"
              : "Mangal dosha is mainly considered in marriage matching. Rules differ between traditions, and a large share of all charts meet the basic condition."}
          </p>
        </section>

        <section className="surface rounded-[var(--radius-xl)] p-5 sm:p-6">
          <div className="flex items-center gap-3.5">
            <PlanetOrb id="rahu" size={56} glow />
            <div>
              <h2 className="text-title-2">{locale === "hi" ? "काल सर्प" : "Kaal Sarp"}</h2>
              <p className="text-body-sm text-ink-2">{doshas.kaalSarp.present ? (locale === "hi" ? "स्थिति बनती है" : "Configuration present") : locale === "hi" ? "स्थिति नहीं बनती" : "Not present"}</p>
            </div>
          </div>
          <p className="mt-4 text-body-sm text-ink-2">
            {locale === "hi"
              ? "यह अवधारणा बृहत् पराशर होरा शास्त्र जैसे शास्त्रीय ग्रंथों में वर्णित नहीं है; यह बाद में लोकप्रिय हुई।"
              : "All seven planets on one side of the Rahu–Ketu axis. This idea isn't described in classical texts such as Brihat Parashara Hora Shastra; it became popular later."}
          </p>
        </section>
      </div>

      <section className="surface rounded-[var(--radius-xl)] p-5 sm:p-6">
        <div className="flex items-center gap-3.5">
          <PlanetOrb id="saturn" size={64} glow />
          <div>
            <h2 className="text-title-2">{locale === "hi" ? "साढ़ेसाती" : "Sade Sati"}</h2>
            <p className={cx("text-body-sm font-semibold", activeNow?.kind === "sade-sati" ? "text-now" : "text-ink-2")}>{activeNow?.kind === "sade-sati" ? t("today.sadeSatiActive") : t("today.sadeSatiNone")}</p>
          </div>
        </div>
        <p className="mt-4 text-body-sm text-ink-2">{pick(GLOSSARY.sadeSati!.meaning, locale)}</p>
        <ol className="mt-5 flex flex-col gap-2.5">
          {sadeSati.map((s) => {
            const isNow = activeNow === s;
            return (
              <li key={s.start} className={cx("rounded-[20px] p-3.5", isNow ? "bg-now/10 ring-1 ring-now/40" : "bg-card-2")}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className={cx("font-semibold", isNow && "text-now")}>{locale === "hi" ? "साढ़ेसाती" : "Sade Sati"}</span>
                  <span className="text-body-sm text-ink-2 tnum">{formatSpan(s.start, s.end, locale)}</span>
                </div>
                <div className="mt-2 flex gap-1">
                  {s.phases?.map((ph) => {
                    const w = (Date.parse(ph.end) - Date.parse(ph.start)) / (Date.parse(s.end) - Date.parse(s.start));
                    return <span key={ph.start} className={cx("h-1.5 rounded-full", ph.house === 12 ? "bg-sky" : ph.house === 1 ? "bg-violet" : "bg-rose")} style={{ width: `${w * 100}%` }} title={String(ph.house)} />;
                  })}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Divisional charts                                                 */
/* ---------------------------------------------------------------- */

export function VargasPanel({ chart, open }: { chart: Chart; open: (s: SheetState) => void }) {
  const { t, locale } = useT();
  const mode = useAppState((s) => s.settings.mode);
  const [d, setD] = useState<VargaId>(9);
  const list = mode === "advanced" ? VARGAS : VARGAS.filter((v) => [1, 2, 3, 4, 7, 9, 10, 12].includes(v.id));
  const v = useMemo(() => computeVarga(chart, d), [chart, d]);
  const placements = v.placements.map((p) => ({ id: p.id, sign: p.sign, retrograde: chart.planets.find((x) => x.id === p.id)!.retrograde }));
  return (
    <div className="flex flex-col gap-5">
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5" role="radiogroup" aria-label={t("kundli.varga")}>
        {list.map((x) => (
          <button key={x.id} role="radio" aria-checked={d === x.id} onClick={() => setD(x.id)} className={cx("pressable relative isolate h-10 shrink-0 rounded-full px-4 text-body-sm font-semibold tnum", d === x.id ? "text-on-primary" : "bg-card-2 text-ink-2 hover:text-ink")}>
            {d === x.id ? <motion.span layoutId="varga-pill" className="absolute inset-0 -z-10 rounded-full bg-primary" transition={{ type: "spring", duration: 0.4, bounce: 0.2 }} /> : null}
            {x.code}
          </button>
        ))}
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <ChartView chart={chart} open={open} placements={placements} lagnaSign={v.lagnaSign} title={`${v.code} ${v.sa}`} allowDial={false} />
        <div className="flex flex-col gap-4">
          <div className="surface rounded-[26px] p-5">
            <p className="text-caption font-semibold text-ink-3">{v.code}</p>
            <h2 className="text-title-1">{v.sa}</h2>
            <p className="mt-2 text-body text-ink-2">{v.theme}</p>
            {chart.lagna ? (
              <p className={cx("mt-4 rounded-[16px] px-3.5 py-2.5 text-body-sm", v.minutesPerDivision <= 15 ? "bg-now/10 text-ink" : "bg-card-2 text-ink-2")}>{t("kundli.timeSensitive", { minutes: v.minutesPerDivision })}</p>
            ) : (
              <p className="mt-4 rounded-[16px] bg-card-2 px-3.5 py-2.5 text-body-sm text-ink-2">{t("kundli.noLagna")}</p>
            )}
          </div>
          <ul className="grid grid-cols-3 gap-2">
            {v.placements.map((p) => (
              <li key={p.id} className="surface flex flex-col items-center gap-1 rounded-[20px] px-2 py-3 text-center">
                <PlanetOrb id={p.id} size={32} />
                <span className="text-caption font-semibold">{planetName(p.id, locale)}</span>
                <span className="text-caption text-ink-2">{signName(p.sign, locale)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Transits                                                          */
/* ---------------------------------------------------------------- */

export function TransitsPanel({ chart, now, open }: { chart: Chart; now: Date | null; open: (s: SheetState) => void }) {
  const { locale } = useT();
  const mode = useAppState((s) => s.settings.mode);
  const transits = useMemo(() => (now ? computeTransits(chart, now) : null), [chart, now]);
  if (!transits) return null;
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="surface rounded-[var(--radius-xl)] p-4 sm:p-6">
        <p className="mb-2 ps-1 text-title-3">{locale === "hi" ? "आज का आकाश, आपके लग्न के साथ" : "Today's sky, set to your Lagna"}</p>
        <SkyDial lagnaLongitude={chart.lagna?.longitude ?? null} placements={transits.map((p) => ({ id: p.id, sign: p.sign, longitude: p.longitude, retrograde: p.retrograde }))} locale={locale} mode={mode} onPlanet={(id) => open({ kind: "planet", id })} className="w-full" />
      </div>
      <ul className="flex flex-col gap-2.5">
        {transits.map((p, i) => (
          <motion.li key={p.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", duration: 0.5, bounce: 0.1, delay: i * 0.04 }} className="surface flex items-center gap-3.5 rounded-[22px] p-3 pe-4">
            <PlanetOrb id={p.id} size={44} />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">
                {planetName(p.id, locale)}
                {p.retrograde && p.id !== "rahu" && p.id !== "ketu" ? <span className="ms-1.5 text-caption font-bold text-now">R</span> : null}
              </span>
              <span className="block text-body-sm text-ink-2">
                {signName(p.sign, locale)} {mode === "advanced" ? dms(p.degreeInSign) : ""}
                {p.houseFromLagna ? (locale === "hi" ? `, भाव ${p.houseFromLagna}` : `, ${ordinal(p.houseFromLagna, locale)} house`) : ""}
              </span>
            </span>
            <span className="text-end text-caption text-ink-3 tnum">{p.nextIngress ? `→ ${signName(p.nextIngress.sign, locale)}\n${formatDate(p.nextIngress.at, locale)}` : ""}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
