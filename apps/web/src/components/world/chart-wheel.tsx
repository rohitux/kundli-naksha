/**
 * Western chart wheel in SVG: zodiac ring coloured by element, house cusps,
 * planet glyphs spread so they never overlap, and aspect lines in the centre.
 * The Ascendant sits on the left, as on a printed chart.
 */
import type { Aspect, WesternPoint } from "@naksha/engine";
import { ASPECT_INFO, ELEMENT_INFO, WPLANETS, WSIGNS } from "@/lib/world/zodiac";

const T = "︎"; // text presentation, so glyphs don't turn into emoji
export const glyph = (s: string) => `${s}${T}`;

export function ChartWheel({ points, ascendant, cusps, aspects, size = 520, label = "Birth chart wheel" }: { points: WesternPoint[]; ascendant: number | null; cusps: number[] | null; aspects: Aspect[]; size?: number; label?: string }) {
  const c = 250;
  const rOuter = 240;
  const rSign = 204;
  const rHouse = 160;
  const rPlanet = 180;
  const rAspect = 118;
  const base = ascendant ?? 0;
  const ang = (lon: number) => ((180 - (lon - base)) * Math.PI) / 180;
  const xy = (lon: number, r: number) => [c + r * Math.cos(ang(lon)), c - r * Math.sin(ang(lon))] as const;
  const arc = (a: number, b: number, r1: number, r2: number) => {
    const [x1, y1] = xy(a, r2);
    const [x2, y2] = xy(b, r2);
    const [x3, y3] = xy(b, r1);
    const [x4, y4] = xy(a, r1);
    return `M${x1} ${y1} A${r2} ${r2} 0 0 0 ${x2} ${y2} L${x3} ${y3} A${r1} ${r1} 0 0 1 ${x4} ${y4} Z`;
  };
  // Spread planets that sit close together.
  const shown = points.filter((p) => p.id !== "lilith");
  const sorted = [...shown].sort((a, b) => a.longitude - b.longitude);
  const place = sorted.map((p) => p.longitude);
  for (let pass = 0; pass < 40; pass++) {
    let moved = false;
    for (let i = 0; i < place.length; i++) {
      const j = (i + 1) % place.length;
      const gap = ((place[j]! - place[i]! + 360) % 360) || 360;
      if (place.length > 1 && gap < 8) {
        place[i] = place[i]! - (8 - gap) / 2;
        place[j] = place[j]! + (8 - gap) / 2;
        moved = true;
      }
    }
    if (!moved) break;
  }
  const byId = new Map(shown.map((p) => [p.id, p]));
  return (
    <svg viewBox="0 0 500 500" width="100%" style={{ maxWidth: size }} role="img" aria-label={label} className="chart-wheel mx-auto block">
      <circle cx={c} cy={c} r={rOuter} fill="var(--card-2)" stroke="var(--line-2)" />
      {WSIGNS.map((s, i) => {
        const [gx, gy] = xy(i * 30 + 15, (rOuter + rSign) / 2);
        return (
          <g key={s.slug}>
            <path d={arc(i * 30, i * 30 + 30, rSign, rOuter)} fill={`color-mix(in oklab, ${ELEMENT_INFO[s.element].colour} 16%, transparent)`} stroke="var(--line-2)" strokeWidth="0.8" />
            <text x={gx} y={gy} textAnchor="middle" dominantBaseline="central" fontSize="17" fill={ELEMENT_INFO[s.element].colour} fontWeight="600">
              {glyph(s.glyph)}
            </text>
          </g>
        );
      })}
      <circle cx={c} cy={c} r={rSign} fill="var(--card)" stroke="var(--line-2)" />
      {cusps
        ? cusps.map((cu, i) => {
            const [x1, y1] = xy(cu, rAspect);
            const [x2, y2] = xy(cu, rSign);
            const next = cusps[(i + 1) % 12]!;
            const mid = cu + (((next - cu + 360) % 360) / 2);
            const [nx, ny] = xy(mid, rHouse - 22);
            const angle = i === 0 || i === 3 || i === 6 || i === 9;
            return (
              <g key={i}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={angle ? "var(--text-2)" : "var(--line-2)"} strokeWidth={angle ? 1.4 : 0.8} />
                <text x={nx} y={ny} textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--text-3)">
                  {i + 1}
                </text>
              </g>
            );
          })
        : null}
      <circle cx={c} cy={c} r={rAspect} fill="none" stroke="var(--line-2)" />
      {aspects
        .filter((a) => a.kind !== "conjunction" && byId.has(a.a) && byId.has(a.b))
        .map((a, i) => {
          const [x1, y1] = xy(byId.get(a.a)!.longitude, rAspect);
          const [x2, y2] = xy(byId.get(a.b)!.longitude, rAspect);
          return <line key={i} className="aspect-line" x1={x1} y1={y1} x2={x2} y2={y2} stroke={ASPECT_INFO[a.kind].tone} strokeWidth={a.orb < 2 ? 1.6 : 1} strokeOpacity={a.orb < 2 ? 0.9 : 0.55} style={{ animationDelay: `${300 + i * 40}ms` }} />;
        })}
      {sorted.map((p, i) => {
        const [x, y] = xy(place[i]!, rPlanet);
        const [tx, ty] = xy(p.longitude, rSign);
        const [ix, iy] = xy(p.longitude, rSign - 6);
        return (
          <g key={p.id} className="wheel-planet" style={{ animationDelay: `${i * 50}ms` }}>
            <line x1={tx} y1={ty} x2={ix} y2={iy} stroke={WPLANETS[p.id].tone} strokeWidth="1.6" />
            <circle cx={x} cy={y} r="12" fill="var(--card)" stroke={WPLANETS[p.id].tone} strokeWidth="1.2" />
            <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="13" fill={WPLANETS[p.id].tone} fontWeight="600">
              {glyph(WPLANETS[p.id].glyph)}
            </text>
            <title>{`${WPLANETS[p.id].name} ${Math.floor(p.degree)}° ${WSIGNS[p.sign]!.name}${p.retrograde ? " (retrograde)" : ""}`}</title>
          </g>
        );
      })}
      {ascendant !== null ? (
        <g>
          <text x={c - rAspect - 16} y={c - 7} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-2)">
            AC
          </text>
          <text x={c + rAspect + 16} y={c - 7} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-2)">
            DC
          </text>
        </g>
      ) : null}
    </svg>
  );
}
