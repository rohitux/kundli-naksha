import type { SignForecast } from "@naksha/core/rashifal";
import { SIGNS } from "@naksha/engine";
import { Briefcase, HeartHandshake, HeartPulse, Wallet } from "lucide-react";
import Link from "next/link";
import { PlanetOrb } from "@/components/charts/charts";
import { ZodiacIcon } from "@/components/ui/primitives";
import { planetName } from "@/lib/format";
import { ordHi } from "@/lib/site/hi-data";
import { type Lang, lp, tr } from "@/lib/site/lang";
import { SIGN_SLUGS, SIGN_WESTERN } from "./site-chrome";

const TONE_VAR = { good: "var(--mint)", mixed: "var(--sky)", careful: "var(--rose)" } as const;
/** Same hues, dark enough to pass AA as text on a light surface. Fills keep TONE_VAR. */
const TONE_INK = { good: "var(--mint-ink)", mixed: "var(--sky-ink)", careful: "var(--rose-ink)" } as const;
const TONE_WORD = { good: { en: "A good day", hi: "अच्छा दिन" }, mixed: { en: "A mixed day", hi: "मिला-जुला दिन" }, careful: { en: "Go gently", hi: "संभलकर चलें" } } as const;
const ORD = (n: number) => `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`;
const SWATCH: Record<string, string> = { Orange: "#f59e0b", White: "#f5f5f4", Red: "#ef4444", Green: "#22c55e", Yellow: "#facc15", "Light pink": "#f9a8d4", "Dark blue": "#1e3a8a" };

