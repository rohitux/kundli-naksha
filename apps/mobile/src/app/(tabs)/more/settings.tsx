import type { GlassIconName, Locale } from "@naksha/core/types";
import { router, Stack } from "expo-router";
import type { ReactNode } from "react";
import { Alert, Switch, View } from "react-native";
import { PlaceSearch } from "@/components/birth-form";
import { useT } from "@/lib/i18n";
import { ensurePermission, syncScheduled } from "@/lib/notify";
import { store, useAppState } from "@/lib/store";
import { radius, useTheme } from "@/theme";
import { GlassIcon, Icon, Press, Segmented, T } from "@/ui/kit";
import { Screen } from "@/ui/screen";

function Group({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  const c = useTheme();
  return (
    <View style={{ gap: 8 }}>
      <T v="caption" weight="semibold" color={c.text3} style={{ marginLeft: 4 }}>
        {title}
      </T>
      <View style={{ backgroundColor: c.card, borderRadius: radius.lg, borderWidth: 0.5, borderColor: c.glassBorder, overflow: "hidden" }}>{children}</View>
      {note ? (
        <T v="caption" color={c.text3} style={{ marginHorizontal: 4 }}>
          {note}
        </T>
      ) : null}
    </View>
  );
}

function Row({ icon, label, hint, children, stack, last }: { icon: GlassIconName; label: string; hint?: string; children?: ReactNode; stack?: boolean; last?: boolean }) {
  const c = useTheme();
  return (
    <View style={{ padding: 14, gap: 12, flexDirection: stack ? "column" : "row", alignItems: stack ? "stretch" : "center", borderBottomWidth: last ? 0 : 0.5, borderBottomColor: c.line }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12, flex: stack ? undefined : 1 }}>
        <GlassIcon name={icon} size={34} />
        <View style={{ flex: 1 }}>
          <T v="body" weight="semibold">
            {label}
          </T>
          {hint ? (
            <T v="caption" color={c.text3}>
              {hint}
            </T>
          ) : null}
        </View>
      </View>
      {children}
    </View>
  );
}

