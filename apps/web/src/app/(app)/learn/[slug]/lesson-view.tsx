"use client";

import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { PlanetOrb } from "@/components/charts/charts";
import { LessonInteractive } from "@/components/learn/interactives";
import { Aurora, ButtonLink, cx, GlassIcon, Ring, Tag } from "@/components/ui/primitives";
import { useChart } from "@/lib/chart-hooks";
import { useT } from "@/lib/i18n";
import { LESSONS } from "@/lib/lessons";
import { store, useActiveProfile, useAppState } from "@/lib/store";

const BURST = [
  { id: "sun", x: -120, y: -70 },
  { id: "moon", x: 110, y: -80 },
  { id: "jupiter", x: -90, y: 60 },
  { id: "venus", x: 130, y: 40 },
  { id: "mars", x: 10, y: -110 },
] as const;

export function LessonView({ slug }: { slug: string }) {
  const { t, locale } = useT();
  const lesson = LESSONS.find((l) => l.slug === slug)!;
  const idx = LESSONS.indexOf(lesson);
  const next = LESSONS[idx + 1];
  const settings = useAppState((s) => s.settings);
  const learn = useAppState((s) => s.learn);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const allAnswered = Object.keys(answers).length === lesson.quiz.length;
  const score = lesson.quiz.filter((q, i) => answers[i] === q.answer).length;
  const L = (x: { en: string; hi: string }) => (locale === "hi" ? x.hi : x.en);

  const answer = (qi: number, oi: number) => {
    if (answers[qi] !== undefined) return;
    const nextAnswers = { ...answers, [qi]: oi };
    setAnswers(nextAnswers);
    if (Object.keys(nextAnswers).length === lesson.quiz.length) {
      const s = lesson.quiz.filter((q, i) => nextAnswers[i] === q.answer).length;
      store.update({
        learn: {
          completed: Array.from(new Set([...learn.completed, lesson.slug])),
          quizScores: { ...learn.quizScores, [lesson.slug]: Math.max(s, learn.quizScores[lesson.slug] ?? 0) },
        },
      });
    }
  };

  return (
    <div className="relative">
      <Aurora tone="teal" />
      <article className="relative mx-auto max-w-3xl px-5 pb-20 sm:px-8">
        <header className="flex items-center gap-3 pt-[max(16px,env(safe-area-inset-top))]">
          <Link href="/learn" aria-label={t("learn.title")} className="pressable glass grid size-11 shrink-0 place-items-center rounded-full">
            <ArrowLeft className="size-5" strokeWidth={2} />
          </Link>
          <div className="flex flex-1 gap-1.5" aria-label={`${idx + 1} / ${LESSONS.length}`}>
            {LESSONS.map((l, i) => (
              <span key={l.slug} className={cx("h-1.5 flex-1 rounded-full", i < idx || learn.completed.includes(l.slug) ? "bg-teal" : i === idx ? "bg-ink" : "bg-card-3")} />
            ))}
          </div>
          <span className="shrink-0 text-caption font-semibold text-ink-3 tnum">
            {idx + 1}/{LESSONS.length}
          </span>
        </header>

        <motion.div initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ type: "spring", duration: 0.7, bounce: 0.1 }} className="mt-10">
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="mint">{L(lesson.category)}</Tag>
            <Tag>{t("learn.minutes", { n: lesson.minutes })}</Tag>
          </div>
          <h1 className="mt-4 text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-[3.2rem]">{L(lesson.title)}</h1>
          <p className="mt-4 text-body-lg text-ink-2">{L(lesson.intro)}</p>
          {locale === "hi" ? <p className="mt-3 rounded-[16px] bg-card-2 px-4 py-2.5 text-caption text-ink-2">पाठ का पूरा हिंदी अनुवाद समीक्षा में है; नीचे का विस्तृत भाग अभी अंग्रेज़ी में है।</p> : null}
        </motion.div>

        <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="surface mt-8 rounded-[32px] p-4 sm:p-6">
          <LessonInteractive kind={lesson.interactive} chart={chart} />
        </motion.section>

        <div className="mt-10 flex flex-col gap-8">
          {lesson.sections.map((s, i) => (
            <motion.section key={s.heading} lang="en" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ type: "spring", duration: 0.6, bounce: 0.1 }} className="grid grid-cols-[32px_minmax(0,1fr)] gap-4">
              <span className="mt-0.5 grid size-8 place-items-center rounded-full bg-card-2 text-caption font-semibold text-ink-2 tnum">{i + 1}</span>
              <div>
                <h2 className="text-title-2">{s.heading}</h2>
                <p className="mt-2 max-w-[66ch] text-body-lg leading-[1.7] text-ink">{s.body}</p>
              </div>
            </motion.section>
          ))}
        </div>

        {lesson.chartLink && profile ? (
          <Link href={lesson.chartLink.href} className="pressable surface mt-10 flex items-center gap-4 rounded-[24px] p-4 hover:bg-card-2">
            <GlassIcon name="kundli" size={48} />
            <span className="flex-1 text-body font-semibold">{L(lesson.chartLink)}</span>
            <ArrowRight className="size-5 text-ink-3" strokeWidth={2} />
          </Link>
        ) : null}

        <section className="mt-14" aria-labelledby="quiz">
          <div className="flex items-center gap-3">
            <GlassIcon name="insight" size={44} />
            <h2 id="quiz" className="text-title-2">
              {t("learn.quiz")}
            </h2>
          </div>
          <ol className="mt-5 flex flex-col gap-3">
            {lesson.quiz.map((q, qi) => {
              const picked = answers[qi];
              const revealed = picked !== undefined;
              return (
                <li key={q.q} lang="en" className="surface rounded-[28px] p-5">
                  <p className="text-caption font-semibold text-ink-3 tnum">
                    {qi + 1} / {lesson.quiz.length}
                  </p>
                  <p className="mt-1 text-title-3">{q.q}</p>
                  <div className="mt-4 flex flex-col gap-2" role="group" aria-label={q.q}>
                    {q.options.map((o, oi) => {
                      const chosen = picked === oi;
                      const correct = oi === q.answer;
                      return (
                        <motion.button
                          key={o}
                          onClick={() => answer(qi, oi)}
                          disabled={revealed}
                          animate={revealed && chosen && !correct ? { x: [0, -8, 8, -5, 5, 0] } : revealed && chosen && correct ? { scale: [1, 1.03, 1] } : {}}
                          transition={{ duration: 0.45 }}
                          className={cx(
                            "flex items-center justify-between gap-3 rounded-[18px] px-4 py-3.5 text-start text-body font-medium transition-colors duration-200",
                            !revealed && "pressable bg-card-2 hover:bg-card-3",
                            revealed && correct && "bg-mint/15 text-ink shadow-[inset_0_0_0_1.5px_var(--mint)]",
                            revealed && chosen && !correct && "bg-rose/12 shadow-[inset_0_0_0_1.5px_var(--rose)]",
                            revealed && !chosen && !correct && "bg-card-2 opacity-50",
                          )}
                        >
                          {o}
                          {revealed && correct ? (
                            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mint text-white" aria-label={t("learn.correct")}>
                              <Check className="size-3.5" strokeWidth={3} />
                            </span>
                          ) : null}
                          {revealed && chosen && !correct ? (
                            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-rose text-white" aria-label={t("learn.incorrect")}>
                              <X className="size-3.5" strokeWidth={3} />
                            </span>
                          ) : null}
                        </motion.button>
                      );
                    })}
                  </div>
                  <AnimatePresence>
                    {revealed ? (
                      <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden text-body-sm text-ink-2">
                        <span className="block pt-3">
                          <span className={cx("font-semibold", picked === q.answer ? "text-mint" : "text-rose")}>{picked === q.answer ? t("learn.correct") : t("learn.incorrect")}. </span>
                          {q.explain}
                        </span>
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          <AnimatePresence>
            {allAnswered ? (
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", duration: 0.7, bounce: 0.3 }} className="glass-strong relative mt-4 flex flex-col items-center overflow-hidden rounded-[32px] px-6 pt-10 pb-7 text-center">
                <div className="relative">
                  {BURST.map((b, i) => (
                    <motion.span key={b.id} className="absolute top-1/2 left-1/2 -mt-4 -ml-4" initial={{ x: 0, y: 0, scale: 0, opacity: 0 }} animate={{ x: b.x, y: b.y, scale: 1, opacity: [0, 1, 1, 0.85] }} transition={{ type: "spring", duration: 1.1, bounce: 0.35, delay: 0.2 + i * 0.05 }} aria-hidden>
                      <PlanetOrb id={b.id} size={32} />
                    </motion.span>
                  ))}
                  <Ring value={score / lesson.quiz.length} size={128} stroke={11} color={score === lesson.quiz.length ? "var(--mint)" : "var(--teal)"} label={`${score} / ${lesson.quiz.length}`} delay={0.2}>
                    <span className="text-title-1 tnum">
                      {score}
                      <span className="text-body text-ink-3">/{lesson.quiz.length}</span>
                    </span>
                  </Ring>
                </div>
                <p className="mt-5 text-title-2">{score === lesson.quiz.length ? (locale === "hi" ? "शानदार!" : "Perfect score") : locale === "hi" ? "पाठ पूरा हुआ" : "Lesson complete"}</p>
                <p className="mt-1 text-body-sm text-ink-2">{next ? (locale === "hi" ? `अगला: ${next.title.hi}` : `Up next: ${next.title.en}`) : locale === "hi" ? "आपने सभी पाठ पूरे कर लिए हैं।" : "You've finished every lesson."}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                  {next ? (
                    <ButtonLink href={`/learn/${next.slug}`} size="lg">
                      {t("learn.next")}
                      <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden />
                    </ButtonLink>
                  ) : null}
                  <ButtonLink href="/learn" size="lg" variant={next ? "secondary" : "primary"}>
                    {t("learn.title")}
                  </ButtonLink>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </section>
      </article>
    </div>
  );
}
