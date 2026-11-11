import { HOUSES } from "@naksha/engine";
import { ordinal, planetName, signName } from "@naksha/core/format";
import { HOUSE_KB, pick, SIGN_KB } from "@naksha/core/kb";
import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import Animated from "react-native-reanimated";
import { useChart } from "@/lib/chart";
import { useT } from "@/lib/i18n";
import { useActiveProfile, useAppState } from "@/lib/store";
import { useTheme } from "@/theme";
import { Button, GlassIcon, PlanetOrb, T, ZodiacIcon } from "@/ui/kit";
import { Facts } from "@/components/facts";

export default function HouseSheet() {
  const c = useTheme();
  const { t, locale } = useT();
  const { n } = useLocalSearchParams<{ n: string }>();
  const house = Math.max(1, Math.min(12, Number(n) || 1));
  const settings = useAppState((s) => s.settings);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  if (!chart) return null;
  const h = chart.houses[house - 1]!;
  const info = HOUSES[house - 1]!;
  const lord = chart.planets.find((p) => p.id === h.lord)!;
  return (
    <ScrollView contentContainerStyle={{ padding: 24, paddingTop: 28, gap: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
        <Animated.View>
          <ZodiacIcon sign={h.sign} size={72} />
        </Animated.View>
        <View style={{ flex: 1 }}>
          <T v="title1">{locale === "hi" ? `${house}वाँ भाव` : `${ordinal(house, locale)} house`}</T>
          <T v="bodySm" color={c.text2}>
            {pick(HOUSE_KB[house - 1]!.name, locale)}, {info.sa}
          </T>
        </View>
      </View>
      <Animated.View style={{ gap: 10 }}>
        <T v="bodyLg" weight="medium">
          {pick(HOUSE_KB[house - 1]!.simple, locale)}
        </T>
        <Facts
          rows={[
            [t("common.sign"), signName(h.sign, locale, settings.mode)],
            [t("common.lord"), planetName(h.lord, locale, settings.mode)],
            [locale === "hi" ? "स्वामी की स्थिति" : "Lord sits in", locale === "hi" ? `भाव ${lord.house}` : `House ${lord.house}, ${signName(lord.sign, locale)}`],
            [t("kundli.occupants"), h.occupants.length ? h.occupants.map((o) => planetName(o, locale)).join(", ") : t("kundli.empty")],
          ]}
        />
        {h.occupants.length ? (
          <View style={{ flexDirection: "row", gap: 8 }}>
            {h.occupants.map((o) => (
              <PlanetOrb key={o} id={o} size={44} />
            ))}
          </View>
        ) : null}
        <T v="bodySm" color={c.text2}>
          {pick(SIGN_KB[h.sign]!, locale)}
        </T>
      </Animated.View>
      <Button
        title={t("common.ask")}
        size="lg"
        full
        icon={<GlassIcon name="ask" size={24} />}
        onPress={() => {
          router.back();
          router.push({ pathname: "/ask", params: { q: locale === "hi" ? `मेरा ${house}वाँ भाव क्या दर्शाता है?` : `What does my ${ordinal(house, locale)} house indicate?` } });
        }}
      />
    </ScrollView>
  );
}
