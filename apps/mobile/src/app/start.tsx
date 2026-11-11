import type { Profile } from "@naksha/core/types";
import { nakshatraName, signName } from "@naksha/core/format";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router, Stack } from "expo-router";
import { type ComponentRef, useEffect, useMemo, useRef, useState } from "react";
import { KeyboardAvoidingView, ScrollView, useWindowDimensions, View } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BirthForm } from "@/components/birth-form";
import { ART } from "@/lib/assets";
import { getChart } from "@/lib/chart";
import { LOCALES, useT } from "@/lib/i18n";
import { store, useAppState } from "@/lib/store";
import { radius, useTheme } from "@/theme";
import { Aurora, Button, Glass, GlassIcon, Icon, PlanetOrb, Press, success, T, ZodiacIcon } from "@/ui/kit";

type Step = "welcome" | "language" | "birth" | "reveal";

function Ring({ size, children }: { size: number; children?: React.ReactNode }) {
  return <View style={{ position: "absolute", width: size, height: size, borderRadius: size / 2, borderWidth: 1, borderColor: "rgba(255,255,255,0.16)" }}>{children}</View>;
}

/** A still composition: the orb with planets resting on two orbit rings. */
function Orrery({ size }: { size: number }) {
  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Ring size={size}>
        <PlanetOrb id="jupiter" size={size * 0.13} style={{ position: "absolute", top: size * 0.04, left: size * 0.14 }} />
        <PlanetOrb id="moon" size={size * 0.09} style={{ position: "absolute", right: 0, bottom: size * 0.3 }} />
      </Ring>
      <Ring size={size * 0.66}>
        <PlanetOrb id="mars" size={size * 0.07} style={{ position: "absolute", top: -size * 0.035, left: size * 0.3 }} />
        <PlanetOrb id="venus" size={size * 0.075} style={{ position: "absolute", bottom: size * 0.05, left: 0 }} />
      </Ring>
      <Image source={ART.orb} style={{ width: size * 0.62, height: size * 0.48 }} contentFit="contain" />
    </View>
  );
}

