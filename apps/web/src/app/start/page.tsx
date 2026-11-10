"use client";

import { type Chart, currentDasha, formatOffset, type PlanetId, vimshottari } from "@naksha/engine";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { BirthForm } from "@/components/birth-form";
import { NorthChart, PlanetOrb, SkyDial, SouthChart } from "@/components/charts/charts";
import { PlanetSheet, TermSheet } from "@/components/kundli/detail-sheets";
import { Wordmark } from "@/components/shell/brand";
import { Aurora, Button, cx, GlassIcon, type GlassIconName, ZodiacIcon } from "@/components/ui/primitives";
import { getChart } from "@/lib/chart-hooks";
import { dms, formatDate, nakshatraName, planetName, signName } from "@/lib/format";
import { LOCALES, useT } from "@/lib/i18n";
import { GLOSSARY, pick, SIGN_KB } from "@/lib/kb";
import { store, useAppState } from "@/lib/store";
import type { Interest, Profile } from "@/lib/types";

type Step = "welcome" | "language" | "interests" | "birth" | "generating" | "discovery" | "question";
const ORDER: Step[] = ["welcome", "language", "interests", "birth", "generating", "discovery", "question"];

const INTEREST_ICON: Record<Interest, GlassIconName> = {
  understand: "kundli",
  career: "transit",
  love: "insight",
  marriage: "match",
  daily: "today",
  learn: "learn",
  dashas: "dasha",
};

