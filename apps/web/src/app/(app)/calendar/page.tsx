"use client";

import { computePanchang, dayDetails, festivalsBetween, type Panchang } from "@naksha/engine";
import { ChevronLeft, ChevronRight, MapPin, Moon, MoonStar, ShieldAlert, Sparkles, Sunrise, Sunset } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { type ReactNode, useMemo, useState } from "react";
import { illumination, MoonDefs, MoonPhase, phaseFromTithi } from "@/components/charts/moon-phase";
import { CalendarFrameCard, ChoghadiyaCard, FESTIVAL_COLOR, FestivalItem, HoraCard, WindowsCard } from "@/components/calendar/day-extra";
import { PageHeader, PageSkeleton } from "@/components/shell/page-states";
import { Aurora, cx, IconButton, Tag } from "@/components/ui/primitives";
import { formatTime, localDateString, nakshatraName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { useActiveProfile, useAppState } from "@/lib/store";
import { useNow } from "@/lib/use-now";

const pad = (n: number) => String(n).padStart(2, "0");
type Obs = Panchang["observances"][number];
const FILTERS: Array<"all" | Obs> = ["all", "ekadashi", "purnima", "amavasya", "pradosh", "chaturthi"];
const OBS_TONE: Record<Obs, "sun" | "violet" | "sky" | "rose" | "mint"> = { ekadashi: "sun", purnima: "violet", amavasya: "sky", pradosh: "rose", chaturthi: "mint" };
const OBS_COLOR: Record<Obs, string> = { ekadashi: "var(--sun)", purnima: "var(--violet)", amavasya: "var(--sky)", pradosh: "var(--rose)", chaturthi: "var(--mint)" };

export default function CalendarPage() {
  const { t, locale } = useT();
  const ready = useAppState((s) => s.ready);
  const settings = useAppState((s) => s.settings);
  const profile = useActiveProfile();
  const now = useNow();
  const place =
    settings.dailyPlace ??
    (profile
      ? { name: profile.birth.placeName?.split(",")[0] ?? "", latitude: profile.birth.latitude, longitude: profile.birth.longitude, timeZone: profile.birth.timeZone }
      : { name: "New Delhi", latitude: 28.6139, longitude: 77.209, timeZone: "Asia/Kolkata" });
  const today = now ? localDateString(now, place.timeZone) : null;
  const [offset, setOffset] = useState(0);
  const [dir, setDir] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | Obs>("all");
  const intl = locale === "hi" ? "hi-IN" : "en-IN";

  const month = useMemo(() => {
    if (!today) return null;
    const [y, m] = today.split("-").map(Number) as [number, number];
    const first = new Date(Date.UTC(y, m - 1 + offset, 1));
    const year = first.getUTCFullYear();
    const mon = first.getUTCMonth();
    const days = new Date(Date.UTC(year, mon + 1, 0)).getUTCDate();
    const list: Panchang[] = [];
    for (let d = 1; d <= days; d++) {
      list.push(computePanchang(`${year}-${pad(mon + 1)}-${pad(d)}`, place.latitude, place.longitude, place.timeZone, settings.ayanamsha));
    }
    return { year, mon, lead: first.getUTCDay(), list };
  }, [today, offset, place.latitude, place.longitude, place.timeZone, settings.ayanamsha]);

  const festivals = useMemo(
    () => (month ? festivalsBetween(month.list[0]!.date, month.list[month.list.length - 1]!.date, place.latitude, place.longitude, place.timeZone, settings.ayanamsha) : []),
    [month, place.latitude, place.longitude, place.timeZone, settings.ayanamsha],
  );
  const selDate = month ? (month.list.find((p) => p.date === picked) ?? month.list.find((p) => p.date === today) ?? month.list[0]!).date : null;
  const detail = useMemo(() => (selDate ? dayDetails(selDate, place.latitude, place.longitude, place.timeZone, settings.ayanamsha) : null), [selDate, place.latitude, place.longitude, place.timeZone, settings.ayanamsha]);

  if (!ready || !month || !detail) return <PageSkeleton />;

  const go = (d: number) => {
    setDir(d);
    setOffset((o) => o + d);
    setPicked(null);
  };
  const sel = month.list.find((p) => p.date === picked) ?? month.list.find((p) => p.date === today) ?? month.list[0]!;
  const monthLabel = new Intl.DateTimeFormat(intl, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(month.year, month.mon, 1)));
  const weekdays = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(intl, { weekday: "narrow", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 7 + i))));
  const obsLabel = (o: Obs) => t(`calendar.${o}`);
  const nowMs = sel.date === today && now ? now.getTime() : null;
  const majors = festivals.filter((e) => e.kind === "festival" || e.kind === "ekadashi");

  return (
    <div className="relative">
      <Aurora tone="violet" />
      <MoonDefs />
      <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <PageHeader
          title={t("calendar.title")}
          subtitle={
            <Link href="/settings#daily-place" className="pressable inline-flex items-center gap-1.5 rounded-full bg-card-2/80 py-1.5 ps-2.5 pe-3.5 text-body-sm font-semibold text-ink backdrop-blur hover:bg-card-3">
              <MapPin className="size-4 text-rose" strokeWidth={2.2} aria-hidden />
              {place.name}
              <span className="text-ink-3">· {t("today.changePlace")}</span>
            </Link>
          }
        />

        <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="radiogroup" aria-label={locale === "hi" ? "विशेष दिन" : "Special days"}>
          {FILTERS.map((f) => (
            <button
              key={f}
              role="radio"
              aria-checked={filter === f}
              onClick={() => setFilter(f)}
              className={cx("relative isolate flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-body-sm font-semibold transition-colors", filter === f ? "text-on-primary" : "bg-card-2/80 text-ink-2 backdrop-blur hover:text-ink")}
            >
              {filter === f ? <motion.span layoutId="cal-filter" className="absolute inset-0 -z-10 rounded-full bg-primary" transition={{ type: "spring", duration: 0.4, bounce: 0.2 }} /> : null}
              {f !== "all" ? <span className="size-2 rounded-full" style={{ background: OBS_COLOR[f] }} aria-hidden /> : null}
              {f === "all" ? (locale === "hi" ? "सभी दिन" : "All days") : obsLabel(f)}
            </button>
          ))}
        </div>

        <div className="mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <section className="surface overflow-hidden rounded-[32px] p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-title-1">
                {monthLabel} <span className="text-ink-3 tnum">{month.year}</span>
              </h2>
              <div className="flex items-center gap-1.5">
                {offset !== 0 ? (
                  <button onClick={() => go(-offset)} className="pressable h-10 rounded-full bg-card-2 px-4 text-body-sm font-semibold hover:bg-card-3">
                    {t("calendar.today")}
                  </button>
                ) : null}
                <IconButton label={t("calendar.prev")} onClick={() => go(-1)} className="bg-card-2">
                  <ChevronLeft className="size-5" strokeWidth={2.2} />
                </IconButton>
                <IconButton label={t("calendar.next")} onClick={() => go(1)} className="bg-card-2">
                  <ChevronRight className="size-5" strokeWidth={2.2} />
                </IconButton>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-7 gap-1 text-center" aria-hidden>
              {weekdays.map((w, i) => (
                <span key={i} className="text-caption font-semibold text-ink-3">
                  {w}
                </span>
              ))}
            </div>
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.div
                key={`${month.year}-${month.mon}`}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
                className="mt-2 grid grid-cols-7 gap-1"
              >
                {Array.from({ length: month.lead }, (_, i) => (
                  <span key={`lead-${i}`} aria-hidden />
                ))}
                {month.list.map((p, i) => {
                  const isToday = p.date === today;
                  const isSel = p.date === sel.date;
                  const dim = filter !== "all" && !p.observances.includes(filter);
                  const f = phaseFromTithi(p.tithi.index);
                  return (
                    <button
                      key={p.date}
                      onClick={() => setPicked(p.date)}
                      aria-pressed={isSel}
                      aria-label={`${p.date}, ${p.tithi.name}, ${nakshatraName(p.nakshatra.index, locale)}${p.observances.length ? `, ${p.observances.map(obsLabel).join(", ")}` : ""}`}
                      className={cx("relative isolate flex flex-col items-center gap-1.5 rounded-[18px] pt-1.5 pb-2 transition-opacity duration-200 sm:pt-2 sm:pb-2.5", dim ? "opacity-25" : "hover:bg-hover")}
                    >
                      {isSel ? <motion.span layoutId="cal-sel" className="absolute inset-0 -z-10 rounded-[18px] bg-card-3 shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--violet)_70%,transparent)]" transition={{ type: "spring", duration: 0.4, bounce: 0.2 }} /> : null}
                      <span className={cx("grid size-7 place-items-center rounded-full text-body-sm font-semibold tnum", isToday && "bg-primary text-on-primary")}>{i + 1}</span>
                      <MoonPhase f={f} size={26} glow className="sm:size-8" />
                      <span className="flex h-1.5 items-center gap-0.5" aria-hidden>
                        {festivals.some((e) => e.date === p.date && e.kind === "festival") ? <span className="size-1.5 rounded-full" style={{ background: FESTIVAL_COLOR.festival }} /> : null}
                        {p.observances.map((o) => (
                          <span key={o} className="size-1.5 rounded-full" style={{ background: OBS_COLOR[o] }} />
                        ))}
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
            <p className="mt-4 text-caption text-ink-3">{t("calendar.observancesNote")}</p>
          </section>

          <div className="flex flex-col gap-4 lg:sticky lg:top-6">
            <DayDetail p={sel} tz={place.timeZone} />
            {majors.length ? (
              <section className="surface rounded-[28px] p-4">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-body font-semibold">{locale === "hi" ? "इस महीने के पर्व और एकादशी" : "Festivals and Ekadashis this month"}</h3>
                  <Link href="/festivals" className="text-caption font-semibold text-violet hover:underline">
                    {locale === "hi" ? "सभी" : "All dates"}
                  </Link>
                </div>
                <div className="mt-2 flex flex-col">
                  {majors.map((e) => (
                    <FestivalItem key={e.id + e.date} e={e} locale={locale} tz={place.timeZone} onClick={() => setPicked(e.date)} active={e.date === sel.date} />
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
        <div className="mt-4 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-4">
          <WindowsCard d={detail} locale={locale} tz={place.timeZone} now={nowMs} />
          <ChoghadiyaCard key={`c${sel.date}`} d={detail} locale={locale} tz={place.timeZone} now={nowMs} />
          <HoraCard key={`h${sel.date}`} d={detail} locale={locale} tz={place.timeZone} now={nowMs} />
          <CalendarFrameCard d={detail} locale={locale} />
        </div>
      </div>
    </div>
  );
}

function Row({ icon, tint, label, value }: { icon: ReactNode; tint: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-full" style={{ background: `color-mix(in oklab, ${tint} 16%, transparent)`, color: tint }}>
        {icon}
      </span>
      <dt className="flex-1 text-body-sm text-ink-2">{label}</dt>
      <dd className="text-end text-body-sm font-semibold tnum">{value}</dd>
    </div>
  );
}

function DayDetail({ p, tz }: { p: Panchang; tz: string }) {
  const { t, locale } = useT();
  const f = phaseFromTithi(p.tithi.index);
  const time = (iso: string | null) => (iso ? formatTime(iso, locale, tz) : "—");
  const range = (r: { start: string; end: string } | null) => (r ? `${time(r.start)} – ${time(r.end)}` : "—");
  const ic = "size-[18px]";
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.section key={p.date} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }} className="surface relative overflow-hidden rounded-[32px] p-5 sm:p-6">
        <div className="pointer-events-none absolute -top-16 -end-16 size-56 rounded-full bg-[radial-gradient(closest-side,rgb(255_244_214/0.22),transparent)]" aria-hidden />
        <div className="relative flex items-center gap-5">
          <motion.span initial={{ rotate: -20, scale: 0.8 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", duration: 0.6, bounce: 0.3 }}>
            <MoonPhase f={f} size={96} glow />
          </motion.span>
          <div className="min-w-0">
            <p className="text-caption font-semibold text-ink-3">{new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(p.date + "T00:00:00Z"))}</p>
            <p className="mt-0.5 text-title-2">
              {p.tithi.paksha === "shukla" ? (locale === "hi" ? "शुक्ल" : "Shukla") : locale === "hi" ? "कृष्ण" : "Krishna"} {p.tithi.name}
            </p>
            <p className="mt-0.5 text-body-sm text-ink-2 tnum">
              {Math.round(illumination(f) * 100)}% {locale === "hi" ? "प्रकाशित" : "illuminated"} · {nakshatraName(p.nakshatra.index, locale)}
            </p>
          </div>
        </div>
        {p.observances.length ? (
          <div className="relative mt-4 flex flex-wrap gap-1.5">
            {p.observances.map((o) => (
              <Tag key={o} tone={OBS_TONE[o]}>
                {t(`calendar.${o}`)}
              </Tag>
            ))}
          </div>
        ) : null}
        <dl className="relative mt-3 divide-y divide-line">
          <Row icon={<Sunrise className={ic} strokeWidth={2} />} tint="var(--sun)" label={t("today.sunrise")} value={time(p.sunrise)} />
          <Row icon={<Sunset className={ic} strokeWidth={2} />} tint="var(--coral)" label={t("today.sunset")} value={time(p.sunset)} />
          <Row icon={<Moon className={ic} strokeWidth={2} />} tint="var(--sky)" label={locale === "hi" ? "चंद्रोदय" : "Moonrise"} value={time(p.moonrise)} />
          <Row icon={<ShieldAlert className={ic} strokeWidth={2} />} tint="var(--rose)" label={t("today.rahuKaal")} value={range(p.rahuKaal)} />
          <Row icon={<Sparkles className={ic} strokeWidth={2} />} tint="var(--mint)" label={t("today.abhijit")} value={range(p.abhijit)} />
          <Row icon={<MoonStar className={ic} strokeWidth={2} />} tint="var(--violet)" label={t("today.tithi")} value={p.tithi.endsAt ? t("today.endsAt", { time: time(p.tithi.endsAt) }) : "—"} />
        </dl>
        <div className="relative mt-3 grid grid-cols-3 gap-1.5">
          {(
            [
              [t("today.yoga"), p.yoga.name],
              [t("today.karana"), p.karana.name],
              [t("today.vara"), p.vara.sa],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className="rounded-[16px] bg-card-2 px-3 py-2.5">
              <p className="text-micro font-semibold text-ink-3">{k}</p>
              <p className="truncate text-body-sm font-semibold">{v}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
