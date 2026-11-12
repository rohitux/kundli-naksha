"use client";

import { moonQuarters, type MoonPhaseName, moonState, retrogradePeriods, skyAt, westernSpeed } from "@naksha/engine";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useNow } from "@/lib/use-now";
import { MoonDefs, MoonPhase } from "@/components/charts/moon-phase";
import { cx, ZodiacIcon } from "@/components/ui/primitives";
import { SIGNS } from "@naksha/engine";
import { WSIGNS } from "@/lib/world/zodiac";
import { Eyebrow, fmtDate, StatTile, useStamp, WPanel } from "./kit";

export const PHASE_NAME: Record<MoonPhaseName, string> = {
  new: "New Moon",
  "waxing-crescent": "Waxing Crescent",
  "first-quarter": "First Quarter",
  "waxing-gibbous": "Waxing Gibbous",
  full: "Full Moon",
  "waning-gibbous": "Waning Gibbous",
  "last-quarter": "Last Quarter",
  "waning-crescent": "Waning Crescent",
};

const PHASE_TIP: Record<MoonPhaseName, string> = {
  new: "A time for intentions and quiet beginnings. In the Hindu calendar this is Amavasya.",
  "waxing-crescent": "Momentum builds: take the first small steps on what you intended.",
  "first-quarter": "A point of action and decisions; push through early obstacles.",
  "waxing-gibbous": "Refine and adjust before the culmination.",
  full: "Culmination and clarity; feelings run high. In the Hindu calendar this is Purnima.",
  "waning-gibbous": "Share what you have learned; gratitude and teaching.",
  "last-quarter": "Release and clear out what didn't work.",
  "waning-crescent": "Rest and reflect before the next cycle.",
};

/** Traditional (North American / European) full moon names by month. */
const FULL_MOON_NAMES = ["Wolf Moon", "Snow Moon", "Worm Moon", "Pink Moon", "Flower Moon", "Strawberry Moon", "Buck Moon", "Sturgeon Moon", "Harvest Moon", "Hunter's Moon", "Beaver Moon", "Cold Moon"];
const QUARTER = ["New Moon", "First Quarter", "Full Moon", "Last Quarter"];

