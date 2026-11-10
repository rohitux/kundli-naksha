"use client";

import { Check } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { PlanetOrb } from "@/components/charts/charts";
import { PageHeader } from "@/components/shell/page-states";
import { Aurora, ButtonLink, cx, GlassIcon, Ring, ZodiacIcon } from "@/components/ui/primitives";
import { useT } from "@/lib/i18n";
import { LESSONS } from "@/lib/lessons";
import { useAppState } from "@/lib/store";

const ROW = 168; // px per lesson on the path
const COL = 320; // path column width
const AMP = 72; // zigzag amplitude
const NODE = 84;

const r2 = (n: number) => Math.round(n * 100) / 100;
const xAt = (i: number) => r2(COL / 2 + AMP * Math.sin((i * Math.PI) / 3));
const yAt = (i: number) => i * ROW + NODE / 2 + 24;

function art(slug: string, size: number): ReactNode {
  switch (slug) {
    case "rashis":
      return <ZodiacIcon sign={4} size={size} />;
    case "grahas":
      return <PlanetOrb id="saturn" size={size} />;
    case "houses":
      return <GlassIcon name="kundli" size={size} />;
    case "nakshatras":
      return <GlassIcon name="nakshatra" size={size} />;
    case "dashas":
      return <GlassIcon name="dasha" size={size} />;
    case "matching":
      return <GlassIcon name="match" size={size} />;
    case "panchang":
      return <GlassIcon name="panchang" size={size} />;
    default:
      return <GlassIcon name="learn" size={size} />;
  }
}

function pathD(from: number, to: number) {
  let d = `M ${xAt(from)} ${yAt(from)}`;
  for (let i = from + 1; i <= to; i++) {
    const h = ROW / 2;
    d += ` C ${xAt(i - 1)} ${yAt(i - 1) + h}, ${xAt(i)} ${yAt(i) - h}, ${xAt(i)} ${yAt(i)}`;
  }
  return d;
}

