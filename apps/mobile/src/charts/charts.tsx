import type { PlanetId } from "@naksha/engine";
import { planetShort } from "@naksha/core/format";
import type { ExplainMode, Locale } from "@naksha/core/types";
import { useEffect } from "react";
import Animated, { Easing, useAnimatedProps, useReducedMotion, useSharedValue, withTiming } from "react-native-reanimated";
import Svg, { Circle, ClipPath, Defs, G, Image as SvgImage, Line, LinearGradient, Path, Polygon, Rect, Stop, Text as SvgText, TSpan } from "react-native-svg";
import { PLANETS } from "@/lib/assets";
import { font, useTheme } from "@/theme";

export interface Placement {
  id: PlanetId;
  sign: number;
  longitude?: number;
  retrograde?: boolean;
}

/* ------------------------------------------------------------------ */
/* North Indian chart                                                  */
/* ------------------------------------------------------------------ */

const S = 400;
const TOP: [number, number] = [S / 2, 0];
const RIGHT: [number, number] = [S, S / 2];
const BOTTOM: [number, number] = [S / 2, S];
const LEFT: [number, number] = [0, S / 2];
const C: [number, number] = [S / 2, S / 2];
const P1: [number, number] = [S / 4, S / 4];
const P2: [number, number] = [(3 * S) / 4, S / 4];
const P3: [number, number] = [(3 * S) / 4, (3 * S) / 4];
const P4: [number, number] = [S / 4, (3 * S) / 4];

const NORTH: Array<{ pts: Array<[number, number]>; planet: [number, number]; sign: [number, number]; cols: number }> = [
  { pts: [TOP, P2, C, P1], planet: [200, 96], sign: [200, 172], cols: 3 },
  { pts: [[0, 0], TOP, P1], planet: [100, 38], sign: [100, 84], cols: 3 },
  { pts: [[0, 0], P1, LEFT], planet: [38, 100], sign: [84, 100], cols: 1 },
  { pts: [LEFT, P1, C, P4], planet: [96, 200], sign: [172, 200], cols: 2 },
  { pts: [LEFT, P4, [0, S]], planet: [38, 300], sign: [84, 300], cols: 1 },
  { pts: [[0, S], P4, BOTTOM], planet: [100, 362], sign: [100, 316], cols: 3 },
  { pts: [BOTTOM, P4, C, P3], planet: [200, 304], sign: [200, 228], cols: 3 },
  { pts: [BOTTOM, P3, [S, S]], planet: [300, 362], sign: [300, 316], cols: 3 },
  { pts: [[S, S], P3, RIGHT], planet: [362, 300], sign: [316, 300], cols: 1 },
  { pts: [RIGHT, P3, C, P2], planet: [304, 200], sign: [228, 200], cols: 2 },
  { pts: [RIGHT, P2, [S, 0]], planet: [362, 100], sign: [316, 100], cols: 1 },
  { pts: [[S, 0], P2, TOP], planet: [300, 38], sign: [300, 84], cols: 3 },
];

function layout(items: Placement[], cx: number, cy: number, cols: number, size: number, colW: number) {
  const rowH = size + 20;
  const rows = Math.ceil(items.length / cols);
  return items.map((p, i) => {
    const r = Math.floor(i / cols);
    const inRow = Math.min(cols, items.length - r * cols);
    const col = i % cols;
    return { p, x: cx + (col - (inRow - 1) / 2) * colW, y: cy + (r - (rows - 1) / 2) * rowH };
  });
}

