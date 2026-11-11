import { LESSONS } from "@naksha/core/lessons";
import { router, Stack } from "expo-router";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import { useT } from "@/lib/i18n";
import { useAppState } from "@/lib/store";
import { alpha, radius, useTheme } from "@/theme";
import { Badge, GlassIcon, Press, Ring, T } from "@/ui/kit";
import { Screen } from "@/ui/screen";

const ICON = { introduction: "learn", rashis: "kundli", houses: "kundli", grahas: "transit", nakshatras: "nakshatra", dashas: "dasha", matching: "match", panchang: "panchang" } as const;

export default function LearnScreen() {
  const c = useTheme();
  const { t, locale } = useT();
  const completed = useAppState((s) => s.learn.completed);
  const done = LESSONS.filter((l) => completed.includes(l.slug)).length;
  const currentIdx = LESSONS.findIndex((l) => !completed.includes(l.slug));
  const L = (x: { en: string; hi: string }) => (locale === "hi" ? x.hi : x.en);
  return (
    <Screen tone="teal" nativeHeader>
      <Stack.Screen options={{ title: t("learn.title") }} />
      <View style={{ flexDirection: "row", alignItems: "center", gap: 18, padding: 18, borderRadius: radius.lg, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder }}>
        <Ring value={done / LESSONS.length} size={88} stroke={9} color={c.teal} label={`${done} / ${LESSONS.length}`}>
          <T v="title2">
            {done}
            <T v="bodySm" color={c.text3}>
              /{LESSONS.length}
            </T>
          </T>
        </Ring>
        <View style={{ flex: 1 }}>
          <T v="caption" weight="semibold" color={c.text3}>
            {locale === "hi" ? "आपकी यात्रा" : "Your journey"}
          </T>
          <T v="title3" style={{ marginTop: 2 }}>
            {currentIdx >= 0 ? L(LESSONS[currentIdx]!.title) : locale === "hi" ? "सभी पाठ पूरे!" : "All lessons complete"}
          </T>
        </View>
      </View>
      <View style={{ gap: 0 }}>
        {LESSONS.map((l, i) => {
          const isDone = completed.includes(l.slug);
          const isCurrent = i === currentIdx;
          const offset = [0, 40, 60, 40, 0, -40, -60, -40][i % 8]!;
          return (
            <Animated.View key={l.slug} style={{ alignItems: "center", transform: [{ translateX: offset }] }}>
              {i > 0 ? <View style={{ width: 3, height: 22, borderRadius: 2, backgroundColor: i <= currentIdx || currentIdx < 0 ? c.teal : c.line2 }} /> : null}
              <Press onPress={() => router.push(`/more/lesson/${l.slug}`)} style={{ alignItems: "center", gap: 8 }}>
                {isCurrent ? (
                  <View style={{ backgroundColor: c.primary, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 5 }}>
                    <T v="caption" weight="semibold" color={c.onPrimary}>
                      {done ? (locale === "hi" ? "जारी रखें" : "Continue") : t("learn.start")}
                    </T>
                  </View>
                ) : null}
                <View style={{ width: 84, height: 84, borderRadius: 42, alignItems: "center", justifyContent: "center", backgroundColor: isCurrent ? alpha(c.teal, 0.2) : c.card, borderWidth: isCurrent ? 2 : 0.5, borderColor: isCurrent ? c.teal : c.glassBorder, opacity: isDone || isCurrent ? 1 : 0.75 }}>
                  <GlassIcon name={ICON[l.slug as keyof typeof ICON] ?? "learn"} size={50} />
                  {isDone ? (
                    <View style={{ position: "absolute", right: -2, bottom: -2 }}>
                      <Badge name="check" color={c.mint} size={26} ring={c.bg} />
                    </View>
                  ) : null}
                </View>
                <View style={{ alignItems: "center", maxWidth: 200 }}>
                  <T v="bodySm" weight="semibold" style={{ textAlign: "center" }}>
                    {L(l.title)}
                  </T>
                  <T v="caption" color={c.text3}>
                    {L(l.category)} · {t("learn.minutes", { n: l.minutes })}
                  </T>
                </View>
              </Press>
            </Animated.View>
          );
        })}
      </View>
    </Screen>
  );
}
