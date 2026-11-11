import type { PlanetId, TransitPlacement } from "@naksha/engine";
import type { DaySignal, DaySummary, TimelineItem } from "@naksha/core/day-summary";
import { formatDate, formatTime, ordinal, planetName, signName } from "@naksha/core/format";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { type ComponentRef, useEffect, useRef, useState } from "react";
import { ScrollView, useWindowDimensions, View } from "react-native";
import Animated from "react-native-reanimated";
import { ART } from "@/lib/assets";
import { useT } from "@/lib/i18n";
import { alpha, radius, resolveColor, useTheme } from "@/theme";
import { Badge, Glass, GlassIcon, Icon, PlanetOrb, Press, Ring, T } from "@/ui/kit";

/* ------------------------------------------------------------------ */
/* Week strip                                                          */
/* ------------------------------------------------------------------ */

export function WeekStrip({ days, selected, onSelect, visited, todayKey }: { days: string[]; selected: string; onSelect: (d: string) => void; visited: string[]; todayKey: string }) {
  const c = useTheme();
  const { locale } = useT();
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  const PILL = 52;
  const GAP = 8;
  useEffect(() => {
    const i = days.indexOf(selected);
    if (i >= 0) ref.current?.scrollTo({ x: Math.max(0, i * (PILL + GAP) - 140), animated: true });
  }, [selected, days]);
  const fmt = (d: string, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { ...opts, timeZone: "UTC" }).format(new Date(d + "T12:00:00Z"));
  return (
    <ScrollView ref={ref} horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20, gap: GAP }}>
      {days.map((d) => {
        const active = d === selected;
        const done = visited.includes(d);
        return (
          <Press key={d} accessibilityRole="tab" accessibilityState={{ selected: active }} onPress={() => onSelect(d)} style={{ alignItems: "center", gap: 6 }}>
            <T v="caption" weight="semibold" color={active ? c.text : c.text3}>
              {fmt(d, { weekday: "short" })}
            </T>
            <View style={{ width: PILL, height: 64, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: active ? c.primary : c.fill2 }}>
              <T v="title3" color={active ? c.onPrimary : c.text}>
                {fmt(d, { day: "numeric" })}
              </T>
              {done && !active ? <View style={{ position: "absolute", bottom: 8, width: 5, height: 5, borderRadius: 3, backgroundColor: c.mint }} /> : d === todayKey && !active ? <View style={{ position: "absolute", bottom: 8, width: 5, height: 5, borderRadius: 3, backgroundColor: c.now }} /> : null}
            </View>
          </Press>
        );
      })}
    </ScrollView>
  );
}

/* ------------------------------------------------------------------ */
/* Daily summary card                                                  */
/* ------------------------------------------------------------------ */

function FloatingOrb() {
  return (
    <View pointerEvents="none" style={{ position: "absolute", top: -10, right: -16 }}>
      <Image source={ART.orb} style={{ width: 150, height: 115 }} contentFit="contain" />
    </View>
  );
}

