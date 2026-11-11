import type { GlassIconName, Locale } from "@naksha/core/types";
import { router, Stack } from "expo-router";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import { useT } from "@/lib/i18n";
import { store, useActiveProfile, useAppState } from "@/lib/store";
import { radius, useTheme } from "@/theme";
import { Avatar, GlassIcon, Icon, Press, Segmented, T } from "@/ui/kit";
import { Screen } from "@/ui/screen";

export default function More() {
  const c = useTheme();
  const { t, locale } = useT();
  const profile = useActiveProfile();
  const profiles = useAppState((s) => s.profiles);
  const theme = useAppState((s) => s.settings.theme);
  const items: Array<{ href: string; label: string; icon: GlassIconName }> = [
    { href: "/more/panchang", label: t("nav.calendar"), icon: "panchang" },
    { href: "/more/festivals", label: t("nav.festivals"), icon: "bell" },
    { href: "/more/muhurta", label: t("nav.muhurta"), icon: "dasha" },
    { href: "/more/journal", label: t("nav.journal"), icon: "insight" },
    { href: "/more/names", label: t("nav.names"), icon: "nakshatra" },
    { href: "/more/learn", label: t("nav.learn"), icon: "learn" },
    { href: "/more/upload", label: t("nav.upload"), icon: "upload" },
    { href: "/more/profiles", label: t("nav.profiles"), icon: "profile" },
    { href: "/more/settings", label: t("nav.settings"), icon: "settings" },
    { href: "/more/about", label: t("settings.about"), icon: "shield" },
  ];
  return (
    <Screen tone="ocean" nativeHeader>
      <Stack.Screen options={{ title: t("nav.more") }} />
      {profile ? (
        <View style={{ backgroundColor: c.card, borderRadius: radius.lg, padding: 12, gap: 10, borderWidth: 0.5, borderColor: c.glassBorder }}>
          <Press onPress={() => router.push("/more/profiles")} style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Avatar name={profile.name} id={profile.id} size={52} />
            <View style={{ flex: 1 }}>
              <T v="title3">{profile.name}</T>
              <T v="caption" color={c.text3}>
                {t("nav.manageProfiles")}
              </T>
            </View>
            <Icon name="chevronRight" size={15} color={c.text3} />
          </Press>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {profiles.map((p) => {
              const on = p.id === profile.id;
              return (
                <Press key={p.id} onPress={() => store.update({ activeProfileId: p.id })} style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingLeft: 4, paddingRight: 12, height: 34, borderRadius: radius.pill, backgroundColor: on ? c.primary : c.fill2 }}>
                  <Avatar name={p.name} id={p.id} size={26} />
                  <T v="caption" weight="semibold" color={on ? c.onPrimary : c.text2}>
                    {p.name.split(" ")[0]}
                  </T>
                </Press>
              );
            })}
            <Press onPress={() => router.push({ pathname: "/profile-form", params: { mode: "other" } })} accessibilityLabel={t("nav.addProfile")} style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: c.fill2, alignItems: "center", justifyContent: "center" }}>
              <Icon name="plus" size={15} color={c.text2} />
            </Press>
          </View>
        </View>
      ) : null}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        {items.map((it, i) => (
          <Animated.View key={it.href} style={{ width: "31%", flexGrow: 1 }}>
            <Press onPress={() => router.push(it.href as never)} style={{ minHeight: 112, borderRadius: 22, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder, alignItems: "center", justifyContent: "center", gap: 8, padding: 10 }}>
              <GlassIcon name={it.icon} size={44} />
              <T v="caption" weight="semibold" style={{ textAlign: "center" }}>
                {it.label}
              </T>
            </Press>
          </Animated.View>
        ))}
      </View>
      <View style={{ gap: 8 }}>
        <T v="caption" weight="semibold" color={c.text3} style={{ marginLeft: 4 }}>
          {t("nav.quickSettings")}
        </T>
        <View style={{ backgroundColor: c.card, borderRadius: radius.lg, padding: 14, gap: 12, borderWidth: 0.5, borderColor: c.glassBorder }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <T v="body" weight="semibold">
              {t("settings.theme")}
            </T>
            <Segmented
              size="sm"
              value={theme}
              onChange={(v) => store.setSettings({ theme: v })}
              options={[
                { value: "system", label: locale === "hi" ? "ऑटो" : "Auto" },
                { value: "light", label: t("settings.light") },
                { value: "dark", label: t("settings.dark") },
              ]}
            />
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <T v="body" weight="semibold">
              {t("settings.language")}
            </T>
            <Segmented
              size="sm"
              value={locale as Locale}
              onChange={(v) => store.setSettings({ locale: v })}
              options={[
                { value: "en" as Locale, label: "English" },
                { value: "hi" as Locale, label: "हिन्दी" },
              ]}
            />
          </View>
        </View>
      </View>
    </Screen>
  );
}