/** A score as a ring with the number inside. */
function ScoreRing({ score, tone, size = 56, stroke = 6 }: { score: number; tone: SignForecast["tone"]; size?: number; stroke?: number }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--fill-2)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={TONE_VAR[tone]} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${(score / 100) * c} ${c}`} />
      </svg>
      <span className="absolute text-body font-semibold tnum" style={{ fontSize: size * 0.3 }}>
        {score}
      </span>
    </span>
  );
}

export function RashifalSummary({ f, lang = "en" }: { f: SignForecast; lang?: Lang }) {
  const s = SIGNS[f.sign]!;
  const hi = lang === "hi";
  return (
    <Link
      href={`${lp(lang)}/rashifal/${SIGN_SLUGS[f.sign]}`}
      style={{ ["--tone" as string]: TONE_VAR[f.tone], ["--tone-ink" as string]: TONE_INK[f.tone] }}
      className="tool-card surface group flex flex-col gap-4 rounded-[26px] p-5"
      data-tone={f.tone}
    >
      <div className="flex items-center gap-3.5">
        <ZodiacIcon sign={f.sign} size={56} className="tool-icon" />
        <div className="min-w-0 flex-1">
          <p className="text-title-3 leading-tight">{hi ? s.hi : s.sa}</p>
          <p className="text-caption text-ink-3">{hi ? `${s.sa} · ${SIGN_WESTERN[f.sign]}` : `${SIGN_WESTERN[f.sign]} · ${s.hi}`}</p>
        </div>
        <ScoreRing score={f.score} tone={f.tone} />
      </div>
      <p className="line-clamp-2 text-body-sm text-ink-2">{hi ? f.headline.hi : f.headline.en}</p>
      <p className="mt-auto flex items-center justify-between text-caption font-semibold">
        <span style={{ color: "var(--tone-ink)" }}>{TONE_WORD[f.tone][lang]}</span>
        <span className="tool-arrow text-ink-3" aria-hidden>
          →
        </span>
      </p>
    </Link>
  );
}

/** The three highest-scoring signs today. */
export function RashifalBest({ forecasts, lang = "en" }: { forecasts: SignForecast[]; lang?: Lang }) {
  const best = [...forecasts].sort((a, b) => b.score - a.score).slice(0, 3);
  return (
    <div className="flex flex-wrap gap-2">
      {best.map((f, i) => (
        <Link key={f.sign} href={`${lp(lang)}/rashifal/${SIGN_SLUGS[f.sign]}`} className="flex items-center gap-2.5 rounded-full bg-fill py-1.5 ps-1.5 pe-4 hover:bg-fill-2">
          <ZodiacIcon sign={f.sign} size={30} />
          <span className="text-body-sm font-semibold">{lang === "hi" ? SIGNS[f.sign]!.hi : SIGNS[f.sign]!.sa}</span>
          <span className="text-caption font-semibold text-mint tnum">{f.score}</span>
          {i === 0 ? <span className="text-caption text-ink-3">· {tr(lang, "best today", "आज सबसे अच्छा")}</span> : null}
        </Link>
      ))}
    </div>
  );
}

const AREA_ICON = { career: Briefcase, money: Wallet, love: HeartHandshake, health: HeartPulse } as const;

export function RashifalDetail({ f, lang = "en" }: { f: SignForecast; lang?: Lang }) {
  const hi = lang === "hi";
  const s = SIGNS[f.sign]!;
  const areas: Array<[keyof SignForecast["areas"], string]> = [
    ["career", tr(lang, "Career and work", "करियर और काम")],
    ["money", tr(lang, "Money", "धन")],
    ["love", tr(lang, "Love and family", "प्रेम और परिवार")],
    ["health", tr(lang, "Health", "स्वास्थ्य")],
  ];
  const tone = (n: number): SignForecast["tone"] => (n >= 65 ? "good" : n >= 45 ? "mixed" : "careful");
  return (
    <div className="mt-8 flex flex-col gap-6">
      <section className="instrument grid items-center gap-6 rounded-[32px] p-5 sm:p-7 md:grid-cols-[auto_minmax(0,1fr)]">
        <div className="flex items-center gap-5">
          <ZodiacIcon sign={f.sign} size={96} />
          <ScoreRing score={f.score} tone={f.tone} size={112} stroke={10} />
        </div>
        <div>
          <p className="text-micro font-semibold tracking-wide uppercase" style={{ color: TONE_INK[f.tone] }}>
            {TONE_WORD[f.tone][lang]} · {f.score}/100
          </p>
          <p className="mt-2 text-title-2 leading-snug">{hi ? f.headline.hi : f.headline.en}</p>
          <p className="mt-3 text-body-sm text-ink-2">
            {tr(lang, `The Moon is passing through your ${ORD(f.moonHouse)} house today, counted from ${s.sa}.`, `आज चंद्रमा ${s.hi} राशि से ${ordHi(f.moonHouse)} भाव में है।`)}
          </p>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {areas.map(([k, label]) => {
          const a = f.areas[k];
          const Icon = AREA_ICON[k];
          const t = tone(a.score);
          return (
            <section key={k} className="surface flex flex-col rounded-[26px] p-5" style={{ ["--tone" as string]: TONE_VAR[t], ["--tone-ink" as string]: TONE_INK[t] }}>
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-[14px]" style={{ background: "color-mix(in oklab, var(--tone) 16%, transparent)", color: "var(--tone-ink)" }}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <h2 className="min-w-0 flex-1 text-title-3">{label}</h2>
                <span className="text-title-3 tnum" style={{ color: "var(--tone-ink)" }}>
                  {a.score}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-10 gap-1" aria-hidden>
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i} className="h-1.5 rounded-full" style={{ background: i < Math.round(a.score / 10) ? "var(--tone)" : "var(--fill-2)" }} />
                ))}
              </div>
              <p className="mt-4 text-body text-ink">{hi ? a.text.hi : a.text.en}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={tr(lang, "Why", "कारण")}>
                {a.why.map((w) => (
                  <li key={w.planet + w.house} className={`inline-flex items-center gap-1.5 rounded-full py-1 ps-1 pe-2.5 text-caption font-medium ${w.good ? "bg-mint/12 text-ink" : "bg-rose/10 text-ink"}`}>
                    <PlanetOrb id={w.planet} size={18} />
                    {hi ? `${planetName(w.planet, "hi")} · ${ordHi(w.house)} भाव` : `${planetName(w.planet, "en")} in your ${ORD(w.house)}`}
                    <span className={`size-1.5 rounded-full ${w.good ? "bg-mint" : "bg-rose"}`} aria-label={w.good ? tr(lang, "favourable", "अनुकूल") : tr(lang, "not favourable", "प्रतिकूल")} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <section aria-label={tr(lang, "At a glance", "एक नज़र में")} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface flex items-center gap-3.5 rounded-[22px] p-4">
          <span className="size-11 shrink-0 rounded-full shadow-[inset_0_0_0_1px_var(--line-2)]" style={{ background: SWATCH[f.lucky.colour.en] ?? "var(--fill-2)" }} aria-hidden />
          <span>
            <span className="block text-caption text-ink-3">{tr(lang, "Lucky colour", "शुभ रंग")}</span>
            <span className="block text-body font-semibold">{hi ? f.lucky.colour.hi : f.lucky.colour.en}</span>
          </span>
        </div>
        <div className="surface flex items-center gap-3.5 rounded-[22px] p-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-violet/14 text-title-3 text-violet tnum">{f.lucky.number}</span>
          <span>
            <span className="block text-caption text-ink-3">{tr(lang, "Lucky number", "शुभ अंक")}</span>
            <span className="block text-body font-semibold">{tr(lang, "From the day's lord", "वार के स्वामी से")}</span>
          </span>
        </div>
        <div className="surface flex items-center gap-3.5 rounded-[22px] p-4">
          <PlanetOrb id="saturn" size={44} />
          <span>
            <span className="block text-caption text-ink-3">{tr(lang, "Sade Sati", "साढ़ेसाती")}</span>
            <span className={`block text-body font-semibold ${f.sadeSati ? "text-sun" : ""}`}>{f.sadeSati ? tr(lang, "Running", "चल रही है") : tr(lang, "Not running", "नहीं")}</span>
          </span>
        </div>
        <div className="surface flex items-center gap-3.5 rounded-[22px] p-4">
          <PlanetOrb id="moon" size={44} />
          <span>
            <span className="block text-caption text-ink-3">{f.saturnCaution ? tr(lang, "Shani Dhaiya", "शनि ढैया") : tr(lang, "Moon today", "आज चंद्रमा")}</span>
            <span className="block text-body font-semibold">{f.saturnCaution ? (f.saturnCaution === 8 ? tr(lang, "Ashtama Shani", "अष्टम शनि") : tr(lang, "Kantaka Shani", "कंटक शनि")) : tr(lang, `Your ${ORD(f.moonHouse)} house`, `${ordHi(f.moonHouse)} भाव`)}</span>
          </span>
        </div>
      </section>
      <p className="text-caption text-ink-3">{tr(lang, "Read for your Moon sign (Rashi), from today's planetary transits with the classical gochara rules. Lucky colour and number follow the weekday lord.", "यह राशिफल आपकी चंद्र राशि से, आज के ग्रह गोचर और शास्त्रीय गोचर नियमों के आधार पर बना है। शुभ रंग और अंक वार के स्वामी ग्रह से लिए गए हैं।")}</p>
    </div>
  );
}

/** Every sign as a quick switcher. */
export function SignStrip({ current, lang = "en", base }: { current: number; lang?: Lang; base: string }) {
  return (
    <nav aria-label={tr(lang, "Other signs", "अन्य राशियाँ")} className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {SIGNS.map((s, j) => (
        <Link key={s.sa} href={`${base}/${SIGN_SLUGS[j]}`} aria-current={j === current ? "page" : undefined} className={`flex w-[4.6rem] shrink-0 flex-col items-center gap-1 rounded-[18px] px-1 py-2.5 text-caption font-semibold transition-colors ${j === current ? "bg-violet/15 text-ink ring-1 ring-violet" : "bg-fill text-ink-2 hover:bg-fill-2"}`}>
          <ZodiacIcon sign={j} size={30} />
          {lang === "hi" ? s.hi : s.sa}
        </Link>
      ))}
    </nav>
  );
}
