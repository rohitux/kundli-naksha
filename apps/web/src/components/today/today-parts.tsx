"use client";

import type { PlanetId, TransitPlacement } from "@naksha/engine";
import { Check, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { DaySignal, DaySummary, TimelineItem } from "@/lib/day-summary";
import { formatDate, formatTime, ordinal, planetName, signName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { PlanetOrb } from "../charts/charts";
import { cx, GlassIcon, Ring } from "../ui/primitives";

/* ------------------------------------------------------------------ */
/* Week strip                                                          */
/* ------------------------------------------------------------------ */

export function WeekStrip({ days, selected, onSelect, visited, todayKey, timeZone }: { days: string[]; selected: string; onSelect: (d: string) => void; visited: string[]; todayKey: string; timeZone: string }) {
  const { locale } = useT();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>(`[data-day="${selected}"]`);
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [selected]);
  const fmt = (d: string, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { ...opts, timeZone: "UTC" }).format(new Date(d + "T12:00:00Z"));
  return (
    <div ref={ref} className="no-scrollbar -mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 py-2 sm:-mx-8 sm:gap-2.5 sm:px-8" role="tablist" aria-label="Days" data-tz={timeZone}>
      {days.map((d) => {
        const active = d === selected;
        const done = visited.includes(d);
        return (
          <button
            key={d}
            data-day={d}
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(d)}
            className="pressable relative flex shrink-0 snap-center flex-col items-center gap-1.5"
          >
            <span className={cx("text-caption font-semibold", active ? "text-ink" : "text-ink-3")}>{fmt(d, { weekday: "short" })}</span>
            <span className="relative grid h-[62px] w-[48px] place-items-center rounded-[20px] min-[400px]:h-[68px] min-[400px]:w-[54px] min-[400px]:rounded-[22px]">
              {active ? <motion.span layoutId="day-pill" className="absolute inset-0 rounded-[inherit] bg-primary shadow-[0_12px_30px_-12px_rgb(0_0_0/0.5)]" transition={{ type: "spring", duration: 0.45, bounce: 0.25 }} /> : <span className="absolute inset-0 rounded-[inherit] bg-card-2" />}
              <span className={cx("relative text-title-3 font-semibold tnum", active ? "text-on-primary" : "text-ink")}>{fmt(d, { day: "numeric" })}</span>
              {done && !active ? (
                <span className="absolute bottom-1.5 grid size-4 place-items-center rounded-full bg-ink/80">
                  <Check className="size-2.5 text-bg" strokeWidth={3.5} />
                </span>
              ) : d === todayKey && !active ? (
                <span className="absolute bottom-2 size-1.5 rounded-full bg-now" />
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Daily summary card                                                  */
/* ------------------------------------------------------------------ */

export function DailySummaryCard({ summary, dateLabel }: { summary: DaySummary; dateLabel: string }) {
  const { t, locale } = useT();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<DaySignal["id"] | null>(null);
  const selected = summary.signals.find((s) => s.id === open);
  return (
    <section aria-label={locale === "hi" ? "दैनिक सारांश" : "Daily summary"} className="relative isolate overflow-hidden rounded-[var(--radius-xl)] bg-card shadow-lg">
      {/* Art */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/sky-dark.jpg" alt="" aria-hidden className="only-dark absolute inset-0 -z-10 size-full object-cover opacity-90" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/sky-light.jpg" alt="" aria-hidden className="only-light absolute inset-0 -z-10 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[color-mix(in_oklab,var(--card)_55%,transparent)] to-card" />

      <motion.img
        src="/art/orb.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -top-3 -end-5 w-28 drop-shadow-[0_20px_40px_rgb(0_0_0/0.35)] min-[400px]:w-36 sm:-top-4 sm:-end-6 sm:w-52"
        initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
        animate={reduce ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 1, scale: 1, rotate: 0, y: [0, -8, 0] }}
        transition={reduce ? { duration: 0.3 } : { opacity: { duration: 0.6 }, scale: { type: "spring", duration: 1, bounce: 0.3 }, rotate: { duration: 1 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 } }}
      />

      <div className="relative px-4 pt-5 pb-5 min-[400px]:px-6 min-[400px]:pt-6 min-[400px]:pb-6 sm:px-8 sm:pt-8">
        <span className="glass inline-flex h-8 max-w-[calc(100%-7rem)] items-center gap-2 rounded-full ps-1.5 pe-3 text-caption font-semibold min-[400px]:max-w-none">
          <GlassIcon name="insight" size={22} />
          {locale === "hi" ? "आपका दिन" : "Your day"}, {dateLabel}
        </span>
        <motion.h2 key={summary.date + summary.headline} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", duration: 0.6, bounce: 0.1 }} className="mt-12 max-w-[13ch] text-[1.85rem] leading-[1.06] font-semibold tracking-[-0.035em] min-[400px]:mt-14 min-[400px]:text-[2.15rem] sm:mt-16 sm:text-[2.6rem]">
          {summary.headline}
        </motion.h2>
        <p className="mt-2 max-w-[42ch] text-body-sm text-ink-2 min-[400px]:text-body">{summary.subline}</p>

        <div className="mt-6 grid grid-cols-3 gap-1 min-[400px]:mt-7 min-[400px]:gap-2">
          {summary.signals.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setOpen(open === s.id ? null : s.id)}
              aria-expanded={open === s.id}
              className={cx("pressable flex min-w-0 flex-col items-center gap-2 rounded-[20px] px-1 py-3 transition-colors min-[400px]:rounded-[24px]", open === s.id ? "bg-card-3/70" : "hover:bg-hover")}
            >
              <Ring key={summary.date + s.id} value={s.value} color={s.color} size={84} stroke={8} fluid label={`${s.label}: ${s.short}`} delay={0.15 + i * 0.12}>
                <span className="text-caption font-semibold min-[400px]:text-body-sm">{s.label}</span>
              </Ring>
              <span className="max-w-full truncate px-1 text-caption font-semibold text-ink-2">{s.short}</span>
            </button>
          ))}
        </div>
        <AnimatePresence initial={false}>
          {selected ? (
            <motion.div key={selected.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }} className="overflow-hidden">
              <p className="mt-3 rounded-[20px] bg-card-2/80 px-4 py-3 text-body-sm text-ink-2">{selected.why}</p>
            </motion.div>
          ) : (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 text-center text-caption text-ink-3">
              {locale === "hi" ? "किसी संकेत पर टैप करके कारण देखें" : "Tap a ring to see why"}. {t("common.traditionalNote")}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Today's journey timeline                                            */
/* ------------------------------------------------------------------ */

export function Timeline({ items, now, timeZone, isToday }: { items: TimelineItem[]; now: Date; timeZone: string; isToday: boolean }) {
  const { locale } = useT();
  const nowMs = now.getTime();
  const nextIdx = isToday ? items.findIndex((i) => Date.parse(i.end ?? i.at) > nowMs) : -1;
  const bucket = (iso: string) => {
    const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone }).format(new Date(iso)));
    return h < 12 ? (locale === "hi" ? "सुबह" : "Morning") : h < 17 ? (locale === "hi" ? "दोपहर" : "Afternoon") : locale === "hi" ? "शाम" : "Evening";
  };
  const buckets = items.map((it) => bucket(it.at));
  return (
    <section aria-label={locale === "hi" ? "आज का क्रम" : "Today's journey"}>
      <h3 className="text-title-2">{locale === "hi" ? "आज का क्रम" : "Today's journey"}</h3>
      <ol className="mt-4 flex flex-col gap-2">
        {items.map((it, i) => {
          const header = i === 0 || buckets[i] !== buckets[i - 1] ? buckets[i] : null;
          const past = isToday && Date.parse(it.end ?? it.at) < nowMs;
          const live = isToday && it.end && Date.parse(it.at) <= nowMs && nowMs < Date.parse(it.end);
          const next = i === nextIdx && !live;
          return (
            <li key={it.id}>
              {header ? <p className="mt-3 mb-1.5 ps-1 text-caption font-semibold text-ink-3">{header}</p> : null}
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ type: "spring", duration: 0.5, bounce: 0.1, delay: i * 0.04 }}
                className={cx("flex items-center gap-3 rounded-[22px] p-2.5 pe-3.5 min-[400px]:gap-3.5 min-[400px]:p-3 min-[400px]:pe-4", live ? "bg-card ring-1 ring-now/40" : "surface", past && "opacity-55")}
              >
                <span className="relative grid size-11 shrink-0 place-items-center rounded-[16px] bg-card-2 min-[400px]:size-12">
                  <GlassIcon name={it.icon} size={32} />
                  {past ? (
                    <span className="absolute -end-1 -bottom-1 grid size-5 place-items-center rounded-full bg-mint ring-2 ring-[color:var(--card)]">
                      <Check className="size-3 text-white" strokeWidth={3.5} />
                    </span>
                  ) : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-body font-semibold">{it.title}</span>
                    {live ? <span className="rounded-full bg-now px-2 py-0.5 text-micro font-bold text-white">{locale === "hi" ? "अभी" : "NOW"}</span> : null}
                    {next ? <span className="rounded-full bg-card-3 px-2 py-0.5 text-micro font-bold text-ink-2">{locale === "hi" ? "अगला" : "NEXT"}</span> : null}
                  </span>
                  <span className="block truncate text-body-sm text-ink-2">{it.detail}</span>
                </span>
                <span className={cx("shrink-0 text-body-sm font-semibold tnum", it.tone === "pause" ? "text-rose" : it.tone === "good" ? "text-mint" : "text-ink-2")}>{formatTime(it.at, locale, timeZone)}</span>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Insight card (dashed)                                               */
/* ------------------------------------------------------------------ */

export function InsightCard({ title, text, why }: { title: string; text: string; why: string }) {
  const [open, setOpen] = useState(false);
  const { t } = useT();
  return (
    <section className="dash-border rounded-[var(--radius-lg)] border-[1.5px] border-dashed border-transparent p-4 min-[400px]:p-5">
      <div className="flex items-start gap-3.5">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-card-2 min-[400px]:size-12">
          <GlassIcon name="insight" size={30} />
        </span>
        <div className="min-w-0">
          <p className="text-body font-semibold text-violet">{title}</p>
          <p className="mt-1 text-body text-ink">{text}</p>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-2 text-caption font-semibold text-ink-3 underline decoration-dotted underline-offset-4 hover:text-ink">
            {t("common.why")}
          </button>
          <AnimatePresence initial={false}>
            {open ? (
              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden pt-2 text-body-sm text-ink-2">
                {why}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Transit cards with planets                                          */
/* ------------------------------------------------------------------ */

const TINT: Partial<Record<PlanetId, string>> = {
  saturn: "from-[#c89b5a]/35 via-[#6b4f2c]/20",
  jupiter: "from-[#e0a46a]/35 via-[#8a5a32]/20",
  rahu: "from-[#7a5cff]/35 via-[#2b1f66]/25",
  ketu: "from-[#7aa6c9]/35 via-[#2a3b52]/25",
  mars: "from-[#e0623d]/35 via-[#6e2614]/20",
  venus: "from-[#f2c879]/35 via-[#7a5a22]/20",
  moon: "from-[#b9c4d9]/35 via-[#3c475f]/20",
  sun: "from-[#ffb14a]/40 via-[#8a3f10]/20",
  mercury: "from-[#7fb3a8]/35 via-[#2c4b45]/20",
};

export function TransitCards({ transits, hasLagna }: { transits: TransitPlacement[]; hasLagna: boolean }) {
  const { locale } = useT();
  const order: PlanetId[] = ["saturn", "jupiter", "rahu", "ketu", "mars", "venus"];
  return (
    <section aria-label={locale === "hi" ? "गोचर" : "Transits"}>
      <div className="flex items-end justify-between">
        <h3 className="text-title-2">{locale === "hi" ? "लंबे गोचर" : "The long cycles"}</h3>
        <Link href="/kundli?tab=transits" className="flex items-center gap-0.5 text-body-sm font-semibold text-ink-2 hover:text-ink">
          {locale === "hi" ? "सभी" : "All"}
          <ChevronRight className="size-4" />
        </Link>
      </div>
      <div className="no-scrollbar -mx-5 mt-2 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pt-10 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0">
        {order.map((id, i) => {
          const p = transits.find((x) => x.id === id)!;
          const house = hasLagna ? p.houseFromLagna! : p.houseFromMoon;
          return (
            <motion.div key={id} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ type: "spring", duration: 0.6, bounce: 0.15, delay: i * 0.05 }} className="shrink-0 snap-start">
              <Link href="/kundli?tab=transits" className={cx("pressable relative flex h-[156px] w-[148px] shrink-0 flex-col justify-end rounded-[26px] bg-gradient-to-b to-card-2 p-4 surface min-[400px]:h-[168px] min-[400px]:w-[168px]", TINT[id])}>
                <span className="absolute -top-9 start-1/2 -translate-x-1/2">
                  <PlanetOrb id={id} size={id === "saturn" ? 92 : 76} glow />
                </span>
                <span className="text-title-3 font-semibold">{planetName(id, locale)}</span>
                <span className="mt-0.5 line-clamp-2 text-body-sm text-ink-2">
                  {locale === "hi" ? `${signName(p.sign, locale)}, भाव ${house}` : `${signName(p.sign, locale)}, ${ordinal(house, locale)} house`}
                </span>
                {p.nextIngress ? <span className="mt-1 text-caption text-ink-3 tnum">{locale === "hi" ? `${formatDate(p.nextIngress.at, locale, undefined, { day: undefined })} तक` : `until ${formatDate(p.nextIngress.at, locale, undefined, { day: undefined })}`}</span> : null}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
