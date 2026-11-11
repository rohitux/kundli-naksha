import { formatBirthDate, formatBirthTime, signName } from "@naksha/core/format";
import { router, Stack } from "expo-router";
import { Alert, View } from "react-native";
import Animated from "react-native-reanimated";
import { getChart } from "@/lib/chart";
import { useT } from "@/lib/i18n";
import { store, useAppState } from "@/lib/store";
import { alpha, radius, useTheme } from "@/theme";
import { Avatar, Button, GlassIcon, Press, T, Tag, ZodiacIcon } from "@/ui/kit";
import { Screen } from "@/ui/screen";

export default function ProfilesScreen() {
  const c = useTheme();
  const { t, locale } = useT();
  const profiles = useAppState((s) => s.profiles);
  const activeId = useAppState((s) => s.activeProfileId);
  const settings = useAppState((s) => s.settings);
  return (
    <Screen tone="gold" nativeHeader>
      <Stack.Screen options={{ title: t("profiles.title") }} />
      {profiles.map((p, i) => {
        const active = p.id === activeId;
        let lagna: number | null = null;
        let moon: number | null = null;
        try {
          const ch = getChart(p, settings);
          lagna = ch.lagna?.sign ?? null;
          moon = ch.planets.find((x) => x.id === "moon")!.sign;
        } catch {}
        return (
          <Animated.View key={p.id}>
            <View style={{ backgroundColor: active ? alpha(c.violet, c.scheme === "dark" ? 0.16 : 0.07) : c.card, borderRadius: radius.lg, padding: 16, gap: 12, borderWidth: active ? 1.5 : 0.5, borderColor: active ? c.violet : c.glassBorder }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
                <Avatar name={p.name} id={p.id} size={56} />
                <View style={{ flex: 1, gap: 4 }}>
                  <T v="title3" numberOfLines={1}>
                    {p.name}
                  </T>
                  <View style={{ flexDirection: "row", gap: 6 }}>
                    <Tag>{t(`relation.${p.relation}`)}</Tag>
                    {active ? <Tag tone="violet">{t("profiles.active")}</Tag> : null}
                  </View>
                </View>
              </View>
              <T v="bodySm" color={c.text2}>
                {formatBirthDate(p.birth.date, locale)}
                {p.birth.time ? ` · ${formatBirthTime(p.birth.time, locale)}` : ""}
                {p.birth.placeName ? ` · ${p.birth.placeName.split(",")[0]}` : ""}
              </T>
              <View style={{ flexDirection: "row", gap: 8 }}>
                {(
                  [
                    [t("kundli.lagna"), lagna],
                    [t("kundli.moonSign"), moon],
                  ] as const
                ).map(([k, s]) => (
                  <View key={k} style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: c.fill, borderRadius: 16, padding: 8 }}>
                    {s !== null ? <ZodiacIcon sign={s} size={30} /> : <GlassIcon name="kundli" size={30} />}
                    <View style={{ flex: 1 }}>
                      <T v="micro" color={c.text3} numberOfLines={1}>
                        {k}
                      </T>
                      <T v="bodySm" weight="semibold">
                        {s !== null ? signName(s, locale) : "—"}
                      </T>
                    </View>
                  </View>
                ))}
              </View>
              <View style={{ flexDirection: "row", gap: 8 }}>
                {!active ? <Button title={t("profiles.setActive")} size="sm" onPress={() => store.update({ activeProfileId: p.id })} /> : null}
                <Button title={t("common.edit")} size="sm" variant="secondary" onPress={() => router.push({ pathname: "/profile-form", params: { id: p.id } })} />
                <Button
                  title={t("common.delete")}
                  size="sm"
                  variant="danger"
                  onPress={() =>
                    Alert.alert(t("common.delete"), t("profiles.deleteConfirm", { name: p.name }), [
                      { text: t("common.cancel"), style: "cancel" },
                      { text: t("common.delete"), style: "destructive", onPress: () => store.removeProfile(p.id) },
                    ])
                  }
                />
              </View>
            </View>
          </Animated.View>
        );
      })}
      <Press onPress={() => router.push({ pathname: "/profile-form", params: { mode: "other" } })} style={{ minHeight: 150, borderRadius: radius.lg, borderWidth: 2, borderStyle: "dashed", borderColor: c.line2, alignItems: "center", justifyContent: "center", gap: 8, padding: 16 }}>
        <GlassIcon name="profile" size={56} />
        <T v="title3">{t("nav.addProfile")}</T>
        <T v="bodySm" color={c.text2} style={{ textAlign: "center" }}>
          {locale === "hi" ? "परिवार और मित्रों की कुंडलियाँ एक जगह रखें।" : "Keep charts for family and friends in one place."}
        </T>
      </Press>
    </Screen>
  );
}
