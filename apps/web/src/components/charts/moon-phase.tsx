/**
 * Moon phase disc drawn from a phase fraction (0 = new, 0.5 = full).
 * Lit side follows the northern-hemisphere view: right while waxing, left while waning.
 * Gradients come from <MoonDefs/>, rendered once per page.
 */

const r2 = (n: number) => Math.round(n * 100) / 100;

export function phaseFromTithi(index: number) {
  return (index + 0.5) / 30;
}

export function illumination(f: number) {
  return (1 - Math.cos(2 * Math.PI * f)) / 2;
}

export function MoonDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <radialGradient id="moon-lit" cx="38%" cy="34%" r="75%">
          <stop offset="0" stopColor="#fffdf7" />
          <stop offset="0.55" stopColor="#ece6d6" />
          <stop offset="1" stopColor="#c9c1ac" />
        </radialGradient>
        <radialGradient id="moon-dark" cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="var(--moon-dark-1)" />
          <stop offset="1" stopColor="var(--moon-dark-2)" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function MoonPhase({ f, size = 28, glow = false, className }: { f: number; size?: number; glow?: boolean; className?: string }) {
  const r = 50;
  const c = Math.cos(2 * Math.PI * f);
  const waxing = f < 0.5;
  const rx = r2(Math.abs(c) * r);
  const outer = waxing ? 1 : 0;
  const inner = waxing ? (c > 0 ? 0 : 1) : c > 0 ? 1 : 0;
  const lit = illumination(f);
  const d = `M 50 0 A 50 50 0 0 ${outer} 50 100 A ${rx} 50 0 0 ${inner} 50 0 Z`;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden
      style={glow && lit > 0.85 ? { filter: "drop-shadow(0 0 8px rgb(255 244 214 / 0.55))" } : undefined}
    >
      <circle cx="50" cy="50" r="50" fill="url(#moon-dark)" />
      {lit > 0.01 ? <path d={d} fill="url(#moon-lit)" /> : null}
      <circle cx="50" cy="50" r="49.25" fill="none" stroke="var(--moon-rim)" strokeWidth="1.5" />
    </svg>
  );
}
