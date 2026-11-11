import { NAKSHATRAS, type PlanetId, SPECIAL_ASPECTS } from "@naksha/engine";
import { dms, nakshatraName, ordinal, planetName, signName } from "@naksha/core/format";
import { DIGNITY_LABEL, DIGNITY_SIMPLE, HOUSE_KB, pick, PLANET_KB } from "@naksha/core/kb";
import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import Animated from "react-native-reanimated";
import { useChart } from "@/lib/chart";
import { useT } from "@/lib/i18n";
import { useActiveProfile, useAppState } from "@/lib/store";
import { useTheme } from "@/theme";
import { Facts } from "@/components/facts";
import { Button, GlassIcon, PlanetOrb, T, Tag } from "@/ui/kit";

export default function PlanetSheet() {
  const c = useTheme();
  const { t, locale } = useT();
  const { id } = useLocalSearchParams<{ id: PlanetId }>();
  const settings = useAppState((s) => s.settings);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  const p = chart?.planets.find((x) => x.id === id);
  if (!chart || !p) return null;
  const kb = PLANET_KB[p.id];
  const nak = NAKSHATRAS[p.nakshatra]!;
  const ruled = chart.houses.filter((h) => h.lord === p.id).map((h) => h.number);
  const aspects = p.id === "rahu" || p.id === "ketu" ? [] : [7, ...(SPECIAL_ASPECTS[p.id] ?? [])].map((n) => ((p.house + n - 2) % 12) + 1).sort((a, b) => a - b);
  const line =
    locale === "hi"
      ? `${planetName(p.id, locale)} ${signName(p.sign, locale)} राशि में, आपके ${p.house}वें भाव (${pick(HOUSE_KB[p.house - 1]!.name, locale)}) में है${p.dignity ? `, ${pick(DIGNITY_SIMPLE[p.dignity]!, locale)}` : ""}।`
      : `${planetName(p.id, locale)} is in ${signName(p.sign, locale)}, your ${ordinal(p.house, locale)} house (${pick(HOUSE_KB[p.house - 1]!.name, locale).toLowerCase()})${p.dignity ? `, ${pick(DIGNITY_SIMPLE[p.dignity]!, locale)}` : ""}.`;
  return (
    <ScrollView contentContainerStyle={{ padding: 24, paddingTop: 28, gap: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
        <Animated.View>
          <PlanetOrb id={p.id} size={78} />
        </Animated.View>
        <View style={{ flex: 1 }}>
          <T v="title1">{planetName(p.id, locale, "advanced")}</T>
          <T v="bodySm" color={c.text2}>
            {pick(kb.signifies, locale)}
          </T>
        </View>
      </View>
      <Animated.View style={{ gap: 10 }}>
        <T v="bodyLg" weight="medium">
          {line}
        </T>
        <T v="body" color={c.text2}>
          {pick(settings.mode === "advanced" ? kb.advanced : kb.simple, locale)}
        </T>
        <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
          {p.dignity ? <Tag tone={p.dignity === "debilitated" ? "rose" : p.dignity === "exalted" || p.dignity === "own" || p.dignity === "moolatrikona" ? "mint" : "neutral"}>{pick(DIGNITY_LABEL[p.dignity]!, locale)}</Tag> : null}
          {p.retrograde && p.id !== "rahu" && p.id !== "ketu" ? <Tag tone="now">{t("common.retrograde")}</Tag> : null}
          {p.combust ? <Tag tone="sun">{t("common.combust")}</Tag> : null}
        </View>
      </Animated.View>
      <Animated.View>
        <Facts
          rows={[
            [t("common.sign"), signName(p.sign, locale, "advanced")],
            [t("common.degree"), dms(p.degreeInSign)],
            [t("common.nakshatra"), `${nakshatraName(p.nakshatra, locale)} ${p.pada}`],
            [locale === "hi" ? "नक्षत्र स्वामी" : "Nakshatra lord", planetName(nak.lord, locale)],
            [t("common.house"), String(p.house)],
            ...(ruled.length ? ([[locale === "hi" ? "स्वामित्व" : "Rules houses", ruled.join(", ")]] as Array<[string, string]>) : []),
            ...(settings.mode === "advanced" && aspects.length ? ([[locale === "hi" ? "दृष्टि" : "Aspects", aspects.join(", ")]] as Array<[string, string]>) : []),
          ]}
        />
      </Animated.View>
      <Button
        title={t("common.ask")}
        size="lg"
        full
        icon={<GlassIcon name="ask" size={24} />}
        onPress={() => {
          router.back();
          router.push({ pathname: "/ask", params: { q: locale === "hi" ? `मेरी कुंडली में ${planetName(p.id, locale)} का क्या अर्थ है?` : `What does ${planetName(p.id, locale)} mean in my birth chart?` } });
        }}
      />
      <T v="caption" color={c.text3}>
        {t("common.traditionalNote")}
      </T>
    </ScrollView>
  );
}