export default function LearnPage() {
  const { t, locale } = useT();
  const completed = useAppState((s) => s.learn.completed);
  const scores = useAppState((s) => s.learn.quizScores);
  const done = LESSONS.filter((l) => completed.includes(l.slug)).length;
  const currentIdx = LESSONS.findIndex((l) => !completed.includes(l.slug));
  const current = currentIdx >= 0 ? LESSONS[currentIdx]! : null;
  const reach = currentIdx >= 0 ? currentIdx : LESSONS.length - 1;
  const categories = Array.from(new Set(LESSONS.map((l) => l.category.en)));
  const L = (x: { en: string; hi: string }) => (locale === "hi" ? x.hi : x.en);
  const height = yAt(LESSONS.length - 1) + NODE / 2 + 72;

  return (
    <div className="relative">
      <Aurora tone="teal" />
      <div className="relative mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <PageHeader title={t("learn.title")} subtitle={t("learn.subtitle")} />

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="flex flex-col gap-3 lg:sticky lg:top-6">
            <section className="surface flex items-center gap-5 rounded-[28px] p-5">
              <Ring value={done / LESSONS.length} size={96} stroke={9} color="var(--teal)" label={`${done} / ${LESSONS.length}`}>
                <span className="text-title-2 tnum">
                  {done}
                  <span className="text-body-sm text-ink-3">/{LESSONS.length}</span>
                </span>
              </Ring>
              <div className="min-w-0">
                <p className="text-caption font-semibold text-ink-3">{locale === "hi" ? "आपकी यात्रा" : "Your journey"}</p>
                <p className="mt-0.5 text-title-3">{current ? L(current.title) : locale === "hi" ? "सभी पाठ पूरे!" : "All lessons complete"}</p>
                {current ? (
                  <ButtonLink href={`/learn/${current.slug}`} size="sm" className="mt-3">
                    {done ? (locale === "hi" ? "जारी रखें" : "Continue") : t("learn.start")}
                  </ButtonLink>
                ) : null}
              </div>
            </section>
            <ul className="surface hidden flex-col gap-1 rounded-[28px] p-3 lg:flex">
              {categories.map((cat) => {
                const ls = LESSONS.filter((l) => l.category.en === cat);
                const d = ls.filter((l) => completed.includes(l.slug)).length;
                return (
                  <li key={cat} className="flex items-center gap-3 rounded-[16px] px-3 py-2.5">
                    <span className="flex -space-x-2">
                      {ls.slice(0, 3).map((l) => (
                        <span key={l.slug} className="grid size-8 place-items-center rounded-full bg-card-2 ring-2 ring-card">
                          {art(l.slug, 24)}
                        </span>
                      ))}
                    </span>
                    <span className="flex-1 text-body-sm font-semibold">{L(ls[0]!.category)}</span>
                    <span className={cx("rounded-full px-2.5 py-0.5 text-caption font-semibold tnum", d === ls.length ? "bg-mint/15 text-mint" : "bg-card-2 text-ink-2")}>
                      {d}/{ls.length}
                    </span>
                  </li>
                );
              })}
            </ul>
          </aside>

          <ol className="relative mx-auto" style={{ width: COL, height }} aria-label={t("learn.title")}>
            <svg width={COL} height={height} className="pointer-events-none absolute inset-0" aria-hidden>
              <defs>
                <linearGradient id="learn-path" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--teal)" />
                  <stop offset="1" stopColor="var(--violet)" />
                </linearGradient>
              </defs>
              <path d={pathD(0, LESSONS.length - 1)} fill="none" stroke="var(--line-2)" strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" />
              {reach > 0 ? <motion.path d={pathD(0, reach)} fill="none" stroke="url(#learn-path)" strokeWidth={5} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: [0.23, 1, 0.32, 1], delay: 0.2 }} /> : null}
            </svg>
            {LESSONS.map((l, i) => {
              const isDone = completed.includes(l.slug);
              const isCurrent = i === currentIdx;
              const x = xAt(i);
              return (
                <li key={l.slug} className="absolute" style={{ left: x - 90, top: yAt(i) - NODE / 2, width: 180 }}>
                  <Link href={`/learn/${l.slug}`} className="group flex flex-col items-center text-center outline-none">
                    <motion.span
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", duration: 0.6, bounce: 0.4, delay: 0.1 + i * 0.06 }}
                      whileHover={{ scale: 1.06, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      className={cx(
                        "relative grid place-items-center rounded-full group-focus-visible:shadow-[0_0_0_4px_var(--focus)]",
                        isCurrent ? "glass-strong shadow-[0_12px_40px_-8px_color-mix(in_oklab,var(--teal)_60%,transparent)]" : isDone ? "glass" : "bg-card-2/80 shadow-[inset_0_0_0_1px_var(--line)]",
                      )}
                      style={{ width: NODE, height: NODE }}
                    >
                      {isCurrent ? (
                        <motion.span aria-hidden className="absolute inset-0 rounded-full shadow-[0_0_0_2px_var(--teal)]" animate={{ scale: [1, 1.22], opacity: [0.9, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
                      ) : null}
                      <span className={cx(!isDone && !isCurrent && "opacity-70 saturate-50")}>{art(l.slug, 52)}</span>
                      {isDone ? (
                        <span className="absolute -end-0.5 -bottom-0.5 grid size-7 place-items-center rounded-full border-[3px] border-bg bg-mint text-white" aria-label={t("learn.completed")}>
                          <Check className="size-3.5" strokeWidth={3.2} />
                        </span>
                      ) : null}
                      {isCurrent ? (
                        <motion.span
                          className="absolute -top-11 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3.5 py-1.5 text-caption font-semibold whitespace-nowrap text-on-primary shadow-lg after:absolute after:top-full after:left-1/2 after:-ml-1.5 after:border-[6px] after:border-transparent after:border-t-primary"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        >
                          {done ? (locale === "hi" ? "जारी रखें" : "Continue") : t("learn.start")}
                        </motion.span>
                      ) : null}
                    </motion.span>
                    <span className="mt-2.5 block text-body-sm font-semibold leading-snug group-hover:underline">{L(l.title)}</span>
                    <span className="mt-0.5 block text-caption text-ink-3 tnum">
                      {L(l.category)} · {t("learn.minutes", { n: l.minutes })}
                      {isDone && scores[l.slug] !== undefined ? ` · ${scores[l.slug]}/${l.quiz.length}` : ""}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