export default function Start() {
  const c = useTheme();
  const { t, locale } = useT();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const settings = useAppState((s) => s.settings);
  const hasProfiles = useAppState((s) => s.profiles.length > 0);
  const [step, setStep] = useState<Step>("welcome");
  const [profile, setProfile] = useState<Profile | null>(null);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const chart = useMemo(() => (profile ? getChart(profile, settings) : null), [profile, settings]);

  const finish = () => {
    store.setSettings({ onboarded: true });
    router.replace("/today");
  };

  const statusBar = <Stack.Screen options={{ statusBarStyle: step === "welcome" || c.scheme === "dark" ? "light" : "dark" }} />;

  if (step === "welcome") {
    return (
      <View style={{ flex: 1, backgroundColor: "#06070c" }}>
        {statusBar}
        <Image source={ART.skyDark} style={{ position: "absolute", inset: 0 }} contentFit="cover" />
        <LinearGradient colors={["rgba(6,7,12,0)", "rgba(6,7,12,0.85)", "#06070c"]} locations={[0.35, 0.7, 1]} style={{ position: "absolute", inset: 0 }} />
        <View style={{ flex: 1, paddingTop: insets.top + 12, paddingBottom: insets.bottom + 16, paddingHorizontal: 24 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Image source={ART.orb} style={{ width: 34, height: 26 }} contentFit="contain" />
            <T v="title3" color="#fff">
              kundli naksha
            </T>
          </View>
          <Animated.View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Orrery size={Math.min(width - 48, 320)} />
          </Animated.View>
          <Animated.View>
            <T color="#fff" style={{ fontSize: 40, lineHeight: 42, letterSpacing: -1.8 }} weight="semibold">
              {t("onboarding.welcomeTitle")}
            </T>
            <T v="bodyLg" color="rgba(232,232,245,0.7)" style={{ marginTop: 12 }}>
              {t("onboarding.welcomeBody")}
            </T>
          </Animated.View>
          <Animated.View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
            {(
              [
                ["kundli", locale === "hi" ? "सटीक कुंडली" : "Precise Kundli"],
                ["ask", locale === "hi" ? "प्रश्न पूछें" : "Ask anything"],
                ["today", locale === "hi" ? "हर दिन का सार" : "Daily brief"],
              ] as const
            ).map(([icon, label]) => (
              <Glass key={icon} scheme="dark" style={{ borderRadius: radius.pill }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6, height: 38, paddingLeft: 6, paddingRight: 14 }}>
                  <GlassIcon name={icon} size={26} />
                  <T v="bodySm" weight="semibold" color="#fff">
                    {label}
                  </T>
                </View>
              </Glass>
            ))}
          </Animated.View>
          <Animated.View style={{ marginTop: 24, gap: 10 }}>
            <Press onPress={() => setStep("language")} accessibilityRole="button" style={{ height: 58, borderRadius: radius.pill, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <T v="bodyLg" weight="semibold" color="#08090f">
                  {t("onboarding.welcomeCta")}
                </T>
                <Icon name="arrowRight" size={17} color="#08090f" />
              </View>
            </Press>
            {hasProfiles ? (
              <Press onPress={() => router.replace("/today")} style={{ height: 48, alignItems: "center", justifyContent: "center" }}>
                <T v="body" weight="semibold" color="#fff">
                  {t("onboarding.openApp")}
                </T>
              </Press>
            ) : null}
          </Animated.View>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      {statusBar}
      <Aurora tone={step === "reveal" ? "violet" : "ocean"} />
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 32 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <Press onPress={() => setStep(step === "birth" ? "language" : step === "reveal" ? "birth" : "welcome")} accessibilityLabel={t("common.back")} style={{ width: 44, height: 44 }}>
              <Glass style={{ width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" }} interactive>
                <Icon name="back" size={18} />
              </Glass>
            </Press>
            <View style={{ flex: 1, flexDirection: "row", gap: 6 }}>
              {(["language", "birth", "reveal"] as const).map((s, i) => (
                <View key={s} style={{ flex: 1, height: 5, borderRadius: 3, backgroundColor: i <= ["language", "birth", "reveal"].indexOf(step) ? c.primary : c.card3 }} />
              ))}
            </View>
          </View>

          {step === "language" ? (
            <Animated.View key="language">
              <T style={{ fontSize: 32, lineHeight: 36, letterSpacing: -1.2 }} weight="semibold">
                {t("onboarding.languageTitle")}
              </T>
              <T v="bodyLg" color={c.text2} style={{ marginTop: 8 }}>
                {t("onboarding.languageBody")}
              </T>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
                {LOCALES.filter((l) => l.ready).map((l) => {
                  const active = settings.locale === l.code;
                  return (
                    <Press
                      key={l.code}
                      disabled={!l.ready}
                      onPress={() => store.setSettings({ locale: l.code })}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: active, disabled: !l.ready }}
                      style={{ width: (width - 48 - 10) / 2, padding: 16, borderRadius: 24, backgroundColor: c.card, borderWidth: active ? 2 : 0.5, borderColor: active ? c.violet : c.glassBorder, opacity: l.ready ? 1 : 0.45, gap: 10 }}
                    >
                      <View style={{ width: 46, height: 46, borderRadius: 16, backgroundColor: active ? c.violet : c.fill2, alignItems: "center", justifyContent: "center" }}>
                        <T v="title2" color={active ? "#fff" : c.text}>
                          {l.native.slice(0, 1)}
                        </T>
                      </View>
                      <View>
                        <T v="body" weight="semibold">
                          {l.native}
                        </T>
                        <T v="caption" color={c.text3}>
                          {l.ready ? l.english : t("onboarding.inPreparation")}
                        </T>
                      </View>
                    </Press>
                  );
                })}
              </View>
              <T v="caption" color={c.text3} style={{ marginTop: 14 }}>
                {LOCALES.filter((l) => !l.ready).map((l) => l.native).join(" · ")} — {t("onboarding.inPreparation")}
              </T>
              <Button title={t("common.continue")} size="lg" full style={{ marginTop: 24 }} onPress={() => setStep("birth")} />
            </Animated.View>
          ) : null}

          {step === "birth" ? (
            <Animated.View key="birth">
              <T style={{ fontSize: 32, lineHeight: 36, letterSpacing: -1.2 }} weight="semibold">
                {t("onboarding.birthTitle")}
              </T>
              <T v="bodyLg" color={c.text2} style={{ marginTop: 8, marginBottom: 24 }}>
                {t("onboarding.birthBody")}
              </T>
              <BirthForm
                mode="self"
                initial={profile}
                onPlaceActive={() => setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 250)}
                onSubmit={(p) => {
                  store.upsertProfile(p);
                  store.update({ activeProfileId: p.id });
                  setProfile(p);
                  success();
                  setStep("reveal");
                }}
              />
            </Animated.View>
          ) : null}

          {step === "reveal" && chart ? (
            <Animated.View key="reveal">
              <T style={{ fontSize: 32, lineHeight: 36, letterSpacing: -1.2 }} weight="semibold">
                {t("onboarding.discoveryTitle")}
              </T>
              <T v="bodyLg" color={c.text2} style={{ marginTop: 8, marginBottom: 20 }}>
                {t("onboarding.discoveryBody")}
              </T>
              <View style={{ gap: 10 }}>
                {[
                  { label: t("kundli.lagna"), value: chart.lagna ? signName(chart.lagna.sign, locale) : "—", sign: chart.lagna?.sign ?? null },
                  { label: t("kundli.moonSign"), value: signName(chart.planets.find((p) => p.id === "moon")!.sign, locale), sign: chart.planets.find((p) => p.id === "moon")!.sign },
                  { label: t("kundli.sunSign"), value: signName(chart.planets.find((p) => p.id === "sun")!.sign, locale), sign: chart.planets.find((p) => p.id === "sun")!.sign },
                  { label: t("kundli.birthNakshatra"), value: nakshatraName(chart.planets.find((p) => p.id === "moon")!.nakshatra, locale), sign: null },
                ].map((f, i) => (
                  <Animated.View key={f.label} style={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 14, borderRadius: 24, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder }}>
                    {f.sign !== null ? <ZodiacIcon sign={f.sign} size={52} /> : <GlassIcon name="nakshatra" size={52} />}
                    <View style={{ flex: 1 }}>
                      <T v="caption" weight="semibold" color={c.text3}>
                        {f.label}
                      </T>
                      <T v="title3">{f.value}</T>
                    </View>
                  </Animated.View>
                ))}
              </View>
              {chart.quality.notes.length ? (
                <View style={{ marginTop: 12, backgroundColor: c.fill, borderRadius: 18, padding: 14 }}>
                  {chart.quality.notes.map((n) => (
                    <T key={n} v="bodySm" color={c.text2}>
                      {n}
                    </T>
                  ))}
                </View>
              ) : null}
              <Button title={t("onboarding.goToToday")} size="lg" full style={{ marginTop: 24 }} onPress={finish} />
            </Animated.View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
