"use client";

/**
 * The parts of the daily pages that depend on the visitor's clock: the "now"
 * needle, the sun on its arc, the current Choghadiya and the Rahu Kaal status.
 * They render nothing on the server and fill in after hydration.
 */
import type { ChoghadiyaSlot, TimeWindow } from "@naksha/engine";
import { choghadiyaHi } from "@naksha/core/panchang-names";
import { cx } from "@/components/ui/primitives";
import { formatTime } from "@/lib/format";
import { useNow } from "@/lib/use-now";
import { ARC, arcPoint, CHOG_MEANING } from "./instruments";

type Lang = "en" | "hi";
const L = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);

const QUALITY = { good: { en: "Good", hi: "शुभ" }, neutral: { en: "Travel", hi: "यात्रा" }, bad: { en: "Avoid", hi: "अशुभ" } } as const;
const QUALITY_CLS = { good: "bg-mint/14 text-mint", neutral: "bg-sky/14 text-sky", bad: "bg-rose/14 text-rose" } as const;
const QUALITY_DOT = { good: "bg-mint", neutral: "bg-sky", bad: "bg-rose" } as const;

function left(ms: number, lang: Lang) {
  const mins = Math.max(1, Math.round(ms / 60000));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (lang === "hi") return h ? `${h} घंटे ${m} मिनट` : `${m} मिनट`;
  return h ? `${h} h ${m} min` : `${m} min`;
}

/** Vertical "now" line on a DayRuler. */
export function NowNeedle({ start, end, lang = "en" }: { start: string; end: string; lang?: Lang }) {
  const now = useNow();
  if (!now) return null;
  const a = Date.parse(start);
  const b = Date.parse(end);
  const t = now.getTime();
  if (t < a || t > b) return null;
  const p = ((t - a) / (b - a)) * 100;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-ink" style={{ left: `${p}%` }}>
      <span className="absolute -top-0.5 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-ink ring-2 ring-bg" />
      <span className="sr-only">{L(lang, "Now", "अभी")}</span>
    </span>
  );
}

/** The sun on the SunArc at the current time (or nothing at night). */
export function ArcSun({ sunrise, sunset }: { sunrise: string; sunset: string }) {
  const now = useNow();
  if (!now) return null;
  const a = Date.parse(sunrise);
  const b = Date.parse(sunset);
  const t = now.getTime();
  if (t < a || t > b) return null;
  const p = arcPoint((t - a) / (b - a), ARC.cx, ARC.cy, ARC.r);
  return (
    <g aria-hidden>
      <circle cx={p.x} cy={p.y} r="22" fill="var(--sun)" opacity="0.22" />
      <circle cx={p.x} cy={p.y} r="12" fill="var(--sun)" stroke="#fff" strokeWidth="2.5" />
    </g>
  );
}

/** Big "right now" status for Choghadiya, with time left and the next good period. */
export function ChogNow({ slots, tz, lang = "en", date }: { slots: ChoghadiyaSlot[]; tz: string; lang?: Lang; date: string }) {
  const now = useNow();
  const nm = (n: string) => (lang === "hi" ? choghadiyaHi(n) : n);
  if (!now) return <div className="h-[132px]" aria-hidden />;
  const t = now.getTime();
  const cur = slots.find((s) => Date.parse(s.start) <= t && t < Date.parse(s.end));
  if (!cur) return <p className="text-body text-ink-2">{L(lang, `These timings are for ${date}.`, `ये समय ${date} के हैं।`)}</p>;
  const next = slots.find((s) => Date.parse(s.start) >= Date.parse(cur.end) && s.quality === "good");
  return (
    <div>
      <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{L(lang, "Right now", "अभी")}</p>
      <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-[2.6rem] leading-none font-semibold tracking-tight">{nm(cur.name)}</span>
        <span className={cx("rounded-full px-2.5 py-1 text-caption font-semibold", QUALITY_CLS[cur.quality])}>{QUALITY[cur.quality][lang]}</span>
      </div>
      <p className="mt-2 text-body text-ink-2">{CHOG_MEANING[cur.name]![lang]}</p>
      <p className="mt-3 text-body-sm">
        <span className="font-semibold tnum">
          {L(lang, "until", "")} {formatTime(cur.end, lang, tz)}
          {lang === "hi" ? " तक" : ""}
        </span>
        <span className="text-ink-3"> · {L(lang, `${left(Date.parse(cur.end) - t, lang)} left`, `${left(Date.parse(cur.end) - t, lang)} बाकी`)}</span>
      </p>
      {cur.quality !== "good" && next ? (
        <p className="mt-1 text-body-sm text-ink-2">
          {L(lang, "Next good time", "अगला शुभ समय")}: <span className="font-semibold text-mint">{nm(next.name)}</span> {formatTime(next.start, lang, tz)} – {formatTime(next.end, lang, tz)}
        </p>
      ) : null}
    </div>
  );
}

