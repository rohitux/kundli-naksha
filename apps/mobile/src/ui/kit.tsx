import type { PlanetId } from "@naksha/engine";
import type { GlassIconName } from "@naksha/core/types";
import { BlurView } from "expo-blur";
import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { LinearGradient } from "expo-linear-gradient";
import { type ReactNode, useEffect, useState } from "react";
import { Platform, Pressable, type PressableProps, type StyleProp, StyleSheet, Text, type TextProps, View, type ViewStyle } from "react-native";
import Animated, { Easing, useAnimatedProps, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSpring, withTiming } from "react-native-reanimated";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";
import { GLASS_ICONS, PLANETS, ZODIAC } from "@/lib/assets";
import { alpha, dark, font, light, radius, type TypeVariant, type as typeScale, useTheme } from "@/theme";

export const tap = () => {
  if (Platform.OS !== "web") void Haptics.selectionAsync().catch(() => {});
};
export const success = () => {
  if (Platform.OS !== "web") void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
};

/* ------------------------------------------------------------------ */
/* Text                                                                */
/* ------------------------------------------------------------------ */

export function T({ v = "body", color, weight, style, children, ...rest }: TextProps & { v?: TypeVariant; color?: string; weight?: keyof typeof font }) {
  const c = useTheme();
  return (
    <Text {...rest} style={[typeScale[v], { color: color ?? c.text }, weight ? { fontFamily: font[weight] } : null, style]}>
      {children}
    </Text>
  );
}

/* ------------------------------------------------------------------ */
/* Surfaces                                                            */
/* ------------------------------------------------------------------ */

const liquid = Platform.OS === "ios" && isLiquidGlassAvailable();

/** Frosted surface: Liquid Glass on iOS 26+, system blur on older iOS, translucent fill on Android. */
export function Glass({ style, children, interactive, scheme }: { style?: StyleProp<ViewStyle>; children?: ReactNode; interactive?: boolean; scheme?: "light" | "dark" }) {
  const theme = useTheme();
  const c = scheme === "dark" ? dark : scheme === "light" ? light : theme;
  const flat = StyleSheet.flatten(style) ?? {};
  const r = (flat.borderRadius as number | undefined) ?? radius.md;
  if (liquid) {
    return (
      <GlassView glassEffectStyle="regular" isInteractive={interactive} colorScheme={c.scheme} style={[{ borderRadius: r, overflow: "hidden" }, style]}>
        {children}
      </GlassView>
    );
  }
  if (Platform.OS === "ios") {
    return (
      <BlurView intensity={70} tint={c.scheme === "dark" ? "systemChromeMaterialDark" : "systemChromeMaterialLight"} style={[{ borderRadius: r, overflow: "hidden", borderWidth: StyleSheet.hairlineWidth, borderColor: c.glassBorder }, style]}>
        {children}
      </BlurView>
    );
  }
  return <View style={[{ borderRadius: r, overflow: "hidden", backgroundColor: c.scheme === "dark" ? "rgba(24,25,36,0.92)" : "rgba(255,255,255,0.92)", borderWidth: StyleSheet.hairlineWidth, borderColor: c.glassBorder }, style]}>{children}</View>;
}

export function Surface({ style, children, padded = true }: { style?: StyleProp<ViewStyle>; children?: ReactNode; padded?: boolean }) {
  const c = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: c.card,
          borderRadius: radius.lg,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: c.glassBorder,
          padding: padded ? 18 : 0,
          shadowColor: c.shadow,
          shadowOpacity: c.scheme === "dark" ? 0.5 : 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 8 },
          elevation: 2,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Aurora: slow drifting colour behind each screen                     */
/* ------------------------------------------------------------------ */

const AURORA = {
  dawn: ["coral", "sun", "rose"],
  violet: ["violet", "blue", "rose"],
  ocean: ["blue", "sky", "violet"],
  rose: ["rose", "violet", "coral"],
  teal: ["teal", "sky", "mint"],
  gold: ["sun", "coral", "violet"],
} as const;
export type AuroraTone = keyof typeof AURORA;

