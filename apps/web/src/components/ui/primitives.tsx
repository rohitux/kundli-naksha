"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { type ComponentProps, type ReactNode, forwardRef, useId, useState } from "react";

export const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

type Variant = "primary" | "secondary" | "ghost" | "danger" | "glass";
type Size = "sm" | "md" | "lg";

const variantClass: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:opacity-90 shadow-[0_8px_24px_-10px_rgb(0_0_0/0.45)]",
  secondary: "bg-card-2 text-ink hover:bg-card-3",
  ghost: "text-ink hover:bg-hover",
  danger: "bg-rose/12 text-rose hover:bg-rose/18",
  glass: "glass text-ink",
};
const sizeClass: Record<Size, string> = {
  sm: "h-9 px-4 text-body-sm gap-1.5",
  md: "h-12 px-6 text-body gap-2",
  lg: "h-14 px-7 text-body-lg gap-2.5",
};

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; size?: Size; loading?: boolean };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", loading, className, children, disabled, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        "pressable inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap select-none",
        "disabled:cursor-not-allowed disabled:opacity-40",
        variantClass[variant],
        sizeClass[size],
        className,
      )}
      {...rest}
    >
      {loading ? <Spinner /> : null}
      {children}
    </button>
  );
});

export function ButtonLink({ href, variant = "primary", size = "md", className, children, ...rest }: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return (
    <Link
      href={href}
      className={cx("pressable inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap", variantClass[variant], sizeClass[size], className)}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function IconButton({ label, children, className, ...rest }: ComponentProps<"button"> & { label: string }) {
  return (
    <button aria-label={label} className={cx("pressable grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-hover", className)} {...rest}>
      {children}
    </button>
  );
}

export function Spinner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cx("size-4 animate-spin motion-reduce:animate-none", className)} aria-hidden>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Segmented pill with a sliding thumb                                 */
/* ------------------------------------------------------------------ */

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
  size = "md",
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: Array<{ value: T; label: ReactNode }>;
  label: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const id = useId();
  return (
    <div role="radiogroup" aria-label={label} className={cx("relative inline-flex rounded-full bg-card-2 p-1", className)}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cx(
              "relative isolate rounded-full font-semibold whitespace-nowrap transition-colors duration-150",
              size === "sm" ? "h-8 px-3 text-caption" : "h-10 px-4 text-body-sm",
              active ? "text-on-primary" : "text-ink-2 hover:text-ink",
            )}
          >
            {active ? <motion.span layoutId={`seg-${id}`} className="absolute inset-0 -z-10 rounded-full bg-primary" transition={{ type: "spring", duration: 0.4, bounce: 0.15 }} /> : null}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Form                                                                */
/* ------------------------------------------------------------------ */

export function Field({ label, hint, error, children, htmlFor }: { label: ReactNode; hint?: ReactNode; error?: string | null; children: ReactNode; htmlFor?: string; optional?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="ps-1 text-body-sm font-semibold text-ink-2">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="ps-1 text-caption font-medium text-rose">
          {error}
        </p>
      ) : hint ? (
        <p className="ps-1 text-caption text-ink-3">{hint}</p>
      ) : null}
    </div>
  );
}

export const inputClass =
  "h-14 w-full rounded-[18px] border border-transparent bg-card-2 px-4 text-base font-medium text-ink placeholder:text-ink-3 placeholder:font-normal " +
  "transition-[border-color,background-color,box-shadow] duration-150 hover:bg-card-3 focus:border-focus/60 focus:bg-card focus:outline-none focus:ring-4 focus:ring-focus/15 aria-[invalid=true]:border-rose/70";

export const Input = forwardRef<HTMLInputElement, ComponentProps<"input">>(function Input({ className, ...rest }, ref) {
  return <input ref={ref} className={cx(inputClass, className)} {...rest} />;
});

