"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ScreenHeader } from "@/components/shell/app-shell";
import { NoProfile, PageSkeleton } from "@/components/shell/page-states";
import { SunPath } from "@/components/today/sun-path";
import { DailySummaryCard, InsightCard, Timeline, TransitCards, WeekStrip } from "@/components/today/today-parts";
import { Aurora, GlassIcon, Rise } from "@/components/ui/primitives";
import { useChart, useCurrentDasha } from "@/lib/chart-hooks";
import { dailyInsights, dailyLesson } from "@/lib/daily";
import { daySummary, greeting } from "@/lib/day-summary";
import { formatDate, localDateString } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { store, useActiveProfile, useAppState } from "@/lib/store";
import { useNow } from "@/lib/use-now";

const DAY = 86400000;

export default function TodayPage() {
  const { locale } = useT();
  const ready = useAppState((s) => s.ready);
  const settings = useAppState((s) => s.settings);
  const visits = useAppState((s) => s.visits);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  const now = useNow();
  const [selected, setSelected] = useState<string | null>(null);

  const place = useMemo(
    () =>
      settings.dailyPlace ??
      (profile ? { name: profile.birth.placeName?.split(",")[0] ?? "", latitude: profile.birth.latitude, longitude: profile.birth.longitude, timeZone: profile.birth.timeZone } : null),
    [settings.dailyPlace, profile],
  );
  const todayKey = now && place ? localDateString(now, place.timeZone) : null;
  const day = selected ?? todayKey;

  useEffect(() => {
    if (todayKey) store.markVisit(todayKey);
  }, [todayKey]);

  const at = useMemo(() => {
    if (!now || !day || !todayKey) return null;
    const offset = Math.round((Date.parse(day + "T00:00:00Z") - Date.parse(todayKey + "T00:00:00Z")) / DAY);
    return new Date(now.getTime() + offset * DAY);
  }, [now, day, todayKey]);

  const minute = now ? Math.floor(now.getTime() / 300000) : 0;
  const summary = useMemo(() => (chart && at && place ? daySummary(chart, at, place, locale) : null), [chart, place, locale, day, minute]); // eslint-disable-line react-hooks/exhaustive-deps
  const dasha = useCurrentDasha(chart, at);

  const days = useMemo(() => {
    if (!todayKey) return [];
    const base = Date.parse(todayKey + "T00:00:00Z");
    return Array.from({ length: 15 }, (_, i) => new Date(base + (i - 7) * DAY).toISOString().slice(0, 10));
  }, [todayKey]);

  if (!ready) return <PageSkeleton />;
  if (!profile) return <NoProfile />;
  if (!chart || !now || !summary || !place || !at || !todayKey || !day) return <PageSkeleton />;

  const isToday = day === todayKey;
  const insights = dailyInsights({ chart, transits: summary.transits, panchang: summary.panchang, dasha, saturn: null, locale });
  const dashaInsight = insights.find((i) => i.id === "dasha") ?? insights[0]!;
  const lesson = dailyLesson(chart, Math.floor(at.getTime() / DAY), locale);
  const dateLabel = formatDate(at, locale, place.timeZone, { weekday: "short", day: "numeric", month: "short", year: undefined });
  const prompts =
    locale === "hi"
      ? ["आज कौन-से गोचर मेरी कुंडली के लिए प्रासंगिक हैं?", "मेरी वर्तमान अंतर्दशा का क्या अर्थ है?"]
      : ["Which transits are relevant to my chart today?", "What does my current antardasha mean?"];

  return (
    <div className="relative">
      <Aurora tone="dawn" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <ScreenHeader
          subtitle={formatDate(now, locale, place.timeZone, { weekday: "long", day: "numeric", month: "long", year: undefined })}
          title={`${greeting(now, place.timeZone, locale)}, ${profile.name.split(" ")[0]}`}
        />

        <div className="mt-5">
          <WeekStrip days={days} selected={day} onSelect={(d) => setSelected(d === todayKey ? null : d)} visited={visits} todayKey={todayKey} timeZone={place.timeZone} />
        </div>

        <div className="mt-5 grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-6">
          <div className="flex min-w-0 flex-col gap-5">
            <Rise>
              <DailySummaryCard summary={summary} dateLabel={dateLabel} />
            </Rise>
            <Rise delay={0.08}>
              <InsightCard title={locale === "hi" ? "कुंडली नक्शा अंतर्दृष्टि" : "Kundli Naksha insight"} text={dashaInsight.text} why={dashaInsight.why} />
            </Rise>
            <Rise delay={0.12}>
              <Timeline items={summary.timeline} now={now} timeZone={place.timeZone} isToday={isToday} />
            </Rise>
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            <Rise delay={0.06}>
              <SunPath panchang={summary.panchang} now={now} timeZone={place.timeZone} isToday={isToday} />
            </Rise>
            <Rise delay={0.1}>
              <TransitCards transits={summary.transits} hasLagna={!!chart.lagna} />
            </Rise>
            <Rise delay={0.14}>
              <section className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {prompts.map((q, i) => (
                  <Link key={q} href={`/ask?q=${encodeURIComponent(q)}`} className="pressable surface group flex min-h-[132px] min-w-0 flex-col justify-between gap-3 rounded-[24px] p-3.5 hover:bg-card-2 sm:p-4">
                    <span className="text-body-sm font-semibold leading-snug break-words">{q}</span>
                    <span className="flex items-center justify-between">
                      <GlassIcon name={i === 0 ? "transit" : "dasha"} size={30} />
                      <ArrowUpRight className="size-4 text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                ))}
              </section>
            </Rise>
            <Rise delay={0.18}>
              <Link href={lesson.href} className="pressable surface group flex items-center gap-3.5 rounded-[24px] p-4 hover:bg-card-2 sm:gap-4">
                <GlassIcon name="learn" size={48} className="shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="block text-caption font-semibold text-teal">{locale === "hi" ? "पाँच मिनट की सीख" : "Five-minute lesson"}</span>
                  <span className="block text-body font-semibold">{lesson.title}</span>
                  <span className="mt-0.5 line-clamp-3 text-body-sm text-ink-2">{lesson.body}</span>
                </span>
              </Link>
            </Rise>
          </div>
        </div>
      </div>
    </div>
  );
}
