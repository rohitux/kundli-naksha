"use client";

import { NAKSHATRAS, type PlanetId, SIGNS } from "@naksha/engine";
import { motion, useReducedMotion } from "motion/react";
import { type KeyboardEvent, useMemo } from "react";
import { dms, planetName, planetShort, signName } from "@/lib/format";
import type { ExplainMode, Locale } from "@/lib/types";

export interface Placement {
  id: PlanetId;
  sign: number;
  longitude?: number;
  retrograde?: boolean;
}

interface ChartProps {
  lagnaSign: number | null;
  fallbackSign: number;
  placements: Placement[];
  locale: Locale;
  mode: ExplainMode;
  highlight?: PlanetId | null;
  onPlanet?: (id: PlanetId) => void;
  onHouse?: (house: number, sign: number) => void;
  title?: string;
  className?: string;
  /** Kept for API compatibility; charts follow the app theme. */
  tone?: "paper" | "plate";
  /**
   * How a planet is drawn in a house: "orb" is the planet image with its
   * Latin abbreviation, "deva" the Devanagari abbreviation alone, with वक्री
   * marked व.
   */
  script?: "orb" | "deva" | "mark";
}

const r2 = (n: number) => Math.round(n * 100) / 100;
const onKey = (fn?: () => void) => (e: KeyboardEvent) => {
  if (!fn) return;
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

export function PlanetOrb({ id, size = 40, className, glow }: { id: PlanetId; size?: number; className?: string; glow?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/planets/${id}.png`}
      alt=""
      aria-hidden
      draggable={false}
      width={size}
      height={size}
      className={className}
      style={{ width: size, height: size, objectFit: "contain", filter: glow ? "drop-shadow(0 6px 18px rgb(0 0 0 / 0.35))" : undefined }}
    />
  );
}

/** Planet abbreviations as written inside a hand-drawn kundli. */
const DEVA_SHORT: Record<PlanetId, string> = { sun: "सू", moon: "चं", mars: "मं", mercury: "बु", jupiter: "गु", venus: "शु", saturn: "श", rahu: "रा", ketu: "के" };

/* A planet as it sits inside a chart: orb + short label */
function ChartGlyph({
  p,
  x,
  y,
  size,
  locale,
  mode,
  active,
  onPlanet,
  script = "orb",
}: {
  p: Placement;
  x: number;
  y: number;
  size: number;
  locale: Locale;
  mode: ExplainMode;
  active: boolean;
  onPlanet?: (id: PlanetId) => void;
  script?: "orb" | "deva" | "mark";
}) {
  const retro = !!p.retrograde && p.id !== "rahu" && p.id !== "ketu";
  const deg = mode === "advanced" && p.longitude !== undefined ? `${Math.floor(p.longitude % 30)}°` : "";
  const label = `${planetName(p.id, locale)}${p.longitude !== undefined ? `, ${signName(p.sign, locale)} ${dms(p.longitude % 30)}` : ""}${retro ? ", retrograde" : ""}`;
  return (
    <g
      role={onPlanet ? "button" : undefined}
      tabIndex={onPlanet ? 0 : undefined}
      aria-label={label}
      onClick={onPlanet ? (e) => (e.stopPropagation(), onPlanet(p.id)) : undefined}
      onKeyDown={onKey(onPlanet ? () => onPlanet(p.id) : undefined)}
      className={onPlanet ? "cursor-pointer outline-none [&:focus-visible_circle]:stroke-[var(--focus)]" : undefined}
    >
      <title>{label}</title>
      {active ? <circle cx={x} cy={y - 4} r={size / 2 + 5} fill="none" stroke="var(--now)" strokeWidth={2} /> : <circle cx={x} cy={y - 4} r={size / 2 + 4} fill="transparent" stroke="transparent" strokeWidth={2} />}
      {script === "mark" ? (
        <text x={x} y={y + 2} textAnchor="middle" fontSize={13} fontWeight={700} letterSpacing="0.06em" fill="var(--text)" style={{ fontFamily: "var(--font-sans)" }}>
          {planetShort(p.id, locale).toUpperCase()}
          {deg ? (
            <tspan fontSize={9} fontWeight={500} fill="var(--text-3)" dx={2.5}>
              {deg}
            </tspan>
          ) : null}
          {retro ? (
            <tspan fontSize={8.5} fontWeight={800} fill="var(--now)" dx={1.5} dy={-4}>
              R
            </tspan>
          ) : null}
        </text>
      ) : script === "deva" ? (
        <text x={x} y={y + 4} textAnchor="middle" fontSize={size} fill="var(--text)" style={{ fontFamily: 'var(--font-deva), serif' }}>
          {DEVA_SHORT[p.id]}
          {retro ? (
            <tspan fontSize={size * 0.62} fill="var(--now)" dx={1.5}>
              व
            </tspan>
          ) : null}
          {deg ? (
            <tspan fontSize={size * 0.5} fill="var(--text-3)" dx={2}>
              {deg}
            </tspan>
          ) : null}
        </text>
      ) : (
        <>
      <image href={`/planets/${p.id}.png`} x={x - size / 2} y={y - 4 - size / 2} width={size} height={size} preserveAspectRatio="xMidYMid meet" />
      <text x={x} y={y + size / 2 + 8} textAnchor="middle" fontSize={locale === "hi" ? 12 : 10.5} fontWeight={700} fill="var(--text)" letterSpacing={locale === "hi" ? 0 : "0.04em"} style={{ fontFamily: "var(--font-sans)" }}>
        {planetShort(p.id, locale).toUpperCase()}
        {deg ? (
          <tspan fontSize={9} fontWeight={600} fill="var(--text-3)" dx={2}>
            {deg}
          </tspan>
        ) : null}
        {retro ? (
          <tspan fontSize={8.5} fontWeight={800} fill="var(--now)" dx={1.5} dy={-4}>
            R
          </tspan>
        ) : null}
      </text>
        </>
      )}
    </g>
  );
}

function layoutGlyphs(items: Placement[], cx: number, cy: number, cols: number, size: number, colW: number) {
  const rowH = size + 20;
  const rows = Math.ceil(items.length / cols);
  return items.map((p, i) => {
    const r = Math.floor(i / cols);
    const inRow = Math.min(cols, items.length - r * cols);
    const c = i % cols;
    return { p, x: cx + (c - (inRow - 1) / 2) * colW, y: cy + (r - (rows - 1) / 2) * rowH };
  });
}

/* ------------------------------------------------------------------ */
/* North Indian chart                                                  */
/* ------------------------------------------------------------------ */

const S = 400;
const T: [number, number] = [S / 2, 0];
const R: [number, number] = [S, S / 2];
const B: [number, number] = [S / 2, S];
const L: [number, number] = [0, S / 2];
const C: [number, number] = [S / 2, S / 2];
const P1: [number, number] = [S / 4, S / 4];
const P2: [number, number] = [(3 * S) / 4, S / 4];
const P3: [number, number] = [(3 * S) / 4, (3 * S) / 4];
const P4: [number, number] = [S / 4, (3 * S) / 4];

const NORTH: Array<{ pts: Array<[number, number]>; planet: [number, number]; sign: [number, number]; cols: number }> = [
  { pts: [T, P2, C, P1], planet: [200, 96], sign: [200, 172], cols: 3 },
  { pts: [[0, 0], T, P1], planet: [100, 38], sign: [100, 84], cols: 3 },
  { pts: [[0, 0], P1, L], planet: [38, 100], sign: [84, 100], cols: 1 },
  { pts: [L, P1, C, P4], planet: [96, 200], sign: [172, 200], cols: 2 },
  { pts: [L, P4, [0, S]], planet: [38, 300], sign: [84, 300], cols: 1 },
  { pts: [[0, S], P4, B], planet: [100, 362], sign: [100, 316], cols: 3 },
  { pts: [B, P4, C, P3], planet: [200, 304], sign: [200, 228], cols: 3 },
  { pts: [B, P3, [S, S]], planet: [300, 362], sign: [300, 316], cols: 3 },
  { pts: [[S, S], P3, R], planet: [362, 300], sign: [316, 300], cols: 1 },
  { pts: [R, P3, C, P2], planet: [304, 200], sign: [228, 200], cols: 2 },
  { pts: [R, P2, [S, 0]], planet: [362, 100], sign: [316, 100], cols: 1 },
  { pts: [[S, 0], P2, T], planet: [300, 38], sign: [300, 84], cols: 3 },
];

export function NorthChart({ lagnaSign, fallbackSign, placements, locale, mode, highlight, onPlanet, onHouse, title, className, script = "orb" }: ChartProps) {
  const first = lagnaSign ?? fallbackSign;
  return (
    <svg viewBox={`-8 -8 ${S + 16} ${S + 16}`} className={className} role="img" aria-label={title ?? "North Indian chart"}>
      <g fill="none" stroke="var(--chart-line)" strokeWidth={1.1}>
        <rect x={0} y={0} width={S} height={S} rx={14} />
        <line x1={0} y1={0} x2={S} y2={S} />
        <line x1={S} y1={0} x2={0} y2={S} />
        <polygon points={[T, R, B, L].map((p) => p.join(",")).join(" ")} />
      </g>
      {NORTH.map((h, i) => {
        const house = i + 1;
        const sign = (first + i) % 12;
        const items = placements.filter((p) => p.sign === sign);
        /* Only the orb needs room under it for a separate label. */
        const compact = script !== "orb";
        const size = compact ? (items.length > 3 ? 17 : 21) : items.length > 3 ? 18 : 22;
        const glyphs = layoutGlyphs(items, h.planet[0], h.planet[1], h.cols, size, size + (compact ? 9 : 14));
        return (
          <g key={house}>
            <polygon
              points={h.pts.map((p) => p.join(",")).join(" ")}
              fill="transparent"
              className={onHouse ? "cursor-pointer outline-none transition-[fill] duration-200 hover:fill-[var(--hover)] focus-visible:fill-[var(--hover)]" : undefined}
              role={onHouse ? "button" : undefined}
              tabIndex={onHouse ? 0 : undefined}
              aria-label={onHouse ? `House ${house}, ${signName(sign, locale)}` : undefined}
              onClick={onHouse ? () => onHouse(house, sign) : undefined}
              onKeyDown={onKey(onHouse ? () => onHouse(house, sign) : undefined)}
            />
            <text x={h.sign[0]} y={h.sign[1] + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill="var(--text-3)" style={{ fontFamily: "var(--font-sans)", fontVariantNumeric: "tabular-nums" }} pointerEvents="none">
              {sign + 1}
            </text>
            <g pointerEvents={onPlanet ? undefined : "none"}>
              {glyphs.map((g) => (
                <ChartGlyph key={g.p.id} p={g.p} x={g.x} y={g.y} size={size} locale={locale} mode={mode} active={highlight === g.p.id} onPlanet={onPlanet} script={script} />
              ))}
            </g>
          </g>
        );
      })}
      <text x={200} y={150} textAnchor="middle" fontSize={9.5} fontWeight={700} letterSpacing="0.12em" fill="var(--violet)" pointerEvents="none" style={{ fontFamily: script === "deva" ? "var(--font-deva), serif" : "var(--font-sans)" }}>
        {lagnaSign !== null ? (locale === "hi" || script === "deva" ? "लग्न" : "ASC") : locale === "hi" || script === "deva" ? "चंद्र" : "MOON"}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* South Indian chart                                                  */
/* ------------------------------------------------------------------ */

const SOUTH_CELLS: Array<[number, number]> = [
  [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [3, 0], [2, 0], [1, 0], [0, 0],
];

export function SouthChart({ lagnaSign, fallbackSign, placements, locale, mode, highlight, onPlanet, onHouse, title, className }: ChartProps) {
  const ref = lagnaSign ?? fallbackSign;
  const cell = S / 4;
  return (
    <svg viewBox={`-8 -8 ${S + 16} ${S + 16}`} className={className} role="img" aria-label={title ?? "South Indian chart"}>
      {SOUTH_CELLS.map(([r, c], sign) => {
        const x = c * cell;
        const y = r * cell;
        const items = placements.filter((p) => p.sign === sign);
        const house = ((sign - ref + 12) % 12) + 1;
        const size = items.length > 2 ? 16 : 20;
        const glyphs = layoutGlyphs(items, x + cell / 2, y + cell / 2 + 8, 2, size, size + 16);
        return (
          <g key={sign}>
            <rect
              x={x + 3}
              y={y + 3}
              width={cell - 6}
              height={cell - 6}
              rx={14}
              fill={sign === ref ? "color-mix(in oklab, var(--violet) 12%, transparent)" : "var(--card-2)"}
              stroke={sign === ref ? "color-mix(in oklab, var(--violet) 55%, transparent)" : "transparent"}
              className={onHouse ? "cursor-pointer outline-none transition-[fill] duration-200 hover:fill-[var(--card-3)] focus-visible:fill-[var(--card-3)]" : undefined}
              role={onHouse ? "button" : undefined}
              tabIndex={onHouse ? 0 : undefined}
              aria-label={onHouse ? `House ${house}, ${signName(sign, locale)}` : undefined}
              onClick={onHouse ? () => onHouse(house, sign) : undefined}
              onKeyDown={onKey(onHouse ? () => onHouse(house, sign) : undefined)}
            />
            <text x={x + 13} y={y + 22} fontSize={9.5} fontWeight={700} fill={sign === ref ? "var(--violet)" : "var(--text-3)"} pointerEvents="none" style={{ fontFamily: "var(--font-sans)" }}>
              {locale === "hi" ? SIGNS[sign]!.hi : SIGNS[sign]!.en.slice(0, 3).toUpperCase()}
              {sign === ref ? (locale === "hi" ? " · लग्न" : " · ASC") : ""}
            </text>
            <g pointerEvents={onPlanet ? undefined : "none"}>
              {glyphs.map((g) => (
                <ChartGlyph key={g.p.id} p={g.p} x={g.x} y={g.y} size={size} locale={locale} mode={mode} active={highlight === g.p.id} onPlanet={onPlanet} />
              ))}
            </g>
          </g>
        );
      })}
      {title ? (
        <text x={S / 2} y={S / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill="var(--text-2)" style={{ fontFamily: "var(--font-sans)" }} pointerEvents="none">
          {title}
        </text>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Sky dial                                                            */
/* ------------------------------------------------------------------ */

const D = 600;
const CX = D / 2;
const RIM = 290;
const SIGN_OUT = 278;
const SIGN_IN = 238;
const NAK_IN = 214;

export function SkyDial({
  lagnaLongitude,
  placements,
  locale,
  mode,
  highlight,
  onPlanet,
  animate,
  className,
  title,
  showNakshatraNames,
}: {
  lagnaLongitude: number | null;
  placements: Placement[];
  locale: Locale;
  mode: ExplainMode;
  highlight?: PlanetId | null;
  onPlanet?: (id: PlanetId) => void;
  animate?: boolean;
  className?: string;
  title?: string;
  showNakshatraNames?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = lagnaLongitude ?? (placements.find((p) => p.id === "moon")?.longitude ?? 0);
  const pt = (lon: number, r: number): [number, number] => {
    const a = Math.PI + ((lon - ref) * Math.PI) / 180;
    return [r2(CX + r * Math.cos(a)), r2(CX - r * Math.sin(a))];
  };

  const ticks = useMemo(() => {
    const out: Array<{ x1: number; y1: number; x2: number; y2: number; w: number; o: number }> = [];
    for (let d = 0; d < 360; d += 2) {
      const len = d % 30 === 0 ? 12 : d % 10 === 0 ? 7 : 3.5;
      const [x1, y1] = pt(d, RIM);
      const [x2, y2] = pt(d, RIM - len);
      out.push({ x1, y1, x2, y2, w: d % 30 === 0 ? 1.4 : 0.9, o: d % 10 === 0 ? 0.7 : 0.35 });
    }
    return out;
  }, [ref]); // eslint-disable-line react-hooks/exhaustive-deps

  const placed = useMemo(() => {
    const ps = placements.filter((p) => p.longitude !== undefined).slice().sort((a, b) => a.longitude! - b.longitude!);
    const levels = [176, 132, 92];
    const lastAt: number[] = [-999, -999, -999];
    return ps.map((p) => {
      let level = 0;
      while (level < 2 && Math.abs(p.longitude! - lastAt[level]!) < 12) level++;
      lastAt[level] = p.longitude!;
      return { ...p, r: levels[level]! };
    });
  }, [placements]);

  const signLabel = (i: number) => (locale === "hi" ? SIGNS[i]!.hi : mode === "advanced" ? SIGNS[i]!.sa : SIGNS[i]!.en);

  return (
    <svg viewBox={`-26 -26 ${D + 52} ${D + 52}`} className={className} role="img" aria-label={title ?? "Sky dial"}>
      <defs>
        <radialGradient id="dial-face" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="color-mix(in oklab, var(--violet) 22%, var(--chart-bg))" />
          <stop offset="100%" stopColor="var(--chart-bg)" />
        </radialGradient>
      </defs>
      <circle cx={CX} cy={CX} r={RIM + 4} fill="url(#dial-face)" stroke="var(--chart-line)" />
      <g fill="none" stroke="var(--chart-line)" strokeWidth={1}>
        {[SIGN_OUT, SIGN_IN, NAK_IN].map((r) => (
          <circle key={r} cx={CX} cy={CX} r={r} />
        ))}
      </g>
      <g stroke="var(--text)">
        {ticks.map((k, i) => (
          <line key={i} x1={k.x1} y1={k.y1} x2={k.x2} y2={k.y2} strokeWidth={k.w} strokeOpacity={k.o * 0.55} />
        ))}
      </g>
      {SIGNS.map((s, i) => {
        const [x1, y1] = pt(i * 30, SIGN_OUT);
        const [x2, y2] = pt(i * 30, NAK_IN);
        const mid = i * 30 + 15;
        const [tx, ty] = pt(mid, (SIGN_OUT + SIGN_IN) / 2);
        const screenAngle = 180 + (mid - ref);
        const norm = ((screenAngle % 360) + 360) % 360;
        const rot = -(norm - 90);
        const flip = norm > 0 && norm < 180 ? 0 : 180;
        return (
          <g key={s.index}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--chart-line)" strokeWidth={1} />
            <text x={tx} y={ty} transform={`rotate(${r2(rot + flip)} ${tx} ${ty})`} textAnchor="middle" dominantBaseline="central" fontSize={locale === "hi" ? 16 : 13.5} fontWeight={600} letterSpacing={locale === "hi" ? 0 : "0.02em"} fill="var(--text-2)" style={{ fontFamily: "var(--font-sans)" }}>
              {signLabel(i)}
            </text>
          </g>
        );
      })}
      {NAKSHATRAS.map((n) => {
        const start = n.index * (360 / 27);
        const [x1, y1] = pt(start, SIGN_IN);
        const [x2, y2] = pt(start, NAK_IN);
        const [tx, ty] = pt(start + 360 / 54, (SIGN_IN + NAK_IN) / 2);
        return (
          <g key={n.index}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--chart-line)" strokeWidth={0.8} />
            <text x={tx} y={ty} textAnchor="middle" dominantBaseline="central" fontSize={showNakshatraNames ? 8 : 9.5} fontWeight={600} fill="var(--text-3)" style={{ fontFamily: "var(--font-sans)", fontVariantNumeric: "tabular-nums" }}>
              {showNakshatraNames ? n.sa.slice(0, 4) : n.index + 1}
            </text>
          </g>
        );
      })}
      {lagnaLongitude !== null ? (
        <g>
          <line x1={CX - NAK_IN} y1={CX} x2={CX + NAK_IN} y2={CX} stroke="var(--violet)" strokeWidth={1.2} strokeDasharray="3 6" strokeLinecap="round" opacity={0.8} />
          <path d={`M ${CX - RIM - 6} ${CX} l -9 -6 v 12 z`} fill="var(--violet)" />
          <text x={CX - RIM - 18} y={CX} transform={`rotate(-90 ${CX - RIM - 18} ${CX})`} textAnchor="middle" fontSize={11} fontWeight={700} letterSpacing="0.14em" fill="var(--violet)" style={{ fontFamily: "var(--font-sans)" }}>
            {locale === "hi" ? "लग्न" : "LAGNA"}
          </text>
        </g>
      ) : null}
      {placed.map((p, i) => {
        const [mx, my] = pt(p.longitude!, NAK_IN);
        const [cx, cy] = pt(p.longitude!, p.r);
        const [lx, ly] = pt(p.longitude!, p.r + 22);
        const active = highlight === p.id;
        const size = active ? 46 : 38;
        const label = `${planetName(p.id, locale)}, ${signName(p.sign, locale)} ${dms(p.longitude! % 30)}${p.retrograde && p.id !== "rahu" && p.id !== "ketu" ? ", retrograde" : ""}`;
        return (
          <motion.g
            key={p.id}
            initial={animate && !reduce ? { opacity: 0, scale: 0.6 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", duration: 0.8, bounce: 0.3, delay: animate ? 0.35 + i * 0.07 : 0 }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
            role={onPlanet ? "button" : undefined}
            tabIndex={onPlanet ? 0 : undefined}
            aria-label={label}
            onClick={onPlanet ? () => onPlanet(p.id) : undefined}
            onKeyDown={onKey(onPlanet ? () => onPlanet(p.id) : undefined)}
            className={onPlanet ? "cursor-pointer outline-none" : undefined}
          >
            <title>{label}</title>
            <circle cx={mx} cy={my} r={2.6} fill={active ? "var(--now)" : "var(--text-2)"} />
            <line x1={mx} y1={my} x2={lx} y2={ly} stroke={active ? "var(--now)" : "var(--chart-line)"} strokeWidth={1} />
            {active ? <circle cx={cx} cy={cy} r={size / 2 + 6} fill="none" stroke="var(--now)" strokeWidth={2} /> : null}
            <image href={`/planets/${p.id}.png`} x={cx - size / 2} y={cy - size / 2} width={size} height={size} />
            <text x={cx} y={cy + size / 2 + 12} textAnchor="middle" fontSize={locale === "hi" ? 12.5 : 10.5} fontWeight={700} letterSpacing={locale === "hi" ? 0 : "0.05em"} fill="var(--text)" style={{ fontFamily: "var(--font-sans)" }} pointerEvents="none">
              {planetShort(p.id, locale).toUpperCase()}
              {p.retrograde && p.id !== "rahu" && p.id !== "ketu" ? (
                <tspan fill="var(--now)" fontSize={9} dx={2}>
                  R
                </tspan>
              ) : null}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Guna gauge                                                          */
/* ------------------------------------------------------------------ */

export function GunaGauge({ score, locale, label }: { score: number; locale: Locale; label: string }) {
  const reduce = useReducedMotion();
  const W = 320;
  const cx = W / 2;
  const cy = 176;
  const r = 140;
  const len = Math.PI * r;
  const v = score / 36;
  return (
    <svg viewBox={`0 0 ${W} 200`} className="w-full max-w-[380px]" role="img" aria-label={`${label}: ${score} / 36`}>
      <defs>
        <linearGradient id="gauge-grad" x1="0" x2="1">
          <stop offset="0%" stopColor="var(--rose)" />
          <stop offset="50%" stopColor="var(--violet)" />
          <stop offset="100%" stopColor="var(--sky)" />
        </linearGradient>
      </defs>
      <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="var(--card-3)" strokeWidth={18} strokeLinecap="round" />
      <motion.path
        d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
        fill="none"
        stroke="url(#gauge-grad)"
        strokeWidth={18}
        strokeLinecap="round"
        strokeDasharray={len}
        initial={{ strokeDashoffset: reduce ? len * (1 - v) : len }}
        animate={{ strokeDashoffset: len * (1 - v) }}
        transition={{ duration: reduce ? 0 : 1.6, ease: [0.23, 1, 0.32, 1] }}
      />
      {[0, 18, 36].map((t) => {
        const a = Math.PI - (t / 36) * Math.PI;
        return (
          <text key={t} x={r2(cx + (r - 34) * Math.cos(a))} y={r2(cy - (r - 34) * Math.sin(a) + 4)} textAnchor="middle" fontSize={11} fontWeight={600} fill="var(--text-3)" style={{ fontFamily: "var(--font-sans)" }}>
            {t}
          </text>
        );
      })}
      <text x={cx} y={cy - 30} textAnchor="middle" fontSize={64} fontWeight={600} letterSpacing="-0.04em" fill="var(--text)" style={{ fontFamily: "var(--font-sans)", fontVariantNumeric: "tabular-nums" }}>
        {score.toLocaleString(locale === "hi" ? "hi-IN" : "en-IN", { maximumFractionDigits: 1 })}
      </text>
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize={13} fontWeight={600} fill="var(--text-2)" style={{ fontFamily: "var(--font-sans)" }}>
        {locale === "hi" ? "36 में से" : "out of 36"}
      </text>
    </svg>
  );
}
