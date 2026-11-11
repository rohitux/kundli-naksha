"use client";

import { Check, ChevronRight, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n";
import { store, useActiveProfile, useAppState } from "@/lib/store";
import type { Locale, Profile } from "@/lib/types";
import { cx, GlassIcon, type GlassIconName, Segmented } from "../ui/primitives";
import { Sheet } from "../ui/sheet";
import { ThemeToggle } from "../site/site-nav";
import { LogoMark } from "./brand";

const NAV: Array<{ href: string; key: "nav.today" | "nav.kundli" | "nav.ask" | "nav.match" | "nav.learn"; icon: GlassIconName }> = [
  { href: "/today", key: "nav.today", icon: "today" },
  { href: "/kundli", key: "nav.kundli", icon: "kundli" },
  { href: "/ask", key: "nav.ask", icon: "ask" },
  { href: "/match", key: "nav.match", icon: "match" },
  { href: "/learn", key: "nav.learn", icon: "learn" },
];

const MORE: Array<{ href: string; key: "nav.calendar" | "nav.festivals" | "nav.muhurta" | "nav.names" | "nav.upload" | "nav.profiles" | "nav.settings"; icon: GlassIconName }> = [
  { href: "/calendar", key: "nav.calendar", icon: "panchang" },
  { href: "/festivals", key: "nav.festivals", icon: "bell" },
  { href: "/muhurta", key: "nav.muhurta", icon: "dasha" },
  { href: "/names", key: "nav.names", icon: "nakshatra" },
  { href: "/upload", key: "nav.upload", icon: "upload" },
  { href: "/profiles", key: "nav.profiles", icon: "profile" },
  { href: "/settings", key: "nav.settings", icon: "settings" },
];

/** Phone tab bar: four primary destinations, everything else lives under More. */
const PHONE_NAV = NAV.filter((n) => n.href !== "/learn");
const PHONE_MORE: Array<{ href: string; label: (t: (k: string) => string) => string; icon: GlassIconName }> = [
  { href: "/learn", label: (t) => t("nav.learn"), icon: "learn" },
  { href: "/calendar", label: (t) => t("nav.calendar"), icon: "panchang" },
  { href: "/festivals", label: (t) => t("nav.festivals"), icon: "bell" },
  { href: "/muhurta", label: (t) => t("nav.muhurta"), icon: "dasha" },
  { href: "/names", label: (t) => t("nav.names"), icon: "nakshatra" },
  { href: "/upload", label: (t) => t("nav.upload"), icon: "upload" },
  { href: "/profiles", label: (t) => t("nav.profiles"), icon: "profile" },
  { href: "/settings", label: (t) => t("nav.settings"), icon: "settings" },
  { href: "/about", label: (t) => t("settings.about"), icon: "shield" },
];

/** Desktop rail: the main five stay visible; everything else opens from a labelled More menu so the rail always fits. */
const RAIL_MORE = PHONE_MORE.filter((m) => m.href !== "/learn");
const RAIL_GROUPS: Array<{ title: (t: (k: string) => string, hi: boolean) => string; hrefs: string[] }> = [
  { title: (_t, hi) => (hi ? "दैनिक" : "Daily"), hrefs: ["/calendar", "/festivals", "/muhurta", "/names"] },
  { title: (_t, hi) => (hi ? "आपका डेटा" : "Your data"), hrefs: ["/upload", "/profiles", "/settings", "/about"] },
];

const AVATAR_TINTS = ["from-[#ff8a5b] to-[#ff5c8a]", "from-[#6b97ff] to-[#9b8cff]", "from-[#3ad9bf] to-[#5cc8ff]", "from-[#ffc94a] to-[#ff8a5b]", "from-[#9b8cff] to-[#ff6b98]"];

export function Avatar({ profile, size = 40 }: { profile: Pick<Profile, "name"> & { id?: string }; size?: number }) {
  const initials = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
  const seed = (profile.id ?? profile.name).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return (
    <span
      className={cx("grid shrink-0 place-items-center rounded-full bg-gradient-to-br font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]", AVATAR_TINTS[seed % AVATAR_TINTS.length])}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden
    >
      {initials || "·"}
    </span>
  );
}

export function ProfileSwitcher({ align = "end" }: { align?: "start" | "end" }) {
  const { t } = useT();
  const active = useActiveProfile();
  const profiles = useAppState((s) => s.profiles);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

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

  if (!active) return null;
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-haspopup="menu" aria-expanded={open} aria-label={`${t("nav.switchProfile")}: ${active.name}`} onClick={() => setOpen((o) => !o)} className="pressable rounded-full">
        <Avatar profile={active} size={42} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            initial={{ opacity: 0, scale: 0.92, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4, transition: { duration: 0.12 } }}
            transition={{ type: "spring", duration: 0.32, bounce: 0.18 }}
            style={{ transformOrigin: align === "end" ? "top right" : "top left" }}
            className={cx("glass-strong absolute z-50 mt-2 max-h-[min(70dvh,560px)] w-72 overflow-y-auto overscroll-contain rounded-[22px] p-2", align === "end" ? "end-0" : "start-0")}
          >
            <p className="px-3 pt-2 pb-1.5 text-caption font-semibold text-ink-3">{t("nav.switchProfile")}</p>
            {profiles.map((p) => (
              <button
                key={p.id}
                role="menuitemradio"
                aria-checked={p.id === active.id}
                onClick={() => {
                  store.update({ activeProfileId: p.id });
                  setOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-[14px] px-2.5 py-2 text-start hover:bg-hover"
              >
                <Avatar profile={p} size={34} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-body-sm font-semibold">{p.name}</span>
                  <span className="block text-caption text-ink-3">{t(`relation.${p.relation}`)}</span>
                </span>
                {p.id === active.id ? <Check className="size-4 text-mint" strokeWidth={2.5} aria-hidden /> : null}
              </button>
            ))}
            <button
              role="menuitem"
              onClick={() => {
                setOpen(false);
                router.push("/profiles?new=1");
              }}
              className="mt-1 flex w-full items-center gap-3 rounded-[14px] px-2.5 py-2 text-start text-body-sm font-semibold hover:bg-hover"
            >
              <span className="grid size-[34px] place-items-center rounded-full bg-card-2">
                <Plus className="size-4" strokeWidth={2.25} aria-hidden />
              </span>
              {t("nav.addProfile")}
            </button>
            <div className="mx-2 my-1.5 h-px bg-line" />
            {MORE.map(({ href, key, icon }) => (
              <Link key={href} href={href} role="menuitem" onClick={() => setOpen(false)} className="flex w-full items-center gap-3 rounded-[14px] px-2.5 py-2 text-start text-body-sm font-semibold hover:bg-hover">
                <span className="grid size-[34px] place-items-center">
                  <GlassIcon name={icon} size={28} />
                </span>
                {key === "nav.profiles" ? t("nav.manageProfiles") : t(key)}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function ModeToggle({ size = "sm" }: { size?: "sm" | "md" }) {
  const { t } = useT();
  const mode = useAppState((s) => s.settings.mode);
  return (
    <Segmented
      label={t("common.explanationLevel")}
      value={mode}
      size={size}
      onChange={(m) => store.setSettings({ mode: m })}
      options={[
        { value: "simple", label: t("common.simple") },
        { value: "advanced", label: t("common.advanced") },
      ]}
    />
  );
}

/** One tap between English and Hindi, from the main navigation. */
export function AppLangToggle({ className }: { className?: string }) {
  const { locale } = useT();
  const hi = locale === "hi";
  return (
    <button
      type="button"
      onClick={() => store.setSettings({ locale: hi ? "en" : "hi" })}
      aria-label={hi ? "Switch to English" : "हिन्दी में बदलें"}
      title={hi ? "Switch to English" : "हिन्दी में बदलें"}
      className={cx("pressable grid size-10 shrink-0 place-items-center rounded-full bg-fill-2 text-body-sm font-semibold text-ink transition-colors hover:bg-hover", className)}
    >
      <span lang={hi ? "en" : "hi"}>{hi ? "EN" : "हिं"}</span>
    </button>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { t, locale } = useT();
  const [moreOpen, setMoreOpen] = useState(false);
  const [railMoreOpen, setRailMoreOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const moreActive = PHONE_MORE.some((m) => isActive(m.href));
  const railMoreActive = RAIL_MORE.some((m) => isActive(m.href));

  return (
    <div className="relative min-h-dvh overflow-x-clip">
      {/* Desktop: floating glass rail */}
      <aside className="glass no-print no-scrollbar fixed inset-y-4 start-4 z-30 hidden w-[84px] flex-col items-center overflow-y-auto rounded-[30px] py-5 lg:flex">
        <Link href="/today" aria-label="Kundli Naksha home" className="pressable grid size-12 place-items-center rounded-2xl">
          <LogoMark className="size-9 text-ink" />
        </Link>
        <nav className="mt-6 flex flex-col items-center gap-1.5" aria-label="Main">
          {NAV.map(({ href, key, icon }) => {
            const active = isActive(href);
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined} className="group relative flex w-[68px] flex-col items-center gap-1 rounded-[20px] py-2">
                {active ? <motion.span layoutId="rail-active" className="absolute inset-0 rounded-[20px] bg-card-3/80" transition={{ type: "spring", duration: 0.45, bounce: 0.2 }} /> : null}
                <span className={cx("relative transition-[transform,filter,opacity] duration-200", active ? "scale-100" : "scale-90 opacity-75 grayscale-[40%] group-hover:scale-95 group-hover:opacity-100 group-hover:grayscale-0")}>
                  <GlassIcon name={icon} size={34} />
                </span>
                <span className={cx("relative text-micro font-semibold", active ? "text-ink" : "text-ink-3")}>{t(key)}</span>
                {href === "/kundli" ? <span className="pro-chip absolute -end-0.5 top-0.5 origin-top-right scale-[0.72]">PRO</span> : null}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col items-center gap-2 pt-3">
          <ThemeToggle lang={locale === "hi" ? "hi" : "en"} />
          <AppLangToggle />
          <RailMoreButton open={railMoreOpen} active={railMoreActive} onToggle={() => setRailMoreOpen((o) => !o)} />
        </div>
      </aside>

      <RailMorePanel open={railMoreOpen} onClose={() => setRailMoreOpen(false)} isActive={isActive} />

      <main id="main" className="relative min-w-0 pb-[calc(110px+env(safe-area-inset-bottom))] lg:ps-[108px] lg:pb-10">
        {children}
      </main>

      {/* Phone: floating glass tab bar */}
      <nav aria-label="Main" className="no-print fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(14px,env(safe-area-inset-bottom))] lg:hidden">
        <div className="glass-strong flex w-full max-w-[420px] items-center justify-between rounded-[30px] p-1.5">
          {PHONE_NAV.map(({ href, key, icon }) => {
            const active = isActive(href);
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined} className="relative flex h-[60px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[24px]">
                {active ? <motion.span layoutId="tab-active" className="absolute inset-0 rounded-[24px] bg-card-3/90" transition={{ type: "spring", duration: 0.45, bounce: 0.22 }} /> : null}
                <motion.span className="relative" animate={{ scale: active ? 1 : 0.86, y: active ? -1 : 0 }} transition={{ type: "spring", duration: 0.4, bounce: 0.35 }}>
                  <span className={cx("block transition-[filter,opacity] duration-200", !active && "opacity-70 grayscale-[50%]")}>
                    <GlassIcon name={icon} size={30} />
                  </span>
                </motion.span>
                <span className={cx("relative text-[10.5px] font-semibold", active ? "text-ink" : "text-ink-3")}>{t(key)}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={moreOpen}
            aria-current={moreActive ? "page" : undefined}
            className="relative flex h-[60px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[24px]"
          >
            {moreActive ? <motion.span layoutId="tab-active" className="absolute inset-0 rounded-[24px] bg-card-3/90" transition={{ type: "spring", duration: 0.45, bounce: 0.22 }} /> : null}
            <motion.span className="relative" animate={{ scale: moreActive ? 1 : 0.86, y: moreActive ? -1 : 0 }} transition={{ type: "spring", duration: 0.4, bounce: 0.35 }}>
              <span className={cx("grid size-[30px] grid-cols-2 place-items-center gap-0 transition-[filter,opacity] duration-200", !moreActive && "opacity-70 grayscale-[50%]")} aria-hidden>
                <GlassIcon name="learn" size={15} />
                <GlassIcon name="panchang" size={15} />
                <GlassIcon name="profile" size={15} />
                <GlassIcon name="settings" size={15} />
              </span>
            </motion.span>
            <span className={cx("relative text-[10.5px] font-semibold", moreActive ? "text-ink" : "text-ink-3")}>{t("nav.more")}</span>
          </button>
        </div>
      </nav>
      <MoreSheet open={moreOpen} onOpenChange={setMoreOpen} isActive={isActive} />
    </div>
  );
}

function RailMoreButton({ open, active, onToggle }: { open: boolean; active: boolean; onToggle: () => void }) {
  const { t } = useT();
  return (
    <button
      type="button"
      data-rail-more
      onClick={onToggle}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-current={active ? "page" : undefined}
      className="group relative flex w-[68px] flex-col items-center gap-1 rounded-[20px] py-2"
    >
      {active || open ? <span className="absolute inset-0 rounded-[20px] bg-card-3/80" aria-hidden /> : null}
      <span className={cx("relative grid size-[34px] grid-cols-2 place-items-center transition-[transform,filter,opacity] duration-200", active || open ? "scale-100" : "scale-90 opacity-75 grayscale-[40%] group-hover:scale-95 group-hover:opacity-100 group-hover:grayscale-0")} aria-hidden>
        <GlassIcon name="panchang" size={17} />
        <GlassIcon name="bell" size={17} />
        <GlassIcon name="profile" size={17} />
        <GlassIcon name="settings" size={17} />
      </span>
      <span className={cx("relative text-micro font-semibold", active || open ? "text-ink" : "text-ink-3")}>{t("nav.more")}</span>
    </button>
  );
}

/** Desktop More menu, beside the rail, with a label for every destination. */
function RailMorePanel({ open, onClose, isActive }: { open: boolean; onClose: () => void; isActive: (href: string) => boolean }) {
  const { t, locale } = useT();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const target = e.target as Element;
      if (!ref.current?.contains(target) && !target.closest("[data-rail-more]")) onClose();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  const tt = t as (k: string) => string;
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={ref}
          role="menu"
          aria-label={t("nav.more")}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -6, transition: { duration: 0.12 } }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="glass-strong no-print fixed bottom-4 start-[112px] z-40 hidden max-h-[calc(100dvh-32px)] w-[264px] overflow-y-auto overscroll-contain rounded-[24px] p-2 lg:block"
        >
          {RAIL_GROUPS.map((g, gi) => (
            <div key={gi} className={cx(gi > 0 && "mt-1 border-t border-line pt-1")}>
              <p className="px-3 pt-2 pb-1 text-caption font-semibold text-ink-3">{g.title(tt, locale === "hi")}</p>
              {g.hrefs.map((href) => {
                const item = RAIL_MORE.find((m) => m.href === href);
                if (!item) return null;
                const on = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    role="menuitem"
                    aria-current={on ? "page" : undefined}
                    onClick={onClose}
                    className={cx("flex w-full items-center gap-3 rounded-[14px] px-2.5 py-2 text-start text-body-sm font-semibold transition-colors", on ? "bg-card-3 text-ink" : "text-ink-2 hover:bg-hover hover:text-ink")}
                  >
                    <GlassIcon name={item.icon} size={30} />
                    <span className="flex-1">{item.label(tt)}</span>
                    {on ? <Check className="size-4 text-violet" strokeWidth={2.5} aria-hidden /> : null}
                  </Link>
                );
              })}
            </div>
          ))}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** Phone "More" sheet: the active person, every other destination, and quick settings. */
function MoreSheet({ open, onOpenChange, isActive }: { open: boolean; onOpenChange: (o: boolean) => void; isActive: (href: string) => boolean }) {
  const { t, locale } = useT();
  const active = useActiveProfile();
  const profiles = useAppState((s) => s.profiles);
  const theme = useAppState((s) => s.settings.theme);
  const close = () => onOpenChange(false);
  return (
    <Sheet open={open} onOpenChange={onOpenChange} title={t("nav.more")}>
      {active ? (
        <div className="rounded-[24px] bg-fill p-3">
          <Link href="/profiles" onClick={close} className="pressable flex items-center gap-3 rounded-[18px] p-1">
            <Avatar profile={active} size={48} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-body font-semibold">{active.name}</span>
              <span className="block text-caption text-ink-3">{t("nav.manageProfiles")}</span>
            </span>
            <ChevronRight className="size-5 text-ink-3" strokeWidth={2} aria-hidden />
          </Link>
          {profiles.length ? (
            <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto px-1 pt-1" role="radiogroup" aria-label={t("nav.switchProfile")}>
              {profiles.map((p) => {
                const on = p.id === active.id;
                return (
                  <button
                    key={p.id}
                    role="radio"
                    aria-checked={on}
                    onClick={() => store.update({ activeProfileId: p.id })}
                    className={cx("pressable flex shrink-0 items-center gap-2 rounded-full py-1 ps-1 pe-3 text-caption font-semibold transition-colors", on ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2")}
                  >
                    <Avatar profile={p} size={26} />
                    {p.name.split(" ")[0]}
                  </button>
                );
              })}
              <Link href="/profiles?new=1" onClick={close} aria-label={t("nav.addProfile")} className="pressable grid size-[34px] shrink-0 place-items-center rounded-full bg-fill-2 text-ink-2">
                <Plus className="size-4" strokeWidth={2.4} />
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}

      <nav aria-label={t("nav.more")} className="mt-3 grid grid-cols-3 gap-2">
        {PHONE_MORE.map(({ href, label, icon }, i) => {
          const on = isActive(href);
          return (
            <motion.div key={href} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, type: "spring", duration: 0.45, bounce: 0.2 }}>
              <Link
                href={href}
                onClick={close}
                aria-current={on ? "page" : undefined}
                className={cx("pressable flex h-full min-h-[104px] flex-col items-center justify-center gap-2 rounded-[22px] px-2 py-3 text-center", on ? "bg-fill-2 shadow-[inset_0_0_0_1.5px_var(--violet)]" : "bg-fill hover:bg-fill-2")}
              >
                <GlassIcon name={icon} size={42} />
                <span className="text-caption leading-tight font-semibold">{label(t as (k: string) => string)}</span>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      <div className="mt-4">
        <p className="px-1 text-caption font-semibold text-ink-3">{t("nav.quickSettings")}</p>
        <div className="mt-2 flex flex-col gap-2 rounded-[22px] bg-fill p-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-body-sm font-semibold">{t("settings.theme")}</span>
            <Segmented
              size="sm"
              label={t("settings.theme")}
              value={theme}
              onChange={(v) => store.setSettings({ theme: v })}
              options={[
                { value: "system", label: locale === "hi" ? "ऑटो" : "Auto" },
                { value: "light", label: t("settings.light") },
                { value: "dark", label: t("settings.dark") },
              ]}
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-body-sm font-semibold">{t("settings.language")}</span>
            <Segmented
              size="sm"
              label={t("settings.language")}
              value={locale as Locale}
              onChange={(v) => store.setSettings({ locale: v })}
              options={[
                { value: "en" as Locale, label: "English" },
                { value: "hi" as Locale, label: "हिन्दी" },
              ]}
            />
          </div>
        </div>
      </div>
    </Sheet>
  );
}

/** Screen header: greeting or title, actions, and the profile avatar. */
export function ScreenHeader({ title, subtitle, actions }: { title?: ReactNode; subtitle?: ReactNode; actions?: ReactNode }) {
  const { locale } = useT();
  return (
    <header className="flex items-start justify-between gap-4 pt-[max(16px,env(safe-area-inset-top))]">
      <div className="min-w-0">
        {subtitle ? <p className="text-body-sm font-medium text-ink-2">{subtitle}</p> : null}
        {title ? <h1 className="mt-1 text-title-1 sm:text-display">{title}</h1> : null}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {actions}
        <span className="flex items-center gap-2 lg:hidden">
          <ThemeToggle lang={locale === "hi" ? "hi" : "en"} />
          <AppLangToggle />
        </span>
        <ProfileSwitcher />
      </div>
    </header>
  );
}
