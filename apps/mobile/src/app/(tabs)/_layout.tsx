import { NativeTabs } from "expo-router/native-tabs";
import { TAB_ICONS } from "@/lib/assets";
import { useT } from "@/lib/i18n";
import { font, useTheme } from "@/theme";

/** System tab bar (Liquid Glass on iOS 26+, Material on Android) carrying the glass icon set. */
export default function TabsLayout() {
  const c = useTheme();
  const { t } = useT();
  const s = c.scheme;
  return (
    <NativeTabs tintColor={c.text} labelStyle={{ default: { color: c.text3, fontFamily: font.medium }, selected: { color: c.text, fontFamily: font.semibold } }} minimizeBehavior="onScrollDown">
      <NativeTabs.Trigger name="today">
        <NativeTabs.Trigger.Label>{t("nav.today")}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon src={TAB_ICONS.today[s]} renderingMode="original" md="wb_sunny" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="kundli">
        <NativeTabs.Trigger.Label>{t("nav.kundli")}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon src={TAB_ICONS.kundli[s]} renderingMode="original" md="grid_view" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="ask">
        <NativeTabs.Trigger.Label>{t("nav.ask")}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon src={TAB_ICONS.ask[s]} renderingMode="original" md="auto_awesome" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="match">
        <NativeTabs.Trigger.Label>{t("nav.match")}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon src={TAB_ICONS.match[s]} renderingMode="original" md="favorite" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="more">
        <NativeTabs.Trigger.Label>{t("nav.more")}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon src={TAB_ICONS.more[s]} renderingMode="original" md="apps" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
