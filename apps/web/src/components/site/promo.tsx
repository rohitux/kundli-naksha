import { ArrowRight, Lock, Smartphone, Sparkles } from "lucide-react";
import Link from "next/link";
import { GlassIcon, type GlassIconName } from "@/components/ui/primitives";

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

type Lang = "en" | "hi";
const t = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);

/* ------------------------------------------------------------------ */
/* Kundli Pro: blurred key insights after a free result                 */
/* ------------------------------------------------------------------ */

export interface ProInsight {
  icon: GlassIconName;
  title: string;
  /** Shown in full: enough to show the reading is about this person. */
  teaser: string;
  /** Shown blurred. */
  locked: string;
}

/**
 * The free result stays complete; this adds the deeper readings Kundli Pro
 * gives, with the first line visible and the rest blurred.
 */
export function ProInsights({ items, lang = "en", title, className }: { items: ProInsight[]; lang?: Lang; title?: string; className?: string }) {
  return (
    <section aria-label={t(lang, "Kundli Pro insights", "कुंडली प्रो की झलक")} className={cx("pro-frame relative overflow-hidden rounded-[28px] p-5 sm:p-6", className)}>
      <div aria-hidden className="pointer-events-none absolute -end-16 -top-20 size-56 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--rose)_30%,transparent),transparent)]" />
      <div className="relative flex flex-wrap items-center gap-2">
        <span className="pro-chip">PRO</span>
        <p className="text-title-3">{title ?? t(lang, "Your deeper reading", "आपकी कुंडली का विस्तृत फलादेश")}</p>
      </div>
      <p className="relative mt-1 text-body-sm text-ink-2">{t(lang, "Kundli Pro (₹251, one-time) reads your whole chart with AI and the full dashboard. A preview:", "कुंडली प्रो (₹251, एकमुश्त) में आपकी पूरी कुंडली का विश्लेषण होता है। उसकी एक झलक:")}</p>
      <ul className="relative mt-4 grid gap-2.5">
        {items.map((it) => (
          <li key={it.title} className="rounded-[20px] bg-fill p-4">
            <div className="flex items-center gap-2.5">
              <GlassIcon name={it.icon} size={30} className="shrink-0" />
              <p className="min-w-0 flex-1 text-body-sm font-semibold">{it.title}</p>
              <Lock className="size-4 shrink-0 text-ink-3" strokeWidth={2.2} aria-hidden />
            </div>
            <p className="mt-2 text-body-sm text-ink-2">{it.teaser}</p>
            <div className="relative mt-1">
              <p aria-hidden className="pro-blur text-body-sm text-ink-2">
                {it.locked}
              </p>
              <span className="sr-only">{t(lang, "The rest of this reading is part of Kundli Pro.", "पूरा फलादेश कुंडली प्रो में है।")}</span>
              <Link href={lang === "hi" ? "/hi/kundli-pro" : "/kundli-pro"} tabIndex={-1} aria-hidden className="lock-chip absolute start-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full px-3 py-1.5 text-caption font-semibold text-ink">
                <Sparkles className="size-3.5 text-sun" strokeWidth={2.4} />
                {t(lang, "Unlock in Pro", "प्रो में पढ़ें")}
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <div className="relative mt-4 flex flex-wrap items-center gap-2.5">
        <Link href={lang === "hi" ? "/hi/kundli-pro" : "/kundli-pro"} className="pro-glow pressable inline-flex h-11 items-center gap-2 rounded-full px-5 text-body-sm font-semibold">
          <Sparkles className="size-4" strokeWidth={2.4} aria-hidden />
          {t(lang, "Unlock for ₹251", "₹251 में पूरा पढ़ें")}
        </Link>
        <Link href={lang === "hi" ? "/hi/kundli-pro#demo" : "/kundli-pro#demo"} className="pressable inline-flex h-11 items-center gap-1.5 rounded-full bg-fill-2 px-4 text-body-sm font-semibold text-ink hover:bg-hover">
          {t(lang, "Try the live demo", "डेमो देखें")}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <span className="inline-flex items-center gap-1.5 text-caption text-ink-3">
          <Smartphone className="size-3.5" aria-hidden />
          {t(lang, "iPhone & Android app coming soon", "iPhone और Android ऐप जल्द आ रहा है")}
        </span>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Phone apps: coming soon                                              */
/* ------------------------------------------------------------------ */

function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
      <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.73-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.33-3.54ZM14.18 6.13c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.59-2.57 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23Z" />
    </svg>
  );
}

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-[17px]" aria-hidden>
      <path d="M4.2 2.6c-.25.26-.4.67-.4 1.2v16.4c0 .53.15.94.4 1.2l9.1-9.4-9.1-9.4Z" fill="#7cd3ff" />
      <path d="m16.3 15.1-3-3 3-3.1 3.6 2.1c1 .6 1 1.6 0 2.1l-3.6 1.9Z" fill="#ffd54a" />
      <path d="M16.3 15.1 13.3 12l-9.1 9.4c.34.36.9.4 1.53.04l10.57-6.34Z" fill="#ff5a7a" />
      <path d="M16.3 8.9 5.73 2.56C5.1 2.2 4.54 2.24 4.2 2.6l9.1 9.4 3-3.1Z" fill="#5ef0a6" />
    </svg>
  );
}

function StoreBadge({ store, lang }: { store: "ios" | "android"; lang: Lang }) {
  return (
    <span className="inline-flex h-12 items-center gap-2.5 rounded-[16px] bg-black/35 ps-3 pe-4 text-white ring-1 ring-white/20 backdrop-blur-md">
      {store === "ios" ? <AppleGlyph /> : <PlayGlyph />}
      <span className="leading-tight">
        <span className="block text-[10px] font-semibold tracking-wide text-white/60 uppercase">{t(lang, "Coming soon on", "जल्द आ रहा है")}</span>
        <span className="block text-body-sm font-semibold">{store === "ios" ? "App Store" : "Google Play"}</span>
      </span>
    </span>
  );
}

/** A glossy 3D glass tile with one of the site's glass icons, floating at a given depth. */
function GlassTile({ icon, size, className, blur = false }: { icon: GlassIconName; size: number; className?: string; blur?: boolean }) {
  return (
    <span aria-hidden className={cx("promo-tile pointer-events-none absolute grid place-items-center", blur && "promo-tile-far", className)} style={{ width: size, height: size, borderRadius: size * 0.3 }}>
      <GlassIcon name={icon} size={Math.round(size * 0.62)} />
    </span>
  );
}

/** A tilted 3D phone showing the app's lock screen: the day's tithi, the time, and two reminders. */
function Phone3D({ lang }: { lang: Lang }) {
  return (
    <div aria-hidden className="relative mx-auto -mb-24 h-[460px] w-[270px] sm:h-[560px] sm:w-[320px] md:-mb-24">
      <div className="promo-beam absolute -inset-x-24 top-1/3 h-40 -rotate-12" />
      <div className="float-b absolute inset-0">
        <div className="phone-3d absolute inset-0">
          <div className="phone-bezel relative size-full">
            <span className="absolute -start-[3px] top-[22%] h-12 w-[3px] rounded-s-full bg-[#b9b6cc]" />
            <span className="absolute -start-[3px] top-[34%] h-16 w-[3px] rounded-s-full bg-[#b9b6cc]" />
            <span className="absolute -end-[3px] top-[28%] h-20 w-[3px] rounded-e-full bg-[#8d8aa3]" />
            <div className="lock-wall relative size-full overflow-hidden">
              <svg viewBox="0 0 300 600" className="absolute inset-0 size-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="promo-arc" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#fff" stopOpacity="0" />
                    <stop offset="0.55" stopColor="#f5d0fe" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M-40 430 C 60 300, 220 300, 340 380" fill="none" stroke="url(#promo-arc)" strokeWidth="2.5" />
                <path d="M-40 470 C 80 350, 230 360, 340 430" fill="none" stroke="url(#promo-arc)" strokeWidth="1.2" opacity="0.7" />
                <circle cx="230" cy="372" r="110" fill="#e9d5ff" opacity="0.18" />
              </svg>
              <span className="lock-flare absolute start-[68%] top-[60%] size-24 -translate-x-1/2 -translate-y-1/2" />
              <span className="absolute start-1/2 top-3 h-6 w-[38%] -translate-x-1/2 rounded-full bg-black" />
              <div className="relative px-5 pt-14 text-center text-white">
                <p className="text-[13px] font-semibold text-white/85">{t(lang, "Kartik Shukla Ekadashi", "कार्तिक शुक्ल एकादशी")}</p>
                <p className="mt-1 text-[70px] leading-none font-semibold tracking-[-0.04em] tnum sm:text-[84px]">6:42</p>
                <p className="mt-1 text-[11px] font-medium text-white/70">{t(lang, "Sunrise in Delhi", "दिल्ली में सूर्योदय")}</p>
              </div>
              <div className="absolute inset-x-3.5 bottom-[19%] flex flex-col gap-2">
                {(
                  [
                    ["bell", t(lang, "Dev Uthani Ekadashi", "देवउठनी एकादशी"), t(lang, "Fast today · parana tomorrow 6:44 am", "आज व्रत · पारण कल सुबह 6:44")],
                    ["shield", t(lang, "Rahu Kaal at 1:32 pm", "राहु काल दोपहर 1:32 से"), t(lang, "Start new work before noon", "नया काम दोपहर से पहले शुरू करें")],
                  ] as Array<[GlassIconName, string, string]>
                ).map(([icon, a, b]) => (
                  <div key={a} className="flex items-center gap-2.5 rounded-[18px] bg-white/20 p-2.5 text-start text-white ring-1 ring-white/25 backdrop-blur-md">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-white/25">
                      <GlassIcon name={icon} size={22} />
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block truncate text-[11px] font-semibold">{a}</span>
                      <span className="block truncate text-[10px] text-white/75">{b}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Phone apps coming soon, with Kundli Pro on the web today. Shown on every public page. */
export function AppPromo({ lang = "en", className }: { lang?: Lang; className?: string }) {
  const hi = lang === "hi";
  return (
    <section aria-labelledby="app-promo" className={cx("promo-stage relative isolate mt-14 overflow-hidden rounded-[36px] text-white", className)} data-theme="dark">
      <div aria-hidden className="promo-dust absolute inset-0 -z-10" />
      <GlassTile icon="today" size={54} className="float-c start-[34%] top-[5%] hidden -rotate-12 md:grid" blur />
      <GlassTile icon="bell" size={64} className="float-a start-[43%] top-[14%] hidden rotate-[10deg] md:grid" />
      <GlassTile icon="nakshatra" size={56} className="float-b end-[6%] top-[9%] rotate-[14deg]" />
      <GlassTile icon="panchang" size={70} className="float-a start-[46%] bottom-[12%] hidden -rotate-[8deg] md:grid" />
      <GlassTile icon="ask" size={50} className="float-c end-[4%] bottom-[16%] hidden rotate-[18deg] sm:grid" blur />
      <GlassTile icon="kundli" size={84} className="float-b -start-6 -bottom-6 -rotate-[16deg]" blur />
      <div className="relative grid items-center gap-8 px-6 pt-10 sm:px-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:pt-14">
        <div className="text-center md:pb-14 md:text-start">
          <p className="text-caption font-semibold tracking-wide text-white/70">kundlinaksha.com</p>
          <p className="promo-badge mt-4 inline-flex h-10 -rotate-3 items-center gap-2 rounded-[14px] px-4 text-body-sm font-semibold">
            <Sparkles className="size-4" aria-hidden />
            {t(lang, "Coming soon!", "जल्द आ रहा है!")}
          </p>
          <h2 id="app-promo" className="mx-auto mt-5 max-w-[14ch] text-[2.3rem] leading-[1.02] font-bold tracking-[-0.035em] [text-shadow:0_6px_30px_rgb(40_0_90/0.35)] sm:text-[3.2rem] md:mx-0">
            {hi ? "कुंडली नक्शा, अब आपकी जेब में!" : "Kundli Naksha, in your pocket!"}
          </h2>
          <p className="mt-3 text-[1.15rem] font-bold text-[#d4f84a] sm:text-[1.35rem]">{t(lang, "On iPhone & Android", "iPhone और Android पर")}</p>
          <p className="mx-auto mt-3 max-w-[40ch] text-body text-white/85 md:mx-0">
            {hi ? (
              <>
                हर सुबह दिन का पंचांग, व्रत-त्योहार की <span className="font-semibold text-[#d4f84a]">समय पर याद</span>, और <span className="font-semibold text-[#d4f84a]">बिना इंटरनेट</span> भी आपकी पूरी कुंडली।
              </>
            ) : (
              <>
                Your Panchang every morning, <span className="font-semibold text-[#d4f84a]">on-time</span> festival and Ekadashi reminders, and your full Kundli <span className="font-semibold text-[#d4f84a]">even offline</span>.
              </>
            )}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
            <StoreBadge store="ios" lang={lang} />
            <StoreBadge store="android" lang={lang} />
          </div>
          <Link href={hi ? "/hi/kundli-pro" : "/kundli-pro"} className="promo-price pressable mt-5 inline-flex h-12 items-center gap-3 rounded-full ps-5 pe-1.5 text-body-sm font-semibold text-white">
            {t(lang, "Kundli Pro on the web today", "आज ही वेब पर कुंडली प्रो")}
            <span className="inline-flex h-9 items-center rounded-full bg-white px-4 text-body font-bold text-[#1e0b4f] tnum">₹251</span>
          </Link>
        </div>
        <Phone3D lang={lang} />
      </div>
    </section>
  );
}