/** One soft colour field. Static on purpose: the background should never compete with content. */
function Blob({ color, size, x, y, opacity }: { color: string; size: number; x: number; y: number; opacity: number }) {
  const id = `g${color.replace(/[^a-z0-9]/gi, "")}${size}`;
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: x, top: y, width: size, height: size, opacity }}>
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={0.9} />
            <Stop offset="0.55" stopColor={color} stopOpacity={0.35} />
            <Stop offset="1" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

export function Aurora({ tone = "violet", height = 460 }: { tone?: AuroraTone; height?: number }) {
  const c = useTheme();
  const [a, b, d] = AURORA[tone].map((k) => c[k] as string);
  const o = c.auroraOpacity;
  return (
    <View pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, height, overflow: "hidden" }}>
      <Blob color={a!} size={420} x={-150} y={-190} opacity={0.55 * o} />
      <Blob color={b!} size={380} x={140} y={-170} opacity={0.45 * o} />
      <Blob color={d!} size={300} x={40} y={10} opacity={0.3 * o} />
      <LinearGradient colors={[alpha(c.bg, 0), c.bg]} style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: height * 0.45 }} />
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* System icons: SF Symbols on iOS, Material Symbols on Android         */
/* ------------------------------------------------------------------ */

type SymbolName = Extract<SymbolViewProps["name"], object>;
const ICONS = {
  back: { ios: "chevron.left", android: "arrow_back" },
  chevronRight: { ios: "chevron.right", android: "chevron_right" },
  chevronLeft: { ios: "chevron.left", android: "chevron_left" },
  chevronDown: { ios: "chevron.down", android: "expand_more" },
  plus: { ios: "plus", android: "add" },
  compose: { ios: "square.and.pencil", android: "edit_square" },
  check: { ios: "checkmark", android: "check" },
  close: { ios: "xmark", android: "close" },
  swap: { ios: "arrow.left.arrow.right", android: "swap_horiz" },
  send: { ios: "arrow.up", android: "arrow_upward" },
  arrowRight: { ios: "arrow.right", android: "arrow_forward" },
  pin: { ios: "mappin.and.ellipse", android: "location_on" },
  copy: { ios: "doc.on.doc", android: "content_copy" },
  doc: { ios: "doc.text.fill", android: "description" },
  photo: { ios: "photo.fill", android: "image" },
  trash: { ios: "trash", android: "delete" },
  bell: { ios: "bell", android: "notifications" },
  bellFill: { ios: "bell.fill", android: "notifications_active" },
  share: { ios: "square.and.arrow.up", android: "share" },
  link: { ios: "link", android: "link" },
  sparkles: { ios: "sparkles", android: "auto_awesome" },
  clock: { ios: "clock", android: "schedule" },
} satisfies Record<string, SymbolName>;
export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 18, color, weight = "semibold" }: { name: IconName; size?: number; color?: string; weight?: "regular" | "medium" | "semibold" | "bold" }) {
  const c = useTheme();
  return <SymbolView name={ICONS[name]} size={size} tintColor={color ?? c.text} weight={weight} resizeMode="scaleAspectFit" style={{ width: size, height: size }} />;
}

/** Small filled circle with a symbol, for status badges (done, correct, wrong). */
export function Badge({ name, color, size = 20, ring }: { name: IconName; color: string; size?: number; ring?: string }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: "center", justifyContent: "center", borderWidth: ring ? 2 : 0, borderColor: ring }}>
      <Icon name={name} size={size * 0.52} color="#fff" weight="bold" />
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Art                                                                 */
/* ------------------------------------------------------------------ */

