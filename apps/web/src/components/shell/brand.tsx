import type { SVGProps } from "react";

/** The mark: an orbit around a Kundli diamond, drawn as one continuous form. */
export function LogoMark({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden {...rest}>
      <defs>
        <linearGradient id="lm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffc94a" />
          <stop offset="55%" stopColor="#ff6b98" />
          <stop offset="100%" stopColor="#9b8cff" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="9" fill="url(#lm)" />
      <path d="M16 8.2 23.8 16 16 23.8 8.2 16Z" fill="none" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
      <ellipse cx="16" cy="16" rx="11" ry="4.2" fill="none" stroke="white" strokeOpacity="0.75" strokeWidth="1.2" transform="rotate(-24 16 16)" />
      <circle cx="16" cy="16" r="1.9" fill="white" />
    </svg>
  );
}

export function Wordmark({ className, locale = "en", textClassName = "text-[1.3rem]" }: { className?: string; locale?: string; textClassName?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark className="size-8 shrink-0" />
      <span className={`${textClassName} leading-none font-semibold tracking-[-0.03em] whitespace-nowrap`}>{locale === "hi" ? "कुंडली नक्शा" : "kundli naksha"}</span>
    </span>
  );
}

export function KundliIcon({ className, strokeWidth = 1.75 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round">
      <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" />
      <path d="M3.5 3.5l17 17M20.5 3.5l-17 17M12 3.5l8.5 8.5L12 20.5 3.5 12z" />
    </svg>
  );
}
