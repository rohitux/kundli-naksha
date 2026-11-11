import { dayDetails, MUHURTA_ACTIVITIES, type MuhurtaActivity, type MuhurtaDay, scoreMuhurtaDay } from "@naksha/engine";
import { formatTime, localDateString } from "@naksha/core/format";
import { Stack } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { useChart } from "@/lib/chart";
import { useT } from "@/lib/i18n";
import { L, usePlace } from "@/lib/place";
import { useActiveProfile, useAppState } from "@/lib/store";
import { alpha, radius, useTheme } from "@/theme";
import { Icon, Press, Ring, Segmented, Surface, T, Tag } from "@/ui/kit";
import { Screen } from "@/ui/screen";

const ACTIVITIES = Object.keys(MUHURTA_ACTIVITIES) as MuhurtaActivity[];
const BATCH = 6;

export default function MuhurtaScreen() {
  const c = useTheme();
  const { locale } = useT();
  const place = usePlace();
  const settings = useAppState((s) => s.settings);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  const [activity, setActivity] = useState<MuhurtaActivity>("general");
  const [span, setSpan] = useState<"30" | "60" | "90">("30");
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const moon = chart?.planets.find((p) => p.id === "moon");
  const today = localDateString(new Date(), place.timeZone);
  const query = `${activity}|${span}|${today}|${place.latitude}|${place.longitude}|${place.timeZone}|${settings.ayanamsha}|${moon?.nakshatra}|${moon?.sign}`;
  const [progress, setProgress] = useState<{ query: string; days: MuhurtaDay[]; done: boolean } | null>(null);
  const days = progress?.query === query ? progress.days : [];
  const done = progress?.query === query && progress.done;

  // Score in small batches so the screen stays responsive while a few months are checked.
  useEffect(() => {
    let cancelled = false;
    let i = 0;
    const total = Number(span);
    const out: MuhurtaDay[] = [];
    const step = () => {
      if (cancelled) return;
      for (let k = 0; k < BATCH && i < total; k++, i++) {
        const date = new Date(Date.parse(today + "T00:00:00Z") + i * 86400000).toISOString().slice(0, 10);
        const d = dayDetails(date, place.latitude, place.longitude, place.timeZone, settings.ayanamsha);
        out.push(scoreMuhurtaDay(activity, d, { ayanamsha: settings.ayanamsha, birthNakshatra: moon?.nakshatra, birthMoonSign: moon?.sign }));
      }
      setProgress({ query, days: [...out], done: i >= total });
      if (i < total) setTimeout(step, 0);
    };
    const id = setTimeout(step, 30);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [query, activity, span, today, place.latitude, place.longitude, place.timeZone, settings.ayanamsha, moon?.nakshatra, moon?.sign]);

  const shown = useMemo(() => (showAll ? days : days.filter((d) => d.grade === "excellent" || d.grade === "good")), [days, showAll]);
  const intl = locale === "hi" ? "hi-IN" : "en-IN";
  const gradeColor = (g: MuhurtaDay["grade"]) => (g === "excellent" ? c.mint : g === "good" ? c.sky : g === "fair" ? c.sun : c.rose);
  const gradeLabel = (g: MuhurtaDay["grade"]) =>
    g === "excellent" ? L(locale, "Excellent", "उत्तम") : g === "good" ? L(locale, "Good", "शुभ") : g === "fair" ? L(locale, "Fair", "सामान्य") : L(locale, "Avoid", "वर्जित");

  return (
    <Screen tone="teal" nativeHeader>
      <Stack.Screen options={{ title: L(locale, "Muhurta", "मुहूर्त") }} />
      <T v="bodySm" color={c.text2}>
        {L(locale, "Pick what you are planning. Each day is checked against the classical rules for that activity", "आप क्या योजना बना रहे हैं, चुनें। हर दिन को उस कार्य के शास्त्रीय नियमों पर जाँचा जाता है")}
        {moon ? L(locale, `, and against ${profile?.name.split(" ")[0]}'s Moon (Tarabala and Chandrabala).`, `, और ${profile?.name.split(" ")[0]} के चंद्र (ताराबल, चंद्रबल) पर भी।`) : "."}
      </T>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
        {ACTIVITIES.map((a) => {
          const on = a === activity;
          return (
            <Press key={a} onPress={() => setActivity(a)} style={{ paddingHorizontal: 14, height: 36, borderRadius: radius.pill, justifyContent: "center", backgroundColor: on ? c.primary : c.fill2 }}>
              <T v="caption" weight="semibold" color={on ? c.onPrimary : c.text2}>
                {locale === "hi" ? MUHURTA_ACTIVITIES[a].hi : MUHURTA_ACTIVITIES[a].en}
              </T>
            </Press>
          );
        })}
      </ScrollView>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <Segmented
          size="sm"
          value={span}
          onChange={setSpan}
          options={[
            { value: "30", label: L(locale, "30 days", "30 दिन") },
            { value: "60", label: L(locale, "60 days", "60 दिन") },
            { value: "90", label: L(locale, "90 days", "90 दिन") },
          ]}
        />
        <Press onPress={() => setShowAll((v) => !v)} style={{ paddingHorizontal: 12, height: 32, borderRadius: radius.pill, justifyContent: "center", backgroundColor: c.fill2 }}>
          <T v="caption" weight="semibold">
            {showAll ? L(locale, "Best only", "केवल शुभ") : L(locale, "Every day", "हर दिन")}
          </T>
        </Press>
      </View>
      {!done ? (
        <T v="caption" color={c.text3}>
          {L(locale, `Checking ${days.length} of ${span} days…`, `${span} में से ${days.length} दिन जाँचे…`)}
        </T>
      ) : shown.length === 0 ? (
        <Surface>
          <T v="body" weight="semibold">
            {L(locale, "No strong days in this range", "इस अवधि में कोई प्रबल दिन नहीं")}
          </T>
          <T v="bodySm" color={c.text2} style={{ marginTop: 4 }}>
            {L(locale, "Try a longer range, or tap “Every day” to see the reasons each day falls short.", "लंबी अवधि चुनें, या “हर दिन” दबाकर कारण देखें।")}
          </T>
        </Surface>
      ) : null}
      {shown.map((d) => {
        const col = gradeColor(d.grade);
        const expanded = open === d.date;
        return (
          <Press key={d.date} onPress={() => setOpen(expanded ? null : d.date)} scaleTo={0.99} style={{ backgroundColor: c.card, borderRadius: radius.lg, padding: 14, gap: 10, borderWidth: 0.5, borderColor: c.glassBorder }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <Ring value={d.score / 100} size={52} stroke={5} color={col} label={`${d.score}`}>
                <T v="bodySm" weight="bold">
                  {d.score}
                </T>
              </Ring>
              <View style={{ flex: 1, gap: 2 }}>
                <T v="body" weight="semibold">
                  {new Intl.DateTimeFormat(intl, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(d.date + "T00:00:00Z"))}
                </T>
                <T v="caption" color={c.text2}>
                  {d.tithi} · {d.nakshatra}
                </T>
              </View>
              <Tag tone={d.grade === "excellent" ? "mint" : d.grade === "good" ? "sky" : d.grade === "fair" ? "sun" : "rose"}>{gradeLabel(d.grade)}</Tag>
            </View>
            {d.windows.length ? (
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                {d.windows.map((w) => (
                  <View key={w.start} style={{ flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 10, height: 28, borderRadius: radius.pill, backgroundColor: alpha(col, 0.14) }}>
                    <Icon name="clock" size={11} color={col} />
                    <T v="micro" color={col}>
                      {formatTime(w.start, locale, place.timeZone)} – {formatTime(w.end, locale, place.timeZone)}
                      {w.abhijit ? " · Abhijit" : ""}
                    </T>
                  </View>
                ))}
              </View>
            ) : null}
            {expanded ? (
              <View style={{ gap: 4 }}>
                {d.good.map((g) => (
                  <T key={g} v="caption" color={c.text2}>
                    <T v="caption" color={c.mint}>
                      ✓{" "}
                    </T>
                    {g}
                  </T>
                ))}
                {d.bad.map((b) => (
                  <T key={b} v="caption" color={c.text2}>
                    <T v="caption" color={c.rose}>
                      ✕{" "}
                    </T>
                    {b}
                  </T>
                ))}
              </View>
            ) : (
              <T v="micro" color={c.text3}>
                {L(locale, "Tap for the reasons", "कारण देखने के लिए दबाएँ")}
              </T>
            )}
          </Press>
        );
      })}
      <View style={{ backgroundColor: c.fill, borderRadius: radius.md, padding: 14 }}>
        <T v="caption" color={c.text2}>
          {L(
            locale,
            "Windows avoid Rahu Kaal, Yamaganda, Gulika, Durmuhurta and Varjyam, and sit in an Amrit, Shubh or Labh Choghadiya. For a wedding or griha pravesh, confirm the final time with your family astrologer.",
            "समय राहु काल, यमगंड, गुलिक, दुर्मुहूर्त और वर्ज्यम् से बचाकर अमृत, शुभ या लाभ चौघड़िया में चुना गया है। विवाह या गृह प्रवेश का अंतिम समय अपने ज्योतिषी से पक्का करें।",
          )}
        </T>
      </View>
    </Screen>
  );
}
