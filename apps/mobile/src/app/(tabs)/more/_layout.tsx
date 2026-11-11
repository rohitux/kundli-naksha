import { Stack } from "expo-router";
import { Platform } from "react-native";
import { font, useTheme } from "@/theme";

export default function MoreLayout() {
  const c = useTheme();
  return (
    <Stack
      screenOptions={{
        // iOS: transparent large-title header over the content. Android has no large titles,
        // so a solid header keeps the title from sitting on top of the first card.
        headerTransparent: Platform.OS === "ios",
        headerStyle: Platform.OS === "ios" ? undefined : { backgroundColor: c.bg },
        headerLargeTitle: true,
        headerShadowVisible: false,
        headerLargeTitleShadowVisible: false,
        headerTintColor: c.text,
        headerTitleStyle: { fontFamily: font.semibold, color: c.text },
        headerLargeTitleStyle: { fontFamily: font.semibold, color: c.text },
        headerBackButtonDisplayMode: "minimal",
        contentStyle: { backgroundColor: c.bg },
      }}
    />
  );
}
