import { type FestivalEvent, festivalsBetween } from "@naksha/engine";
import { localDateString } from "@naksha/core/format";
import { Stack } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { FestivalRow } from "@/components/panchang-detail";
import { useT } from "@/lib/i18n";
import { L, usePlace } from "@/lib/place";
import { scheduleFestivalReminder, cancelFestivalReminder } from "@/lib/notify";
import { store, useAppState } from "@/lib/store";
import { radius, useTheme } from "@/theme";
import { Icon, Press, Segmented, Surface, T } from "@/ui/kit";
import { Screen } from "@/ui/screen";

type Filter = "all" | "festival" | "ekadashi" | "vrat";

export default function FestivalsScreen() {
  const c = useTheme();
  const { locale } = useT();
  const place = usePlace();
  const ayanamsha = useAppState((s) => s.settings.ayanamsha);
  const reminders = useAppState((s) => s.reminders.festivals);
  const [filter, setFilter] = useState<Filter>("festival");
  const today = localDateString(new Date(), place.timeZone);
  // Results carry the query they answer, so a new city never shows the old list.
  const query = `${today}|${place.latitude}|${place.longitude}|${place.timeZone}|${ayanamsha}`;
  const [result, setResult] = useState<{ query: string; events: FestivalEvent[] } | null>(null);
  const events = result?.query === query ? result.events : null;

  useEffect(() => {
    // Let the screen paint first; a year of dates takes a moment on the phone.
    const id = setTimeout(() => {
      const end = new Date(Date.parse(today + "T00:00:00Z") + 365 * 86400000).toISOString().slice(0, 10);
      setResult({ query, events: festivalsBetween(today, end, place.latitude, place.longitude, place.timeZone, ayanamsha) });
    }, 30);
    return () => clearTimeout(id);
  }, [query, today, place.latitude, place.longitude, place.timeZone, ayanamsha]);

  const groups = useMemo(() => {
    const list = (events ?? []).filter((e) => filter === "all" || (filter === "vrat" ? e.kind === "vrat" || e.kind === "sankranti" : e.kind === filter));
    const out: Array<{ key: string; label: string; items: FestivalEvent[] }> = [];
    const intl = locale === "hi" ? "hi-IN" : "en-IN";
    for (const e of list) {
      const key = e.date.slice(0, 7);
      let g = out[out.length - 1];
      if (!g || g.key !== key) {
        g = { key, label: new Intl.DateTimeFormat(intl, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(e.date + "T00:00:00Z")), items: [] };
        out.push(g);
      }
      g.items.push(e);
    }
    return out;
  }, [events, filter, locale]);

  const next = events?.find((e) => e.kind === "festival");
  const daysTo = next ? Math.round((Date.parse(next.date + "T00:00:00Z") - Date.parse(today + "T00:00:00Z")) / 86400000) : 0;

  const toggle = async (e: FestivalEvent) => {
    const key = `${e.id}@${e.date}`;
    if (reminders.includes(key)) {
      await cancelFestivalReminder(key);
      store.update({ reminders: { ...store.get().reminders, festivals: reminders.filter((r) => r !== key) } });
    } else {
      const ok = await scheduleFestivalReminder(key, e, locale, place.timeZone);
      if (ok) store.update({ reminders: { ...store.get().reminders, festivals: [...reminders, key] } });
    }
  };

  return (
    <Screen tone="gold" nativeHeader>
      <Stack.Screen options={{ title: L(locale, "Festivals", "पर्व-त्योहार") }} />
      {next ? (
        <Surface style={{ gap: 6 }}>
          <T v="caption" weight="semibold" color={c.text3}>
            {L(locale, "Next festival", "अगला पर्व")}
          </T>
          <T v="title2">{locale === "hi" ? next.name.hi : next.name.en}</T>
          <T v="bodySm" color={c.text2}>
            {daysTo === 0 ? L(locale, "Today", "आज") : daysTo === 1 ? L(locale, "Tomorrow", "कल") : L(locale, `In ${daysTo} days`, `${daysTo} दिन में`)} ·{" "}
            {new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(next.date + "T00:00:00Z"))}
          </T>
        </Surface>
      ) : null}
      <Segmented
        value={filter}
        onChange={setFilter}
        options={[
          { value: "festival", label: L(locale, "Festivals", "पर्व") },
          { value: "ekadashi", label: L(locale, "Ekadashi", "एकादशी") },
          { value: "vrat", label: L(locale, "Vrats", "व्रत") },
          { value: "all", label: L(locale, "All", "सभी") },
        ]}
      />
      {!events ? (
        <View style={{ paddingVertical: 40, alignItems: "center", gap: 10 }}>
          <ActivityIndicator color={c.text3} />
          <T v="caption" color={c.text3}>
            {L(locale, "Working out the dates for your city…", "आपके शहर के लिए तिथियाँ निकाली जा रही हैं…")}
          </T>
        </View>
      ) : (
        groups.map((g) => (
          <View key={g.key} style={{ gap: 8 }}>
            <T v="caption" weight="semibold" color={c.text3} style={{ marginLeft: 4 }}>
              {g.label}
            </T>
            <Surface style={{ paddingVertical: 6 }}>
              {g.items.map((e) => {
                const key = `${e.id}@${e.date}`;
                const on = reminders.includes(key);
                return (
                  <View key={key} style={{ flexDirection: "row", alignItems: "center" }}>
                    <View style={{ flex: 1 }}>
                      <FestivalRow e={e} locale={locale} timeZone={place.timeZone} />
                    </View>
                    {e.date >= today ? (
                      <Press onPress={() => void toggle(e)} accessibilityLabel={on ? L(locale, "Turn off reminder", "रिमाइंडर बंद करें") : L(locale, "Remind me", "याद दिलाएँ")} style={{ width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center", backgroundColor: on ? c.primary : c.fill2 }}>
                        <Icon name={on ? "bellFill" : "bell"} size={15} color={on ? c.onPrimary : c.text2} />
                      </Press>
                    ) : null}
                  </View>
                );
              })}
            </Surface>
          </View>
        ))
      )}
      <View style={{ backgroundColor: c.fill, borderRadius: radius.md, padding: 14 }}>
        <T v="caption" color={c.text2}>
          {L(
            locale,
            `Dates are worked out for ${place.name} using North Indian Smarta rules: the tithi that prevails at the right time of day (sunrise, midday, afternoon, evening, midnight or moonrise), with Bhadra avoided for Holika Dahan and Raksha Bandhan. Regional and Vaishnava calendars can differ by a day.`,
            `तिथियाँ ${place.name} के लिए उत्तर भारतीय स्मार्त नियमों से निकाली गई हैं: सही समय (सूर्योदय, मध्याह्न, अपराह्न, प्रदोष, निशीथ या चंद्रोदय) पर रहने वाली तिथि; होलिका दहन और रक्षा बंधन में भद्रा का त्याग। क्षेत्रीय और वैष्णव पंचांग में एक दिन का अंतर हो सकता है।`,
          )}
        </T>
      </View>
    </Screen>
  );
}