/** Choghadiya periods as a timeline, with the running one picked out. */
export function ChogTimeline({ slots, tz, lang = "en" }: { slots: ChoghadiyaSlot[]; tz: string; lang?: Lang }) {
  const now = useNow();
  const t = now?.getTime() ?? 0;
  return (
    <ol className="relative flex flex-col">
      {slots.map((s, i) => {
        const on = !!now && Date.parse(s.start) <= t && t < Date.parse(s.end);
        const past = !!now && Date.parse(s.end) <= t;
        return (
          <li key={s.start} className={cx("relative grid grid-cols-[5.6rem_1.25rem_minmax(0,1fr)] items-start gap-3 rounded-[16px] py-2.5 pe-3", on && "bg-violet/10 ring-1 ring-violet/40", past && "opacity-55")}>
            <span className="ps-3 pt-0.5 text-body-sm font-semibold tnum">{formatTime(s.start, lang, tz)}</span>
            <span className="relative flex h-full justify-center" aria-hidden>
              {i < slots.length - 1 ? <span className="absolute top-4 -bottom-3 w-px bg-line-2" /> : null}
              <span className={cx("relative mt-1 size-3.5 rounded-full ring-4 ring-bg", QUALITY_DOT[s.quality])} />
            </span>
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-body font-semibold">{lang === "hi" ? choghadiyaHi(s.name) : s.name}</span>
                <span className={cx("rounded-full px-2 py-0.5 text-micro font-semibold", QUALITY_CLS[s.quality])}>{QUALITY[s.quality][lang]}</span>
                {on ? <span className="rounded-full bg-violet px-2 py-0.5 text-micro font-semibold text-white">{L(lang, "Now", "अभी")}</span> : null}
              </span>
              <span className="mt-0.5 block text-caption text-ink-3">
                {CHOG_MEANING[s.name]![lang]} · {L(lang, "until", "")} {formatTime(s.end, lang, tz)}
                {lang === "hi" ? " तक" : ""}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** "Starts in…", "On now" or "Over for today" for a time window. */
export function WindowStatus({ w, lang = "en", what }: { w: TimeWindow | null; lang?: Lang; what: { en: string; hi: string } }) {
  const now = useNow();
  if (!now || !w) return <span className="inline-block h-8" aria-hidden />;
  const t = now.getTime();
  const a = Date.parse(w.start);
  const b = Date.parse(w.end);
  if (t < a)
    return <span className="inline-flex h-8 items-center gap-2 rounded-full bg-sun/14 px-3 text-body-sm font-semibold text-sun">{L(lang, `Starts in ${left(a - t, lang)}`, `${left(a - t, lang)} में शुरू`)}</span>;
  if (t < b)
    return (
      <span className="inline-flex h-8 items-center gap-2 rounded-full bg-rose/15 px-3 text-body-sm font-semibold text-rose">
        <span className="live-dot size-2 rounded-full bg-rose text-rose" />
        {L(lang, `${what.en} is on now · ends in ${left(b - t, lang)}`, `${what.hi} चल रहा है · ${left(b - t, lang)} में समाप्त`)}
      </span>
    );
  return <span className="inline-flex h-8 items-center gap-2 rounded-full bg-mint/14 px-3 text-body-sm font-semibold text-mint">{L(lang, "Over for today", "आज का समय बीत चुका")}</span>;
}

/** "Today", "Tomorrow" or "In 12 days" for a festival date. */
export function DaysLeft({ date, lang = "en" }: { date: string; lang?: Lang }) {
  const now = useNow();
  if (!now) return null;
  const today = new Date(now.getTime() + 330 * 60000).toISOString().slice(0, 10);
  const days = Math.round((Date.parse(date) - Date.parse(today)) / 86400000);
  if (days < 0) return null;
  const text = days === 0 ? L(lang, "Today", "आज") : days === 1 ? L(lang, "Tomorrow", "कल") : L(lang, `In ${days} days`, `${days} दिन में`);
  return <span className="rounded-full bg-violet/14 px-2.5 py-1 text-caption font-semibold text-violet">{text}</span>;
}
