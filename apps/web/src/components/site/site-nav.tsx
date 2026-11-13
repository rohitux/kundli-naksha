"use client";

import { ChevronDown, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Wordmark } from "@/components/shell/brand";
import { cx, GlassIcon } from "@/components/ui/primitives";
import { store } from "@/lib/store";
import { hiHref, isWorld, type SiteTool, toneOf, TOOLS } from "@/lib/site/tools-data";
import { REPORTS } from "@/lib/reports/catalog";
import { WorldIcon } from "@/components/world/world-icon";
import { ToolGlyph } from "./tool-glyph";

type Lang = "en" | "hi";
type ThemeSetting = "system" | "light" | "dark";

/* ------------------------------------------------------------------ */
/* Theme                                                               */
/* ------------------------------------------------------------------ */

function subscribeTheme(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const readTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/** The theme the page is showing now ("light" or "dark"); null while rendering on the server. */
export function useResolvedTheme(): "light" | "dark" | null {
  return useSyncExternalStore(subscribeTheme, readTheme, () => null);
}

/** Apply a theme at once and save it for the app too (same setting the app's Settings uses). */
export function applyTheme(setting: ThemeSetting) {
  const root = document.documentElement;
  const dark = setting === "dark" || (setting === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  root.classList.add("theme-switching");
  root.dataset.theme = dark ? "dark" : "light";
  void root.offsetHeight;
  requestAnimationFrame(() => root.classList.remove("theme-switching"));
  try {
    localStorage.setItem("naksha-theme", setting);
  } catch {}
  void store.saveSettings({ theme: setting });
}

/** Sun that turns into a crescent Moon. */
export function ThemeToggle({ lang = "en", className }: { lang?: Lang; className?: string }) {
  const theme = useResolvedTheme();
  const dark = theme === "dark";
  const mask = useId().replace(/:/g, "");
  const label = lang === "hi" ? (dark ? "लाइट मोड" : "डार्क मोड") : dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      type="button"
      onClick={() => applyTheme(dark ? "light" : "dark")}
      aria-label={label}
      title={label}
      data-dark={dark || undefined}
      className={cx("theme-toggle pressable grid size-10 shrink-0 place-items-center rounded-full bg-fill-2 text-ink transition-colors hover:bg-hover", className)}
    >
      <svg viewBox="0 0 24 24" className="size-[22px]" aria-hidden>
        <mask id={mask}>
          <rect width="24" height="24" fill="white" />
          <circle className="tt-cut" cx="25" cy="2" r="7" fill="black" />
        </mask>
        <circle className="tt-core" cx="12" cy="12" r="5.2" fill="currentColor" mask={`url(#${mask})`} />
        <g className="tt-rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            const r = (n: number) => Math.round(n * 100) / 100;
            return <line key={i} x1={r(12 + 8 * Math.cos(a))} y1={r(12 + 8 * Math.sin(a))} x2={r(12 + 10 * Math.cos(a))} y2={r(12 + 10 * Math.sin(a))} />;
          })}
        </g>
      </svg>
    </button>
  );
}