export function MoonPhaseTool() {
  const clock = useNow();
  // Freeze "now" at the first real reading so the scrubber stays steady.
  const [frozen, setFrozen] = useState<number | null>(null);
  if (clock && frozen === null) setFrozen(clock.getTime());
  const now = frozen;
  const [offset, setOffset] = useState(0);
  const [monthShift, setMonthShift] = useState(0);
  const month = useMemo(() => {
    if (!now) return null;
    const d = new Date(now);
    const m = d.getMonth() + monthShift;
    return { y: d.getFullYear() + Math.floor(m / 12), m: ((m % 12) + 12) % 12 };
  }, [now, monthShift]);
  const atMs = now ? now + offset * 86400000 : null;
  const at = useMemo(() => (atMs ? new Date(atMs) : null), [atMs]);
  const st = useMemo(() => (at ? moonState(at) : null), [at]);
  const sid = useMemo(() => (at ? skyAt(at).find((p) => p.id === "moon")! : null), [at]);
  const quarters = useMemo(() => (now ? moonQuarters(new Date(now), 8) : []), [now]);
  useStamp("/moon-phase-today", !!st);
  const days = useMemo(() => {
    if (!month) return [];
    const n = new Date(month.y, month.m + 1, 0).getDate();
    return Array.from({ length: n }, (_, i) => {
      const d = new Date(month.y, month.m, i + 1, 21, 0);
      return { day: i + 1, st: moonState(d) };
    });
  }, [month]);
  if (!st || !at || !sid) return <WPanel className="mt-8 min-h-[420px]">{null}</WPanel>;
  const f = st.angle / 360;
  const tSign = Math.floor(st.longitude / 30);
  return (
    <div className="mt-8 flex flex-col gap-5">
      <MoonDefs />
      <WPanel className="moon-stage grid items-center gap-8 lg:grid-cols-[auto_minmax(0,1fr)]">
        <div className="relative mx-auto grid place-items-center">
          <span className="moon-glow absolute inset-0 rounded-full" aria-hidden style={{ opacity: 0.25 + st.illumination * 0.6 }} />
          <MoonPhase f={f} size={220} glow />
        </div>
        <div className="min-w-0">
          <Eyebrow>{offset === 0 ? "Tonight" : fmtDate(at.toISOString(), { weekday: "short", day: "numeric", month: "short" })}</Eyebrow>
          <h2 className="mt-1 text-[2.4rem] leading-[1.05] font-semibold tracking-tight">{PHASE_NAME[st.phase]}</h2>
          <p className="mt-2 text-body text-ink-2">{PHASE_TIP[st.phase]}</p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatTile label="Illuminated" value={`${Math.round(st.illumination * 100)}%`} />
            <StatTile label="Moon age" value={`${st.age.toFixed(1)} days`} />
            <StatTile label="Western sign" value={WSIGNS[tSign]!.name} icon={<ZodiacIcon sign={tSign} size={28} />} />
            <StatTile label="Vedic rashi" value={SIGNS[sid.sign]!.sa} icon={<ZodiacIcon sign={sid.sign} size={28} />} />
          </div>
          <div className="mt-5">
            <label htmlFor="moon-scrub" className="flex items-baseline justify-between text-body-sm">
              <span className="font-semibold">Scrub through the cycle</span>
              <span className="text-ink-3">{offset === 0 ? "today" : `${offset > 0 ? "+" : ""}${offset} day${Math.abs(offset) === 1 ? "" : "s"}`}</span>
            </label>
            <input id="moon-scrub" type="range" min={-15} max={15} value={offset} onChange={(e) => setOffset(Number(e.target.value))} className="moon-range mt-2 w-full accent-[var(--violet)]" />
          </div>
        </div>
      </WPanel>

      <WPanel>
        <h2 className="text-title-2">Next phases</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quarters.map((q) => {
            const d = new Date(q.at);
            return (
              <div key={q.at} className={cx("flex flex-col items-center gap-2 rounded-[20px] p-4 text-center", q.quarter === 2 ? "bg-sun/12" : "bg-fill")}>
                <MoonPhase f={q.quarter / 4} size={44} />
                <p className="text-body-sm font-semibold">{q.quarter === 2 ? FULL_MOON_NAMES[d.getMonth()] : QUARTER[q.quarter]}</p>
                <p className="text-caption text-ink-2">{fmtDate(q.at, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</p>
                <p className="text-caption text-ink-3">Moon in {WSIGNS[q.sign]!.name}</p>
              </div>
            );
          })}
        </div>
      </WPanel>

      {month ? (
        <WPanel>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-title-2">{new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(new Date(month.y, month.m, 1))} moon calendar</h2>
            <div className="flex gap-1">
              <button type="button" aria-label="Previous month" onClick={() => setMonthShift(monthShift - 1)} className="pressable grid size-10 place-items-center rounded-full bg-fill-2">
                <ChevronLeft className="size-4" />
              </button>
              <button type="button" aria-label="Next month" onClick={() => setMonthShift(monthShift + 1)} className="pressable grid size-10 place-items-center rounded-full bg-fill-2">
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-caption text-ink-3">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((w) => (
              <span key={w}>{w}</span>
            ))}
            {Array.from({ length: new Date(month.y, month.m, 1).getDay() }, (_, i) => (
              <span key={`b${i}`} />
            ))}
            {days.map(({ day, st: s }) => {
              const today = new Date(now!);
              const isToday = today.getFullYear() === month.y && today.getMonth() === month.m && today.getDate() === day;
              return (
                <div key={day} className={cx("flex flex-col items-center gap-1 rounded-[14px] py-2", isToday ? "bg-violet/15 ring-1 ring-violet" : s.phase === "full" ? "bg-sun/12" : s.phase === "new" ? "bg-fill-2" : "bg-fill")} title={PHASE_NAME[s.phase]}>
                  <span className={cx("text-caption", isToday ? "font-bold text-ink" : "text-ink-2")}>{day}</span>
                  <MoonPhase f={s.angle / 360} size={22} />
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-caption text-ink-3">Phases shown for 9 pm your time. Full and new moons in the Hindu calendar: see Purnima and Amavasya in the <Link href="/festivals/2026" className="text-violet hover:underline">festival calendar</Link>.</p>
        </WPanel>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Is Mercury retrograde right now?                                      */
/* ------------------------------------------------------------------ */

export function MercuryNow() {
  const clock = useNow();
  const now = clock ? Math.floor(clock.getTime() / 3600000) * 3600000 : null;
  const data = useMemo(() => {
    if (!now) return null;
    const d = new Date(now);
    const periods = retrogradePeriods("mercury", new Date(now - 60 * 86400000), new Date(now + 400 * 86400000));
    const current = periods.find((p) => Date.parse(p.start) <= now && Date.parse(p.end) >= now) ?? null;
    const next = periods.find((p) => Date.parse(p.start) > now) ?? null;
    const shadow = !current ? periods.find((p) => (p.shadowStart && Date.parse(p.shadowStart) <= now && Date.parse(p.start) > now) || (p.shadowEnd && Date.parse(p.end) < now && Date.parse(p.shadowEnd) >= now)) : null;
    const others = (["venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"] as const).map((b) => ({ b, retro: westernSpeed(b, d) < 0 }));
    return { current, next, shadow, others };
  }, [now]);
  useStamp("/mercury-retrograde", !!data);
  if (!data) return <WPanel className="mt-8 min-h-[220px]">{null}</WPanel>;
  const yes = !!data.current;
  const target = yes ? Date.parse(data.current!.end) : data.next ? Date.parse(data.next.start) : null;
  const daysLeft = target ? Math.ceil((target - now!) / 86400000) : null;
  return (
    <div className="mt-8 flex flex-col gap-5">
      <WPanel className={cx("merc-hero text-center", yes ? "is-retro" : "is-direct")}>
        <Eyebrow>Is Mercury retrograde right now?</Eyebrow>
        <p className="answer-stamp mt-2 text-[4.4rem] leading-none font-bold tracking-tight sm:text-[5.6rem]" style={{ color: yes ? "var(--coral)" : "var(--mint)" }}>
          {yes ? "Yes" : "No"}
        </p>
        <p className="mt-3 text-body-lg text-ink-2">
          {yes
            ? `Mercury is retrograde until ${fmtDate(data.current!.end, { weekday: "long", day: "numeric", month: "long" })}.`
            : data.shadow
              ? "Mercury is direct, but in its shadow period: the effects linger."
              : "Mercury is moving forward. Clear skies for contracts, travel and tech."}
        </p>
        {daysLeft !== null ? (
          <div className="mt-5 inline-flex items-baseline gap-2 rounded-full bg-fill-2 px-5 py-2">
            <span className="text-title-2 tabular-nums">{daysLeft}</span>
            <span className="text-body-sm text-ink-2">{yes ? "days until direct" : "days until the next retrograde"}</span>
          </div>
        ) : null}
      </WPanel>
      <WPanel>
        <Eyebrow>Other planets right now</Eyebrow>
        <div className="mt-3 flex flex-wrap gap-2">
          {data.others.map((o) => (
            <span key={o.b} className={cx("inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-body-sm font-semibold capitalize", o.retro ? "bg-coral/15 text-coral" : "bg-fill-2 text-ink-2")}>
              {o.b} {o.retro ? "℞ retrograde" : "direct"}
            </span>
          ))}
        </div>
      </WPanel>
    </div>
  );
}
