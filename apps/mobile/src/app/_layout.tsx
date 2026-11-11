import { Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold, Figtree_700Bold, useFonts } from "@expo-google-fonts/figtree";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { AppState as RNAppState, Appearance } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { syncScheduled } from "@/lib/notify";
import { store, useAppState } from "@/lib/store";
import { font, useTheme } from "@/theme";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold, Figtree_700Bold });
  const ready = useAppState((s) => s.ready);
  const pref = useAppState((s) => s.settings.theme);
  const c = useTheme();

  // Native chrome (tab bar, sheets, pickers) follows the in-app theme choice.
  useEffect(() => {
    Appearance.setColorScheme(pref === "system" ? "unspecified" : pref);
  }, [pref]);

  useEffect(() => {
    if (fontsLoaded && ready) void SplashScreen.hideAsync();
  }, [fontsLoaded, ready]);

  // Rebuild local notifications (morning briefs, dasha alerts) after launch and on each return to the app.
  useEffect(() => {
    if (!ready) return;
    const run = () => setTimeout(() => void syncScheduled(store.get()).catch(() => {}), 1500);
    const id = run();
    const sub = RNAppState.addEventListener("change", (s) => s === "active" && run());
    return () => {
      clearTimeout(id);
      sub.remove();
    };
  }, [ready]);

  if (!fontsLoaded || !ready) return null;

  const base = c.scheme === "dark" ? DarkTheme : DefaultTheme;
  const navTheme = { ...base, colors: { ...base.colors, background: c.bg, card: c.card, text: c.text, primary: c.violet, border: c.line } };
  const sheet = { presentation: "formSheet" as const, sheetGrabberVisible: true, sheetAllowedDetents: [0.62, 1] as number[], sheetCornerRadius: 32, contentStyle: { backgroundColor: c.card } };

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: c.bg }}>
      <ThemeProvider value={navTheme}>
        <Stack screenOptions={{ headerShown: false, statusBarStyle: c.scheme === "dark" ? "light" : "dark", contentStyle: { backgroundColor: c.bg }, headerTitleStyle: { fontFamily: font.semibold }, headerLargeTitleStyle: { fontFamily: font.semibold } }}>
          <Stack.Screen name="index" options={{ animation: "none" }} />
          <Stack.Screen name="(tabs)" options={{ animation: "fade" }} />
          <Stack.Screen name="start" options={{ animation: "fade", gestureEnabled: false }} />
          <Stack.Screen name="planet/[id]" options={sheet} />
          <Stack.Screen name="house/[n]" options={sheet} />
          <Stack.Screen name="profile-form" options={{ ...sheet, sheetAllowedDetents: [1] }} />
          <Stack.Screen name="invite" options={{ ...sheet, sheetAllowedDetents: [0.7, 1] }} />
          <Stack.Screen name="share" options={{ ...sheet, sheetAllowedDetents: [1] }} />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