export function Select({ className, children, ...rest }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cx(inputClass, "appearance-none pe-11", className)} {...rest}>
        {children}
      </select>
      <svg viewBox="0 0 20 20" className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-ink-3" aria-hidden>
        <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function Checkbox({ label, checked, onChange, id }: { label: ReactNode; checked: boolean; onChange: (v: boolean) => void; id?: string }) {
  const autoId = useId();
  const cid = id ?? autoId;
  return (
    <label htmlFor={cid} className="flex cursor-pointer items-start gap-3 text-body-sm text-ink">
      <span className="relative mt-0.5 grid size-6 shrink-0 place-items-center">
        <input id={cid} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer absolute inset-0 cursor-pointer opacity-0" />
        <span className="size-6 rounded-[8px] border-2 border-line-2 transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-4 peer-focus-visible:ring-focus/25" />
        <svg viewBox="0 0 16 16" className="pointer-events-none absolute size-3.5 text-on-primary opacity-0 transition-opacity peer-checked:opacity-100" aria-hidden>
          <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>{label}</span>
    </label>
  );
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cx("relative h-8 w-[52px] shrink-0 rounded-full transition-colors duration-200", checked ? "bg-mint" : "bg-card-3")}
    >
      <motion.span layout transition={{ type: "spring", duration: 0.35, bounce: 0.25 }} className={cx("absolute top-1 size-6 rounded-full bg-white shadow-md", checked ? "end-1" : "start-1")} />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Disclosure, chips, skeletons                                        */
/* ------------------------------------------------------------------ */

export function Disclosure({ summary, children, className, defaultOpen }: { summary: ReactNode; children: ReactNode; className?: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const id = useId();
  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="pressable inline-flex h-8 items-center gap-1.5 rounded-full bg-card-2 px-3 text-caption font-semibold text-ink-2 hover:text-ink"
      >
        {summary}
        <svg viewBox="0 0 16 16" className={cx("size-3 transition-transform duration-200", open && "rotate-180")} aria-hidden>
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <motion.div
        id={id}
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
        className="overflow-hidden"
        hidden={!open ? undefined : false}
      >
        <div className="pt-2.5 text-body-sm text-ink-2">{children}</div>
      </motion.div>
    </div>
  );
}

export function Tag({ children, tone = "neutral", className }: { children: ReactNode; tone?: "neutral" | "now" | "sun" | "sky" | "mint" | "rose" | "violet"; className?: string }) {
  const tones = {
    neutral: "bg-card-2 text-ink-2",
    now: "bg-now/14 text-now",
    sun: "bg-sun/16 text-[color-mix(in_oklab,var(--sun)_75%,var(--text))]",
    sky: "bg-sky/14 text-sky",
    mint: "bg-mint/14 text-mint",
    rose: "bg-rose/14 text-rose",
    violet: "bg-violet/14 text-violet",
  };
  return <span className={cx("inline-flex h-7 items-center gap-1 rounded-full px-3 text-caption font-semibold whitespace-nowrap", tones[tone], className)}>{children}</span>;
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cx("skeleton", className)} aria-hidden />;
}

export function SectionHeading({ children, action, id, className, eyebrow }: { children: ReactNode; action?: ReactNode; id?: string; className?: string; eyebrow?: ReactNode }) {
  return (
    <div className={cx("mb-4 flex items-end justify-between gap-4", className)}>
      <div>
        {eyebrow ? <p className="mb-1 text-caption font-semibold text-ink-3">{eyebrow}</p> : null}
        <h2 id={id} className="text-title-2 text-ink">
          {children}
        </h2>
      </div>
      {action}
    </div>
  );
}