export default function StartPage() {
  const { t, locale } = useT();
  const settings = useAppState((s) => s.settings);
  const ready = useAppState((s) => s.ready);
  const hasProfiles = useAppState((s) => s.profiles.length > 0);
  const [step, setStep] = useState<Step>("welcome");
  const [profile, setProfile] = useState<Profile | null>(null);
  const router = useRouter();
  const idx = ORDER.indexOf(step);
  const chart = useMemo(() => (profile ? getChart(profile, settings) : null), [profile, settings]);

  const next = () => setStep(ORDER[Math.min(ORDER.length - 1, idx + 1)]!);
  const back = () => setStep(ORDER[Math.max(0, idx - 1)]!);

  return (
    <div className="relative min-h-dvh overflow-hidden bg-bg">
      {step !== "welcome" ? <Aurora tone={step === "generating" || step === "discovery" ? "violet" : step === "question" ? "rose" : "ocean"} /> : null}
      {step !== "welcome" ? (
        <header className="relative z-10 mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 pt-[env(safe-area-inset-top)] sm:px-8">
          {idx > 0 && step !== "generating" && step !== "discovery" ? (
            <button onClick={back} aria-label={t("common.back")} className="pressable glass grid size-11 place-items-center rounded-full">
              <ArrowLeft className="size-5" strokeWidth={2} />
            </button>
          ) : (
            <span className="size-11" />
          )}
          <ol className="flex flex-1 items-center justify-center gap-1.5" aria-label="Progress">
            {ORDER.slice(1).map((s, i) => (
              <li key={s} aria-current={s === step ? "step" : undefined} className="relative h-1.5 w-full max-w-12 overflow-hidden rounded-full bg-card-3">
                <motion.span className="absolute inset-0 origin-left rounded-full bg-primary" initial={false} animate={{ scaleX: i + 1 <= idx ? 1 : 0 }} transition={{ type: "spring", duration: 0.6, bounce: 0 }} />
                <span className="sr-only">{`Step ${i + 1} of ${ORDER.length - 1}`}</span>
              </li>
            ))}
          </ol>
          {step === "language" || step === "interests" || step === "question" ? (
            <button
              onClick={() => (step === "question" ? (store.setSettings({ onboarded: true }), router.push("/today")) : next())}
              className="pressable h-11 rounded-full px-4 text-body-sm font-semibold text-ink-2 hover:bg-hover hover:text-ink"
            >
              {t("common.skip")}
            </button>
          ) : (
            <span className="size-11" />
          )}
        </header>
      ) : null}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }} transition={{ type: "spring", duration: 0.55, bounce: 0.1 }} className="relative">
          {step === "welcome" ? <Welcome onStart={next} hasProfiles={ready && hasProfiles} /> : null}

          {step === "language" ? (
            <StepFrame title={t("onboarding.languageTitle")} body={t("onboarding.languageBody")}>
              <div role="radiogroup" aria-label={t("onboarding.languageTitle")} className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {LOCALES.map((l, i) => {
                  const active = settings.locale === l.code;
                  return (
                    <motion.button
                      key={l.code}
                      role="radio"
                      aria-checked={active}
                      disabled={!l.ready}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.03 }}
                      whileTap={l.ready ? { scale: 0.96 } : undefined}
                      onClick={() => store.setSettings({ locale: l.code })}
                      className={cx(
                        "relative flex flex-col items-start gap-3 rounded-[24px] p-4 text-start transition-[background-color,box-shadow] duration-200",
                        active ? "bg-card shadow-[0_0_0_2px_var(--violet),var(--shadow-lg)]" : "surface hover:bg-card-2",
                        !l.ready && "cursor-not-allowed opacity-45",
                      )}
                    >
                      <span className={cx("grid size-12 place-items-center rounded-[16px] text-title-2", active ? "bg-gradient-to-br from-violet to-rose text-white" : "bg-card-2 text-ink")} lang={l.code}>
                        {l.native.slice(0, 1)}
                      </span>
                      <span>
                        <span className="block text-body font-semibold" lang={l.code}>
                          {l.native}
                        </span>
                        <span className="block text-caption text-ink-3">{l.ready ? l.english : t("onboarding.inPreparation")}</span>
                      </span>
                      <AnimatePresence>
                        {active ? (
                          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", bounce: 0.5 }} className="absolute end-3 top-3 grid size-6 place-items-center rounded-full bg-violet text-white">
                            <Check className="size-3.5" strokeWidth={3} />
                          </motion.span>
                        ) : null}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </div>
              <Button size="lg" className="mt-8 w-full sm:w-auto" onClick={next}>
                {t("common.continue")}
                <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden />
              </Button>
            </StepFrame>
          ) : null}

          {step === "interests" ? (
            <StepFrame title={t("onboarding.interestsTitle")} body={t("onboarding.interestsBody")}>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {(["understand", "career", "love", "marriage", "daily", "learn", "dashas"] as Interest[]).map((i, n) => {
                  const on = settings.interests.includes(i);
                  return (
                    <motion.button
                      key={i}
                      aria-pressed={on}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + n * 0.035 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => store.setSettings({ interests: on ? settings.interests.filter((x) => x !== i) : [...settings.interests, i] })}
                      className={cx(
                        "relative flex min-h-[124px] flex-col justify-between gap-3 rounded-[24px] p-4 text-start transition-[background-color,box-shadow] duration-200",
                        on ? "bg-card shadow-[0_0_0_2px_var(--violet),var(--shadow-lg)]" : "surface hover:bg-card-2",
                      )}
                    >
                      <motion.span animate={{ rotate: on ? [0, -8, 6, 0] : 0, scale: on ? 1.06 : 1 }} transition={{ duration: 0.45 }} className="inline-block origin-bottom">
                        <GlassIcon name={INTEREST_ICON[i]} size={44} />
                      </motion.span>
                      <span className="text-body font-semibold leading-snug">{t(`onboarding.interests.${i}`)}</span>
                      <span className={cx("absolute end-3 top-3 grid size-6 place-items-center rounded-full border-2 transition-colors", on ? "border-violet bg-violet text-white" : "border-line-2")}>
                        <AnimatePresence>{on ? <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check className="size-3.5" strokeWidth={3} /></motion.span> : null}</AnimatePresence>
                      </span>
                    </motion.button>
                  );
                })}
              </div>
              <Button size="lg" className="mt-8 w-full sm:w-auto" onClick={next}>
                {t("common.continue")}
                <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden />
              </Button>
            </StepFrame>
          ) : null}

          {step === "birth" ? (
            <StepFrame title={t("onboarding.birthTitle")} body={t("onboarding.birthBody")}>
              <div className="surface rounded-[32px] p-5 sm:p-7">
                <BirthForm
                  mode="self"
                  initial={profile}
                  onSubmit={(p) => {
                    store.upsertProfile(p);
                    store.update({ activeProfileId: p.id });
                    setProfile(p);
                    next();
                  }}
                />
              </div>
            </StepFrame>
          ) : null}

          {step === "generating" && profile && chart ? <Generating profile={profile} chart={chart} onDone={next} /> : null}
          {step === "discovery" && chart ? <Discovery chart={chart} onNext={next} /> : null}
          {step === "question" && chart ? (
            <StepFrame title={t("onboarding.firstQuestionTitle")} body={t("onboarding.firstQuestionBody")}>
              <div className="flex flex-col gap-2.5">
                {firstQuestions(locale, settings.interests).map((q, i) => (
                  <motion.button
                    key={q}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, type: "spring", bounce: 0.2 }}
                    whileHover={{ x: 4 }}
                    onClick={() => {
                      store.setSettings({ onboarded: true });
                      router.push(`/ask?q=${encodeURIComponent(q)}`);
                    }}
                    className="pressable surface flex min-h-16 items-center gap-4 rounded-[24px] p-3 pe-5 text-start text-body-lg font-medium hover:bg-card-2"
                  >
                    <GlassIcon name="ask" size={40} />
                    <span className="flex-1">{q}</span>
                    <ArrowRight className="size-5 shrink-0 text-ink-3" strokeWidth={2} aria-hidden />
                  </motion.button>
                ))}
              </div>
              <Button
                variant="secondary"
                size="lg"
                className="mt-6"
                onClick={() => {
                  store.setSettings({ onboarded: true });
                  router.push("/today");
                }}
              >
                <GlassIcon name="today" size={24} />
                {t("onboarding.goToToday")}
              </Button>
            </StepFrame>
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function firstQuestions(locale: string, interests: Interest[]): string[] {
  const hi = locale === "hi";
  const all: Record<string, string> = hi
    ? {
        understand: "मेरी कुंडली की सबसे महत्वपूर्ण बातें क्या हैं?",
        career: "मेरी कुंडली करियर के बारे में पारंपरिक रूप से क्या कहती है?",
        marriage: "मेरा सप्तम भाव क्या दर्शाता है?",
        love: "मेरी कुंडली में शुक्र का क्या अर्थ है?",
        dashas: "मेरी वर्तमान महादशा समझाइए।",
        daily: "आज कौन-से गोचर मेरी कुंडली के लिए प्रासंगिक हैं?",
        learn: "मेरा नक्षत्र क्या है और इसका क्या अर्थ है?",
      }
    : {
        understand: "What are the most important features of my chart?",
        career: "What does my Kundli traditionally indicate about my career?",
        marriage: "What does my seventh house indicate?",
        love: "What does Venus mean in my birth chart?",
        dashas: "Explain my current Mahadasha.",
        daily: "Which transits today are relevant to my chart?",
        learn: "What is my Nakshatra and what does it mean?",
      };
  const picked = interests.map((i) => all[i]!).filter(Boolean);
  const defaults = [all.understand!, all.dashas!, all.learn!];
  return Array.from(new Set([...picked, ...defaults])).slice(0, 4);
}

function StepFrame({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-2xl px-5 pt-6 pb-24 sm:px-8 sm:pt-10">
      <h1 className="text-[2.2rem] leading-[1.08] font-semibold tracking-[-0.035em] sm:text-[2.8rem]">{title}</h1>
      <p className="mt-3 max-w-[56ch] text-body-lg text-ink-2">{body}</p>
      <div className="mt-8">{children}</div>
    </main>
  );
}

/** Orb with two orbit rings and planets riding them. Rings pause under reduced motion. */
function Orrery({ size = 300 }: { size?: number }) {
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }} aria-hidden>
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--violet)_40%,transparent),transparent)] blur-2xl" />
      <motion.div className="absolute inset-0 rounded-full border border-white/15" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
        <PlanetOrb id="jupiter" size={size * 0.13} className="absolute top-[6%] left-[14%]" />
        <PlanetOrb id="moon" size={size * 0.09} className="absolute right-[2%] bottom-[30%]" />
      </motion.div>
      <motion.div className="absolute inset-[17%] rounded-full border border-dashed border-white/15" animate={{ rotate: -360 }} transition={{ duration: 26, repeat: Infinity, ease: "linear" }}>
        <PlanetOrb id="mars" size={size * 0.07} className="absolute -top-[3%] left-1/2 -translate-x-1/2" />
        <PlanetOrb id="venus" size={size * 0.075} className="absolute bottom-[8%] left-[4%]" />
      </motion.div>
      <motion.img
        src="/art/orb.png"
        alt=""
        width={size * 0.52}
        height={size * 0.52}
        className="relative object-contain drop-shadow-[0_20px_60px_rgb(155_140_255/0.45)]"
        style={{ width: size * 0.52, height: size * 0.52 }}
        animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function Welcome({ onStart, hasProfiles }: { onStart: () => void; hasProfiles: boolean }) {
  const { t, locale } = useT();
  const chips: Array<[GlassIconName, string]> =
    locale === "hi"
      ? [
          ["kundli", "सटीक कुंडली"],
          ["ask", "अपने प्रश्न पूछें"],
          ["today", "हर दिन का सार"],
        ]
      : [
          ["kundli", "Precise Kundli"],
          ["ask", "Ask anything"],
          ["today", "Your daily brief"],
        ];
  return (
    <main className="relative isolate min-h-dvh overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/sky-dark.jpg" alt="" aria-hidden className="only-dark absolute inset-0 -z-20 size-full object-cover" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/sky-light.jpg" alt="" aria-hidden className="only-light absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-bg via-bg/80 to-transparent" aria-hidden />

      <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-5 pt-[max(20px,env(safe-area-inset-top))] pb-[max(24px,env(safe-area-inset-bottom))] sm:px-8">
        <Wordmark locale={locale} />
        <div className="grid flex-1 items-center gap-6 py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", duration: 1.2, bounce: 0.2 }} className="mx-auto lg:order-2">
            <div className="sm:hidden">
              <Orrery size={280} />
            </div>
            <div className="hidden sm:block">
              <Orrery size={440} />
            </div>
          </motion.div>
          <div className="lg:order-1">
            <motion.h1 initial={{ opacity: 0, y: 16, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ type: "spring", duration: 0.9, bounce: 0.1, delay: 0.15 }} className="max-w-[14ch] text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-[4rem]">
              {t("onboarding.welcomeTitle")}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-5 max-w-[44ch] text-body-lg text-ink-2">
              {t("onboarding.welcomeBody")}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-6 flex flex-wrap gap-2">
              {chips.map(([icon, label]) => (
                <span key={icon} className="glass inline-flex h-10 items-center gap-2 rounded-full ps-1.5 pe-4 text-body-sm font-semibold">
                  <GlassIcon name={icon} size={28} />
                  {label}
                </span>
              ))}
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button size="lg" onClick={onStart} className="h-14 px-8 text-body-lg">
                {t("onboarding.welcomeCta")}
                <ArrowRight className="size-5" strokeWidth={2.2} aria-hidden />
              </Button>
              {hasProfiles ? (
                <Link href="/today" className="pressable inline-flex h-14 items-center justify-center rounded-full px-6 text-body font-semibold text-ink hover:bg-hover">
                  {t("onboarding.openApp")}
                </Link>
              ) : null}
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}

