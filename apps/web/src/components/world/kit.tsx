"use client";

/**
 * Shared building blocks for the world tools: panels, a count-up reveal, share,
 * a progress "passport" stamped as you try tools, meters and a birth-details form.
 */
import { localToUtc } from "@naksha/engine";
import { Check, Share2 } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useId, useState, useSyncExternalStore } from "react";
import { type ChosenPlace, PlaceCombobox } from "@/components/birth-form";
import { DateField, TimeField } from "@/components/ui/date-time";
import { cx, Field, Ring } from "@/components/ui/primitives";
import { WORLD_TOOLS } from "@/lib/world/tools";
import { WorldIcon } from "./world-icon";

export function WPanel({ children, className, tone }: { children: ReactNode; className?: string; tone?: string }) {
  return (
    <div className={cx("surface relative rounded-[28px] p-5 sm:p-6", className)} style={tone ? { ["--tone" as string]: tone } : undefined}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{children}</p>;
}

/** The answer in one sentence, before the detail. */
export function Headline({ icon, tone = "var(--violet)", label = "In short", children, action }: { icon?: ReactNode; tone?: string; label?: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 rounded-[24px] p-4 sm:flex-row sm:items-center sm:p-5" style={{ background: `color-mix(in oklab, ${tone} 13%, transparent)` }}>
      {icon ? <span className="shrink-0">{icon}</span> : null}
      <div className="min-w-0 flex-1">
        <Eyebrow>{label}</Eyebrow>
        <p className="mt-1 text-body-lg leading-snug text-ink [&_strong]:font-semibold">{children}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function StatTile({ label, value, sub, icon, tone }: { label: string; value: ReactNode; sub?: ReactNode; icon?: ReactNode; tone?: string }) {
  return (
    <div className="flex items-start gap-3 rounded-[20px] bg-fill p-4 transition-colors hover:bg-fill-2" style={tone ? { background: `color-mix(in oklab, ${tone} 10%, var(--fill))` } : undefined}>
      {icon ? <span className="mt-0.5 shrink-0">{icon}</span> : null}
      <div className="min-w-0">
        <p className="text-body-sm font-medium text-ink-2">{label}</p>
        <p className="mt-0.5 text-title-3">{value}</p>
        {sub ? <p className="mt-1 text-body-sm text-ink-2">{sub}</p> : null}
      </div>
    </div>
  );
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
}

/** Counts up to a number for a small moment of reveal (instant with reduced motion). */
export function CountUp({ to, duration = 900, className }: { to: number; duration?: number; className?: string }) {
  const reduce = usePrefersReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setV(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, reduce]);
  return <span className={className}>{reduce ? to : v}</span>;
}

/** Horizontal score bar. */
export function Meter({ label, value, tone = "var(--violet)", delay = 0 }: { label: string; value: number; tone?: string; delay?: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-body-sm">
        <span className="font-medium text-ink-2">{label}</span>
        <span className="font-semibold tabular-nums">{value}%</span>
      </div>
      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-fill-2" role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <div className="meter-fill h-full rounded-full" style={{ width: `${value}%`, background: tone, animationDelay: `${delay}ms` }} />
      </div>
    </div>
  );
}

/**
 * One value against 100. A donut for a single ratio is an anti-pattern, so this
 * is a stat tile: the figure leads, a thin meter carries the proportion.
 * Proportional figures (no tabular-nums) at display size.
 */
export function ScoreRing({ value, label, tone = "var(--viz-4)", size = 132 }: { value: number; label: string; tone?: string; size?: number }) {
  return (
    <div className="flex flex-col gap-2" style={{ minWidth: size }}>
      <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{label}</p>
      <p className="text-[3rem] leading-none font-semibold tracking-[-0.03em]">
        <CountUp to={value} />
        <span className="ms-0.5 text-title-3 font-medium text-ink-3">/100</span>
      </p>
      <div className="viz-meter" role="img" aria-label={`${label}: ${value} out of 100`}>
        <span style={{ width: `${Math.max(1.5, value)}%`, background: tone }} />
      </div>
    </div>
  );
}

/** Share the page with a one-line summary; falls back to copying the link. */
export function ShareButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const onClick = async () => {
    const url = window.location.href.split("#")[0]!;
    try {
      if (navigator.share) {
        await navigator.share({ text, url });
        return;
      }
    } catch {
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };
  return (
    <button type="button" onClick={onClick} className={cx("pressable inline-flex h-11 items-center gap-2 rounded-full bg-fill-2 px-4 text-body-sm font-semibold text-ink hover:bg-fill", className)}>
      {copied ? <Check className="size-4" aria-hidden /> : <Share2 className="size-4" aria-hidden />}
      {copied ? "Link copied" : "Share"}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Passport: a stamp for every world tool you try                       */
/* ------------------------------------------------------------------ */

const KEY = "kn-passport";
const listeners = new Set<() => void>();
function readPassport(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}
let snapshot: string[] | null = null;
const getSnapshot = () => (snapshot ??= readPassport());
const EMPTY: string[] = [];

export function stamp(href: string) {
  const cur = getSnapshot();
  if (cur.includes(href)) return;
  snapshot = [...cur, href];
  try {
    localStorage.setItem(KEY, JSON.stringify(snapshot));
  } catch {
    /* private mode: keep it for this page view only */
  }
  listeners.forEach((l) => l());
}

export function usePassport() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getSnapshot,
    () => EMPTY,
  );
}

/** Stamp the passport once a result is on screen. */
export function useStamp(href: string, when: boolean) {
  useEffect(() => {
    if (when) stamp(href);
  }, [href, when]);
}

const LEVELS = [
  { at: 0, name: "Curious traveller" },
  { at: 3, name: "Stargazer" },
  { at: 7, name: "Mystic" },
  { at: 12, name: "Cosmic explorer" },
  { at: 20, name: "Oracle" },
];

export function Passport({ current, compact = false }: { current?: string; compact?: boolean }) {
  const done = usePassport();
  const n = WORLD_TOOLS.filter((t) => done.includes(t.href)).length;
  const level = [...LEVELS].reverse().find((l) => n >= l.at)!;
  const next = LEVELS.find((l) => l.at > n);
  const suggestions = WORLD_TOOLS.filter((t) => !done.includes(t.href) && t.href !== current).slice(0, compact ? 3 : 4);
  return (
    <section className="passport mt-12 rounded-[32px] p-5 sm:p-7" aria-labelledby="passport-title">
      <div className="flex flex-wrap items-center gap-5">
        <Ring value={n / WORLD_TOOLS.length} size={92} stroke={9} color="var(--sun)" label={`${n} of ${WORLD_TOOLS.length} tools explored`}>
          <span className="text-title-3 tabular-nums">
            {n}/{WORLD_TOOLS.length}
          </span>
        </Ring>
        <div className="min-w-0 flex-1">
          <Eyebrow>Your cosmic passport</Eyebrow>
          <h2 id="passport-title" className="mt-1 text-title-2">
            {level.name}
          </h2>
          <p className="mt-1 text-body-sm text-ink-2">
            {next ? `Try ${next.at - n} more tool${next.at - n === 1 ? "" : "s"} to become a ${next.name}.` : "You have explored every tool. The stars salute you."} Stamps are saved on this device only.
          </p>
        </div>
      </div>
      {compact ? null : (
        <ul className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-5 lg:grid-cols-10">
          {WORLD_TOOLS.map((t) => {
            const got = done.includes(t.href);
            return (
              <li key={t.href}>
                <Link href={t.href} title={t.title} className={cx("passport-stamp flex aspect-square flex-col items-center justify-center rounded-[18px] text-center", got && "is-stamped")}>
                  <WorldIcon name={t.art} size={34} />
                  <span className="mt-1 line-clamp-2 px-1 text-[0.62rem] leading-tight font-semibold text-ink-2">{t.short}</span>
                  <span className="sr-only">{got ? " (explored)" : " (not yet)"}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      {suggestions.length ? (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-body-sm text-ink-3">Next stamp:</span>
          {suggestions.map((t) => (
            <Link key={t.href} href={t.href} className="pressable inline-flex h-9 items-center gap-1.5 rounded-full bg-fill-2 px-3.5 text-body-sm font-semibold hover:bg-fill">
              <WorldIcon name={t.art} size={22} /> {t.title}
            </Link>
          ))}
        </div>
      ) : null}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Birth details                                                         */
/* ------------------------------------------------------------------ */

export interface Birth {
  date: string;
  time: string;
  timeKnown: boolean;
  place: ChosenPlace | null;
}

export const EMPTY_BIRTH: Birth = { date: "", time: "", timeKnown: true, place: null };

/** Ready when the date is set and, if needed, the time and place. */
export const birthReady = (b: Birth, needs: { time?: boolean; place?: boolean } = {}) => !!b.date && (!needs.place || !!b.place) && (!needs.time || !b.timeKnown || !!b.time);

/** Birth moment in UTC. Without a time or place, noon UTC is used. */
export function birthUtc(b: Birth): Date {
  const [year, month, day] = b.date.split("-").map(Number) as [number, number, number];
  const [hour, minute] = b.timeKnown && b.time ? (b.time.split(":").map(Number) as [number, number]) : [12, 0];
  if (!b.place) return new Date(Date.UTC(year, month - 1, day, hour, minute));
  return localToUtc({ year, month, day, hour, minute, second: 0 }, b.place.timeZone).utc;
}

export function BirthInput({ value, onChange, title, needTime = true, needPlace = true, timeHint }: { value: Birth; onChange: (b: Birth) => void; title?: string; needTime?: boolean; needPlace?: boolean; timeHint?: string }) {
  const id = useId();
  return (
    <fieldset className="flex flex-col gap-4">
      {title ? <legend className="mb-1 text-title-3">{title}</legend> : null}
      <div className={cx("grid gap-4", needTime && "sm:grid-cols-2")}>
        <Field label="Date of birth" htmlFor={`${id}-d`}>
          <DateField id={`${id}-d`} value={value.date} min="1800-01-01" max="2100-12-31" onChange={(date) => onChange({ ...value, date })} label="Date of birth" locale="en" />
        </Field>
        {needTime ? (
          <Field label="Time of birth" htmlFor={`${id}-t`} hint={value.timeKnown ? (timeHint ?? "Needed for the Rising sign and houses.") : "Without it, the Rising sign and houses are skipped."}>
            <TimeField id={`${id}-t`} value={value.timeKnown ? value.time : ""} disabled={!value.timeKnown} onChange={(time) => onChange({ ...value, time })} label="Time of birth" locale="en" />
          </Field>
        ) : null}
      </div>
      {needTime ? (
        <label className="-mt-2 flex items-center gap-2 ps-1 text-body-sm text-ink-2">
          <input type="checkbox" checked={!value.timeKnown} onChange={(e) => onChange({ ...value, timeKnown: !e.target.checked })} className="size-4 accent-[var(--violet)]" />
          I don&apos;t know my birth time
        </label>
      ) : null}
      {needPlace ? (
        <Field label="Place of birth">
          <PlaceCombobox value={value.place} onChange={(p) => onChange({ ...value, place: p })} locale="en" />
        </Field>
      ) : null}
    </fieldset>
  );
}

/** Animated waiting state with the tool's emblem. */
export function WaitingOrb({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <WPanel className="flex min-h-[300px] flex-col items-center justify-center text-center">
      <div className="relative grid size-40 place-items-center" aria-hidden>
        <span className="halo halo-pulse absolute inset-5 rounded-full" />
        <span className="absolute inset-0 rounded-full border border-dashed border-line-2 orbit-spin" />
        <span className="absolute inset-6 rounded-full border border-line orbit-spin-rev" />
        <WorldIcon name={icon} size={76} className="relative drop-shadow-[0_10px_26px_rgb(123_107_255/0.45)]" />
      </div>
      <p className="mt-5 text-title-3">{title}</p>
      <p className="mt-2 max-w-[38ch] text-body-sm text-ink-2">{body}</p>
    </WPanel>
  );
}

export function Chip({ active, onClick, children, className }: { active?: boolean; onClick?: () => void; children: ReactNode; className?: string }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={cx("pressable inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-body-sm font-semibold", active ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2 hover:bg-fill hover:text-ink", className)}>
      {children}
    </button>
  );
}

export const fmtDate = (iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }, tz?: string) => new Intl.DateTimeFormat("en-IN", { ...opts, timeZone: tz }).format(new Date(iso));
