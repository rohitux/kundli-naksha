import { router } from "expo-router";
import type { ReactNode } from "react";
import { Platform, ScrollView, type ScrollViewProps, type StyleProp, View, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useActiveProfile } from "@/lib/store";
import { alpha, useTheme } from "@/theme";
import { Aurora, type AuroraTone, Avatar, Press, T } from "./kit";

/** Scrollable screen over the aurora. On iOS the scroll view handles safe areas and the tab bar itself. */
export function Screen({
  tone = "violet",
  children,
  contentStyle,
  nativeHeader = false,
  ...rest
}: { tone?: AuroraTone; children: ReactNode; contentStyle?: StyleProp<ViewStyle>; nativeHeader?: boolean } & ScrollViewProps) {
  const c = useTheme();
  const insets = useSafeAreaInsets();
  const ios = Platform.OS === "ios";
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Aurora tone={tone} />
      <ScrollView
        {...rest}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          {
            paddingTop: ios ? (nativeHeader ? 8 : 6) : nativeHeader ? 12 : insets.top + 12,
            paddingHorizontal: 20,
            paddingBottom: ios ? 40 : insets.bottom + 40,
            gap: 20,
          },
          contentStyle,
        ]}
      >
        {children}
      </ScrollView>
      {nativeHeader ? null : (
        // Soft fade so content never collides with the status bar.
        <LinearGradient pointerEvents="none" colors={[c.bg, c.bg, alpha(c.bg, 0)]} locations={[0, 0.62, 1]} style={{ position: "absolute", top: 0, left: 0, right: 0, height: insets.top + 26 }} />
      )}
    </View>
  );
}

/** Large in-content header with the active person's avatar. */
export function ScreenHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  const c = useTheme();
  const profile = useActiveProfile();
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
      <View style={{ flex: 1 }}>
        {subtitle ? (
          <T v="bodySm" weight="medium" color={c.text2}>
            {subtitle}
          </T>
        ) : null}
        <T v="title1" style={{ marginTop: subtitle ? 2 : 0 }}>
          {title}
        </T>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        {right}
        {profile ? (
          <Press accessibilityRole="button" accessibilityLabel={`Profiles: ${profile.name}`} onPress={() => router.push("/more/profiles")}>
            <Avatar name={profile.name} id={profile.id} size={42} />
          </Press>
        ) : null}
      </View>
    </View>
  );
}