export function GlassIcon({ name, size = 44, style }: { name: GlassIconName; size?: number; style?: StyleProp<ViewStyle> }) {
  const c = useTheme();
  return (
    <View style={[{ width: size, height: size }, style]} accessible={false}>
      <Image source={GLASS_ICONS[name][c.scheme]} style={{ width: size, height: size }} contentFit="contain" transition={0} />
    </View>
  );
}

export function PlanetOrb({ id, size = 40, style }: { id: PlanetId; size?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ width: size, height: size }, style]} accessible={false}>
      <Image source={PLANETS[id]} style={{ width: size, height: size }} contentFit="contain" transition={0} />
    </View>
  );
}

export function ZodiacIcon({ sign, size = 44 }: { sign: number; size?: number }) {
  return <Image source={ZODIAC[((sign % 12) + 12) % 12]} style={{ width: size, height: size }} contentFit="contain" transition={0} accessible={false} />;
}

const AVATAR_TINTS: Array<[string, string]> = [
  ["#ff8a5b", "#ff5c8a"],
  ["#6b97ff", "#9b8cff"],
  ["#3ad9bf", "#5cc8ff"],
  ["#ffc94a", "#ff8a5b"],
  ["#9b8cff", "#ff6b98"],
];

export function Avatar({ name, id, size = 40 }: { name: string; id?: string; size?: number }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
  const seed = (id ?? name).split("").reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const [x, y] = AVATAR_TINTS[seed % AVATAR_TINTS.length]!;
  return (
    <LinearGradient colors={[x, y]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: size, height: size, borderRadius: size / 2, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ color: "#fff", fontFamily: font.semibold, fontSize: size * 0.36 }}>{initials || "·"}</Text>
    </LinearGradient>
  );
}