export function EmptyState({ title, body, actions, art }: { title: string; body: string; actions?: ReactNode; art?: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-6 py-16 text-center">
      {art}
      <h2 className="mt-6 text-title-1">{title}</h2>
      <p className="mt-3 text-body text-ink-2">{body}</p>
      {actions ? <div className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Glass icons (generated artwork, light and dark variants)           */
/* ------------------------------------------------------------------ */

export type GlassIconName =
  | "today"
  | "kundli"
  | "ask"
  | "match"
  | "learn"
  | "panchang"
  | "upload"
  | "profile"
  | "settings"
  | "bell"
  | "dasha"
  | "nakshatra"
  | "transit"
  | "insight"
  | "yoga"
  | "shield";

export function GlassIcon({ name, size = 48, className, alt = "" }: { name: GlassIconName; size?: number; className?: string; alt?: string }) {
  return (
    <span className={cx("relative inline-block shrink-0", className)} style={{ width: size, height: size }} aria-hidden={alt ? undefined : true}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/icons/ui/${name}-light.png`} alt={alt} width={size} height={size} className="only-light size-full object-contain" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/icons/ui/${name}-dark.png`} alt={alt} width={size} height={size} className="only-dark size-full object-contain" draggable={false} />
    </span>
  );
}

export function ZodiacIcon({ sign, size = 48, className }: { sign: number; size?: number; className?: string }) {
  const names = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/icons/zodiac/${names[sign]}.png`} alt="" width={size} height={size} className={cx("shrink-0 object-contain", className)} style={{ width: size, height: size }} draggable={false} aria-hidden />
  );
}

/* ------------------------------------------------------------------ */
/* Ambient aurora behind a screen                                       */
/* ------------------------------------------------------------------ */

const AURORA: Record<string, [string, string, string]> = {
  dawn: ["var(--coral)", "var(--sun)", "var(--rose)"],
  violet: ["var(--violet)", "var(--blue)", "var(--rose)"],
  ocean: ["var(--blue)", "var(--sky)", "var(--violet)"],
  rose: ["var(--rose)", "var(--violet)", "var(--coral)"],
  teal: ["var(--teal)", "var(--sky)", "var(--mint)"],
  gold: ["var(--sun)", "var(--coral)", "var(--violet)"],
};

export function Aurora({ tone = "violet", className }: { tone?: keyof typeof AURORA; className?: string }) {
  const [a, b, c] = AURORA[tone]!;
  return (
    <div className={cx("aurora", className)} aria-hidden>
      <span style={{ background: a, width: "60%", height: "70%", left: "-10%", top: "-25%", opacity: 0.55 }} />
      <span style={{ background: b, width: "55%", height: "60%", right: "-12%", top: "-20%", opacity: 0.45 }} />
      <span style={{ background: c, width: "40%", height: "45%", left: "30%", top: "10%", opacity: 0.3 }} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Progress ring (daily summary)                                        */
/* ------------------------------------------------------------------ */

export function Ring({
  value,
  size = 96,
  stroke = 9,
  color,
  track = "var(--card-3)",
  children,
  label,
  delay = 0,
  fluid = false,
}: {
  value: number; // 0–1
  size?: number;
  stroke?: number;
  color: string;
  track?: string;
  children?: ReactNode;
  label: string;
  delay?: number;
  /** Shrink with the container, up to `size`. */
  fluid?: boolean;
}) {
  const reduce = useReducedMotion();
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0.02, Math.min(1, value));
  return (
    <div className="relative grid place-items-center" style={fluid ? { width: "100%", maxWidth: size, aspectRatio: "1" } : { width: size, height: size }} role="img" aria-label={label}>
      <svg width={fluid ? undefined : size} height={fluid ? undefined : size} viewBox={`0 0 ${size} ${size}`} className={fluid ? "size-full -rotate-90 overflow-visible" : "-rotate-90 overflow-visible"}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: reduce ? c * (1 - v) : c }}
          animate={{ strokeDashoffset: c * (1 - v) }}
          transition={{ duration: reduce ? 0 : 1.4, delay: reduce ? 0 : delay, ease: [0.23, 1, 0.32, 1] }}
          style={{ filter: `drop-shadow(0 0 8px color-mix(in oklab, ${color} 55%, transparent))` }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Entrance helpers                                                     */
/* ------------------------------------------------------------------ */

export function Rise({ children, delay = 0, className, as = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "section" | "li" | "article" }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y: 16, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ type: "spring", duration: 0.7, bounce: 0.12, delay }}>
      {children}
    </M>
  );
}
