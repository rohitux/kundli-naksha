import { dailyInsights, dailyLesson } from "@naksha/core/daily";
import { daySummary, greeting } from "@naksha/core/day-summary";
import { formatDate, localDateString } from "@naksha/core/format";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import { SunPath } from "@/charts/sun-path";
import { DailySummaryCard, InsightCard, Timeline, TransitCards, WeekStrip } from "@/components/today";
import { useChart, useCurrentDasha } from "@/lib/chart";
import { useNow } from "@/lib/now";
import { store, useActiveProfile, useAppState } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { useTheme } from "@/theme";
import { GlassIcon, Press, T } from "@/ui/kit";
import { Screen, ScreenHeader } from "@/ui/screen";

const DAY = 86400000;

export default function TodayScreen() {
  const c = useTheme();
  const { locale } = useT();
  const settings = useAppState((s) => s.settings);
  const visits = useAppState((s) => s.visits);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  const now = useNow();
  const [selected, setSelected] = useState<string | null>(null);

  const place = useMemo(
    () => settings.dailyPlace ?? (profile ? { name: profile.birth.placeName?.split(",")[0] ?? "", latitude: profile.birth.latitude, longitude: profile.birth.longitude, timeZone: profile.birth.timeZone } : null),
    [settings.dailyPlace, profile],
  );
  const todayKey = place ? localDateString(now, place.timeZone) : null;
  const day = selected ?? todayKey;

  useEffect(() => {
    if (todayKey) store.markVisit(todayKey);
  }, [todayKey]);

  const at = useMemo(() => {
    if (!day || !todayKey) return null;
    const offset = Math.round((Date.parse(day + "T00:00:00Z") - Date.parse(todayKey + "T00:00:00Z")) / DAY);
    return new Date(now.getTime() + offset * DAY);
  }, [now, day, todayKey]);

  const summary = useMemo(() => (chart && at && place ? daySummary(chart, at, place, locale) : null), [chart, at, place, locale]);
  const dasha = useCurrentDasha(chart, at);
  const days = useMemo(() => {
    if (!todayKey) return [];
    const base = Date.parse(todayKey + "T00:00:00Z");
    return Array.from({ length: 15 }, (_, i) => new Date(base + (i - 7) * DAY).toISOString().slice(0, 10));
  }, [todayKey]);

  if (!profile || !chart || !summary || !place || !at || !todayKey || !day) {
    return <Screen tone="dawn">{null}</Screen>;
  }

  const isToday = day === todayKey;
  const insights = dailyInsights({ chart, transits: summary.transits, panchang: summary.panchang, dasha, saturn: null, locale });
  const dashaInsight = insights.find((i) => i.id === "dasha") ?? insights[0]!;
  const lesson = dailyLesson(chart, Math.floor(at.getTime() / DAY), locale);
  const dateLabel = formatDate(at, locale, place.timeZone, { weekday: "short", day: "numeric", month: "short", year: undefined });
  const prompts = locale === "hi" ? ["आज कौन-से गोचर मेरी कुंडली के लिए प्रासंगिक हैं?", "मेरी वर्तमान अंतर्दशा का क्या अर्थ है?"] : ["Which transits are relevant to my chart today?", "What does my current antardasha mean?"];

  return (
    <Screen tone="dawn">
      <ScreenHeader subtitle={formatDate(now, locale, place.timeZone, { weekday: "long", day: "numeric", month: "long", year: undefined })} title={`${greeting(now, place.timeZone, locale)}, ${profile.name.split(" ")[0]}`} />
      <WeekStrip days={days} selected={day} onSelect={(d) => setSelected(d === todayKey ? null : d)} visited={visits} todayKey={todayKey} />
      <Animated.View>
        <DailySummaryCard summary={summary} dateLabel={dateLabel} />
      </Animated.View>
      <Animated.View>
        <InsightCard title={locale === "hi" ? "कुंडली नक्शा अंतर्दृष्टि" : "Kundli Naksha insight"} text={dashaInsight.text} why={dashaInsight.why} />
      </Animated.View>
      <Animated.View>
        <SunPath panchang={summary.panchang} now={now} timeZone={place.timeZone} isToday={isToday} />
      </Animated.View>
      <Timeline items={summary.timeline} now={now} timeZone={place.timeZone} isToday={isToday} />
      <TransitCards transits={summary.transits} hasLagna={!!chart.lagna} />
      <View style={{ flexDirection: "row", gap: 10 }}>
        {prompts.map((q, i) => (
          <Press key={q} onPress={() => router.push({ pathname: "/ask", params: { q } })} style={{ flex: 1, minHeight: 132, borderRadius: 24, padding: 14, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder, justifyContent: "space-between" }}>
            <T v="bodySm" weight="semibold">
              {q}
            </T>
            <GlassIcon name={i === 0 ? "transit" : "dasha"} size={30} />
          </Press>
        ))}
      </View>
      <Press onPress={() => router.push(lesson.href.replace("/learn/", "/more/lesson/") as never)} style={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: 24, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder }}>
        <GlassIcon name="learn" size={48} />
        <View style={{ flex: 1 }}>
          <T v="caption" weight="semibold" color={c.teal}>
            {locale === "hi" ? "पाँच मिनट की सीख" : "Five-minute lesson"}
          </T>
          <T v="body" weight="semibold">
            {lesson.title}
          </T>
          <T v="bodySm" color={c.text2} numberOfLines={3} style={{ marginTop: 2 }}>
            {lesson.body}
          </T>
        </View>
      </Press>
    </Screen>
  );
}
