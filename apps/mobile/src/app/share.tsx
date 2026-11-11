import { computePanchang, currentDasha, vimshottari } from "@naksha/engine";
import { formatTime, localDateString, nakshatraName, planetName, signName } from "@naksha/core/format";
import * as Sharing from "expo-sharing";
import { Stack } from "expo-router";
import { type ComponentRef, useMemo, useRef, useState } from "react";
import { ScrollView, View } from "react-native";
import { captureRef } from "react-native-view-shot";
import { LinearGradient } from "expo-linear-gradient";
import { MoonPhase, phaseFromTithi } from "@/charts/charts";
import { useChart } from "@/lib/chart";
import { useT } from "@/lib/i18n";
import { L, usePlace } from "@/lib/place";
import { useActiveProfile, useAppState } from "@/lib/store";
import { font, useTheme } from "@/theme";
import { Button, PlanetOrb, Segmented, T, ZodiacIcon } from "@/ui/kit";

/** A shareable card (today's sky, or the person's chart at a glance) rendered to an image. */
export default function ShareCard() {
  const c = useTheme();
  const { locale } = useT();
  const place = usePlace();
  const settings = useAppState((s) => s.settings);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  const [kind, setKind] = useState<"today" | "chart">("today");
  const [busy, setBusy] = useState(false);
  const card = useRef<ComponentRef<typeof View>>(null);
  const today = localDateString(new Date(), place.timeZone);
  const p = useMemo(() => computePanchang(today, place.latitude, place.longitude, place.timeZone, settings.ayanamsha), [today, place.latitude, place.longitude, place.timeZone, settings.ayanamsha]);
  const dasha = useMemo(() => {
    if (!chart) return null;
    const moon = chart.planets.find((x) => x.id === "moon")!;
    return currentDasha(vimshottari(moon.longitude, new Date(chart.utc), chart.config.dashaYearDays, 2), new Date());
  }, [chart]);

  const share = async () => {
    if (!card.current) return;
    setBusy(true);
    try {
      const uri = await captureRef(card.current as never, { format: "png", quality: 1, result: "tmpfile" });
      await Sharing.shareAsync(uri, { mimeType: "image/png", dialogTitle: "Kundli Naksha" });
    } finally {
      setBusy(false);
    }
  };

  const ink = "#f4f2ff";
  const ink2 = "rgba(244,242,255,0.72)";
  const moon = chart?.planets.find((x) => x.id === "moon");
  const sun = chart?.planets.find((x) => x.id === "sun");
  const intl = locale === "hi" ? "hi-IN" : "en-IN";

  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 28, gap: 18 }}>
      <Stack.Screen options={{ title: "" }} />
      <T v="title2">{L(locale, "Share a card", "कार्ड शेयर करें")}</T>
      <Segmented
        value={kind}
        onChange={setKind}
        options={[
          { value: "today", label: L(locale, "Today's sky", "आज का आकाश") },
          { value: "chart", label: L(locale, "My chart", "मेरी कुंडली") },
        ]}
      />
      <View ref={card} collapsable={false} style={{ borderRadius: 28, overflow: "hidden" }}>
        <LinearGradient colors={["#14112e", "#2a1d5c", "#0d1a33"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 26, gap: 18, aspectRatio: 4 / 5 }}>
          <T v="micro" color={ink2} style={{ letterSpacing: 1.6 }}>
            NAKSHA
          </T>
          {kind === "today" ? (
            <>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
                <MoonPhase f={phaseFromTithi(p.tithi.index)} size={92} />
                <View style={{ flex: 1 }}>
                  <T v="caption" color={ink2}>
                    {new Intl.DateTimeFormat(intl, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(today + "T00:00:00Z"))}
                  </T>
                  <T style={{ fontFamily: font.semibold, fontSize: 28, lineHeight: 34 }} color={ink}>
                    {p.tithi.paksha === "shukla" ? L(locale, "Shukla", "शुक्ल") : L(locale, "Krishna", "कृष्ण")} {p.tithi.name}
                  </T>
                  <T v="bodySm" color={ink2}>
                    {nakshatraName(p.nakshatra.index, locale)} · {L(locale, "Moon in", "चंद्र")} {signName(p.moonSign, locale)}
                  </T>
                </View>
              </View>
              <View style={{ flex: 1 }} />
              {(
                [
                  [L(locale, "Sunrise", "सूर्योदय"), p.sunrise ? formatTime(p.sunrise, locale, place.timeZone) : "—"],
                  [L(locale, "Rahu Kaal", "राहु काल"), p.rahuKaal ? `${formatTime(p.rahuKaal.start, locale, place.timeZone)} – ${formatTime(p.rahuKaal.end, locale, place.timeZone)}` : "—"],
                  [L(locale, "Abhijit", "अभिजित"), p.abhijit ? `${formatTime(p.abhijit.start, locale, place.timeZone)} – ${formatTime(p.abhijit.end, locale, place.timeZone)}` : "—"],
                ] as const
              ).map(([k, v]) => (
                <View key={k} style={{ flexDirection: "row", justifyContent: "space-between" }}>
                  <T v="bodySm" color={ink2}>
                    {k}
                  </T>
                  <T v="bodySm" weight="semibold" color={ink}>
                    {v}
                  </T>
                </View>
              ))}
              <T v="micro" color={ink2}>
                {place.name}
              </T>
            </>
          ) : chart && moon && sun ? (
            <>
              <T style={{ fontFamily: font.semibold, fontSize: 30, lineHeight: 36 }} color={ink}>
                {profile?.name.split(" ")[0]}
              </T>
              <View style={{ flexDirection: "row", gap: 12 }}>
                {(
                  [
                    [L(locale, "Lagna", "लग्न"), chart.lagna?.sign ?? null],
                    [L(locale, "Moon", "चंद्र"), moon.sign],
                    [L(locale, "Sun", "सूर्य"), sun.sign],
                  ] as const
                ).map(([k, s]) => (
                  <View key={k} style={{ flex: 1, alignItems: "center", gap: 6, padding: 10, borderRadius: 18, backgroundColor: "rgba(255,255,255,0.08)" }}>
                    {s !== null ? <ZodiacIcon sign={s} size={44} /> : <View style={{ height: 44 }} />}
                    <T v="micro" color={ink2}>
                      {k}
                    </T>
                    <T v="caption" weight="semibold" color={ink}>
                      {s !== null ? signName(s, locale) : "—"}
                    </T>
                  </View>
                ))}
              </View>
              <T v="bodySm" color={ink2}>
                {L(locale, "Birth star", "जन्म नक्षत्र")}: <T v="bodySm" weight="semibold" color={ink}>{nakshatraName(moon.nakshatra, locale)}</T>
              </T>
              <View style={{ flex: 1 }} />
              {dasha?.antardasha ? (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                  <PlanetOrb id={dasha.mahadasha.lord} size={40} />
                  <View>
                    <T v="micro" color={ink2}>
                      {L(locale, "Current chapter", "वर्तमान अध्याय")}
                    </T>
                    <T v="body" weight="semibold" color={ink}>
                      {planetName(dasha.mahadasha.lord, locale)} – {planetName(dasha.antardasha.lord, locale)}
                    </T>
                  </View>
                </View>
              ) : null}
            </>
          ) : null}
        </LinearGradient>
      </View>
      <Button full title={busy ? L(locale, "Preparing…", "तैयार हो रहा है…") : L(locale, "Share image", "छवि शेयर करें")} disabled={busy} onPress={() => void share()} />
      <T v="caption" color={c.text3}>
        {L(locale, "The card shows no birth date, time or place.", "कार्ड पर जन्म तिथि, समय या स्थान नहीं दिखता।")}
      </T>
    </ScrollView>
  );
}
