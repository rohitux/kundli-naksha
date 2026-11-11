/**
 * Visual "instruments" for the daily pages: a day ruler with coloured time bands,
 * the sun's arc split into Choghadiya periods, the Moon's phase, and the weekday
 * grid behind Rahu Kaal. Pure markup, so they render on the server; live parts
 * (the "now" needle, the sun) come from ./live.
 */
import type { ReactNode } from "react";
import { formatTime } from "@/lib/format";

type Lang = "en" | "hi";
export type Tone = "good" | "neutral" | "bad" | "rahu" | "yama" | "gulika" | "abhijit";

/** What each Choghadiya is traditionally good for. */
export const CHOG_MEANING: Record<string, { en: string; hi: string }> = {
  Amrit: { en: "Nectar: the best time for any work", hi: "अमृत: हर काम के लिए श्रेष्ठ" },
  Shubh: { en: "Auspicious: ceremonies, marriage, worship", hi: "शुभ: मांगलिक कार्य, विवाह, पूजा" },
  Labh: { en: "Gain: business, study, purchases", hi: "लाभ: व्यापार, पढ़ाई, ख़रीदारी" },
  Char: { en: "Moving: good for travel", hi: "चर: यात्रा के लिए अच्छा" },
  Udveg: { en: "Restless: avoid new beginnings", hi: "उद्वेग: नया काम टालें" },
  Rog: { en: "Illness: avoid new beginnings", hi: "रोग: नया काम टालें" },
  Kaal: { en: "Loss: avoid new beginnings", hi: "काल: नया काम टालें" },
};

const pct = (t: number, a: number, b: number) => Math.max(0, Math.min(100, ((t - a) / (b - a)) * 100));
const r2 = (n: number) => Math.round(n * 100) / 100;

export const TONE_BG: Record<Tone, string> = {
  good: "bg-mint",
  neutral: "bg-sky",
  bad: "bg-rose",
  rahu: "bg-rose",
  yama: "bg-sun",
  gulika: "bg-violet",
  abhijit: "bg-mint",
};
export const TONE_VAR: Record<Tone, string> = {
  good: "var(--mint)",
  neutral: "var(--sky)",
  bad: "var(--rose)",
  rahu: "var(--rose)",
  yama: "var(--sun)",
  gulika: "var(--violet)",
  abhijit: "var(--mint)",
};

function hourTicks(startMs: number, endMs: number, tz: string, lang: Lang, every = 2) {
  const out: Array<{ at: number; label: string }> = [];
  const first = Math.ceil(startMs / 3600000) * 3600000;
  for (let t = first; t <= endMs; t += 3600000) {
    const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: tz }).format(new Date(t)));
    if (h % every !== 0) continue;
    out.push({ at: pct(t, startMs, endMs), label: new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { hour: "numeric", timeZone: tz }).format(new Date(t)) });
  }
  return out;
}

