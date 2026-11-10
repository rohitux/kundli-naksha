"use client";

import { Download } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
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
import { Avatar, ModeToggle, ProfileSwitcher } from "@/components/shell/app-shell";
import { NoProfile, PageSkeleton } from "@/components/shell/page-states";
import { Aurora, cx, IconButton, Tag } from "@/components/ui/primitives";
import { useChart } from "@/lib/chart-hooks";
import { formatBirthDate, formatBirthTime, signName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { useActiveProfile, useAppState } from "@/lib/store";
import { useNow } from "@/lib/use-now";

const TABS = ["overview", "chart", "planets", "houses", "nakshatras", "dashas", "yogas", "doshas", "vargas", "transits"] as const;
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
          <div className="glass no-scrollbar flex gap-1 overflow-x-auto rounded-full p-1.5" role="tablist" aria-label={t("kundli.title")}>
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
            {tab === "dashas" ? <DashasPanel chart={chart} now={now} /> : null}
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