export function DailySummaryCard({ summary, dateLabel }: { summary: DaySummary; dateLabel: string }) {
  const c = useTheme();
  const { t, locale } = useT();
  const { width } = useWindowDimensions();
  const [open, setOpen] = useState<DaySignal["id"] | null>(null);
  const selected = summary.signals.find((s) => s.id === open);
  const ring = Math.min(86, Math.floor((width - 40 - 36 - 16) / 3) - 8);
  return (
    <View style={{ borderRadius: radius.xl, overflow: "hidden", backgroundColor: c.card, shadowColor: c.shadow, shadowOpacity: 0.4, shadowRadius: 30, shadowOffset: { width: 0, height: 18 } }}>
      <Image source={c.scheme === "dark" ? ART.skyDark : ART.skyLight} style={{ position: "absolute", inset: 0 }} contentFit="cover" />
      <LinearGradient colors={[alpha(c.card, 0), alpha(c.card, 0.55), c.card]} locations={[0, 0.5, 1]} style={{ position: "absolute", inset: 0 }} />
      <FloatingOrb />
      <View style={{ padding: 18 }}>
        <Glass style={{ alignSelf: "flex-start", borderRadius: radius.pill }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6, height: 32, paddingLeft: 6, paddingRight: 12 }}>
            <GlassIcon name="insight" size={22} />
            <T v="caption" weight="semibold">
              {locale === "hi" ? "आपका दिन" : "Your day"}, {dateLabel}
            </T>
          </View>
        </Glass>
        <Animated.View key={summary.date}>
          <T style={{ marginTop: 44, maxWidth: 260, fontSize: 32, lineHeight: 35, letterSpacing: -1.1 }} weight="semibold">
            {summary.headline}
          </T>
          <T v="bodySm" color={c.text2} style={{ marginTop: 6 }}>
            {summary.subline}
          </T>
        </Animated.View>
        <View style={{ flexDirection: "row", marginTop: 20, justifyContent: "space-between" }}>
          {summary.signals.map((s, i) => (
            <Press key={s.id} onPress={() => setOpen(open === s.id ? null : s.id)} accessibilityRole="button" accessibilityState={{ expanded: open === s.id }} style={{ flex: 1, alignItems: "center", gap: 8, paddingVertical: 10, borderRadius: 22, backgroundColor: open === s.id ? c.fill2 : "transparent" }}>
              <Ring key={summary.date + s.id} value={s.value} color={resolveColor(c, s.color)} size={ring} stroke={8} label={`${s.label}: ${s.short}`} delay={150 + i * 120}>
                <T v="caption" weight="semibold">
                  {s.label}
                </T>
              </Ring>
              <T v="caption" color={c.text2} numberOfLines={1}>
                {s.short}
              </T>
            </Press>
          ))}
        </View>
        <Animated.View>
          {selected ? (
            <Animated.View key={selected.id} style={{ marginTop: 10, backgroundColor: c.fill2, borderRadius: 18, padding: 14 }}>
              <T v="bodySm" color={c.text2}>
                {selected.why}
              </T>
            </Animated.View>
          ) : (
            <T v="caption" color={c.text3} style={{ marginTop: 10, textAlign: "center" }}>
              {locale === "hi" ? "किसी संकेत पर टैप करके कारण देखें" : "Tap a ring to see why"}. {t("common.traditionalNote")}
            </T>
          )}
        </Animated.View>
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Insight                                                             */
/* ------------------------------------------------------------------ */

export function InsightCard({ title, text, why }: { title: string; text: string; why: string }) {
  const c = useTheme();
  const { t } = useT();
  const [open, setOpen] = useState(false);
  return (
    <View style={{ borderRadius: radius.lg, borderWidth: 1.5, borderStyle: "dashed", borderColor: alpha(c.violet, 0.55), padding: 16, flexDirection: "row", gap: 12 }}>
      <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: c.fill2, alignItems: "center", justifyContent: "center" }}>
        <GlassIcon name="insight" size={30} />
      </View>
      <View style={{ flex: 1 }}>
        <T v="body" weight="semibold" color={c.violet}>
          {title}
        </T>
        <T v="body" style={{ marginTop: 4 }}>
          {text}
        </T>
        <Press onPress={() => setOpen((o) => !o)} accessibilityRole="button" style={{ marginTop: 8, alignSelf: "flex-start" }}>
          <T v="caption" weight="semibold" color={c.text3} style={{ textDecorationLine: "underline" }}>
            {t("common.why")}
          </T>
        </Press>
        {open ? (
          <Animated.View>
            <T v="bodySm" color={c.text2} style={{ marginTop: 6 }}>
              {why}
            </T>
          </Animated.View>
        ) : null}
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Timeline                                                            */
/* ------------------------------------------------------------------ */

export function Timeline({ items, now, timeZone, isToday }: { items: TimelineItem[]; now: Date; timeZone: string; isToday: boolean }) {
  const c = useTheme();
  const { locale } = useT();
  const nowMs = now.getTime();
  const nextIdx = isToday ? items.findIndex((i) => Date.parse(i.end ?? i.at) > nowMs) : -1;
  const bucket = (iso: string) => {
    const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone }).format(new Date(iso)));
    return h < 12 ? (locale === "hi" ? "सुबह" : "Morning") : h < 17 ? (locale === "hi" ? "दोपहर" : "Afternoon") : locale === "hi" ? "शाम" : "Evening";
  };
  const buckets = items.map((it) => bucket(it.at));
  return (
    <View>
      <T v="title2">{locale === "hi" ? "आज का क्रम" : "Today's journey"}</T>
      <View style={{ marginTop: 10, gap: 8 }}>
        {items.map((it, i) => {
          const header = i === 0 || buckets[i] !== buckets[i - 1] ? buckets[i] : null;
          const past = isToday && Date.parse(it.end ?? it.at) < nowMs;
          const live = isToday && !!it.end && Date.parse(it.at) <= nowMs && nowMs < Date.parse(it.end);
          const next = i === nextIdx && !live;
          return (
            <Animated.View key={it.id}>
              {header ? (
                <T v="caption" weight="semibold" color={c.text3} style={{ marginTop: 8, marginBottom: 4, marginLeft: 4 }}>
                  {header}
                </T>
              ) : null}
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 10, paddingRight: 14, borderRadius: 22, backgroundColor: live ? c.card3 : c.card, borderWidth: live ? 1 : 0.5, borderColor: live ? alpha(c.now, 0.5) : c.glassBorder, opacity: past ? 0.55 : 1 }}>
                <View style={{ width: 46, height: 46, borderRadius: 16, backgroundColor: c.fill, alignItems: "center", justifyContent: "center" }}>
                  <GlassIcon name={it.icon} size={32} />
                  {past ? (
                    <View style={{ position: "absolute", right: -4, bottom: -4 }}>
                      <Badge name="check" color={c.mint} size={19} ring={c.card} />
                    </View>
                  ) : null}
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                    <T v="body" weight="semibold" numberOfLines={1} style={{ flexShrink: 1 }}>
                      {it.title}
                    </T>
                    {live ? (
                      <View style={{ backgroundColor: c.now, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 1 }}>
                        <T v="micro" color="#fff">
                          {locale === "hi" ? "अभी" : "NOW"}
                        </T>
                      </View>
                    ) : next ? (
                      <View style={{ backgroundColor: c.fill2, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 1 }}>
                        <T v="micro" color={c.text2}>
                          {locale === "hi" ? "अगला" : "NEXT"}
                        </T>
                      </View>
                    ) : null}
                  </View>
                  <T v="bodySm" color={c.text2} numberOfLines={1}>
                    {it.detail}
                  </T>
                </View>
                <T v="bodySm" weight="semibold" color={it.tone === "pause" ? c.rose : it.tone === "good" ? c.mint : c.text2}>
                  {formatTime(it.at, locale, timeZone)}
                </T>
              </View>
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* The long cycles                                                     */
/* ------------------------------------------------------------------ */

const TINT: Partial<Record<PlanetId, string>> = {
  saturn: "#c89b5a",
  jupiter: "#e0a46a",
  rahu: "#7a5cff",
  ketu: "#7aa6c9",
  mars: "#e0623d",
  venus: "#f2c879",
};

export function TransitCards({ transits, hasLagna }: { transits: TransitPlacement[]; hasLagna: boolean }) {
  const c = useTheme();
  const { locale } = useT();
  const order: PlanetId[] = ["saturn", "jupiter", "rahu", "ketu", "mars", "venus"];
  return (
    <View>
      <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" }}>
        <T v="title2">{locale === "hi" ? "लंबे गोचर" : "The long cycles"}</T>
        <Press onPress={() => router.push("/kundli?tab=transits")} style={{ flexDirection: "row", alignItems: "center", gap: 2 }}>
          <T v="bodySm" weight="semibold" color={c.text2}>
            {locale === "hi" ? "सभी" : "All"}
          </T>
          <Icon name="chevronRight" size={13} color={c.text2} />
        </Press>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 6, gap: 12 }}>
        {order.map((id, i) => {
          const p = transits.find((x) => x.id === id)!;
          const house = hasLagna ? p.houseFromLagna! : p.houseFromMoon;
          return (
            <Animated.View key={id}>
              <Press onPress={() => router.push(`/planet/${id}`)} style={{ width: 156, height: 160, borderRadius: radius.lg, overflow: "visible" }}>
                <View style={{ flex: 1, borderRadius: radius.lg, overflow: "hidden", backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder, justifyContent: "flex-end", padding: 14 }}>
                  <LinearGradient colors={[alpha(TINT[id] ?? c.violet, 0.4), alpha(TINT[id] ?? c.violet, 0)]} style={{ position: "absolute", inset: 0 }} />
                  <T v="title3">{planetName(id, locale)}</T>
                  <T v="bodySm" color={c.text2} numberOfLines={2}>
                    {locale === "hi" ? `${signName(p.sign, locale)}, भाव ${house}` : `${signName(p.sign, locale)}, ${ordinal(house, locale)} house`}
                  </T>
                  {p.nextIngress ? (
                    <T v="caption" color={c.text3}>
                      {locale === "hi" ? `${formatDate(p.nextIngress.at, locale, undefined, { day: undefined })} तक` : `until ${formatDate(p.nextIngress.at, locale, undefined, { day: undefined })}`}
                    </T>
                  ) : null}
                </View>
                <View style={{ position: "absolute", top: -34, left: 0, right: 0, alignItems: "center" }} pointerEvents="none">
                  <PlanetOrb id={id} size={id === "saturn" ? 86 : 72} />
                </View>
              </Press>
            </Animated.View>
          );
        })}
      </ScrollView>
    </View>
  );
}