/** A horizontal timeline from `start` to `end` with coloured bands and hour ticks. */
export function DayRuler({
  start,
  end,
  bands,
  tz,
  lang = "en",
  height = "h-14",
  ticks = true,
  every = 2,
  labels = true,
  children,
  className = "",
}: {
  start: string;
  end: string;
  bands: Array<{ start: string; end: string; tone: Tone; label?: string }>;
  tz: string;
  lang?: Lang;
  height?: string;
  ticks?: boolean;
  every?: number;
  labels?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  const a = Date.parse(start);
  const b = Date.parse(end);
  return (
    <div className={className}>
      <div className={`day-ruler relative ${height} overflow-hidden rounded-[16px]`}>
        {ticks
          ? hourTicks(a, b, tz, lang, 1).map((t) => <span key={t.at} aria-hidden className="absolute inset-y-0 w-px bg-line" style={{ left: `${r2(t.at)}%` }} />)
          : null}
        {bands.map((band) => {
          const l = pct(Date.parse(band.start), a, b);
          const w = pct(Date.parse(band.end), a, b) - l;
          if (w <= 0) return null;
          return (
            <span
              key={band.start + band.tone}
              title={band.label ? `${band.label}: ${formatTime(band.start, lang, tz)} – ${formatTime(band.end, lang, tz)}` : undefined}
              className={`absolute inset-y-1.5 flex items-center justify-center overflow-hidden rounded-[10px] ${TONE_BG[band.tone]} text-[11px] font-semibold text-white/95 shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]`}
              style={{ left: `${r2(l)}%`, width: `${r2(w)}%` }}
            >
              {labels && band.label && w > 9 ? <span className="truncate px-1.5">{band.label}</span> : null}
            </span>
          );
        })}
        {children}
      </div>
      {ticks ? (
        <div className="relative mt-1.5 h-4 text-[10.5px] text-ink-3 tnum" aria-hidden>
          {hourTicks(a, b, tz, lang, every).map((t) => (
            <span key={t.at} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${r2(Math.min(96, Math.max(4, t.at)))}%` }}>
              {t.label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Point on the sun's arc: angle 180° at sunrise (left) to 0° at sunset (right). */
export function arcPoint(fraction: number, cx: number, cy: number, r: number) {
  const ang = Math.PI * (1 - fraction);
  return { x: r2(cx + r * Math.cos(ang)), y: r2(cy - r * Math.sin(ang)) };
}

function arcPath(f0: number, f1: number, cx: number, cy: number, r: number) {
  const p0 = arcPoint(f0, cx, cy, r);
  const p1 = arcPoint(f1, cx, cy, r);
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 1 ${p1.x} ${p1.y}`;
}

export const ARC = { w: 420, h: 236, cx: 210, cy: 214, r: 176 };

/**
 * The day as the sun's arc, cut into its eight Choghadiya periods and coloured
 * good, travel or avoid. `children` is an SVG layer (the live sun).
 */
export function SunArc({ slots, sunrise, sunset, tz, lang = "en", names, children }: { slots: Array<{ start: string; end: string; quality: "good" | "neutral" | "bad"; name: string }>; sunrise: string; sunset: string; tz: string; lang?: Lang; names: (n: string) => string; children?: ReactNode }) {
  const a = Date.parse(sunrise);
  const b = Date.parse(sunset);
  const { w, h, cx, cy, r } = ARC;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label={lang === "hi" ? "दिन के आठ चौघड़िया, सूर्योदय से सूर्यास्त" : "The day's eight Choghadiya periods, sunrise to sunset"}>
      <defs>
        <radialGradient id="arc-glow" cx="50%" cy="100%" r="80%">
          <stop offset="0%" stopColor="var(--sun)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--sun)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={`M ${cx - r - 24} ${cy} A ${r + 24} ${r + 24} 0 0 1 ${cx + r + 24} ${cy} Z`} fill="url(#arc-glow)" />
      <path d={arcPath(0, 1, cx, cy, r)} fill="none" stroke="var(--fill-2)" strokeWidth="30" strokeLinecap="round" />
      {slots.map((s) => {
        const f0 = (Date.parse(s.start) - a) / (b - a);
        const f1 = (Date.parse(s.end) - a) / (b - a);
        const mid = arcPoint((f0 + f1) / 2, cx, cy, r - 36);
        return (
          <g key={s.start}>
            <path d={arcPath(f0 + 0.004, f1 - 0.004, cx, cy, r)} fill="none" stroke={TONE_VAR[s.quality]} strokeWidth="26" strokeLinecap="butt" opacity="0.92" />
            <text x={mid.x} y={mid.y} textAnchor="middle" dominantBaseline="middle" className="fill-current text-[11px] font-semibold" style={{ fill: "var(--text-2)" }}>
              {names(s.name)}
            </text>
          </g>
        );
      })}
      <line x1={cx - r - 30} y1={cy} x2={cx + r + 30} y2={cy} stroke="var(--line-2)" strokeWidth="1.5" strokeDasharray="3 5" />
      <text x={cx - r} y={cy + 18} textAnchor="middle" className="text-[11px] font-semibold tnum" style={{ fill: "var(--text-3)" }}>
        {formatTime(sunrise, lang, tz)}
      </text>
      <text x={cx + r} y={cy + 18} textAnchor="middle" className="text-[11px] font-semibold tnum" style={{ fill: "var(--text-3)" }}>
        {formatTime(sunset, lang, tz)}
      </text>
      {children}
    </svg>
  );
}

/** The Moon's phase for a tithi (0–29): lit on the right while waxing, on the left while waning. */
/** Share of the Moon's disc that is lit for a tithi (0–29), 0–100. */
export const moonLit = (tithi: number) => Math.round(((1 - Math.cos(2 * Math.PI * ((tithi + 0.5) / 30))) / 2) * 100);

export function MoonDisc({ tithi, size = 120, label }: { tithi: number; size?: number; label?: string }) {
  const f = (tithi + 0.5) / 30;
  const r = 50;
  const k = Math.cos(2 * Math.PI * f);
  const rx = r2(Math.abs(k) * r);
  const waxing = f < 0.5;
  // Lit region: half disc on the lit side plus (or minus) the terminator ellipse.
  const litSide = waxing ? 1 : 0;
  const half = `M 50 0 A 50 50 0 0 ${litSide} 50 100`;
  // Crescent (k > 0): the terminator bulges toward the lit side; gibbous: away from it.
  const term = `A ${rx} 50 0 0 ${k > 0 ? 1 - litSide : litSide} 50 0`;
  return (
    <svg viewBox="-6 -6 112 112" width={size} height={size} role="img" aria-label={label}>
      <defs>
        <radialGradient id="moon-lit" cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="100%" stopColor="#e8dcc0" />
        </radialGradient>
        <filter id="moon-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <circle cx="50" cy="50" r="52" fill="#f6e7b8" opacity="0.16" filter="url(#moon-glow)" />
      {/* The dark side keeps a faint earthshine so a thin crescent still reads as the Moon. */}
      <circle cx="50" cy="50" r={r} fill="var(--moon-dark-1)" opacity="0.55" stroke="var(--moon-rim)" />
      <path d={`${half} ${term} Z`} fill="url(#moon-lit)" />
      <circle cx="34" cy="38" r="5" fill="#000" opacity="0.05" />
      <circle cx="60" cy="64" r="8" fill="#000" opacity="0.05" />
      <circle cx="66" cy="32" r="3.5" fill="#000" opacity="0.05" />
    </svg>
  );
}

const RAHU_PART = [8, 2, 7, 5, 6, 4, 3]; // Sunday … Saturday: which eighth of the day is Rahu Kaal
const WD_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WD_HI = ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"];

/** Which eighth of the daytime is Rahu Kaal on each weekday. */
export function RahuWeekdayGrid({ today, lang = "en" }: { today: number; lang?: Lang }) {
  return (
    <div role="table" aria-label={lang === "hi" ? "हर वार में राहु काल दिन का कौन-सा भाग है" : "Which part of the day Rahu Kaal falls in, by weekday"} className="flex flex-col gap-1.5">
      <div role="row" className="grid grid-cols-[3.2rem_repeat(8,minmax(0,1fr))] gap-1.5 text-center text-[10.5px] font-semibold text-ink-3">
        <span role="columnheader" />
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} role="columnheader">
            {i + 1}
          </span>
        ))}
      </div>
      {[1, 2, 3, 4, 5, 6, 0].map((wd) => (
        <div key={wd} role="row" className={`grid grid-cols-[3.2rem_repeat(8,minmax(0,1fr))] items-center gap-1.5 rounded-[10px] ${wd === today ? "bg-violet/10 ring-1 ring-violet/40" : ""}`}>
          <span role="rowheader" className={`ps-2 text-caption font-semibold ${wd === today ? "text-violet" : "text-ink-2"}`}>
            {(lang === "hi" ? WD_HI : WD_EN)[wd]}
          </span>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} role="cell" aria-label={i + 1 === RAHU_PART[wd] ? (lang === "hi" ? "राहु काल" : "Rahu Kaal") : undefined} className={`h-6 rounded-[6px] ${i + 1 === RAHU_PART[wd] ? "bg-rose shadow-[0_4px_12px_-4px_var(--rose)]" : "bg-fill-2"}`} />
          ))}
        </div>
      ))}
      <p className="mt-1 text-caption text-ink-3">{lang === "hi" ? "सूर्योदय से सूर्यास्त तक दिन के आठ बराबर भाग। लाल भाग उस वार का राहु काल है।" : "The daytime (sunrise to sunset) split into eight equal parts. The red part is that weekday's Rahu Kaal."}</p>
    </div>
  );
}
