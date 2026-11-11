import { type DayDetails, type FestivalEvent, LUNAR_MONTHS, RITUS, type TimeWindow } from "@naksha/engine";
import { formatTime, planetName } from "@naksha/core/format";
import type { Locale } from "@naksha/core/types";
import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { L } from "@/lib/place";
import { alpha, radius, useTheme } from "@/theme";
import { Icon, PlanetOrb, Press, Segmented, Surface, T } from "@/ui/kit";

const ms = (iso: string) => Date.parse(iso);
const within = (w: TimeWindow, now: number) => ms(w.start) <= now && now < ms(w.end);

function Row({ dot, label, value, sub, active }: { dot: string; label: string; value: string; sub?: string; active?: boolean }) {
  const c = useTheme();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 7, paddingHorizontal: active ? 10 : 0, marginHorizontal: active ? -10 : 0, borderRadius: 12, backgroundColor: active ? alpha(dot, 0.14) : "transparent" }}>
      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: dot }} />
      <View style={{ flex: 1 }}>
        <T v="bodySm" color={c.text2}>
          {label}
        </T>
        {sub ? (
          <T v="micro" color={c.text3}>
            {sub}
          </T>
        ) : null}
      </View>
      <T v="bodySm" weight="semibold" style={{ fontVariant: ["tabular-nums"] }}>
        {value}
      </T>
    </View>
  );
}

/** Good and avoid windows for the day. */
export function DayWindows({ d, locale, timeZone, now }: { d: DayDetails; locale: Locale; timeZone: string; now: number | null }) {
  const c = useTheme();
  const time = (iso: string) => formatTime(iso, locale, timeZone);
  const span = (w: TimeWindow) => `${time(w.start)} – ${time(w.end)}`;
  const w = d.windows;
  const wednesday = d.panchang.vara.index === 3;
  const good: Array<[string, TimeWindow | null, string]> = [
    [L(locale, "Brahma Muhurta", "ब्रह्म मुहूर्त"), w.brahmaMuhurta, L(locale, "Before dawn, for prayer and study", "भोर से पहले, साधना और अध्ययन के लिए")],
    [L(locale, "Abhijit Muhurta", "अभिजित मुहूर्त"), w.abhijit, wednesday ? L(locale, "Not used on Wednesdays", "बुधवार को नहीं माना जाता") : L(locale, "Midday window for new work", "नए काम के लिए दोपहर का समय")],
    ...w.amritKaal.map((x): [string, TimeWindow, string] => [L(locale, "Amrit Kaal", "अमृत काल"), x, L(locale, "Nectar window of the nakshatra", "नक्षत्र का अमृत समय")]),
  ];
  const avoid: Array<[string, TimeWindow | null, string]> = [
    [L(locale, "Rahu Kaal", "राहु काल"), w.rahuKaal, L(locale, "Avoid starting new work", "नया काम शुरू न करें")],
    [L(locale, "Yamaganda", "यमगंड"), w.yamaganda, L(locale, "Inauspicious for beginnings", "शुभ आरंभ के लिए अनुकूल नहीं")],
    [L(locale, "Gulika Kaal", "गुलिक काल"), w.gulikaKaal, L(locale, "What starts now tends to repeat", "इस समय शुरू किया काम दोहराता है")],
    ...w.durmuhurta.map((x): [string, TimeWindow, string] => [L(locale, "Durmuhurta", "दुर्मुहूर्त"), x, L(locale, "An inauspicious muhurta", "अशुभ मुहूर्त")]),
    ...w.varjyam.map((x): [string, TimeWindow, string] => [L(locale, "Varjyam", "वर्ज्यम्"), x, L(locale, "Avoid for important acts", "महत्वपूर्ण कार्यों के लिए वर्जित")]),
  ];
  return (
    <Surface style={{ gap: 4 }}>
      <T v="title3" style={{ marginBottom: 4 }}>
        {L(locale, "Good times", "शुभ समय")}
      </T>
      {good.map(([label, win, sub], i) => (win ? <Row key={`g${i}`} dot={c.mint} label={label} sub={sub} value={span(win)} active={now !== null && within(win, now)} /> : null))}
      <T v="title3" style={{ marginTop: 10, marginBottom: 4 }}>
        {L(locale, "Times to avoid", "वर्जित समय")}
      </T>
      {avoid.map(([label, win, sub], i) => (win ? <Row key={`a${i}`} dot={c.rose} label={label} sub={sub} value={span(win)} active={now !== null && within(win, now)} /> : null))}
    </Surface>
  );
}

const CHOGHADIYA_HI: Record<string, string> = { Amrit: "अमृत", Shubh: "शुभ", Labh: "लाभ", Char: "चर", Udveg: "उद्वेग", Rog: "रोग", Kaal: "काल" };