function Generating({ profile, chart, onDone }: { profile: Profile; chart: Chart; onDone: () => void }) {
  const { t, locale } = useT();
  const [shown, setShown] = useState(0);
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const dashas = useMemo(() => vimshottari(moon.longitude, new Date(chart.utc)), [moon.longitude, chart.utc]);
  const cur = currentDasha(dashas, new Date());
  const steps: Array<{ label: string; result: string }> = [
    { label: t("onboarding.steps.zone"), result: `${profile.birth.timeZone.replaceAll("_", " ")}, ${formatOffset(chart.offsetMinutes)}` },
    { label: t("onboarding.steps.utc"), result: `${formatDate(chart.utc, locale, "UTC", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })} UTC` },
    { label: t("onboarding.steps.planets"), result: chart.planets.map((p) => planetName(p.id, locale)).slice(0, 4).join(", ") + "…" },
    { label: t("onboarding.steps.lagna"), result: chart.lagna ? `${signName(chart.lagna.sign, locale)} ${dms(chart.lagna.degreeInSign)}` : t("kundli.noLagna") },
    { label: t("onboarding.steps.nakshatra"), result: `${nakshatraName(moon.nakshatra, locale)}, ${t("common.pada")} ${moon.pada}` },
    { label: t("onboarding.steps.dasha"), result: cur ? `${planetName(cur.mahadasha.lord, locale)} ${t("kundli.mahadasha")}` : "" },
  ];

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (shown >= steps.length) {
      const id = setTimeout(onDone, reduce ? 300 : 1000);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => setShown((s) => s + 1), reduce ? 120 : 460);
    return () => clearTimeout(id);
  }, [shown, steps.length, onDone]);

  return (
    <main className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-6 sm:px-8 lg:grid-cols-2">
      <div className="relative mx-auto w-full max-w-[440px]">
        <motion.div aria-hidden className="absolute -inset-3 rounded-full" style={{ background: "conic-gradient(from 0deg, var(--violet), var(--rose), var(--sun), var(--sky), var(--violet))", filter: "blur(18px)", opacity: 0.5 }} animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }} />
        <div className="glass-strong relative rounded-full p-2">
          <SkyDial lagnaLongitude={chart.lagna?.longitude ?? null} placements={chart.planets.map((p) => ({ id: p.id, sign: p.sign, longitude: p.longitude, retrograde: p.retrograde }))} locale={locale} mode="simple" animate className="w-full" />
        </div>
      </div>
      <div>
        <h1 className="text-title-1">{t("onboarding.generating")}</h1>
        <ol className="mt-6 flex flex-col gap-2" aria-live="polite">
          {steps.map((s, i) => {
            const done = i < shown;
            return (
              <li key={s.label} className={cx("flex items-center gap-3.5 rounded-[20px] p-3 transition-[background-color,opacity] duration-300", done ? "surface opacity-100" : "opacity-40")}>
                <span className={cx("grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-300", done ? "bg-mint text-white" : "bg-card-3")}>
                  <AnimatePresence>{done ? <motion.span initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.5 }}><Check className="size-4" strokeWidth={3} aria-hidden /></motion.span> : null}</AnimatePresence>
                </span>
                <div className="min-w-0">
                  <p className="text-body-sm text-ink-2">{s.label}</p>
                  {done ? (
                    <motion.p initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} className="truncate text-body font-semibold tnum">
                      {s.result}
                    </motion.p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
        <Button variant="ghost" className="mt-5" onClick={onDone}>
          {t("common.skip")}
        </Button>
      </div>
    </main>
  );
}

function Discovery({ chart, onNext }: { chart: Chart; onNext: () => void }) {
  const { t, locale } = useT();
  const settings = useAppState((s) => s.settings);
  const [sheet, setSheet] = useState<null | { kind: "term"; key: keyof typeof GLOSSARY } | { kind: "planet"; id: PlanetId }>(null);
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const sun = chart.planets.find((p) => p.id === "sun")!;
  const facts: Array<{ label: string; value: string; sub: string; art: ReactNode; onClick: () => void }> = [
    chart.lagna
      ? { label: t("kundli.lagna"), value: signName(chart.lagna.sign, locale), sub: pick(SIGN_KB[chart.lagna.sign]!, locale), art: <ZodiacIcon sign={chart.lagna.sign} size={52} />, onClick: () => setSheet({ kind: "term", key: "lagna" }) }
      : { label: t("kundli.lagna"), value: "—", sub: t("kundli.noLagna"), art: <GlassIcon name="kundli" size={52} />, onClick: () => setSheet({ kind: "term", key: "lagna" }) },
    { label: t("kundli.moonSign"), value: signName(moon.sign, locale), sub: pick(SIGN_KB[moon.sign]!, locale), art: <ZodiacIcon sign={moon.sign} size={52} />, onClick: () => setSheet({ kind: "planet", id: "moon" }) },
    { label: t("kundli.sunSign"), value: signName(sun.sign, locale), sub: locale === "hi" ? "निरयण (वैदिक) राशिचक्र के अनुसार, जो पश्चिमी राशिफल से लगभग 24° पीछे है।" : "In the sidereal (Vedic) zodiac, about 24° behind the Western horoscope sign.", art: <ZodiacIcon sign={sun.sign} size={52} />, onClick: () => setSheet({ kind: "planet", id: "sun" }) },
    { label: t("kundli.birthNakshatra"), value: nakshatraName(moon.nakshatra, locale), sub: `${t("common.pada")} ${moon.pada}`, art: <GlassIcon name="nakshatra" size={52} />, onClick: () => setSheet({ kind: "term", key: "nakshatra" }) },
  ];
  const ChartC = settings.chartStyle === "south" ? SouthChart : NorthChart;
  return (
    <main className="mx-auto max-w-5xl px-5 pt-4 pb-24 sm:px-8">
      <h1 className="text-[2.2rem] leading-[1.08] font-semibold tracking-[-0.035em] sm:text-[2.8rem]">{t("onboarding.discoveryTitle")}</h1>
      <p className="mt-3 max-w-[56ch] text-body-lg text-ink-2">{t("onboarding.discoveryBody")}</p>
      <div className="mt-8 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", duration: 0.8, bounce: 0.2, delay: 0.1 }} className="surface rounded-[32px] p-4 sm:p-6">
          <ChartC lagnaSign={chart.lagna?.sign ?? null} fallbackSign={moon.sign} placements={chart.planets} locale={locale} mode={settings.mode} onPlanet={(id) => setSheet({ kind: "planet", id })} className="w-full" />
        </motion.div>
        <ul className="grid gap-2.5">
          {facts.map((f, i) => (
            <motion.li key={f.label} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", duration: 0.6, bounce: 0.15, delay: 0.25 + i * 0.08 }}>
              <button onClick={f.onClick} className="pressable surface flex w-full items-center gap-4 rounded-[24px] p-4 text-start hover:bg-card-2">
                {f.art}
                <span className="min-w-0 flex-1">
                  <span className="block text-caption font-semibold text-ink-3">{f.label}</span>
                  <span className="block text-title-3">{f.value}</span>
                  <span className="mt-0.5 line-clamp-2 block text-body-sm text-ink-2">{f.sub}</span>
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
      {chart.quality.notes.length ? (
        <div className="mt-4 flex flex-col gap-1 rounded-[20px] bg-sun/10 px-4 py-3 text-body-sm">
          {chart.quality.notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      ) : null}
      <Button size="lg" className="mt-8" onClick={onNext}>
        {t("common.continue")}
        <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden />
      </Button>
      {sheet?.kind === "term" ? <TermSheet termKey={sheet.key} onClose={() => setSheet(null)} /> : null}
      {sheet?.kind === "planet" ? <PlanetSheet chart={chart} id={sheet.id} onClose={() => setSheet(null)} /> : null}
    </main>
  );
}
