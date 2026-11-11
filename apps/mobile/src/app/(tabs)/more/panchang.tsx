import { computePanchang, dayDetails, festivalsBetween, type Panchang } from "@naksha/engine";
import { formatTime, localDateString, nakshatraName } from "@naksha/core/format";
import { Stack } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import { illumination, MoonPhase, phaseFromTithi } from "@/charts/charts";
import { CalendarFrameCard, ChoghadiyaCard, DayFestivals, DayWindows, FESTIVAL_TONE, HoraCard } from "@/components/panchang-detail";
import { usePlace } from "@/lib/place";
import { useT } from "@/lib/i18n";
import { useNow } from "@/lib/now";
import { useAppState } from "@/lib/store";
import { radius, useTheme } from "@/theme";
import { Icon, Press, Surface, T, Tag } from "@/ui/kit";
import { Screen } from "@/ui/screen";

const pad = (n: number) => String(n).padStart(2, "0");
/** Exactly one seventh of the row, so a week never wraps whatever the screen width. */
const COL = `${100 / 7}%` as const;
type Obs = Panchang["observances"][number];

export default function PanchangScreen() {
  const c = useTheme();
  const { t, locale } = useT();
  const settings = useAppState((s) => s.settings);
  const now = useNow();
  const place = usePlace();
  const today = localDateString(now, place.timeZone);
  const [offset, setOffset] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const obsColor: Record<Obs, string> = { ekadashi: c.sun, purnima: c.violet, amavasya: c.sky, pradosh: c.rose, chaturthi: c.mint };

  const month = useMemo(() => {
    const [y, m] = today.split("-").map(Number) as [number, number];
    const first = new Date(Date.UTC(y, m - 1 + offset, 1));
    const year = first.getUTCFullYear();
    const mon = first.getUTCMonth();
    const days = new Date(Date.UTC(year, mon + 1, 0)).getUTCDate();
    const list: Panchang[] = [];
    for (let d = 1; d <= days; d++) list.push(computePanchang(`${year}-${pad(mon + 1)}-${pad(d)}`, place.latitude, place.longitude, place.timeZone, settings.ayanamsha));
    return { year, mon, lead: first.getUTCDay(), list };
  }, [today, offset, place.latitude, place.longitude, place.timeZone, settings.ayanamsha]);

  const festivals = useMemo(() => {
    const last = month.list[month.list.length - 1]!.date;
    return festivalsBetween(month.list[0]!.date, last, place.latitude, place.longitude, place.timeZone, settings.ayanamsha);
  }, [month, place.latitude, place.longitude, place.timeZone, settings.ayanamsha]);

  const intl = locale === "hi" ? "hi-IN" : "en-IN";
  const sel = month.list.find((p) => p.date === picked) ?? month.list.find((p) => p.date === today) ?? month.list[0]!;
  const time = (iso: string | null) => (iso ? formatTime(iso, locale, place.timeZone) : "—");
  const f = phaseFromTithi(sel.tithi.index);
  const detail = useMemo(() => dayDetails(sel.date, place.latitude, place.longitude, place.timeZone, settings.ayanamsha), [sel.date, place.latitude, place.longitude, place.timeZone, settings.ayanamsha]);
  const nowMs = sel.date === today ? now.getTime() : null;
  const dayEvents = festivals.filter((e) => e.date === sel.date);

  return (
    <Screen tone="violet" nativeHeader>
      <Stack.Screen options={{ title: t("calendar.title") }} />
      <Surface style={{ padding: 14 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <T v="title2">
            {new Intl.DateTimeFormat(intl, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(month.year, month.mon, 1)))} <T v="title2" color={c.text3}>{month.year}</T>
          </T>
          <View style={{ flexDirection: "row", gap: 6 }}>
            {(
              [
                ["chevronLeft", -1],
                ["chevronRight", 1],
              ] as const
            ).map(([s, d]) => (
              <Press
                key={s}
                onPress={() => {
                  setOffset((o) => o + d);
                  setPicked(null);
                }}
                style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: c.fill2, alignItems: "center", justifyContent: "center" }}
              >
                <Icon name={s} size={16} />
              </Press>
            ))}
          </View>
        </View>
        <View style={{ flexDirection: "row", marginTop: 14 }}>
          {Array.from({ length: 7 }, (_, i) => (
            <T key={i} v="caption" weight="semibold" color={c.text3} style={{ width: COL, textAlign: "center" }}>
              {new Intl.DateTimeFormat(intl, { weekday: "narrow", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 7 + i)))}
            </T>
          ))}
        </View>
        <Animated.View key={`${month.year}-${month.mon}`} style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 6 }}>
          {Array.from({ length: month.lead }, (_, i) => (
            <View key={`l${i}`} style={{ width: COL }} />
          ))}
          {month.list.map((p, i) => {
            const isToday = p.date === today;
            const on = p.date === sel.date;
            return (
              <Press key={p.date} onPress={() => setPicked(p.date)} style={{ width: COL, alignItems: "center", gap: 4, paddingVertical: 6, borderRadius: 14, backgroundColor: on ? c.fill2 : "transparent" }}>
                <View style={{ width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: isToday ? c.primary : "transparent" }}>
                  <T v="caption" weight="semibold" color={isToday ? c.onPrimary : c.text}>
                    {i + 1}
                  </T>
                </View>
                <MoonPhase f={phaseFromTithi(p.tithi.index)} size={26} />
                <View style={{ flexDirection: "row", gap: 2, height: 5 }}>
                  {festivals.some((e) => e.date === p.date && e.kind === "festival") ? (
                    <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: c[FESTIVAL_TONE.festival] }} />
                  ) : null}
                  {p.observances.map((o) => (
                    <View key={o} style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: obsColor[o] }} />
                  ))}
                </View>
              </Press>
            );
          })}
        </Animated.View>
      </Surface>

      <Animated.View key={sel.date}>
        <Surface style={{ gap: 12 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
            <MoonPhase f={f} size={84} />
            <View style={{ flex: 1 }}>
              <T v="caption" weight="semibold" color={c.text3}>
                {new Intl.DateTimeFormat(intl, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(sel.date + "T00:00:00Z"))}
              </T>
              <T v="title2">
                {sel.tithi.paksha === "shukla" ? (locale === "hi" ? "शुक्ल" : "Shukla") : locale === "hi" ? "कृष्ण" : "Krishna"} {sel.tithi.name}
              </T>
              <T v="bodySm" color={c.text2}>
                {Math.round(illumination(f) * 100)}% {locale === "hi" ? "प्रकाशित" : "illuminated"} · {nakshatraName(sel.nakshatra.index, locale)}
              </T>
            </View>
          </View>
          {sel.observances.length ? (
            <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
              {sel.observances.map((o) => (
                <Tag key={o} tone={o === "ekadashi" ? "sun" : o === "purnima" ? "violet" : o === "amavasya" ? "sky" : o === "pradosh" ? "rose" : "mint"}>
                  {t(`calendar.${o}`)}
                </Tag>
              ))}
            </View>
          ) : null}
          {(
            [
              [t("today.sunrise"), time(sel.sunrise), c.sun],
              [t("today.sunset"), time(sel.sunset), c.coral],
              [locale === "hi" ? "चंद्रोदय" : "Moonrise", time(sel.moonrise), c.sky],
              [t("today.rahuKaal"), sel.rahuKaal ? `${time(sel.rahuKaal.start)} – ${time(sel.rahuKaal.end)}` : "—", c.rose],
              [t("today.abhijit"), sel.abhijit ? `${time(sel.abhijit.start)} – ${time(sel.abhijit.end)}` : "—", c.mint],
              [t("today.yoga"), sel.yoga.name, c.violet],
              [t("today.karana"), sel.karana.name, c.teal],
            ] as const
          ).map(([k, v, col]) => (
            <View key={k} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: col }} />
              <T v="bodySm" color={c.text2} style={{ flex: 1 }}>
                {k}
              </T>
              <T v="bodySm" weight="semibold">
                {v}
              </T>
            </View>
          ))}
        </Surface>
      </Animated.View>
      <DayFestivals events={dayEvents} locale={locale} timeZone={place.timeZone} />
      <DayWindows d={detail} locale={locale} timeZone={place.timeZone} now={nowMs} />
      <ChoghadiyaCard key={`c${sel.date}`} d={detail} locale={locale} timeZone={place.timeZone} now={nowMs} />
      <HoraCard key={`h${sel.date}`} d={detail} locale={locale} timeZone={place.timeZone} now={nowMs} />
      <CalendarFrameCard d={detail} locale={locale} />
      <T v="caption" color={c.text3}>
        {t("calendar.observancesNote")} {locale === "hi" ? `स्थान: ${place.name}` : `Times for ${place.name}.`}
      </T>
    </Screen>
  );
}
