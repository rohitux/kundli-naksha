import { computePanchang, tarabala } from "@naksha/engine";
import { localDateString, nakshatraName, planetName } from "@naksha/core/format";
import type { JournalEntry, Locale } from "@naksha/core/types";
import { Stack } from "expo-router";
import { useMemo, useState } from "react";
import { TextInput, View } from "react-native";
import { useChart, useCurrentDasha } from "@/lib/chart";
import { useT } from "@/lib/i18n";
import { L, usePlace } from "@/lib/place";
import { store, uid, useActiveProfile, useAppState } from "@/lib/store";
import { alpha, font, radius, useTheme } from "@/theme";
import { Button, Icon, Press, Surface, T, success } from "@/ui/kit";
import { Screen } from "@/ui/screen";

const MOODS: Array<{ v: JournalEntry["mood"]; en: string; hi: string }> = [
  { v: 1, en: "Rough", hi: "कठिन" },
  { v: 2, en: "Low", hi: "उदास" },
  { v: 3, en: "Okay", hi: "ठीक" },
  { v: 4, en: "Good", hi: "अच्छा" },
  { v: 5, en: "Great", hi: "बहुत अच्छा" },
];
const TAGS: Array<{ id: string; en: string; hi: string }> = [
  { id: "work", en: "Work", hi: "काम" },
  { id: "love", en: "Love", hi: "प्रेम" },
  { id: "family", en: "Family", hi: "परिवार" },
  { id: "health", en: "Health", hi: "स्वास्थ्य" },
  { id: "money", en: "Money", hi: "धन" },
  { id: "travel", en: "Travel", hi: "यात्रा" },
  { id: "learning", en: "Learning", hi: "सीखना" },
  { id: "conflict", en: "Conflict", hi: "विवाद" },
  { id: "win", en: "A win", hi: "सफलता" },
  { id: "rest", en: "Rest", hi: "आराम" },
];
const WEEKDAY = (i: number, locale: Locale) => new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { weekday: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 7 + i)));

function avg(list: JournalEntry[]) {
  return list.length ? list.reduce((s, e) => s + e.mood, 0) / list.length : 0;
}

