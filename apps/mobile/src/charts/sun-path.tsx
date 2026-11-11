import type { Panchang } from "@naksha/engine";
import { formatTime } from "@naksha/core/format";
import { LinearGradient } from "expo-linear-gradient";
import { View } from "react-native";
import Svg, { Circle, ClipPath, Defs, G, Image as SvgImage, Line, LinearGradient as SvgLinear, Path, RadialGradient, Rect, Stop } from "react-native-svg";
import { PLANETS } from "@/lib/assets";
import { MOON_IMG, moonShadow, phaseFromTithi } from "./charts";
import { useT } from "@/lib/i18n";
import { alpha, radius, useTheme } from "@/theme";
import { Glass, T } from "@/ui/kit";

const r2 = (n: number) => Math.round(n * 100) / 100;
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

function duration(ms: number, locale: string) {
  const mins = Math.max(0, Math.round(ms / 60000));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (locale === "hi") return h ? `${h} घं ${m} मि` : `${m} मि`;
  return h ? `${h}h ${m}m` : `${m}m`;
}

function Drawn({ d, color, width, opacity = 1 }: { d: string; length?: number; color: string; width: number; delay?: number; opacity?: number }) {
  return <Path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" opacity={opacity} />;
}

export function SunPath({ panchang, now, timeZone, isToday }: { panchang: Panchang; now: Date; timeZone: string; isToday: boolean }) {
  const c = useTheme();
  const { t, locale } = useT();
  if (!panchang.sunrise || !panchang.sunset) return null;
  const rise = Date.parse(panchang.sunrise);
  const set = Date.parse(panchang.sunset);
  const nowMs = now.getTime();
  const phase = !isToday ? "other" : nowMs < rise ? "before" : nowMs > set ? "after" : "day";
  const frac = (ms: number) => clamp01((ms - rise) / (set - rise));
  const time = (v: string | number) => formatTime(typeof v === "number" ? new Date(v).toISOString() : v, locale, timeZone);

  const W = 320;
  const H = 176;
  const cx0 = 160;
  const cy0 = 150;
  const R = 124;
  const pt = (f: number, r = R): [number, number] => {
    const a = Math.PI - f * Math.PI;
    return [r2(cx0 + r * Math.cos(a)), r2(cy0 - r * Math.sin(a))];
  };
  const arc = (a: number, b: number, r = R) => {
    const [x1, y1] = pt(a, r);
    const [x2, y2] = pt(b, r);
    return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
  };
  const night = phase === "before" || phase === "after";
  const f = phase === "day" ? frac(nowMs) : phase === "after" ? 1 : phase === "before" ? 0 : 0.5;
  const sun: [number, number] = phase === "before" ? [cx0 - R, cy0] : phase === "after" ? [cx0 + R, cy0] : pt(f);

  const ticks: number[] = [];
  for (let h = Math.ceil(rise / 3600000) * 3600000; h < set; h += 3600000) ticks.push(frac(h));

  const status =
    phase === "day"
      ? { tone: c.sun, text: locale === "hi" ? `दिन का उजाला ${duration(set - nowMs, locale)} और` : `${duration(set - nowMs, locale)} of daylight left` }
      : phase === "before"
        ? { tone: c.sky, text: locale === "hi" ? `सूर्योदय ${duration(rise - nowMs, locale)} में` : `Sunrise in ${duration(rise - nowMs, locale)}` }
        : phase === "after"
          ? { tone: c.violet, text: locale === "hi" ? `सूर्यास्त ${duration(nowMs - set, locale)} पहले` : `Sun set ${duration(nowMs - set, locale)} ago` }
          : { tone: c.sun, text: locale === "hi" ? `सौर मध्याह्न ${time((rise + set) / 2)}` : `Solar noon ${time((rise + set) / 2)}` };

  const windows = [
    panchang.abhijit ? { key: "abhijit", label: t("today.abhijit"), color: c.mint, start: Date.parse(panchang.abhijit.start), end: Date.parse(panchang.abhijit.end), r: R - 15 } : null,
    panchang.rahuKaal ? { key: "rahu", label: t("today.rahuKaal"), color: c.rose, start: Date.parse(panchang.rahuKaal.start), end: Date.parse(panchang.rahuKaal.end), r: R + 15 } : null,
  ].filter((w): w is NonNullable<typeof w> => !!w);

  return (
    <View style={{ borderRadius: radius.lg, overflow: "hidden", backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder }}>
      <LinearGradient colors={night ? [alpha(c.violet, 0.22), c.card] : [alpha(c.sun, 0.2), c.card]} locations={[0, 0.8]} style={{ position: "absolute", inset: 0 }} />
      <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8, paddingHorizontal: 18, paddingTop: 18 }}>
        <T v="title3">{locale === "hi" ? "सूर्य का पथ" : "The sun's path"}</T>
        <Glass style={{ borderRadius: radius.pill }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, height: 30 }}>
            <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: status.tone }} />
            <T v="caption" weight="semibold">
              {status.text}
            </T>
          </View>
        </Glass>
      </View>

      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ aspectRatio: W / H }} accessibilityLabel={`${t("today.sunrise")} ${time(panchang.sunrise)}, ${t("today.sunset")} ${time(panchang.sunset)}. ${status.text}`}>
        <Defs>
          <SvgLinear id="trail" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={c.sun} />
            <Stop offset="1" stopColor={c.coral} />
          </SvgLinear>
          <RadialGradient id="halo" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={c.sun} stopOpacity={0.55} />
            <Stop offset="1" stopColor={c.sun} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="moonglow" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="#d6e0ff" stopOpacity={0.35} />
            <Stop offset="1" stopColor="#d6e0ff" stopOpacity={0} />
          </RadialGradient>
          <SvgLinear id="ground" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={c.card2} stopOpacity={0.9} />
            <Stop offset="1" stopColor={c.card2} stopOpacity={0} />
          </SvgLinear>
          <ClipPath id="sky">
            <Rect x="0" y="0" width={W} height={cy0} />
          </ClipPath>
          <ClipPath id="moondisc">
            <Circle cx={50} cy={50} r={50} />
          </ClipPath>
        </Defs>
        <Rect x="0" y={cy0} width={W} height={H - cy0} fill="url(#ground)" />
        <Line x1="10" y1={cy0} x2={W - 10} y2={cy0} stroke={c.line2} strokeWidth={1.5} strokeDasharray="1 6" strokeLinecap="round" />
        {ticks.map((tf) => {
          const [x, y] = pt(tf, R - 30);
          return <Circle key={tf} cx={x} cy={y} r={1.6} fill={c.text3} opacity={0.6} />;
        })}
        <Path d={arc(0, 1)} fill="none" stroke={c.line2} strokeWidth={3.5} strokeDasharray="0.1 9" strokeLinecap="round" />
        {f > 0 && phase !== "other" ? <Drawn d={arc(0, f)} length={Math.PI * R * f} color="url(#trail)" width={4} delay={100} opacity={phase === "after" ? 0.45 : 1} /> : null}
        {windows.map((w, i) => (
          <Drawn key={w.key} d={arc(frac(w.start), frac(w.end), w.r)} length={Math.max(1, Math.PI * w.r * (frac(w.end) - frac(w.start)))} color={w.color} width={6} delay={350 + i * 100} opacity={0.85} />
        ))}
        <Circle cx={cx0 - R} cy={cy0} r={4} fill={c.card} stroke={c.sun} strokeWidth={2} />
        <Circle cx={cx0 + R} cy={cy0} r={4} fill={c.card} stroke={c.coral} strokeWidth={2} />
        <G clipPath={night ? "url(#sky)" : undefined}>
          <Circle cx={sun[0]} cy={sun[1]} r={34} fill="url(#halo)" />
          <SvgImage href={PLANETS.sun} x={sun[0] - 20} y={sun[1] - 20} width={40} height={40} />
        </G>
        {night ? (
          <G>
            <Circle cx={cx0} cy={cy0 - R * 0.52} r={38} fill="url(#moonglow)" />
            {/* Tonight's real phase, not a stock full moon. */}
            <G transform={`translate(${cx0 - 18} ${r2(cy0 - R * 0.52 - 18)}) scale(0.36)`}>
              <G clipPath="url(#moondisc)">
                <SvgImage href={PLANETS.moon} x={MOON_IMG.x} y={MOON_IMG.y} width={MOON_IMG.size} height={MOON_IMG.size} />
                {moonShadow(phaseFromTithi(panchang.tithi.index)) ? <Path d={moonShadow(phaseFromTithi(panchang.tithi.index))!} fill="rgb(6,7,14)" opacity={0.86} /> : null}
              </G>
            </G>
          </G>
        ) : null}
      </Svg>

      <View style={{ flexDirection: "row", gap: 6, paddingHorizontal: 14 }}>
        {(
          [
            [t("today.sunrise"), time(panchang.sunrise), "flex-start"],
            [locale === "hi" ? "दिनमान" : "Day length", duration(set - rise, locale), "center"],
            [t("today.sunset"), time(panchang.sunset), "flex-end"],
          ] as const
        ).map(([label, value, align]) => (
          <View key={label} style={{ flex: 1, backgroundColor: c.fill, borderRadius: 18, paddingHorizontal: 12, paddingVertical: 10, alignItems: align }}>
            <T v="micro" color={c.text3} numberOfLines={1}>
              {label}
            </T>
            <T v="bodySm" weight="semibold" numberOfLines={1} style={{ marginTop: 2 }}>
              {value}
            </T>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: "row", gap: 6, paddingHorizontal: 14, paddingTop: 6, paddingBottom: 14 }}>
        {windows.map((w) => {
          const live = phase === "day" && nowMs >= w.start && nowMs < w.end;
          return (
            <View key={w.key} style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: 10, borderRadius: 18, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: live ? c.card3 : c.fill, borderWidth: live ? 1.5 : 0, borderColor: w.color }}>
              <View style={{ width: 5, height: 28, borderRadius: 3, backgroundColor: w.color }} />
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <T v="micro" color={c.text3} numberOfLines={1} style={{ flexShrink: 1 }}>
                    {w.label}
                  </T>
                  {live ? (
                    <View style={{ backgroundColor: c.now, borderRadius: 6, paddingHorizontal: 5 }}>
                      <T v="micro" color="#fff" style={{ fontSize: 9 }}>
                        {locale === "hi" ? "अभी" : "NOW"}
                      </T>
                    </View>
                  ) : null}
                </View>
                <T v="caption" weight="semibold" numberOfLines={1}>
                  {time(w.start)} – {time(w.end)}
                </T>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