export function NorthChart({
  lagnaSign,
  fallbackSign,
  placements,
  locale,
  mode,
  highlight,
  onPlanet,
  onHouse,
}: {
  lagnaSign: number | null;
  fallbackSign: number;
  placements: Placement[];
  locale: Locale;
  mode: ExplainMode;
  highlight?: PlanetId | null;
  onPlanet?: (id: PlanetId) => void;
  onHouse?: (house: number) => void;
}) {
  const c = useTheme();
  const first = lagnaSign ?? fallbackSign;
  return (
    <Svg viewBox={`-8 -8 ${S + 16} ${S + 16}`} width="100%" style={{ aspectRatio: 1 }} accessibilityLabel="North Indian chart">
      <G fill="none" stroke={c.chartLine} strokeWidth={1.1}>
        <Rect x={0} y={0} width={S} height={S} rx={14} />
        <Line x1={0} y1={0} x2={S} y2={S} />
        <Line x1={S} y1={0} x2={0} y2={S} />
        <Polygon points={[TOP, RIGHT, BOTTOM, LEFT].map((p) => p.join(",")).join(" ")} />
      </G>
      {NORTH.map((h, i) => {
        const house = i + 1;
        const sign = (first + i) % 12;
        const items = placements.filter((p) => p.sign === sign);
        const size = items.length > 3 ? 20 : 26;
        const glyphs = layout(items, h.planet[0], h.planet[1], h.cols, size, size + 12);
        return (
          <G key={house}>
            <Polygon points={h.pts.map((p) => p.join(",")).join(" ")} fill={house === 1 && lagnaSign !== null ? "rgba(123,107,255,0.08)" : "transparent"} onPress={onHouse ? () => onHouse(house) : undefined} />
            <SvgText x={h.sign[0]} y={h.sign[1] + 4} textAnchor="middle" fontSize={12} fontFamily={font.semibold} fill={c.text3}>
              {sign + 1}
            </SvgText>
            {glyphs.map((g) => {
              const retro = !!g.p.retrograde && g.p.id !== "rahu" && g.p.id !== "ketu";
              const deg = mode === "advanced" && g.p.longitude !== undefined ? `${Math.floor(g.p.longitude % 30)}°` : "";
              return (
                <G key={g.p.id} onPress={onPlanet ? () => onPlanet(g.p.id) : undefined}>
                  <Circle cx={g.x} cy={g.y - 4} r={size / 2 + 6} fill="transparent" stroke={highlight === g.p.id ? c.now : "transparent"} strokeWidth={2} />
                  <SvgImage href={PLANETS[g.p.id]} x={g.x - size / 2} y={g.y - 4 - size / 2} width={size} height={size} />
                  <SvgText x={g.x} y={g.y + size / 2 + 9} textAnchor="middle" fontSize={locale === "hi" ? 12 : 10.5} fontFamily={font.bold} fill={c.text}>
                    {planetShort(g.p.id, locale).toUpperCase()}
                    {deg ? (
                      <TSpan fontSize={9} fill={c.text3} dx={2}>
                        {deg}
                      </TSpan>
                    ) : null}
                    {retro ? (
                      <TSpan fontSize={8.5} fill={c.now} dx={1.5} dy={-4}>
                        R
                      </TSpan>
                    ) : null}
                  </SvgText>
                </G>
              );
            })}
          </G>
        );
      })}
      <SvgText x={200} y={150} textAnchor="middle" fontSize={10} fontFamily={font.bold} letterSpacing={1.2} fill={c.violet}>
        {lagnaSign !== null ? (locale === "hi" ? "लग्न" : "ASC") : locale === "hi" ? "चंद्र" : "MOON"}
      </SvgText>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Moon phase disc                                                     */
/* ------------------------------------------------------------------ */

export const phaseFromTithi = (index: number) => (index + 0.5) / 30;
export const illumination = (f: number) => (1 - Math.cos(2 * Math.PI * f)) / 2;

/** Lit (or, with `shadow`, unlit) region of the disc in a 100x100 box. */
export function phasePath(f: number) {
  const cos = Math.cos(2 * Math.PI * f);
  const waxing = f < 0.5;
  const rx = Math.round(Math.abs(cos) * 50 * 100) / 100;
  const outer = waxing ? 1 : 0;
  const inner = waxing ? (cos > 0 ? 0 : 1) : cos > 0 ? 1 : 0;
  return `M 50 0 A 50 50 0 0 ${outer} 50 100 A ${rx} 50 0 0 ${inner} 50 0 Z`;
}

// The moon artwork is 256 px with the disc spanning x 17–240, y 20–243; map that disc onto the 100 px box.
export const MOON_IMG = { x: -7.59, y: -8.93, size: 114.29 };

/** Night-side path for phase f in a 100x100 box, or null at full moon. */
export function moonShadow(f: number) {
  const lit = illumination(f);
  return lit > 0.995 ? null : lit < 0.005 ? "M 50 0 A 50 50 0 1 1 49.99 0 Z" : phasePath((f + 0.5) % 1);
}

/** The real lunar surface with the night side shaded for the given phase (0 = new, 0.5 = full). */
export function MoonPhase({ f, size = 28 }: { f: number; size?: number }) {
  const shadow = moonShadow(f);
  return (
    <Svg viewBox="0 0 100 100" width={size} height={size}>
      <Defs>
        <ClipPath id="disc">
          <Circle cx={50} cy={50} r={50} />
        </ClipPath>
      </Defs>
      <G clipPath="url(#disc)">
        <SvgImage href={PLANETS.moon} x={MOON_IMG.x} y={MOON_IMG.y} width={MOON_IMG.size} height={MOON_IMG.size} />
        {/* Night side: dark enough to read the phase, faint enough to keep a hint of earthshine. */}
        {shadow ? <Path d={shadow} fill="rgb(6,7,14)" opacity={0.86} /> : null}
      </G>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Guna gauge                                                          */
/* ------------------------------------------------------------------ */

const AnimatedPath = Animated.createAnimatedComponent(Path);

export function GunaGauge({ score, label }: { score: number; label: string }) {
  const c = useTheme();
  const reduce = useReducedMotion();
  const W = 320;
  const cx = W / 2;
  const cy = 176;
  const r = 140;
  const len = Math.PI * r;
  const v = Math.max(0.02, score / 36);
  const p = useSharedValue(reduce ? v : 0);
  useEffect(() => {
    p.value = reduce ? v : withTiming(v, { duration: 1400, easing: Easing.bezier(0.23, 1, 0.32, 1) });
  }, [v, reduce, p]);
  const props = useAnimatedProps(() => ({ strokeDashoffset: len * (1 - p.value) }));
  const arc = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  return (
    <Svg viewBox={`0 0 ${W} 200`} width="100%" style={{ aspectRatio: W / 200 }} accessibilityLabel={`${label}: ${score} / 36`}>
      <Defs>
        <LinearGradient id="gg" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={c.rose} />
          <Stop offset="0.5" stopColor={c.violet} />
          <Stop offset="1" stopColor={c.sky} />
        </LinearGradient>
      </Defs>
      <Path d={arc} stroke={c.card3} strokeWidth={18} strokeLinecap="round" fill="none" />
      <AnimatedPath d={arc} stroke="url(#gg)" strokeWidth={18} strokeLinecap="round" fill="none" strokeDasharray={`${len} ${len}`} animatedProps={props} />
      <SvgText x={cx} y={cy - 22} textAnchor="middle" fontSize={64} fontFamily={font.semibold} fill={c.text} letterSpacing={-2}>
        {score}
      </SvgText>
      <SvgText x={cx} y={cy + 4} textAnchor="middle" fontSize={13} fontFamily={font.medium} fill={c.text3}>
        out of 36
      </SvgText>
    </Svg>
  );
}
