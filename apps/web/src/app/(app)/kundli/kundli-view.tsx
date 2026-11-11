"use client";

import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChartView,
  DashasPanel,
  DoshasPanel,
  HousesPanel,
  NakshatrasPanel,
  OverviewPanel,
  PlanetsPanel,
  type SheetState,
  Sheets,
  TransitsPanel,
  VargasPanel,
  YogasPanel,
} from "@/components/kundli/panels";
import { AshtakavargaPanel, JaiminiPanel, VarshaphalPanel, YoginiPanel } from "@/components/kundli/depth-panels";
import { Avatar, ModeToggle, ProfileSwitcher } from "@/components/shell/app-shell";
import { NoProfile, PageSkeleton } from "@/components/shell/page-states";
import { Aurora, cx, IconButton, Segmented, Tag } from "@/components/ui/primitives";
import { useChart } from "@/lib/chart-hooks";
import { formatBirthDate, formatBirthTime, signName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { useActiveProfile, useAppState } from "@/lib/store";
import { useNow } from "@/lib/use-now";

const TABS = ["overview", "chart", "planets", "houses", "nakshatras", "dashas", "strength", "yogas", "doshas", "jaimini", "vargas", "annual", "transits"] as const;
type Tab = (typeof TABS)[number];

export function KundliView() {
  const { t, locale } = useT();
  const ready = useAppState((s) => s.ready);
  const settings = useAppState((s) => s.settings);
  const profile = useActiveProfile();
  const { chart, error } = useChart(profile, settings);
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const tab = (TABS as readonly string[]).includes(params.get("tab") ?? "") ? (params.get("tab") as Tab) : "overview";
  const [sheet, setSheet] = useState<SheetState>(null);
  const [dashaSystem, setDashaSystem] = useState<"vimshottari" | "yogini">("vimshottari");
  const [tabList, setTabList] = useState<HTMLDivElement | null>(null);
  const [edges, setEdges] = useState({ left: false, right: false });

  // Keep the selected tab in view: there are more tabs than fit, even on a laptop.
  useEffect(() => {
    if (!tabList) return;
    const sel = tabList.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!sel) return;
    const l = tabList.getBoundingClientRect();
    const r = sel.getBoundingClientRect();
    if (r.left < l.left + 8 || r.right > l.right - 8) tabList.scrollTo({ left: tabList.scrollLeft + (r.left - l.left) - (l.width - r.width) / 2, behavior: "smooth" });
  }, [tab, tabList]);

  // Show the arrow buttons only when tabs are hidden on that side.
  useEffect(() => {
    if (!tabList) return;
    const update = () => setEdges({ left: tabList.scrollLeft > 4, right: tabList.scrollLeft + tabList.clientWidth < tabList.scrollWidth - 4 });
    const ro = new ResizeObserver(update);
    ro.observe(tabList);
    tabList.addEventListener("scroll", update, { passive: true });
    return () => {
      ro.disconnect();
      tabList.removeEventListener("scroll", update);
    };
  }, [tabList]);
  const now = useNow();

  if (!ready) return <PageSkeleton />;
  if (!profile) return <NoProfile />;
  if (error || !chart) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16">
        <h1 className="text-title-1">{profile.name}</h1>
        <p role="alert" className="mt-4 text-rose">
          {error}
        </p>
      </div>
    );
  }

  const setTab = (next: Tab) => router.replace(`${pathname}?tab=${next}`, { scroll: false });
  const b = profile.birth;

  return (
    <div className="relative">
      <Aurora tone="violet" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <header className="flex items-start justify-between gap-4 pt-[max(16px,env(safe-area-inset-top))]">
          <div className="flex min-w-0 items-center gap-3.5">
            <Avatar profile={profile} size={56} />
            <div className="min-w-0">
              <h1 className="truncate text-title-1">{profile.name}</h1>
              <p className="mt-0.5 truncate text-body-sm text-ink-2 tnum">
                {formatBirthDate(b.date, locale)}
                {b.time ? `, ${formatBirthTime(b.time, locale)}` : ""}
                {b.placeName ? `, ${b.placeName.split(",")[0]}` : ""}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <IconButton label={t("kundli.downloadReport")} onClick={() => window.print()} className="no-print hidden bg-card-2 sm:grid">
              <Download className="size-[18px]" strokeWidth={2} />
            </IconButton>
            <ProfileSwitcher />
          </div>
        </header>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {b.timeAccuracy === "exact" ? <Tag tone="mint">{t("kundli.timeExact")}</Tag> : b.timeAccuracy === "approximate" ? <Tag tone="sun">{t("kundli.timeApprox")}</Tag> : <Tag tone="now">{t("kundli.timeUnknown")}</Tag>}
          {chart.quality.lagnaSignStable === false ? <Tag tone="now">{t("kundli.lagnaUncertain", { signs: chart.quality.lagnaSignsPossible.map((s) => signName(s, locale)).join(" / ") })}</Tag> : null}
          <span className="ms-auto">
            <ModeToggle />
          </span>
        </div>

        <div className="no-print sticky top-0 z-20 -mx-5 mt-5 px-5 py-2 sm:-mx-8 sm:px-8">
          {edges.left ? (
            <button type="button" aria-label={locale === "hi" ? "पिछले टैब" : "Earlier tabs"} onClick={() => tabList?.scrollBy({ left: -tabList.clientWidth * 0.6, behavior: "smooth" })} className="glass-strong absolute start-3 top-1/2 z-10 hidden size-9 -translate-y-1/2 place-items-center rounded-full sm:start-6 sm:grid">
              <ChevronLeft className="size-4" strokeWidth={2.4} />
            </button>
          ) : null}
          {edges.right ? (
            <button type="button" aria-label={locale === "hi" ? "और टैब" : "More tabs"} onClick={() => tabList?.scrollBy({ left: tabList.clientWidth * 0.6, behavior: "smooth" })} className="glass-strong absolute end-3 top-1/2 z-10 hidden size-9 -translate-y-1/2 place-items-center rounded-full sm:end-6 sm:grid">
              <ChevronRight className="size-4" strokeWidth={2.4} />
            </button>
          ) : null}
          <div ref={setTabList} className="glass no-scrollbar flex gap-1 overflow-x-auto scroll-smooth rounded-full p-1.5" role="tablist" aria-label={t("kundli.title")}>
            {TABS.map((id) => (
              <button
                key={id}
                role="tab"
                id={`tab-${id}`}
                aria-selected={tab === id}
                aria-controls={`panel-${id}`}
                onClick={() => setTab(id)}
                className={cx("relative isolate h-10 shrink-0 rounded-full px-4 text-body-sm font-semibold whitespace-nowrap transition-colors duration-150", tab === id ? "text-on-primary" : "text-ink-2 hover:text-ink")}
              >
                {tab === id ? <motion.span layoutId="kundli-tab" className="absolute inset-0 -z-10 rounded-full bg-primary" transition={{ type: "spring", duration: 0.4, bounce: 0.18 }} /> : null}
                {t(`kundli.tabs.${id}`)}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={tab}
            role="tabpanel"
            id={`panel-${tab}`}
            aria-labelledby={`tab-${tab}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
            transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
            className="mt-4"
          >
            {tab === "overview" ? <OverviewPanel chart={chart} open={setSheet} now={now} /> : null}
            {tab === "chart" ? (
              <div className="mx-auto max-w-2xl">
                <ChartView chart={chart} open={setSheet} />
              </div>
            ) : null}
            {tab === "planets" ? <PlanetsPanel chart={chart} open={setSheet} /> : null}
            {tab === "houses" ? <HousesPanel chart={chart} open={setSheet} /> : null}
            {tab === "nakshatras" ? <NakshatrasPanel chart={chart} open={setSheet} /> : null}
            {tab === "dashas" ? (
              <div className="flex flex-col gap-4">
                <Segmented
                  label={locale === "hi" ? "दशा पद्धति" : "Dasha system"}
                  value={dashaSystem}
                  onChange={setDashaSystem}
                  options={[
                    { value: "vimshottari", label: locale === "hi" ? "विंशोत्तरी" : "Vimshottari" },
                    { value: "yogini", label: locale === "hi" ? "योगिनी" : "Yogini" },
                  ]}
                />
                {dashaSystem === "vimshottari" ? <DashasPanel chart={chart} now={now} /> : <YoginiPanel chart={chart} now={now} />}
              </div>
            ) : null}
            {tab === "strength" ? <AshtakavargaPanel chart={chart} now={now} /> : null}
            {tab === "jaimini" ? <JaiminiPanel chart={chart} /> : null}
            {tab === "annual" ? <VarshaphalPanel chart={chart} now={now} /> : null}
            {tab === "yogas" ? <YogasPanel chart={chart} /> : null}
            {tab === "doshas" ? <DoshasPanel chart={chart} now={now} /> : null}
            {tab === "vargas" ? <VargasPanel chart={chart} open={setSheet} /> : null}
            {tab === "transits" ? <TransitsPanel chart={chart} now={now} open={setSheet} /> : null}
          </motion.section>
        </AnimatePresence>
        <Sheets chart={chart} sheet={sheet} close={() => setSheet(null)} />
      </div>
    </div>
  );
}