export function ChoghadiyaCard({ d, locale, timeZone, now }: { d: DayDetails; locale: Locale; timeZone: string; now: number | null }) {
  const c = useTheme();
  const nightNow = now !== null && d.choghadiya.night.some((x) => within(x, now));
  const [part, setPart] = useState<"day" | "night">(nightNow ? "night" : "day");
  const list = d.choghadiya[part];
  const color = (q: string) => (q === "good" ? c.mint : q === "neutral" ? c.sky : c.rose);
  return (
    <Surface style={{ gap: 6 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
        <T v="title3">{L(locale, "Choghadiya", "चौघड़िया")}</T>
        <Segmented
          size="sm"
          value={part}
          onChange={setPart}
          options={[
            { value: "day", label: L(locale, "Day", "दिन") },
            { value: "night", label: L(locale, "Night", "रात") },
          ]}
        />
      </View>
      {list.map((x) => (
        <Row key={x.start} dot={color(x.quality)} label={locale === "hi" ? CHOGHADIYA_HI[x.name]! : x.name} value={`${formatTime(x.start, locale, timeZone)} – ${formatTime(x.end, locale, timeZone)}`} active={now !== null && within(x, now)} />
      ))}
      <T v="micro" color={c.text3} style={{ marginTop: 4 }}>
        {L(locale, "Amrit, Shubh and Labh are good; Char is fine for travel; Udveg, Rog and Kaal are best avoided.", "अमृत, शुभ और लाभ शुभ हैं; चर यात्रा के लिए ठीक; उद्वेग, रोग और काल से बचें।")}
      </T>
    </Surface>
  );
}

export function HoraCard({ d, locale, timeZone, now }: { d: DayDetails; locale: Locale; timeZone: string; now: number | null }) {
  const c = useTheme();
  const [all, setAll] = useState(false);
  const idx = now !== null ? d.hora.findIndex((h) => within(h, now)) : -1;
  const start = all ? 0 : Math.max(0, idx < 0 ? 0 : idx);
  const list = d.hora.slice(start, all ? 24 : start + 4);
  return (
    <Surface style={{ gap: 8 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <T v="title3">{L(locale, "Planetary hours (Hora)", "होरा")}</T>
        <Press onPress={() => setAll((v) => !v)} style={{ paddingHorizontal: 12, height: 30, borderRadius: radius.pill, backgroundColor: c.fill2, justifyContent: "center" }}>
          <T v="caption" weight="semibold">
            {all ? L(locale, "Less", "कम") : L(locale, "All 24", "सभी 24")}
          </T>
        </Press>
      </View>
      {list.map((h) => {
        const active = now !== null && within(h, now);
        return (
          <View key={h.start} style={{ flexDirection: "row", alignItems: "center", gap: 10, padding: active ? 8 : 0, margin: active ? -8 : 0, borderRadius: 14, backgroundColor: active ? c.fill2 : "transparent" }}>
            <PlanetOrb id={h.lord} size={28} />
            <T v="bodySm" weight={active ? "semibold" : undefined} style={{ flex: 1 }}>
              {planetName(h.lord, locale)}
              {active ? <T v="micro" color={c.now}>{`  ${L(locale, "now", "अभी")}`}</T> : null}
            </T>
            <T v="bodySm" color={c.text2} style={{ fontVariant: ["tabular-nums"] }}>
              {formatTime(h.start, locale, timeZone)} – {formatTime(h.end, locale, timeZone)}
            </T>
          </View>
        );
      })}
    </Surface>
  );
}

export function CalendarFrameCard({ d, locale }: { d: DayDetails; locale: Locale }) {
  const c = useTheme();
  const f = d.calendar;
  const month = (i: number) => (locale === "hi" ? LUNAR_MONTHS[i]!.hi : LUNAR_MONTHS[i]!.en);
  const rows: Array<[string, string]> = [
    [L(locale, "Lunar month (Amanta)", "चंद्र मास (अमांत)"), `${f.adhika ? L(locale, "Adhika ", "अधिक ") : ""}${month(f.amantaMonth)}`],
    [L(locale, "Lunar month (Purnimanta)", "चंद्र मास (पूर्णिमांत)"), `${f.adhika ? L(locale, "Adhika ", "अधिक ") : ""}${month(f.purnimantaMonth)}`],
    [L(locale, "Vikram Samvat", "विक्रम संवत"), String(f.vikramSamvat)],
    [L(locale, "Shaka Samvat", "शक संवत"), String(f.shakaSamvat)],
    [L(locale, "Ritu (season)", "ऋतु"), locale === "hi" ? RITUS[f.ritu]!.hi : RITUS[f.ritu]!.en],
    [L(locale, "Ayana", "अयन"), f.ayana === "uttarayana" ? L(locale, "Uttarayana (Sun moving north)", "उत्तरायण") : L(locale, "Dakshinayana (Sun moving south)", "दक्षिणायन")],
  ];
  return (
    <Surface style={{ gap: 2 }}>
      <T v="title3" style={{ marginBottom: 6 }}>
        {L(locale, "Hindu calendar", "हिंदू पंचांग")}
      </T>
      {rows.map(([k, v]) => (
        <View key={k} style={{ flexDirection: "row", justifyContent: "space-between", paddingVertical: 6, gap: 12 }}>
          <T v="bodySm" color={c.text2}>
            {k}
          </T>
          <T v="bodySm" weight="semibold" style={{ flexShrink: 1, textAlign: "right" }}>
            {v}
          </T>
        </View>
      ))}
      {f.adhika ? (
        <T v="micro" color={c.text3} style={{ marginTop: 4 }}>
          {L(locale, "An Adhika (Purushottam) month has no solar ingress. Weddings and other samskaras are usually postponed; worship and charity are encouraged.", "अधिक (पुरुषोत्तम) मास में सूर्य संक्रांति नहीं होती। विवाह आदि संस्कार टाले जाते हैं; पूजा और दान शुभ हैं।")}
        </T>
      ) : null}
    </Surface>
  );
}

export const FESTIVAL_TONE: Record<FestivalEvent["kind"], "sun" | "violet" | "sky" | "mint"> = { festival: "sun", ekadashi: "violet", vrat: "sky", sankranti: "mint" };

export function FestivalRow({ e, locale, timeZone, showDate = true }: { e: FestivalEvent; locale: Locale; timeZone: string; showDate?: boolean }) {
  const c = useTheme();
  const date = new Date(e.date + "T00:00:00Z");
  const intl = locale === "hi" ? "hi-IN" : "en-IN";
  const tone = FESTIVAL_TONE[e.kind];
  const extra = e.window
    ? L(locale, `Break the fast: ${formatTime(e.window.start, locale, timeZone)} – ${formatTime(e.window.end, locale, timeZone)} next day`, `पारण: अगले दिन ${formatTime(e.window.start, locale, timeZone)} – ${formatTime(e.window.end, locale, timeZone)}`)
    : e.at && (e.id === "karva-chauth" || e.id === "sankashti")
      ? L(locale, `Moonrise ${formatTime(e.at, locale, timeZone)}`, `चंद्रोदय ${formatTime(e.at, locale, timeZone)}`)
      : null;
  return (
    <View style={{ flexDirection: "row", gap: 12, alignItems: "flex-start", paddingVertical: 8 }}>
      {showDate ? (
        <View style={{ width: 46, alignItems: "center", paddingVertical: 6, borderRadius: 14, backgroundColor: alpha(c[tone] as string, 0.14) }}>
          <T v="title3" color={c[tone] as string} style={{ lineHeight: 24 }}>
            {date.getUTCDate()}
          </T>
          <T v="micro" color={c[tone] as string}>
            {new Intl.DateTimeFormat(intl, { weekday: "short", timeZone: "UTC" }).format(date)}
          </T>
        </View>
      ) : (
        <View style={{ width: 8, height: 8, borderRadius: 4, marginTop: 7, backgroundColor: c[tone] as string }} />
      )}
      <View style={{ flex: 1, gap: 2 }}>
        <T v="body" weight="semibold">
          {locale === "hi" ? e.name.hi : e.name.en}
        </T>
        {extra ? (
          <T v="caption" color={c.text2}>
            {extra}
          </T>
        ) : null}
        <T v="micro" color={c.text3}>
          {e.rule}
        </T>
      </View>
    </View>
  );
}

export function DayFestivals({ events, locale, timeZone }: { events: FestivalEvent[]; locale: Locale; timeZone: string }) {
  const c = useTheme();
  return (
    <Surface style={{ gap: 2 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <T v="title3">{L(locale, "Festivals and vrats", "पर्व और व्रत")}</T>
        <Press onPress={() => router.push("/more/festivals" as never)} style={{ flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, height: 30, borderRadius: radius.pill, backgroundColor: c.fill2 }}>
          <T v="caption" weight="semibold">
            {L(locale, "All dates", "सभी तिथियाँ")}
          </T>
          <Icon name="chevronRight" size={11} />
        </Press>
      </View>
      {events.length ? (
        events.map((e) => <FestivalRow key={e.id + e.date} e={e} locale={locale} timeZone={timeZone} showDate={false} />)
      ) : (
        <T v="bodySm" color={c.text3} style={{ paddingVertical: 6 }}>
          {L(locale, "No festival or vrat on this day.", "इस दिन कोई पर्व या व्रत नहीं।")}
        </T>
      )}
    </Surface>
  );
}

