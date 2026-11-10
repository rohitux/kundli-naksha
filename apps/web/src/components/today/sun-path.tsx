"use client";

import type { Panchang } from "@naksha/engine";
import { Hourglass, Sunrise, Sunset } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import { formatTime } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { cx } from "../ui/primitives";

const r2 = (n: number) => Math.round(n * 100) / 100;
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

function duration(ms: number, locale: string) {
  const mins = Math.max(0, Math.round(ms / 60000));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (locale === "hi") return h ? `${h} घं ${m} मि` : `${m} मि`;
  return h ? `${h}h ${m}m` : `${m}m`;
}

type Phase = "before" | "day" | "after" | "other";

/**
 * The day as a sky: the sun rides a dotted arc from sunrise to sunset, the
 * travelled part glows, and Abhijit and Rahu Kaal sit as bands beside the arc.
 * Before sunrise the sun waits at the horizon; after sunset it has set and the moon is up.
 */
export function SunPath({ panchang, now, timeZone, isToday }: { panchang: Panchang; now: Date; timeZone: string; isToday: boolean }) {
  const { t, locale } = useT();
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  if (!panchang.sunrise || !panchang.sunset) return null;

  const rise = Date.parse(panchang.sunrise);
  const set = Date.parse(panchang.sunset);
  const nowMs = now.getTime();
  const phase: Phase = !isToday ? "other" : nowMs < rise ? "before" : nowMs > set ? "after" : "day";
  const frac = (ms: number) => clamp01((ms - rise) / (set - rise));
  const time = (iso: string | number) => formatTime(typeof iso === "number" ? new Date(iso).toISOString() : iso, locale, timeZone);

  // Geometry (viewBox units). The arc sits on a horizon with room for the sun above it.
  const W = 320;
  const H = 176;
  const cx0 = 160;
  const cy0 = 150;
  const R = 124;
  const pt = (f: number, r = R): [number, number] => {
    const a = Math.PI - f * Math.PI;
    return [r2(cx0 + r * Math.cos(a)), r2(cy0 - r * Math.sin(a))];
  };
  const arc = (a: number, b: number, r = R) => {
    const [x1, y1] = pt(a, r);
    const [x2, y2] = pt(b, r);
    return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
  };

  const f = phase === "day" ? frac(nowMs) : phase === "after" ? 1 : phase === "before" ? 0 : 0.5;
  const sunAt: [number, number] = phase === "before" ? [cx0 - R, cy0] : phase === "after" ? [cx0 + R, cy0] : pt(f);
  const glowX = (sunAt[0] / W) * 100;
  const glowY = (sunAt[1] / H) * 100;
  const night = phase === "before" || phase === "after";

  // Whole hours between sunrise and sunset, as small ticks inside the arc.
  const ticks: number[] = [];
  for (let h = Math.ceil(rise / 3600000) * 3600000; h < set; h += 3600000) ticks.push(frac(h));

  const status =
    phase === "day"
      ? { tone: "var(--sun)", text: locale === "hi" ? `दिन का उजाला ${duration(set - nowMs, locale)} और` : `${duration(set - nowMs, locale)} of daylight left` }
      : phase === "before"
        ? { tone: "var(--sky)", text: locale === "hi" ? `सूर्योदय ${duration(rise - nowMs, locale)} में` : `Sunrise in ${duration(rise - nowMs, locale)}` }
        : phase === "after"
          ? { tone: "var(--violet)", text: locale === "hi" ? `सूर्यास्त ${duration(nowMs - set, locale)} पहले` : `Sun set ${duration(nowMs - set, locale)} ago` }
          : { tone: "var(--sun)", text: locale === "hi" ? `सौर मध्याह्न ${time((rise + set) / 2)}` : `Solar noon ${time((rise + set) / 2)}` };

  const windows = [
    panchang.abhijit ? { key: "abhijit", label: t("today.abhijit"), color: "var(--mint)", start: Date.parse(panchang.abhijit.start), end: Date.parse(panchang.abhijit.end), r: R - 15 } : null,
    panchang.rahuKaal ? { key: "rahu", label: t("today.rahuKaal"), color: "var(--rose)", start: Date.parse(panchang.rahuKaal.start), end: Date.parse(panchang.rahuKaal.end), r: R + 15 } : null,
  ].filter((w): w is NonNullable<typeof w> => !!w);

  const draw = (delay = 0) => ({ initial: { pathLength: reduce ? 1 : 0 }, animate: { pathLength: 1 }, transition: { duration: reduce ? 0 : 1.2, delay: reduce ? 0 : delay, ease: [0.23, 1, 0.32, 1] as const } });

  return (
    <section className="surface relative isolate overflow-hidden rounded-[var(--radius-lg)]" aria-label={locale === "hi" ? "सूर्य पथ" : "Sun path"}>
      {/* Sky wash that follows the sun */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 transition-[background] duration-700"
        style={{
          background: night
            ? "linear-gradient(180deg, color-mix(in oklab, var(--violet) 16%, var(--card)) 0%, var(--card) 75%)"
            : `radial-gradient(60% 75% at ${glowX}% ${glowY}%, color-mix(in oklab, var(--sun) 30%, transparent), transparent 70%), linear-gradient(180deg, color-mix(in oklab, var(--sky) 14%, var(--card)) 0%, var(--card) 80%)`,
        }}
      />
      {night ? <div aria-hidden className="stars absolute inset-0 -z-10 opacity-70" /> : null}

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-5 pt-5 sm:px-6 sm:pt-6">
        <h3 className="text-title-3 whitespace-nowrap">{locale === "hi" ? "सूर्य का पथ" : "The sun's path"}</h3>
        <span className="glass inline-flex h-8 shrink-0 items-center gap-2 rounded-full px-3 text-caption font-semibold tnum">
          <span className="size-2 rounded-full" style={{ background: status.tone, boxShadow: `0 0 8px ${status.tone}` }} aria-hidden />
          {status.text}
        </span>
      </div>

      <div className="relative px-2 sm:px-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={`${t("today.sunrise")} ${time(panchang.sunrise)}, ${t("today.sunset")} ${time(panchang.sunset)}. ${status.text}`}>
          <defs>
            <linearGradient id={`trail-${uid}`} x1="0" x2="1">
              <stop offset="0%" stopColor="var(--sun)" />
              <stop offset="100%" stopColor="var(--coral)" />
            </linearGradient>
            <radialGradient id={`moonglow-${uid}`}>
              <stop offset="0%" stopColor="rgb(214 224 255)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="rgb(214 224 255)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`halo-${uid}`}>
              <stop offset="0%" stopColor="var(--sun)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--sun)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--card-2)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--card-2)" stopOpacity="0" />
            </linearGradient>
            <clipPath id={`sky-${uid}`}>
              <rect x="0" y="0" width={W} height={cy0} />
            </clipPath>
          </defs>

          {/* Ground below the horizon */}
          <rect x="0" y={cy0} width={W} height={H - cy0} fill={`url(#ground-${uid})`} />
          <line x1="10" y1={cy0} x2={W - 10} y2={cy0} stroke="var(--line-2)" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />

          {/* Hour ticks */}
          {ticks.map((tf) => {
            const [x, y] = pt(tf, R - 30);
            return <circle key={tf} cx={x} cy={y} r="1.6" fill="var(--ink-3)" opacity="0.5" />;
          })}

          {/* The path itself: dotted, with the travelled part glowing */}
          <path d={arc(0, 1)} fill="none" stroke="var(--line-2)" strokeWidth="3.5" strokeDasharray="0.1 9" strokeLinecap="round" />
          {f > 0 && phase !== "other" ? (
            <motion.path d={arc(0, f)} fill="none" stroke={`url(#trail-${uid})`} strokeWidth="4" strokeLinecap="round" opacity={phase === "after" ? 0.45 : 1} style={{ filter: "drop-shadow(0 0 6px color-mix(in oklab, var(--sun) 60%, transparent))" }} {...draw(0.1)} />
          ) : null}

          {/* Muhurta windows */}
          {windows.map((w, i) => (
            <motion.path key={w.key} d={arc(frac(w.start), frac(w.end), w.r)} fill="none" stroke={w.color} strokeWidth="6" strokeLinecap="round" opacity="0.85" {...draw(0.35 + i * 0.1)} />
          ))}

          {/* Sunrise and sunset markers */}
          <circle cx={cx0 - R} cy={cy0} r="4" fill="var(--card)" stroke="var(--sun)" strokeWidth="2" />
          <circle cx={cx0 + R} cy={cy0} r="4" fill="var(--card)" stroke="var(--coral)" strokeWidth="2" />

          {/* The sun (clipped at the horizon when it is down) */}
          <g clipPath={night ? `url(#sky-${uid})` : undefined}>
            <motion.g initial={reduce ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: phase === "other" ? 0.9 : 1, scale: 1 }} transition={{ type: "spring", duration: 0.8, bounce: 0.35, delay: reduce ? 0 : 0.5 }} style={{ transformOrigin: `${sunAt[0]}px ${sunAt[1]}px` }}>
              <circle cx={sunAt[0]} cy={sunAt[1]} r="34" fill={`url(#halo-${uid})`} />
              <image href="/planets/sun.png" x={sunAt[0] - 20} y={sunAt[1] - 20} width="40" height="40" />
            </motion.g>
          </g>

          {/* After dark the moon keeps watch */}
          {night ? (
            <motion.g initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: reduce ? 0 : 0.4 }}>
              <circle cx={cx0} cy={cy0 - R * 0.52} r="38" fill={`url(#moonglow-${uid})`} />
              <image href="/planets/moon.png" x={cx0 - 20} y={cy0 - R * 0.52 - 20} width="40" height="40" />
            </motion.g>
          ) : null}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-1.5 px-4 sm:px-5">
        {(
          [
            [<Sunrise key="i" className="size-4" strokeWidth={2.2} />, "var(--sun)", t("today.sunrise"), time(panchang.sunrise)],
            [<Hourglass key="i" className="size-4" strokeWidth={2.2} />, "var(--sky)", locale === "hi" ? "दिनमान" : "Day length", duration(set - rise, locale)],
            [<Sunset key="i" className="size-4" strokeWidth={2.2} />, "var(--coral)", t("today.sunset"), time(panchang.sunset)],
          ] as const
        ).map(([icon, color, label, value], i) => (
          <div key={label} className={cx("flex min-w-0 flex-col gap-1 rounded-[18px] bg-card-2/80 px-3 py-2.5 backdrop-blur", i === 1 && "items-center text-center", i === 2 && "items-end text-end")}>
            <span className="flex items-center gap-1.5 text-micro font-semibold text-ink-3" style={{ color }}>
              <span className="hidden min-[360px]:inline">{icon}</span>
              <span className="truncate text-ink-3">{label}</span>
            </span>
            <span className="truncate text-body-sm font-semibold tnum">{value}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-1.5 px-4 pt-1.5 pb-4 min-[360px]:grid-cols-2 sm:px-5 sm:pb-5">
        {windows.map((w) => {
          const live = phase === "day" && nowMs >= w.start && nowMs < w.end;
          return (
            <div key={w.key} className={cx("flex min-w-0 items-center gap-2.5 rounded-[18px] px-3 py-2.5", live ? "bg-card-3" : "bg-card-2/80")} style={live ? { boxShadow: `inset 0 0 0 1.5px ${w.color}` } : undefined}>
              <span className="h-7 w-1.5 shrink-0 rounded-full" style={{ background: w.color }} aria-hidden />
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-micro font-semibold text-ink-3">
                  <span className="truncate">{w.label}</span>
                  {live ? <span className="rounded-full bg-now px-1.5 text-[9px] font-bold text-white">{locale === "hi" ? "अभी" : "NOW"}</span> : null}
                </span>
                <span className="block truncate text-caption font-semibold tnum">
                  {time(w.start)} – {time(w.end)}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
