import type { GlassIconName } from "@naksha/core/types";
import { Stack } from "expo-router";
import { View } from "react-native";
import { radius, useTheme } from "@/theme";
import { GlassIcon, T } from "@/ui/kit";
import { Screen } from "@/ui/screen";

const ROWS: Array<[GlassIconName, string, string]> = [
  ["transit", "Zodiac", "Sidereal. Lahiri (Chitrapaksha) by default; Raman and Krishnamurti available. Includes nutation, matching Swiss Ephemeris."],
  ["kundli", "Planet positions", "Astronomy Engine (MIT), tested against Swiss Ephemeris: worst case 0.21 arc-minutes across 80 charts."],
  ["dasha", "Rahu and Ketu", "Mean node by default; true (osculating) node optional."],
  ["kundli", "Houses", "Whole-sign houses from the Lagna; from the Moon when the birth time is unknown, clearly marked."],
  ["panchang", "Time zones", "IANA database including historical Indian offsets such as war time (UTC+6:30, 1942–45)."],
  ["match", "Matching", "Ashtakoota (36 points), North Indian tables; Nadi and Bhakoot exceptions shown separately."],
  ["nakshatra", "Panchang", "Five limbs at local sunrise; Rahu Kaal by weekday eighths of daylight."],
];

export default function AboutScreen() {
  const c = useTheme();
  return (
    <Screen tone="violet" nativeHeader>
      <Stack.Screen options={{ title: "About Kundli Naksha" }} />
      <T v="bodyLg" color={c.text2}>
        Kundli Naksha helps you understand your Kundli and ask good questions about your own chart. It presents astrology as a traditional system of interpretation, not a scientific method of predicting outcomes.
      </T>
      <T v="title2">How calculations work</T>
      {ROWS.map(([icon, k, v]) => (
        <View key={k} style={{ flexDirection: "row", gap: 12, padding: 14, borderRadius: radius.md, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder }}>
          <GlassIcon name={icon} size={36} />
          <View style={{ flex: 1 }}>
            <T v="body" weight="semibold">
              {k}
            </T>
            <T v="bodySm" color={c.text2} style={{ marginTop: 2 }}>
              {v}
            </T>
          </View>
        </View>
      ))}
      <View style={{ flexDirection: "row", gap: 12, padding: 14, borderRadius: radius.md, backgroundColor: c.card }}>
        <GlassIcon name="shield" size={36} />
        <T v="bodySm" color={c.text2} style={{ flex: 1 }}>
          Profiles, charts and conversations are stored only on this device. You can delete everything from Settings.
        </T>
      </View>
      <T v="caption" color={c.text3}>
        Place data from GeoNames (CC BY 4.0). Astronomy Engine by Don Cross (MIT). Figtree typeface (OFL). Glass icons, zodiac, planet and sky artwork made for Kundli Naksha with AI image generation.
      </T>
    </Screen>
  );
}