function ThemeChoice({ lang }: { lang: Lang }) {
  const [setting, setSetting] = useState<ThemeSetting>(() => {
    try {
      const v = localStorage.getItem("naksha-theme");
      return v === "light" || v === "dark" ? v : "system";
    } catch {
      return "system";
    }
  });
  const opts: Array<[ThemeSetting, string]> = lang === "hi" ? [["light", "लाइट"], ["dark", "डार्क"], ["system", "ऑटो"]] : [["light", "Light"], ["dark", "Dark"], ["system", "Auto"]];
  return (
    <div role="radiogroup" aria-label={lang === "hi" ? "थीम" : "Theme"} className="grid grid-cols-3 gap-1 rounded-full bg-fill-2 p-1">
      {opts.map(([v, l]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={setting === v}
          onClick={() => {
            setSetting(v);
            applyTheme(v);
          }}
          className={cx("h-9 rounded-full text-body-sm font-semibold transition-colors", setting === v ? "bg-card text-ink shadow-[0_2px_10px_-4px_rgb(0_0_0/0.35)]" : "text-ink-2 hover:text-ink")}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Language                                                            */
/* ------------------------------------------------------------------ */

const HI_PAGES = ["/panchang", "/rashifal", "/rashifal-2027", "/rahu-kaal/", "/choghadiya/", "/festivals/", "/ekadashi/", "/gochar", "/free-kundli", "/kundli-matching", "/moon-sign-calculator", "/nakshatra-calculator", "/ascendant-calculator", "/mangal-dosha-calculator", "/kaal-sarp-dosh-calculator", "/sade-sati-calculator", "/dasha-calculator", "/numerology-calculator", "/rashi-by-name", "/muhurat", "/baby-names", "/rashi/", "/nakshatra/", "/grahas/", "/kundli-pro"];

/** The Hindi page for an English path; null when that page has no Hindi version yet. */
export function hindiPathFor(path: string): string | null {
  if (path === "/") return "/hi";
  if (path === "/tools") return "/hi";
  // Only the report samples are in Hindi so far, not the store landings.
  if (/^\/reports\/[^/]+\/sample$/.test(path)) return `/hi${path}`;
  return HI_PAGES.some((p) => path === p || path.startsWith(p.endsWith("/") ? p : `${p}/`)) ? `/hi${path}` : null;
}
const englishPathFor = (path: string) => (path === "/hi" ? "/" : path.replace(/^\/hi(?=\/)/, ""));
export const langOfPath = (path: string): Lang => (path === "/hi" || path.startsWith("/hi/") ? "hi" : "en");

function rememberLocale(l: Lang) {
  try {
    localStorage.setItem("naksha-locale", l);
  } catch {}
  void store.saveSettings({ locale: l });
}

export function LangSwitch({ className, altHref }: { className?: string; altHref?: string }) {
  const pathname = usePathname() || "/";
  const lang = langOfPath(pathname);
  const en = lang === "en" ? pathname : (altHref ?? englishPathFor(pathname));
  const hi = lang === "hi" ? pathname : (altHref ?? hindiPathFor(pathname));
  return (
    <div role="group" aria-label={lang === "hi" ? "भाषा" : "Language"} className={cx("relative h-10 shrink-0 grid-cols-2 rounded-full bg-fill-2 p-1 text-body-sm font-semibold", className ?? "grid")}>
      <span aria-hidden className="absolute inset-y-1 start-1 w-[calc(50%-4px)] rounded-full bg-card shadow-[0_2px_10px_-4px_rgb(0_0_0/0.35)] transition-transform duration-300 ease-out" style={{ transform: lang === "hi" ? "translateX(100%)" : "translateX(0)" }} />
      <Link href={en} hrefLang="en" aria-current={lang === "en" ? "true" : undefined} onClick={() => rememberLocale("en")} className={cx("relative grid min-w-10 place-items-center rounded-full px-2.5 transition-colors", lang === "en" ? "text-ink" : "text-ink-3 hover:text-ink")}>
        EN
      </Link>
      {hi ? (
        <Link href={hi} hrefLang="hi" lang="hi" aria-current={lang === "hi" ? "true" : undefined} onClick={() => rememberLocale("hi")} className={cx("relative grid min-w-10 place-items-center rounded-full px-2.5 transition-colors", lang === "hi" ? "text-ink" : "text-ink-3 hover:text-ink")}>
          हिं
        </Link>
      ) : (
        <NoHindi className="relative grid min-w-10 place-items-center rounded-full px-2.5 text-ink-3 transition-colors hover:text-ink">हिं</NoHindi>
      )}
    </div>
  );
}

/** Pages without a Hindi version yet: say so, and offer the Hindi pages that exist. */
function NoHindi({ className, children }: { className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  const links: Array<[string, string]> = [
    ["/hi", "हिन्दी मुखपृष्ठ और सभी टूल"],
    ["/hi/free-kundli", "मुफ़्त कुंडली"],
    ["/hi/kundli-matching", "कुंडली मिलान"],
    ["/hi/panchang", "आज का पंचांग"],
    ["/hi/rashifal", "आज का राशिफल"],
    ["/hi/festivals/2026", "त्योहार 2026"],
  ];
  return (
    <span ref={ref} className="relative grid">
      <button type="button" lang="hi" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen((o) => !o)} className={className}>
        {children}
      </button>
      {open ? (
        <span role="dialog" aria-label="हिन्दी" lang="hi" className="menu-in absolute end-0 top-[calc(100%+12px)] z-50 w-72 rounded-[22px] border border-line-2 bg-card p-4 text-start shadow-[0_24px_60px_-20px_rgb(0_0_0/0.5)]">
          <span className="block text-body font-semibold text-ink">यह पेज अभी हिन्दी में नहीं है</span>
          <span className="mt-1 block text-caption font-normal text-ink-2">This page is in English for now. These are ready in Hindi:</span>
          <span className="mt-3 flex flex-col gap-1">
            {links.map(([href, label]) => (
              <Link key={href} href={href} onClick={() => rememberLocale("hi")} className="rounded-[12px] px-2.5 py-2 text-body-sm font-semibold text-ink hover:bg-hover">
                {label} →
              </Link>
            ))}
          </span>
        </span>
      ) : null}
    </span>
  );
}

/** Phones: one round button that flips to the other language. */
function LangQuick({ altHref }: { altHref?: string }) {
  const pathname = usePathname() || "/";
  const lang = langOfPath(pathname);
  const to: Lang = lang === "hi" ? "en" : "hi";
  const target = altHref ?? (to === "hi" ? hindiPathFor(pathname) : englishPathFor(pathname));
  if (!target) return <NoHindi className="pressable grid size-10 shrink-0 place-items-center rounded-full bg-fill-2 text-body-sm font-semibold text-ink sm:hidden">हिं</NoHindi>;
  return (
    <Link
      href={target}
      hrefLang={to}
      lang={to}
      onClick={() => rememberLocale(to)}
      aria-label={to === "hi" ? "हिन्दी में देखें" : "View in English"}
      className="pressable grid size-10 shrink-0 place-items-center rounded-full bg-fill-2 text-body-sm font-semibold text-ink sm:hidden"
    >
      {to === "hi" ? "हिं" : "EN"}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

const LINKS: Array<{ href: string; en: string; hi: string; wide?: boolean }> = [
  { href: "/free-kundli", en: "Free Kundli", hi: "मुफ़्त कुंडली", wide: true },
  { href: "/kundli-matching", en: "Kundli Milan", hi: "कुंडली मिलान", wide: true },
  { href: "/panchang", en: "Panchang", hi: "पंचांग" },
  { href: "/rashifal", en: "Rashifal", hi: "राशिफल" },
  { href: "/reports", en: "Reports", hi: "रिपोर्ट" },
  { href: "/blog", en: "Learn", hi: "सीखें" },
];

const GROUPS: Array<{ id: SiteTool["group"]; en: string; hi: string }> = [
  { id: "daily", en: "Daily & dates", hi: "पंचांग और तिथियाँ" },
  { id: "kundli", en: "Your Kundli", hi: "आपकी कुंडली" },
  { id: "dosha", en: "Doshas & Saturn", hi: "दोष और शनि" },
  { id: "names", en: "Names & numbers", hi: "नाम और अंक" },
];

const t = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);
const href = (lang: Lang, h: string) => (lang === "hi" ? hiHref(h) : h);

function ProLink({ lang, className, onClick }: { lang: Lang; className?: string; onClick?: () => void }) {
  return (
    <Link href={lang === "hi" ? "/hi/kundli-pro" : "/kundli-pro"} onClick={onClick} className={cx("pro-pill pressable relative h-10 shrink-0 items-center gap-1.5 rounded-full ps-3 pe-3.5 text-body-sm font-semibold text-ink", className ?? "inline-flex")}>
      <Sparkles className="size-4 text-sun" strokeWidth={2.2} aria-hidden />
      {t(lang, "Kundli Pro", "कुंडली प्रो")}
    </Link>
  );
}

function ToolsMenu({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const hover = (v: boolean) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(v), v ? 60 : 160);
  };
  return (
    <div ref={ref} onPointerEnter={(e) => e.pointerType === "mouse" && hover(true)} onPointerLeave={(e) => e.pointerType === "mouse" && hover(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={cx("inline-flex h-10 items-center gap-1 rounded-full px-3.5 text-body-sm font-semibold transition-colors", open ? "bg-hover text-ink" : "text-ink-2 hover:bg-hover hover:text-ink")}
      >
        {t(lang, "Free tools", "मुफ़्त टूल")}
        <ChevronDown className={cx("size-4 transition-transform duration-200", open && "rotate-180")} aria-hidden />
      </button>
      <div
        className={cx(
          "mega-menu absolute inset-x-0 top-full z-50 mt-3 rounded-[28px] border border-line-2 bg-card p-5 shadow-[0_30px_70px_-24px_rgb(0_0_0/0.45)] transition-[opacity,transform] duration-200",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <div className="grid grid-cols-[repeat(4,minmax(0,1fr))_200px] gap-3">
          {GROUPS.map((g) => (
            <div key={g.id}>
              <p className="px-2 pb-2 text-micro font-semibold tracking-wide text-ink-3 uppercase">{t(lang, g.en, g.hi)}</p>
              <ul className="flex flex-col gap-0.5">
                {TOOLS.filter((x) => x.group === g.id).map((x) => (
                  <li key={x.href}>
                    <Link href={href(lang, x.href)} onClick={() => setOpen(false)} style={{ ["--tone" as string]: toneOf(x.icon) }} className="mega-item flex items-center gap-2.5 rounded-[14px] px-2 py-1.5 text-body-sm leading-tight font-semibold text-ink-2 hover:text-ink">
                      <GlassIcon name={x.icon} size={26} className="shrink-0" />
                      <span className="min-w-0">{lang === "hi" ? x.hi : x.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href={lang === "hi" ? "/hi/kundli-pro#demo" : "/kundli-pro#demo"} onClick={() => setOpen(false)} className="pro-card relative flex flex-col justify-between overflow-hidden rounded-[22px] p-4 text-ink">
            <span>
              <span className="pro-chip">PRO</span>
              <span className="mt-3 block text-title-3">{t(lang, "Kundli Pro", "कुंडली प्रो")}</span>
              <span className="mt-1 block text-caption text-ink-2">{t(lang, "Full dashboard, AI answers from your own chart, yearly and life timelines. ₹251, one-time.", "पूरी कुंडली का विश्लेषण, आपकी कुंडली से AI के जवाब, वर्षफल और दशाओं का क्रम। ₹251, एकमुश्त।")}</span>
            </span>
            <span className="mt-4 inline-flex items-center gap-1 text-body-sm font-semibold">
              {t(lang, "Try the live demo", "डेमो देखें")} <span aria-hidden>→</span>
            </span>
          </Link>
        </div>
        <div className="mt-4 border-t border-line pt-4">
          <p className="px-2 pb-2 text-micro font-semibold tracking-wide text-ink-3 uppercase">{t(lang, "Personal reports · one-time", "व्यक्तिगत रिपोर्ट")}</p>
          <ul className="grid grid-cols-5 gap-0.5">
            {REPORTS.map((x) => (
              <li key={x.slug}>
                <Link href={`/reports/${x.slug}`} onClick={() => setOpen(false)} style={{ ["--tone" as string]: x.tone }} className="mega-item flex items-center gap-2 rounded-[14px] px-2 py-1.5 text-body-sm leading-tight font-semibold text-ink-2 hover:text-ink">
                  <WorldIcon name={x.icon} size={24} className="shrink-0" />
                  <span className="min-w-0 truncate">
                    {x.short} <span className="text-caption text-ink-3">₹{x.price}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4 border-t border-line pt-4">
          <p className="px-2 pb-2 text-micro font-semibold tracking-wide text-ink-3 uppercase">{t(lang, "World astrology · tarot · numerology", "विश्व ज्योतिष · टैरो · अंक ज्योतिष")}</p>
          <ul className="grid grid-cols-5 gap-0.5">
            {TOOLS.filter(isWorld).map((x) => (
              <li key={x.href}>
                <Link href={x.href} onClick={() => setOpen(false)} style={{ ["--tone" as string]: toneOf(x.icon) }} className="mega-item flex items-center gap-2 rounded-[14px] px-2 py-1.5 text-body-sm leading-tight font-semibold text-ink-2 hover:text-ink">
                  <ToolGlyph t={x} size={24} className="shrink-0" />
                  <span className="min-w-0 truncate">{x.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-body-sm">
          <span className="text-ink-3">{t(lang, "40 free tools with full results. No sign-up needed.", "40 मुफ़्त टूल, पूरे परिणाम के साथ। रजिस्ट्रेशन की ज़रूरत नहीं।")}</span>
          <Link href="/tools" onClick={() => setOpen(false)} className="font-semibold text-ink hover:underline">
            {t(lang, "All free tools →", "सभी टूल →")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ lang, open, onClose, altHref }: { lang: Lang; open: boolean; onClose: () => void; altHref?: string }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div id="site-menu" className="fixed inset-x-0 top-[76px] bottom-0 z-40 overflow-y-auto px-3 pb-6 lg:hidden">
      <div className="menu-in glass-strong flex flex-col gap-5 rounded-[28px] p-4">
        <nav aria-label={t(lang, "Main", "मुख्य")} className="grid grid-cols-2 gap-2">
          {LINKS.map((l) => (
            <Link key={l.href} href={href(lang, l.href)} onClick={onClose} className="rounded-[18px] bg-fill px-4 py-3 text-body font-semibold hover:bg-fill-2">
              {t(lang, l.en, l.hi)}
            </Link>
          ))}
        </nav>
        <Link href={lang === "hi" ? "/hi/kundli-pro" : "/kundli-pro"} onClick={onClose} className="pro-card flex items-center gap-3 rounded-[22px] p-4">
          <GlassIcon name="kundli" size={44} />
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2 text-body font-semibold">
              {t(lang, "Kundli Pro", "कुंडली प्रो")} <span className="pro-chip">PRO</span>
            </span>
            <span className="block text-caption text-ink-2">{t(lang, "₹251 · full dashboard and AI answers from your chart", "₹251 · पूरी कुंडली का विश्लेषण और AI के जवाब")}</span>
          </span>
          <span aria-hidden>→</span>
        </Link>
        <div>
          <p className="px-1 pb-2 text-micro font-semibold tracking-wide text-ink-3 uppercase">{t(lang, "Free tools", "मुफ़्त टूल")}</p>
          <ul className="grid grid-cols-2 gap-1.5">
            {TOOLS.map((x) => (
              <li key={x.href}>
                <Link href={href(lang, x.href)} onClick={onClose} className="flex items-center gap-2 rounded-[14px] p-2 text-body-sm leading-tight font-semibold text-ink-2 hover:bg-fill hover:text-ink">
                  <ToolGlyph t={x} size={26} className="shrink-0" />
                  <span className="min-w-0">{lang === "hi" ? x.hi : x.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-body-sm font-semibold text-ink-2">{t(lang, "Language", "भाषा")}</span>
            <LangSwitch altHref={altHref} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-body-sm font-semibold text-ink-2">{t(lang, "Theme", "थीम")}</span>
            <ThemeChoice lang={lang} />
          </div>
        </div>
        <Link href="/free-kundli" onClick={onClose} className="pressable inline-flex h-12 items-center justify-center rounded-full bg-primary text-body font-semibold text-on-primary">
          {t(lang, "Make my free Kundli", "मेरी मुफ़्त कुंडली बनाएँ")}
        </Link>
      </div>
    </div>
  );
}

/**
 * Public-site navigation: sticky glass bar with the main intents, a Tools mega-menu,
 * Kundli Pro, language and theme, and the app. Phones get a full menu.
 */
export function SiteNav({ altHref }: { altHref?: string }) {
  const pathname = usePathname() || "/";
  const lang = langOfPath(pathname);
  const [open, setOpen] = useState(false);
  const [path, setPath] = useState(pathname);
  if (path !== pathname) {
    setPath(pathname);
    setOpen(false);
  }
  const active = (h: string) => pathname === h || pathname.startsWith(`${h}/`) || pathname === `/hi${h}` || pathname.startsWith(`/hi${h}/`);
  return (
    <div className="site-nav sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="glass relative mx-auto flex h-16 max-w-6xl items-center gap-1.5 rounded-full ps-3.5 pe-2 sm:gap-2 sm:ps-5">
        <Link href={lang === "hi" ? "/hi" : "/"} aria-label={t(lang, "Kundli Naksha home", "कुंडली नक्शा होम")} className="me-auto shrink-0">
          <Wordmark locale={lang} textClassName="text-[1.1rem] sm:text-[1.3rem]" />
        </Link>
        <nav aria-label={t(lang, "Main", "मुख्य")} className="hidden items-center gap-0.5 lg:flex">
          {LINKS.filter((l) => l.href !== "/free-kundli").map((l) => (
            <Link
              key={l.href}
              href={href(lang, l.href)}
              aria-current={active(l.href) ? "page" : undefined}
              className={cx("h-10 items-center rounded-full px-3.5 text-body-sm font-semibold transition-colors", l.wide ? "hidden xl:inline-flex" : "inline-flex", active(l.href) ? "bg-hover text-ink" : "text-ink-2 hover:bg-hover hover:text-ink")}
            >
              {t(lang, l.en, l.hi)}
            </Link>
          ))}
          <ToolsMenu lang={lang} />
        </nav>
        <ProLink lang={lang} className="ms-1 hidden md:inline-flex" />
        <LangSwitch altHref={altHref} className="hidden sm:grid" />
        <LangQuick altHref={altHref} />
        <ThemeToggle lang={lang} />
        <Link href="/free-kundli" className="pressable hidden h-11 items-center rounded-full bg-primary px-5 text-body-sm font-semibold text-on-primary lg:inline-flex">
          {t(lang, "Free Kundli", "मुफ़्त कुंडली")}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? t(lang, "Close menu", "मेन्यू बंद करें") : t(lang, "Open menu", "मेन्यू खोलें")}
          onClick={() => setOpen((o) => !o)}
          className="burger grid size-11 shrink-0 place-items-center rounded-full bg-fill-2 lg:hidden"
          data-open={open || undefined}
        >
          <span aria-hidden className="relative block h-3.5 w-5">
            <span className="burger-line absolute inset-x-0 top-0 h-0.5 rounded-full bg-ink" />
            <span className="burger-line absolute inset-x-0 top-1.5 h-0.5 rounded-full bg-ink" />
            <span className="burger-line absolute inset-x-0 top-3 h-0.5 rounded-full bg-ink" />
          </span>
        </button>
      </div>
      <MobileMenu lang={lang} open={open} onClose={() => setOpen(false)} altHref={altHref} />
    </div>
  );
}