/* ------------------------------------------------------------------ */
/* Ring (daily summary)                                                */
/* ------------------------------------------------------------------ */

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function Ring({ value, size = 84, stroke = 8, color, children, delay = 0, label }: { value: number; size?: number; stroke?: number; color: string; children?: ReactNode; delay?: number; label: string }) {
  const c = useTheme();
  const reduce = useReducedMotion();
  const r = (size - stroke) / 2;
  const len = 2 * Math.PI * r;
  const v = Math.max(0.02, Math.min(1, value));
  const p = useSharedValue(reduce ? v : 0);
  useEffect(() => {
    p.value = reduce ? v : withDelay(delay, withTiming(v, { duration: 1300, easing: Easing.bezier(0.23, 1, 0.32, 1) }));
  }, [v, delay, reduce, p]);
  const props = useAnimatedProps(() => ({ strokeDashoffset: len * (1 - p.value) }));
  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }} accessibilityRole="image" accessibilityLabel={label}>
      <Svg width={size} height={size} style={{ position: "absolute", transform: [{ rotate: "-90deg" }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={c.card3} strokeWidth={stroke} fill="none" />
        <AnimatedCircle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} strokeLinecap="round" fill="none" strokeDasharray={`${len} ${len}`} animatedProps={props} />
      </Svg>
      {children}
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Controls                                                            */
/* ------------------------------------------------------------------ */

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/** Pressable with a springy press-down and a light haptic. */
export function Press({ onPress, style, children, haptic = true, scaleTo = 0.97, ...rest }: PressableProps & { style?: StyleProp<ViewStyle>; children?: ReactNode; haptic?: boolean; scaleTo?: number }) {
  const s = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  return (
    <AnimatedPressable
      {...rest}
      onPressIn={(e) => {
        s.value = withSpring(scaleTo, { damping: 18, stiffness: 420 });
        rest.onPressIn?.(e);
      }}
      onPressOut={(e) => {
        s.value = withSpring(1, { damping: 14, stiffness: 320 });
        rest.onPressOut?.(e);
      }}
      onPress={(e) => {
        if (haptic) tap();
        onPress?.(e);
      }}
      style={[anim, style]}
    >
      {children}
    </AnimatedPressable>
  );
}

export function Button({
  title,
  onPress,
  variant = "primary",
  size = "md",
  icon,
  style,
  disabled,
  full,
}: {
  title: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "glass" | "danger";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  full?: boolean;
}) {
  const c = useTheme();
  const h = size === "lg" ? 56 : size === "sm" ? 38 : 48;
  const bg = variant === "primary" ? c.primary : variant === "danger" ? alpha(c.rose, 0.15) : variant === "secondary" ? c.fill2 : "transparent";
  const fg = variant === "primary" ? c.onPrimary : variant === "danger" ? c.rose : c.text;
  const inner = (
    <View style={{ height: h, paddingHorizontal: size === "sm" ? 16 : 22, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 }}>
      {icon}
      <T v={size === "lg" ? "bodyLg" : size === "sm" ? "bodySm" : "body"} weight="semibold" color={fg}>
        {title}
      </T>
    </View>
  );
  return (
    <Press accessibilityRole="button" accessibilityLabel={title} disabled={disabled} onPress={onPress} style={[{ opacity: disabled ? 0.4 : 1, alignSelf: full ? "stretch" : "flex-start" }, style]}>
      {variant === "glass" ? <Glass style={{ borderRadius: radius.pill }} interactive>{inner}</Glass> : <View style={{ backgroundColor: bg, borderRadius: radius.pill }}>{inner}</View>}
    </Press>
  );
}

export function Segmented<V extends string>({ value, options, onChange, size = "md" }: { value: V; options: Array<{ value: V; label: string }>; onChange: (v: V) => void; size?: "sm" | "md" }) {
  const c = useTheme();
  const [layouts, setLayouts] = useState<Record<string, { x: number; w: number }>>({});
  const x = useSharedValue(0);
  const w = useSharedValue(0);
  const cur = layouts[value];
  useEffect(() => {
    if (!cur) return;
    const first = w.value === 0;
    x.value = first ? cur.x : withSpring(cur.x, { damping: 20, stiffness: 260 });
    w.value = first ? cur.w : withSpring(cur.w, { damping: 20, stiffness: 260 });
  }, [cur, x, w]);
  const thumb = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }], width: w.value }));
  const h = size === "sm" ? 32 : 40;
  return (
    <View accessibilityRole="radiogroup" style={{ flexDirection: "row", backgroundColor: c.fill, borderRadius: radius.pill, padding: 4, alignSelf: "flex-start" }}>
      <Animated.View style={[{ position: "absolute", top: 4, left: 0, height: h, borderRadius: radius.pill, backgroundColor: c.primary }, thumb]} />
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            onLayout={(e) => {
              const { x: lx, width } = e.nativeEvent.layout;
              setLayouts((l) => (l[o.value]?.x === lx && l[o.value]?.w === width ? l : { ...l, [o.value]: { x: lx, w: width } }));
            }}
            onPress={() => {
              if (!active) {
                tap();
                onChange(o.value);
              }
            }}
            style={{ height: h, paddingHorizontal: size === "sm" ? 12 : 16, justifyContent: "center" }}
          >
            <T v={size === "sm" ? "caption" : "bodySm"} weight="semibold" color={active ? c.onPrimary : c.text2}>
              {o.label}
            </T>
          </Pressable>
        );
      })}
    </View>
  );
}

export type Tone = "neutral" | "now" | "sun" | "sky" | "mint" | "rose" | "violet";

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: Tone }) {
  const c = useTheme();
  const color = tone === "neutral" ? c.text2 : (c[tone] as string);
  return (
    <View style={{ alignSelf: "flex-start", backgroundColor: tone === "neutral" ? c.fill2 : alpha(color, 0.16), borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4, flexDirection: "row", alignItems: "center", gap: 4 }}>
      {typeof children === "string" ? (
        <T v="micro" color={color}>
          {children}
        </T>
      ) : (
        children
      )}
    </View>
  );
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 12 }}>
      <T v="title2">{children}</T>
      {action}
    </View>
  );
}