export default function SettingsScreen() {
  const c = useTheme();
  const { t, locale } = useT();
  const s = useAppState((st) => st.settings);
  const reminders = useAppState((st) => st.reminders);
  const hi = locale === "hi";
  const setBrief = async (patch: Partial<typeof reminders>) => {
    if (patch.dailyBrief && !(await ensurePermission())) {
      Alert.alert(hi ? "सूचनाएँ बंद हैं" : "Notifications are off", hi ? "सेटिंग्स में कुंडली नक्शा के लिए सूचनाएँ चालू करें।" : "Turn on notifications for Kundli Naksha in your phone's Settings.");
      return;
    }
    store.update({ reminders: { ...store.get().reminders, ...patch } });
    void syncScheduled(store.get());
  };
  return (
    <Screen tone="ocean" nativeHeader>
      <Stack.Screen options={{ title: t("settings.title") }} />
      <Group
        title={hi ? "सूचनाएँ" : "Notifications"}
        note={hi ? "सब कुछ इसी फ़ोन पर तय होता है; कोई खाता या सर्वर नहीं। त्योहार रिमाइंडर पर्व सूची में घंटी से चालू करें।" : "Scheduled on this phone only; no account or server. Turn on festival reminders with the bell in Festivals."}
      >
        <Row icon="bell" label={hi ? "सुबह का संक्षेप" : "Morning brief"} hint={hi ? "तिथि, नक्षत्र, राहु काल और आज के पर्व" : "Tithi, nakshatra, Rahu Kaal and today's festivals"}>
          <Switch value={reminders.dailyBrief} onValueChange={(v) => void setBrief({ dailyBrief: v })} />
        </Row>
        {reminders.dailyBrief ? (
          <Row icon="dasha" label={hi ? "समय" : "Time"} last>
            <Segmented
              size="sm"
              value={reminders.dailyBriefTime}
              onChange={(v) => void setBrief({ dailyBriefTime: v })}
              options={[
                { value: "06:00", label: "6:00" },
                { value: "07:00", label: "7:00" },
                { value: "08:00", label: "8:00" },
              ]}
            />
          </Row>
        ) : null}
      </Group>
      <Group title={t("settings.appearance")}>
        <Row icon="learn" label={t("settings.language")} stack>
          <Segmented
            value={s.locale}
            onChange={(v) => store.setSettings({ locale: v })}
            options={[
              { value: "en" as Locale, label: "English" },
              { value: "hi" as Locale, label: "हिन्दी" },
            ]}
          />
        </Row>
        <Row icon="settings" label={t("settings.theme")} stack>
          <Segmented
            value={s.theme}
            onChange={(v) => store.setSettings({ theme: v })}
            options={[
              { value: "system", label: t("settings.system") },
              { value: "light", label: t("settings.light") },
              { value: "dark", label: t("settings.dark") },
            ]}
          />
        </Row>
        <Row icon="insight" label={t("common.explanationLevel")} stack last>
          <Segmented
            value={s.mode}
            onChange={(v) => store.setSettings({ mode: v })}
            options={[
              { value: "simple", label: t("common.simple") },
              { value: "advanced", label: t("common.advanced") },
            ]}
          />
        </Row>
      </Group>
      <Group title={t("settings.calculation")}>
        <Row icon="transit" label={t("settings.ayanamsha")} hint={locale === "hi" ? "लाहिड़ी भारत में मानक है।" : "Lahiri is the Indian standard."} stack>
          <Segmented
            size="sm"
            value={s.ayanamsha}
            onChange={(v) => store.setSettings({ ayanamsha: v })}
            options={[
              { value: "lahiri", label: "Lahiri" },
              { value: "raman", label: "Raman" },
              { value: "krishnamurti", label: "KP" },
            ]}
          />
        </Row>
        <Row icon="dasha" label={t("settings.node")} stack>
          <Segmented
            value={s.node}
            onChange={(v) => store.setSettings({ node: v })}
            options={[
              { value: "mean", label: t("settings.meanNode") },
              { value: "true", label: t("settings.trueNode") },
            ]}
          />
        </Row>
        <Row icon="panchang" label={t("settings.dailyPlace")} hint={s.dailyPlace ? undefined : t("settings.useBirthplace")} stack last>
          <PlaceSearch
            value={s.dailyPlace ? { name: s.dailyPlace.name, detail: "", latitude: s.dailyPlace.latitude, longitude: s.dailyPlace.longitude, timeZone: s.dailyPlace.timeZone } : null}
            onChange={(p) => store.setSettings({ dailyPlace: p ? { name: p.name, latitude: p.latitude, longitude: p.longitude, timeZone: p.timeZone } : null })}
          />
        </Row>
      </Group>
      <Group
        title={t("settings.privacy")}
        note={locale === "hi" ? "आपकी प्रोफ़ाइल, कुंडलियाँ और बातचीत इसी डिवाइस पर रहती हैं।" : "Your profiles, charts and conversations stay on this device. Answers are worked out on the phone itself."}
      >
        <Row icon="ask" label={t("settings.aiMemory")}>
          <Switch value={s.aiMemory} onValueChange={(v) => store.setSettings({ aiMemory: v })} trackColor={{ true: c.mint, false: c.card3 }} />
        </Row>
        <Press
          onPress={() =>
            Alert.alert(t("settings.deleteAll"), t("settings.deleteAllConfirm"), [
              { text: t("common.cancel"), style: "cancel" },
              {
                text: t("common.delete"),
                style: "destructive",
                onPress: async () => {
                  await store.clearAll();
                  router.replace("/start");
                },
              },
            ])
          }
          haptic
          style={{ padding: 16, flexDirection: "row", alignItems: "center", gap: 12 }}
        >
          <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: "rgba(242,70,122,0.15)", alignItems: "center", justifyContent: "center" }}>
            <Icon name="trash" size={16} color={c.rose} />
          </View>
          <T v="body" weight="semibold" color={c.rose}>
            {t("settings.deleteAll")}
          </T>
        </Press>
      </Group>
    </Screen>
  );
}
