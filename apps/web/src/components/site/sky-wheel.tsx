import { type PlanetId, SIGNS } from "@naksha/engine";

type Lang = "en" | "hi";
const ZODIAC = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"];
const r2 = (n: number) => Math.round(n * 100) / 100;

/**
 * The sky now as a wheel: the 12 signs around the rim (Mesha at the top, then
 * clockwise) and each planet at its sidereal longitude. Planets close together
 * step inward so none hide another.
 */
export function SkyWheel({ planets, lang = "en" }: { planets: Array<{ id: PlanetId; longitude: number; sign: number; retrograde: boolean }>; lang?: Lang }) {
  const C = 200;
  const R1 = 192;
  const R0 = 146;
  const at = (deg: number, r: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return { x: r2(C + r * Math.cos(a)), y: r2(C + r * Math.sin(a)) };
  };
  // Planets within 14° of each other step inward (three rings), then fan out slightly.
  const sorted = [...planets].sort((a, b) => a.longitude - b.longitude);
  const placed: Array<(typeof sorted)[number] & { ring: number; r: number; deg: number }> = [];
  for (const p of sorted) {
    const near = placed.filter((q) => Math.min(Math.abs(p.longitude - q.longitude), 360 - Math.abs(p.longitude - q.longitude)) < 14);
    let ring = 0;
    while (near.some((q) => q.ring === ring)) ring++;
    placed.push({ ...p, ring, r: 116 - (ring % 3) * 27, deg: p.longitude + (ring >= 3 ? 7 : 0) });
  }
  return (
    <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-[440px]" role="img" aria-label={lang === "hi" ? "अभी ग्रहों की स्थिति, राशि चक्र पर" : "Where the planets are now, on the zodiac wheel"}>
      <defs>
        <radialGradient id="wheel-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--violet)" stopOpacity="0.16" />
          <stop offset="70%" stopColor="var(--violet)" stopOpacity="0.04" />
          <stop offset="100%" stopColor="var(--violet)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={C} cy={C} r={R1} fill="url(#wheel-bg)" stroke="var(--line-2)" />
      <circle cx={C} cy={C} r={R0} fill="none" stroke="var(--line-2)" />
      <circle cx={C} cy={C} r={40} fill="var(--fill)" stroke="var(--line)" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = at(i * 30, R1);
        const b = at(i * 30, 40);
        const mid = at(i * 30 + 15, (R0 + R1) / 2);
        return (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--line)" />
            <image href={`/icons/zodiac/${ZODIAC[i]}.png`} x={mid.x - 15} y={mid.y - 15} width={30} height={30} />
          </g>
        );
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const p = at(i * 30 + 15, R0 - 12);
        return (
          <text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" className="text-[9px] font-semibold" style={{ fill: "var(--text-3)" }}>
            {lang === "hi" ? SIGNS[i]!.hi : SIGNS[i]!.sa}
          </text>
        );
      })}
      {placed.map((p) => {
        const pos = at(p.deg, p.r);
        const tick = at(p.longitude, R0);
        return (
          <g key={p.id}>
            <line x1={tick.x} y1={tick.y} x2={pos.x} y2={pos.y} stroke="var(--line-2)" strokeDasharray="2 3" />
            <circle cx={tick.x} cy={tick.y} r="2.5" fill="var(--text-2)" />
            <image href={`/planets/${p.id}.png`} x={pos.x - 15} y={pos.y - 15} width={30} height={30} />
            {p.retrograde && p.id !== "rahu" && p.id !== "ketu" ? (
              <text x={pos.x + 14} y={pos.y - 11} className="text-[10px] font-bold" style={{ fill: "var(--violet)" }}>
                R
              </text>
            ) : null}
          </g>
        );
      })}
      <text x={C} y={C - 6} textAnchor="middle" className="text-[11px] font-semibold" style={{ fill: "var(--text-2)" }}>
        {lang === "hi" ? "अभी" : "Now"}
      </text>
      <text x={C} y={C + 10} textAnchor="middle" className="text-[9px]" style={{ fill: "var(--text-3)" }}>
        {lang === "hi" ? "निरयण" : "sidereal"}
      </text>
    </svg>
  );
}
