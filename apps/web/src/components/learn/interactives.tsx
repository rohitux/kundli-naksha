"use client";

import { type Chart, computePanchang, DASHA_ORDER, DASHA_YEARS, type PlanetId, PLANETS, SIGNS } from "@naksha/engine";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { localDateString, nakshatraName, planetName, signName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { HOUSE_KB, pick, PLANET_KB, SIGN_KB } from "@/lib/kb";
import type { Interactive } from "@/lib/lessons";
import { useNow } from "@/lib/use-now";
import { NorthChart, PlanetOrb, SkyDial } from "../charts/charts";
import { LORD_GRAD } from "../kundli/panels";
import { cx, GlassIcon, type GlassIconName, ZodiacIcon } from "../ui/primitives";

const ELEMENT_COLOR: Record<string, string> = { fire: "var(--coral)", earth: "var(--mint)", air: "var(--sky)", water: "var(--blue)" };

function Hint({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 flex items-center gap-2 text-caption font-semibold text-ink-3">{children}</p>;
}

function RashiGrid({ chart }: { chart: Chart | null }) {
  const { locale } = useT();
  const [picked, setSel] = useState<number | null>(null);
  const sel = picked ?? chart?.lagna?.sign ?? 0;
  const moon = chart?.planets.find((p) => p.id === "moon")?.sign;
  const sun = chart?.planets.find((p) => p.id === "sun")?.sign;
  const s = SIGNS[sel]!;
  return (
    <div>
      <Hint>{locale === "hi" ? "किसी राशि पर टैप करें" : "Tap a sign to explore it"}</Hint>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {SIGNS.map((x, i) => {
          const marks = [chart?.lagna?.sign === x.index ? (locale === "hi" ? "लग्न" : "Lagna") : null, moon === x.index ? (locale === "hi" ? "चंद्र" : "Moon") : null, sun === x.index ? (locale === "hi" ? "सूर्य" : "Sun") : null].filter(Boolean);
          const on = sel === x.index;
          return (
            <motion.button
              key={x.index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.025, type: "spring", bounce: 0.3 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSel(x.index)}
              aria-pressed={on}
              className={cx("relative isolate flex flex-col items-center gap-1 rounded-[20px] px-2 pt-3 pb-2.5 text-center transition-colors", on ? "text-ink" : "bg-card-2 text-ink hover:bg-card-3")}
            >
              {on ? <motion.span layoutId="rashi-sel" className="absolute inset-0 -z-10 rounded-[20px] bg-card-3 shadow-[inset_0_0_0_1.5px_var(--violet)]" transition={{ type: "spring", duration: 0.4, bounce: 0.2 }} /> : null}
              <ZodiacIcon sign={x.index} size={44} />
              <span className="text-body-sm font-semibold leading-tight">{locale === "hi" ? x.hi : x.en}</span>
              {marks.length ? <span className="rounded-full bg-violet px-2 text-[10px] font-semibold text-white">{marks.join(" · ")}</span> : <span className="text-[10px] text-ink-3">{x.sa}</span>}
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={sel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="mt-3 flex gap-4 rounded-[24px] bg-card-2 p-4">
          <ZodiacIcon sign={sel} size={64} />
          <div className="min-w-0">
            <p className="text-title-3">{signName(sel, locale, "advanced")}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5 text-caption font-semibold">
              <span className="rounded-full bg-card px-2.5 py-1">
                {locale === "hi" ? "स्वामी" : "Ruler"}: {planetName(s.lord, locale)}
              </span>
              <span className="rounded-full px-2.5 py-1 text-white" style={{ background: ELEMENT_COLOR[s.element] ?? "var(--violet)" }}>
                {s.element}
              </span>
              <span className="rounded-full bg-card px-2.5 py-1">{s.modality}</span>
            </div>
            <p className="mt-2 text-body-sm text-ink-2">{pick(SIGN_KB[sel]!, locale)}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function HousesInteractive({ chart }: { chart: Chart | null }) {
  const { locale } = useT();
  const [house, setHouse] = useState(1);
  const lagna = chart?.lagna?.sign ?? 0;
  return (
    <div className="grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="rounded-[24px] bg-card-2 p-3">
        <NorthChart lagnaSign={lagna} fallbackSign={lagna} placements={chart?.planets ?? []} locale={locale} mode="simple" onHouse={(n) => setHouse(n)} className="w-full" />
      </div>
      <div>
        <Hint>{locale === "hi" ? "चार्ट में किसी भाव पर टैप करें" : "Tap any house in the chart"}</Hint>
        <AnimatePresence mode="wait">
          <motion.div key={house} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }}>
            <p className="bg-gradient-to-br from-violet to-sky bg-clip-text text-[4rem] leading-none font-semibold tracking-tight text-transparent tnum">{house}</p>
            <p className="mt-1 text-title-3">{pick(HOUSE_KB[house - 1]!.name, locale)}</p>
            <p className="mt-2 text-body text-ink-2">{pick(HOUSE_KB[house - 1]!.simple, locale)}</p>
            {chart ? (
              <div className="mt-3 flex items-center gap-2.5 rounded-[18px] bg-card-2 p-2.5">
                <ZodiacIcon sign={chart.houses[house - 1]!.sign} size={34} />
                <span className="text-body-sm">
                  <span className="text-ink-3">{locale === "hi" ? "आपकी कुंडली में: " : "In your chart: "}</span>
                  <span className="font-semibold">{signName(chart.houses[house - 1]!.sign, locale)}</span>
                </span>
                <span className="ms-auto flex -space-x-1.5">
                  {chart.houses[house - 1]!.occupants.map((o) => (
                    <PlanetOrb key={o} id={o} size={26} />
                  ))}
                </span>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function GrahaList({ chart }: { chart: Chart | null }) {
  const { locale } = useT();
  return (
    <ul className="grid gap-2 sm:grid-cols-3">
      {PLANETS.map((id, i) => {
        const p = chart?.planets.find((x) => x.id === id);
        return (
          <motion.li key={id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="flex gap-3 rounded-[20px] bg-card-2 p-3.5 sm:flex-col sm:gap-2">
            <PlanetOrb id={id} size={48} />
            <span className="min-w-0">
              <span className="block text-body font-semibold">{planetName(id, locale, "advanced")}</span>
              <span className="block text-caption text-ink-2">{pick(PLANET_KB[id].signifies, locale)}</span>
              {p ? <span className="mt-1.5 inline-block rounded-full bg-card px-2.5 py-0.5 text-micro font-semibold text-ink-2">{locale === "hi" ? `${signName(p.sign, locale)}, भाव ${p.house}` : `Yours: ${signName(p.sign, locale)}, house ${p.house}`}</span> : null}
            </span>
          </motion.li>
        );
      })}
    </ul>
  );
}

function DashaBar() {
  const { locale } = useT();
  const [hover, setHover] = useState<PlanetId>(DASHA_ORDER[0]!);
  return (
    <div>
      <Hint>{locale === "hi" ? "120 वर्ष का चक्र। किसी खंड पर टैप करें" : "The 120-year cycle. Tap a segment"}</Hint>
      <div className="flex h-16 gap-1">
        {DASHA_ORDER.map((id, i) => (
          <motion.button
            key={id}
            onClick={() => setHover(id)}
            onMouseEnter={() => setHover(id)}
            aria-pressed={hover === id}
            aria-label={`${planetName(id, locale)} ${DASHA_YEARS[id]}`}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: i * 0.05, type: "spring", bounce: 0.3 }}
            className="relative origin-bottom overflow-hidden rounded-[12px] first:rounded-s-[18px] last:rounded-e-[18px]"
            style={{ width: `${(DASHA_YEARS[id] / 120) * 100}%`, background: `color-mix(in oklab, ${LORD_GRAD[id]} ${hover === id ? 90 : 45}%, transparent)` }}
          />
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={hover} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="mt-3 flex items-center gap-3 rounded-[20px] bg-card-2 p-3">
          <PlanetOrb id={hover} size={44} />
          <span>
            <span className="block text-body font-semibold">{planetName(hover, locale)}</span>
            <span className="block text-caption text-ink-2 tnum">
              {DASHA_YEARS[hover]} {locale === "hi" ? "वर्ष" : "years"} · {Math.round((DASHA_YEARS[hover] / 120) * 100)}%
            </span>
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const KOOTA_ROWS: Array<[string, number, string, GlassIconName]> = [
  ["Varna", 1, "Temperament", "profile"],
  ["Vashya", 2, "Mutual influence", "match"],
  ["Tara", 3, "Wellbeing", "nakshatra"],
  ["Yoni", 4, "Instinctive compatibility", "insight"],
  ["Graha Maitri", 5, "Friendship of sign lords", "transit"],
  ["Gana", 6, "Nature", "yoga"],
  ["Bhakoot", 7, "Family welfare", "kundli"],
  ["Nadi", 8, "Constitution", "dasha"],
];

function KootaTable() {
  return (
    <ol className="flex flex-col gap-1.5">
      {KOOTA_ROWS.map(([n, pts, what, icon], i) => (
        <li key={n} className="flex items-center gap-3 rounded-[18px] bg-card-2 p-2.5 pe-4">
          <GlassIcon name={icon} size={34} />
          <span className="w-28 shrink-0">
            <span className="block text-body-sm font-semibold">{n}</span>
            <span className="block truncate text-micro text-ink-3">{what}</span>
          </span>
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-card-3" aria-hidden>
            <motion.span className="block h-full rounded-full bg-gradient-to-r from-rose via-violet to-sky" initial={{ width: 0 }} whileInView={{ width: `${(pts / 8) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }} />
          </span>
          <span className="w-5 text-end text-body-sm font-semibold tnum">{pts}</span>
        </li>
      ))}
    </ol>
  );
}

function PanchangToday({ chart }: { chart: Chart | null }) {
  const { locale } = useT();
  const now = useNow();
  const p = useMemo(() => {
    if (!now) return null;
    const lat = chart?.birth.latitude ?? 28.6139;
    const lon = chart?.birth.longitude ?? 77.209;
    const tz = chart?.birth.timeZone ?? "Asia/Kolkata";
    return computePanchang(localDateString(now, tz), lat, lon, tz);
  }, [now, chart]);
  if (!p) return <div className="skeleton h-40 w-full" />;
  const rows: Array<[string, string, GlassIconName]> = [
    [locale === "hi" ? "तिथि" : "Tithi", `${p.tithi.paksha === "shukla" ? "Shukla" : "Krishna"} ${p.tithi.name}`, "panchang"],
    [locale === "hi" ? "वार" : "Vara", p.vara.sa, "today"],
    [locale === "hi" ? "नक्षत्र" : "Nakshatra", nakshatraName(p.nakshatra.index, locale), "nakshatra"],
    [locale === "hi" ? "योग" : "Yoga", p.yoga.name, "yoga"],
    [locale === "hi" ? "करण" : "Karana", p.karana.name, "dasha"],
  ];
  return (
    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-5">
      {rows.map(([k, v, icon], i) => (
        <motion.div key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className={cx("flex flex-col gap-2 rounded-[20px] bg-card-2 p-3.5", i === 0 && "col-span-2 sm:col-span-1")}>
          <GlassIcon name={icon} size={34} />
          <dt className="text-caption font-semibold text-ink-3">{k}</dt>
          <dd className="-mt-1.5 text-body font-semibold">{v}</dd>
        </motion.div>
      ))}
    </dl>
  );
}

function DialFrame({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-md rounded-full bg-card-2 p-2 shadow-[inset_0_0_0_1px_var(--line)]">{children}</div>;
}

function LagnaDemo({ chart }: { chart: Chart | null }) {
  const { locale } = useT();
  if (!chart) return null;
  return (
    <DialFrame>
      <SkyDial lagnaLongitude={chart.lagna?.longitude ?? null} placements={chart.planets} locale={locale} mode="simple" className="w-full" />
    </DialFrame>
  );
}

export function LessonInteractive({ kind, chart }: { kind: Interactive; chart: Chart | null }) {
  switch (kind) {
    case "rashis":
      return <RashiGrid chart={chart} />;
    case "houses":
      return <HousesInteractive chart={chart} />;
    case "grahas":
      return <GrahaList chart={chart} />;
    case "nakshatras":
      return chart ? (
        <DialFrame>
          <SkyDial lagnaLongitude={chart.lagna?.longitude ?? null} placements={chart.planets.filter((p) => p.id === "moon")} highlight="moon" locale="en" mode="advanced" showNakshatraNames className="w-full" />
        </DialFrame>
      ) : null;
    case "dasha":
      return <DashaBar />;
    case "koota":
      return <KootaTable />;
    case "panchang":
      return <PanchangToday chart={chart} />;
    case "lagna":
      return <LagnaDemo chart={chart} />;
  }
}
