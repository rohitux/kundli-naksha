import { NAKSHATRAS } from "@naksha/engine";
import { nakshatraName } from "@naksha/core/format";
import { NAMAKSHAR, namaksharFor, namesFor } from "@naksha/core/names";
import { Stack } from "expo-router";
import { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { useChart } from "@/lib/chart";
import { useT } from "@/lib/i18n";
import { L } from "@/lib/place";
import { useActiveProfile, useAppState } from "@/lib/store";
import { alpha, radius, useTheme } from "@/theme";
import { Press, Segmented, Surface, T } from "@/ui/kit";
import { Screen } from "@/ui/screen";

export default function NamesScreen() {
  const c = useTheme();
  const { locale } = useT();
  const settings = useAppState((s) => s.settings);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  const moon = chart?.planets.find((p) => p.id === "moon");
  const [nak, setNak] = useState<number>(moon?.nakshatra ?? 0);
  const [pada, setPada] = useState<number>(moon?.pada ?? 1);
  const [gender, setGender] = useState<"all" | "m" | "f">("all");
  const [onlyPada, setOnlyPada] = useState(true);
  const syllable = namaksharFor(nak, pada);
  const list = useMemo(() => namesFor(nak, onlyPada ? pada : undefined, gender === "all" ? undefined : gender), [nak, pada, onlyPada, gender]);

  return (
    <Screen tone="ocean" nativeHeader>
      <Stack.Screen options={{ title: L(locale, "Baby names", "नामाक्षर") }} />
      <Surface style={{ alignItems: "center", gap: 6, paddingVertical: 22 }}>
        <T v="caption" weight="semibold" color={c.text3}>
          {L(locale, "Lucky first syllable", "शुभ प्रथम अक्षर")}
        </T>
        <T style={{ fontSize: 64, lineHeight: 76 }} weight="semibold" color={c.violet}>
          {syllable.hi}
        </T>
        <T v="title3">{syllable.en}</T>
        <T v="bodySm" color={c.text2} style={{ textAlign: "center" }}>
          {nakshatraName(nak, locale)} · {L(locale, `pada ${pada}`, `चरण ${pada}`)}
        </T>
        {moon && (moon.nakshatra !== nak || moon.pada !== pada) ? (
          <Press
            onPress={() => {
              setNak(moon.nakshatra);
              setPada(moon.pada);
            }}
            style={{ marginTop: 6, paddingHorizontal: 12, height: 30, borderRadius: radius.pill, justifyContent: "center", backgroundColor: c.fill2 }}
          >
            <T v="caption" weight="semibold">
              {L(locale, `Use ${profile?.name.split(" ")[0]}'s Moon`, `${profile?.name.split(" ")[0]} का चंद्र`)}
            </T>
          </Press>
        ) : null}
      </Surface>

      <View style={{ gap: 8 }}>
        <T v="caption" weight="semibold" color={c.text3} style={{ marginLeft: 4 }}>
          {L(locale, "Birth nakshatra (from the baby's Kundli)", "जन्म नक्षत्र (शिशु की कुंडली से)")}
        </T>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
          {NAKSHATRAS.map((n, i) => {
            const on = i === nak;
            return (
              <Press key={n.sa} onPress={() => setNak(i)} style={{ paddingHorizontal: 12, height: 34, borderRadius: radius.pill, justifyContent: "center", backgroundColor: on ? c.primary : c.fill2 }}>
                <T v="caption" weight="semibold" color={on ? c.onPrimary : c.text2}>
                  {nakshatraName(i, locale)}
                </T>
              </Press>
            );
          })}
        </ScrollView>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {NAMAKSHAR[nak]!.map(([hi, en], i) => {
            const on = pada === i + 1;
            return (
              <Press key={hi} onPress={() => setPada(i + 1)} style={{ flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: radius.md, backgroundColor: on ? alpha(c.violet, 0.18) : c.fill2, borderWidth: on ? 1 : 0, borderColor: c.violet }}>
                <T v="title3" color={on ? c.violet : c.text}>
                  {hi}
                </T>
                <T v="micro" color={c.text3}>
                  {en} · {i + 1}
                </T>
              </Press>
            );
          })}
        </View>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <Segmented
          size="sm"
          value={gender}
          onChange={setGender}
          options={[
            { value: "all", label: L(locale, "All", "सभी") },
            { value: "f", label: L(locale, "Girl", "लड़की") },
            { value: "m", label: L(locale, "Boy", "लड़का") },
          ]}
        />
        <Press onPress={() => setOnlyPada((v) => !v)} style={{ paddingHorizontal: 12, height: 32, borderRadius: radius.pill, justifyContent: "center", backgroundColor: c.fill2 }}>
          <T v="caption" weight="semibold">
            {onlyPada ? L(locale, "All 4 padas", "चारों चरण") : L(locale, "This pada only", "केवल यह चरण")}
          </T>
        </Press>
      </View>

      <Surface style={{ paddingVertical: 4 }}>
        {list.length ? (
          list.map((n, i) => (
            <View key={n.hi} style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 11, borderTopWidth: i ? 0.5 : 0, borderTopColor: c.line }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: n.gender === "f" ? c.rose : c.sky }} />
              <View style={{ flex: 1 }}>
                <T v="body" weight="semibold">
                  {locale === "hi" ? n.hi : n.en} <T v="bodySm" color={c.text3}>{locale === "hi" ? n.en : n.hi}</T>
                </T>
                <T v="caption" color={c.text2}>
                  {n.meaning}
                </T>
              </View>
              <T v="micro" color={c.text3}>
                {n.syllable}
              </T>
            </View>
          ))
        ) : (
          <T v="bodySm" color={c.text2} style={{ paddingVertical: 12 }}>
            {L(locale, "No names in our list start with this syllable yet. Try all four padas, or a name from the rashi's other letters.", "हमारी सूची में इस अक्षर से कोई नाम नहीं। चारों चरण देखें।")}
          </T>
        )}
      </Surface>
      <T v="caption" color={c.text3}>
        {L(locale, "The syllable comes from the Moon's nakshatra pada at birth, as in a Namkaran ceremony. Short and long vowels are treated alike.", "अक्षर जन्म के समय चंद्रमा के नक्षत्र चरण से आता है, जैसे नामकरण संस्कार में।")}
      </T>
    </Screen>
  );
}