export default function JournalScreen() {
  const c = useTheme();
  const { locale } = useT();
  const place = usePlace();
  const settings = useAppState((s) => s.settings);
  const profile = useActiveProfile();
  const all = useAppState((s) => s.journal);
  const { chart } = useChart(profile, settings);
  const now = useMemo(() => new Date(), []);
  const dasha = useCurrentDasha(chart, now);
  const today = localDateString(now, place.timeZone);
  const entries = useMemo(() => all.filter((e) => e.profileId === profile?.id), [all, profile?.id]);
  const existing = entries.find((e) => e.date === today);
  const [mood, setMood] = useState<JournalEntry["mood"] | null>(existing?.mood ?? null);
  const [tags, setTags] = useState<string[]>(existing?.tags ?? []);
  const [note, setNote] = useState(existing?.note ?? "");
  const moodColor = [c.rose, c.coral, c.sun, c.sky, c.mint];

  const save = () => {
    if (!profile || !mood) return;
    const p = computePanchang(today, place.latitude, place.longitude, place.timeZone, settings.ayanamsha);
    store.addJournal({
      id: existing?.id ?? uid(),
      profileId: profile.id,
      date: today,
      mood,
      tags,
      note: note.trim() || undefined,
      sky: { tithi: p.tithi.index, nakshatra: p.nakshatra.index, moonSign: p.moonSign, weekday: p.vara.index, dasha: dasha?.antardasha ? `${dasha.mahadasha.lord}-${dasha.antardasha.lord}` : undefined },
      createdAt: new Date().toISOString(),
    });
    success();
  };

  // Patterns appear once there are enough days to compare.
  const patterns = useMemo(() => {
    if (entries.length < 7) return [];
    const out: string[] = [];
    const overall = avg(entries);
    const shukla = entries.filter((e) => e.sky.tithi < 15);
    const krishna = entries.filter((e) => e.sky.tithi >= 15);
    if (shukla.length >= 3 && krishna.length >= 3 && Math.abs(avg(shukla) - avg(krishna)) >= 0.4) {
      const waxingBetter = avg(shukla) > avg(krishna);
      out.push(
        L(
          locale,
          `Your days run ${waxingBetter ? "brighter" : "steadier"} in the ${waxingBetter ? "waxing (Shukla)" : "waning (Krishna)"} fortnight: ${avg(waxingBetter ? shukla : krishna).toFixed(1)} vs ${avg(waxingBetter ? krishna : shukla).toFixed(1)}.`,
          `${waxingBetter ? "शुक्ल" : "कृष्ण"} पक्ष में आपके दिन बेहतर रहे: ${avg(waxingBetter ? shukla : krishna).toFixed(1)} बनाम ${avg(waxingBetter ? krishna : shukla).toFixed(1)}।`,
        ),
      );
    }
    const byDay = Array.from({ length: 7 }, (_, i) => entries.filter((e) => e.sky.weekday === i)).map((l, i) => ({ i, n: l.length, a: avg(l) })).filter((x) => x.n >= 2);
    if (byDay.length >= 3) {
      const best = byDay.reduce((a, b) => (b.a > a.a ? b : a));
      const worst = byDay.reduce((a, b) => (b.a < a.a ? b : a));
      if (best.a - worst.a >= 0.6) out.push(L(locale, `${WEEKDAY(best.i, locale)} tends to be your best day (${best.a.toFixed(1)}); ${WEEKDAY(worst.i, locale)} your hardest (${worst.a.toFixed(1)}).`, `${WEEKDAY(best.i, locale)} आपका सबसे अच्छा दिन (${best.a.toFixed(1)}), ${WEEKDAY(worst.i, locale)} सबसे कठिन (${worst.a.toFixed(1)})।`));
    }
    const moon = chart?.planets.find((p) => p.id === "moon");
    if (moon) {
      const chandrashtama = entries.filter((e) => ((e.sky.moonSign - moon.sign + 12) % 12) + 1 === 8);
      if (chandrashtama.length >= 2) out.push(L(locale, `On Chandrashtama days (Moon in your 8th) your average was ${avg(chandrashtama).toFixed(1)}, against ${overall.toFixed(1)} overall.`, `चंद्राष्टम दिनों में औसत ${avg(chandrashtama).toFixed(1)} रहा, कुल औसत ${overall.toFixed(1)}।`));
      const good = entries.filter((e) => tarabala(moon.nakshatra, e.sky.nakshatra).quality === "favourable");
      const hard = entries.filter((e) => tarabala(moon.nakshatra, e.sky.nakshatra).quality === "challenging");
      if (good.length >= 3 && hard.length >= 3) out.push(L(locale, `Favourable-tara days averaged ${avg(good).toFixed(1)}; challenging-tara days ${avg(hard).toFixed(1)}.`, `शुभ तारा वाले दिन ${avg(good).toFixed(1)}, कठिन तारा वाले ${avg(hard).toFixed(1)}।`));
    }
    return out;
  }, [entries, chart, locale]);

  return (
    <Screen tone="rose" nativeHeader keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: L(locale, "Journal", "डायरी") }} />
      <Surface style={{ gap: 14 }}>
        <T v="title3">{existing ? L(locale, "Today's check-in (saved)", "आज की प्रविष्टि (सहेजी गई)") : L(locale, "How was today?", "आज का दिन कैसा रहा?")}</T>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {MOODS.map((m, i) => {
            const on = mood === m.v;
            const col = moodColor[i]!;
            return (
              <Press key={m.v} onPress={() => setMood(m.v)} accessibilityLabel={locale === "hi" ? m.hi : m.en} style={{ alignItems: "center", gap: 6, width: "19%" }}>
                <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: on ? col : alpha(col, 0.16), alignItems: "center", justifyContent: "center", borderWidth: on ? 0 : 1, borderColor: alpha(col, 0.4) }}>
                  <T v="body" weight="bold" color={on ? "#fff" : col}>
                    {m.v}
                  </T>
                </View>
                <T v="micro" color={on ? c.text : c.text3}>
                  {locale === "hi" ? m.hi : m.en}
                </T>
              </Press>
            );
          })}
        </View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {TAGS.map((tg) => {
            const on = tags.includes(tg.id);
            return (
              <Press key={tg.id} onPress={() => setTags((t) => (on ? t.filter((x) => x !== tg.id) : [...t, tg.id]))} style={{ paddingHorizontal: 12, height: 32, borderRadius: radius.pill, justifyContent: "center", backgroundColor: on ? c.primary : c.fill2 }}>
                <T v="caption" weight="semibold" color={on ? c.onPrimary : c.text2}>
                  {locale === "hi" ? tg.hi : tg.en}
                </T>
              </Press>
            );
          })}
        </View>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder={L(locale, "Anything you want to remember (optional)", "कुछ याद रखना हो तो लिखें (वैकल्पिक)")}
          placeholderTextColor={c.text3}
          multiline
          style={{ minHeight: 64, backgroundColor: c.fill, borderRadius: radius.md, padding: 12, color: c.text, fontFamily: font.regular, fontSize: 15 }}
        />
        <Button full onPress={save} disabled={!mood || !profile} title={existing ? L(locale, "Update today", "आज की प्रविष्टि बदलें") : L(locale, "Save today", "सहेजें")} />
        <T v="micro" color={c.text3}>
          {L(locale, "Saved only on this phone, together with today's tithi, nakshatra and your running dasha, so Kundli Naksha can show you your own patterns.", "केवल इस फ़ोन पर, आज की तिथि, नक्षत्र और चल रही दशा के साथ सहेजा जाता है, ताकि आपके अपने पैटर्न दिख सकें।")}
        </T>
      </Surface>

      <Surface style={{ gap: 8 }}>
        <T v="title3">{L(locale, "Your patterns", "आपके पैटर्न")}</T>
        {patterns.length ? (
          patterns.map((p) => (
            <View key={p} style={{ flexDirection: "row", gap: 10 }}>
              <Icon name="sparkles" size={14} color={c.violet} />
              <T v="bodySm" color={c.text2} style={{ flex: 1 }}>
                {p}
              </T>
            </View>
          ))
        ) : (
          <T v="bodySm" color={c.text2}>
            {entries.length < 7
              ? L(locale, `Check in for ${7 - entries.length} more day${7 - entries.length === 1 ? "" : "s"} and patterns will start to show.`, `${7 - entries.length} दिन और लिखें, फिर पैटर्न दिखने लगेंगे।`)
              : L(locale, "No clear pattern yet. Keep going; they get sharper with time.", "अभी कोई स्पष्ट पैटर्न नहीं। लिखते रहें।")}
          </T>
        )}
        {patterns.length ? (
          <T v="micro" color={c.text3}>
            {L(locale, `From ${entries.length} days. A pattern in your own notes, not proof of cause.`, `${entries.length} दिनों से। यह आपकी अपनी डायरी का पैटर्न है, कारण का प्रमाण नहीं।`)}
          </T>
        ) : null}
      </Surface>

      {entries.length ? (
        <View style={{ gap: 8 }}>
          <T v="caption" weight="semibold" color={c.text3} style={{ marginLeft: 4 }}>
            {L(locale, "Recent days", "हाल के दिन")}
          </T>
          <Surface style={{ paddingVertical: 4 }}>
            {entries.slice(0, 30).map((e, i) => (
              <View key={e.id} style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10, borderTopWidth: i ? 0.5 : 0, borderTopColor: c.line }}>
                <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: moodColor[e.mood - 1], alignItems: "center", justifyContent: "center" }}>
                  <T v="caption" weight="bold" color="#fff">
                    {e.mood}
                  </T>
                </View>
                <View style={{ flex: 1, gap: 1 }}>
                  <T v="bodySm" weight="semibold">
                    {new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(e.date + "T00:00:00Z"))}
                    {e.tags.length ? <T v="caption" color={c.text3}>{`  ${e.tags.map((t) => TAGS.find((x) => x.id === t)?.[locale === "hi" ? "hi" : "en"] ?? t).join(", ")}`}</T> : null}
                  </T>
                  <T v="micro" color={c.text3}>
                    {e.sky.tithi < 15 ? L(locale, "Shukla", "शुक्ल") : L(locale, "Krishna", "कृष्ण")} {(e.sky.tithi % 15) + 1} · {nakshatraName(e.sky.nakshatra, locale)}
                    {e.sky.dasha ? ` · ${e.sky.dasha.split("-").map((p) => planetName(p as never, locale)).join("–")}` : ""}
                  </T>
                  {e.note ? (
                    <T v="caption" color={c.text2} numberOfLines={2}>
                      {e.note}
                    </T>
                  ) : null}
                </View>
                <Press onPress={() => store.removeJournal(e.id)} accessibilityLabel={L(locale, "Delete", "हटाएँ")} style={{ width: 32, height: 32, alignItems: "center", justifyContent: "center" }}>
                  <Icon name="trash" size={14} color={c.text3} />
                </Press>
              </View>
            ))}
          </Surface>
        </View>
      ) : null}
    </Screen>
  );
}
