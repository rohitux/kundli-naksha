"use client";

import { type DayDetails, type FestivalEvent, LUNAR_MONTHS, RITUS, type TimeWindow } from "@naksha/engine";
import { useState } from "react";
import { formatTime, planetName } from "@/lib/format";
import type { Locale } from "@/lib/types";
import { PlanetOrb } from "../charts/charts";
import { cx, Segmented } from "../ui/primitives";

const L = (locale: Locale, en: string, hi: string) => (locale === "hi" ? hi : en);
const within = (w: TimeWindow, now: number | null) => now !== null && Date.parse(w.start) <= now && now < Date.parse(w.end);

export const FESTIVAL_COLOR: Record<FestivalEvent["kind"], string> = { festival: "var(--sun)", ekadashi: "var(--violet)", vrat: "var(--sky)", sankranti: "var(--mint)" };

function WinRow({ color, label, sub, value, active }: { color: string; label: string; sub?: string; value: string; active?: boolean }) {
  return (
    <div className={cx("flex items-center gap-3 rounded-[14px] px-2 py-2", active && "bg-fill-2")}>
      <span className="size-2 shrink-0 rounded-full" style={{ background: color }} aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="block text-body-sm text-ink-2">{label}</span>
        {sub ? <span className="block text-micro text-ink-3">{sub}</span> : null}
      </span>
      <span className="text-body-sm font-semibold tnum">{value}</span>
    </div>
  );
}

export function WindowsCard({ d, locale, tz, now }: { d: DayDetails; locale: Locale; tz: string; now: number | null }) {
  const span = (w: TimeWindow) => `${formatTime(w.start, locale, tz)} – ${formatTime(w.end, locale, tz)}`;
  const w = d.windows;
  const good: Array<[string, TimeWindow | null, string]> = [
    [L(locale, "Brahma Muhurta", "ब्रह्म मुहूर्त"), w.brahmaMuhurta, L(locale, "Before dawn, for prayer and study", "भोर से पहले, साधना के लिए")],
    [L(locale, "Abhijit Muhurta", "अभिजित मुहूर्त"), w.abhijit, d.panchang.vara.index === 3 ? L(locale, "Not used on Wednesdays", "बुधवार को नहीं") : L(locale, "Midday window for new work", "नए काम के लिए")],
    ...w.amritKaal.map((x): [string, TimeWindow, string] => [L(locale, "Amrit Kaal", "अमृत काल"), x, L(locale, "Nectar window of the nakshatra", "नक्षत्र का अमृत समय")]),
  ];
  const avoid: Array<[string, TimeWindow | null, string]> = [
    [L(locale, "Rahu Kaal", "राहु काल"), w.rahuKaal, L(locale, "Avoid starting new work", "नया काम शुरू न करें")],
    [L(locale, "Yamaganda", "यमगंड"), w.yamaganda, L(locale, "Inauspicious for beginnings", "आरंभ के लिए अशुभ")],
    [L(locale, "Gulika Kaal", "गुलिक काल"), w.gulikaKaal, L(locale, "What starts now tends to repeat", "इस समय का काम दोहराता है")],
    ...w.durmuhurta.map((x): [string, TimeWindow, string] => [L(locale, "Durmuhurta", "दुर्मुहूर्त"), x, ""]),
    ...w.varjyam.map((x): [string, TimeWindow, string] => [L(locale, "Varjyam", "वर्ज्यम्"), x, ""]),
  ];
  return (
    <section className="surface rounded-[28px] p-4 sm:p-5">
      <h3 className="px-1 text-body font-semibold">{L(locale, "Good times", "शुभ समय")}</h3>
      <div className="mt-1">{good.map(([l, x, s], i) => (x ? <WinRow key={i} color="var(--mint)" label={l} sub={s} value={span(x)} active={within(x, now)} /> : null))}</div>
      <h3 className="mt-3 px-1 text-body font-semibold">{L(locale, "Times to avoid", "वर्जित समय")}</h3>
      <div className="mt-1">{avoid.map(([l, x, s], i) => (x ? <WinRow key={i} color="var(--rose)" label={l} sub={s || undefined} value={span(x)} active={within(x, now)} /> : null))}</div>
    </section>
  );
}

const CHOG_HI: Record<string, string> = { Amrit: "अमृत", Shubh: "शुभ", Labh: "लाभ", Char: "चर", Udveg: "उद्वेग", Rog: "रोग", Kaal: "काल" };

export function ChoghadiyaCard({ d, locale, tz, now }: { d: DayDetails; locale: Locale; tz: string; now: number | null }) {
  const [part, setPart] = useState<"day" | "night">(d.choghadiya.night.some((x) => within(x, now)) ? "night" : "day");
  const color = (q: string) => (q === "good" ? "var(--mint)" : q === "neutral" ? "var(--sky)" : "var(--rose)");
  return (
    <section className="surface rounded-[28px] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 px-1">
        <h3 className="text-body font-semibold">{L(locale, "Choghadiya", "चौघड़िया")}</h3>
        <Segmented
          size="sm"
          label={L(locale, "Day or night", "दिन या रात")}
          value={part}
          onChange={setPart}
          options={[
            { value: "day", label: L(locale, "Day", "दिन") },
            { value: "night", label: L(locale, "Night", "रात") },
          ]}
        />
      </div>
      <div className="mt-2">
        {d.choghadiya[part].map((x) => (
          <WinRow key={x.start} color={color(x.quality)} label={locale === "hi" ? CHOG_HI[x.name]! : x.name} value={`${formatTime(x.start, locale, tz)} – ${formatTime(x.end, locale, tz)}`} active={within(x, now)} />
        ))}
      </div>
      <p className="mt-2 px-1 text-micro text-ink-3">{L(locale, "Amrit, Shubh and Labh are good; Char suits travel; Udveg, Rog and Kaal are best avoided.", "अमृत, शुभ, लाभ शुभ; चर यात्रा के लिए; उद्वेग, रोग, काल से बचें।")}</p>
    </section>
  );
}

export function HoraCard({ d, locale, tz, now }: { d: DayDetails; locale: Locale; tz: string; now: number | null }) {
  const [all, setAll] = useState(false);
  const idx = d.hora.findIndex((h) => within(h, now));
  const start = all ? 0 : Math.max(0, idx);
  return (
    <section className="surface rounded-[28px] p-4 sm:p-5">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-body font-semibold">{L(locale, "Planetary hours (Hora)", "होरा")}</h3>
        <button onClick={() => setAll((v) => !v)} className="h-8 rounded-full bg-fill-2 px-3 text-caption font-semibold">
          {all ? L(locale, "Less", "कम") : L(locale, "All 24", "सभी 24")}
        </button>
      </div>
      <ul className={cx("mt-2 grid gap-1", all && "sm:grid-cols-2")}>
        {d.hora.slice(start, all ? 24 : start + 4).map((h) => (
          <li key={h.start} className={cx("flex items-center gap-3 rounded-[14px] p-1.5", within(h, now) && "bg-fill-2 font-semibold")}>
            <PlanetOrb id={h.lord} size={26} />
            <span className="flex-1 text-body-sm">{planetName(h.lord, locale)}</span>
            <span className="text-caption text-ink-2 tnum">
              {formatTime(h.start, locale, tz)} – {formatTime(h.end, locale, tz)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CalendarFrameCard({ d, locale }: { d: DayDetails; locale: Locale }) {
  const f = d.calendar;
  const m = (i: number) => (locale === "hi" ? LUNAR_MONTHS[i]!.hi : LUNAR_MONTHS[i]!.en);
  const adhika = f.adhika ? L(locale, "Adhika ", "अधिक ") : "";
  const rows: Array<[string, string]> = [
    [L(locale, "Lunar month (Amanta)", "चंद्र मास (अमांत)"), adhika + m(f.amantaMonth)],
    [L(locale, "Lunar month (Purnimanta)", "चंद्र मास (पूर्णिमांत)"), adhika + m(f.purnimantaMonth)],
    [L(locale, "Vikram Samvat", "विक्रम संवत"), String(f.vikramSamvat)],
    [L(locale, "Shaka Samvat", "शक संवत"), String(f.shakaSamvat)],
    [L(locale, "Ritu", "ऋतु"), locale === "hi" ? RITUS[f.ritu]!.hi : RITUS[f.ritu]!.en],
    [L(locale, "Ayana", "अयन"), f.ayana === "uttarayana" ? L(locale, "Uttarayana", "उत्तरायण") : L(locale, "Dakshinayana", "दक्षिणायन")],
  ];
  return (
    <section className="surface rounded-[28px] p-4 sm:p-5">
      <h3 className="px-1 text-body font-semibold">{L(locale, "Hindu calendar", "हिंदू पंचांग")}</h3>
      <dl className="mt-2 grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 px-1 text-body-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-ink-2">{k}</dt>
            <dd className="text-end font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      {f.adhika ? <p className="mt-2 px-1 text-micro text-ink-3">{L(locale, "An Adhika (Purushottam) month has no solar ingress; samskaras are usually postponed.", "अधिक मास में संस्कार टाले जाते हैं।")}</p> : null}
    </section>
  );
}

export function FestivalItem({ e, locale, tz, onClick, active }: { e: FestivalEvent; locale: Locale; tz: string; onClick?: () => void; active?: boolean }) {
  const date = new Date(e.date + "T00:00:00Z");
  const intl = locale === "hi" ? "hi-IN" : "en-IN";
  const extra = e.window
    ? L(locale, `Break the fast next day ${formatTime(e.window.start, locale, tz)} – ${formatTime(e.window.end, locale, tz)}`, `पारण अगले दिन ${formatTime(e.window.start, locale, tz)} – ${formatTime(e.window.end, locale, tz)}`)
    : e.at && (e.id === "karva-chauth" || e.id === "sankashti")
      ? L(locale, `Moonrise ${formatTime(e.at, locale, tz)}`, `चंद्रोदय ${formatTime(e.at, locale, tz)}`)
      : null;
  const Tag = onClick ? "button" : "div";
  return (
    <Tag onClick={onClick} className={cx("flex w-full items-start gap-3 rounded-[16px] p-2 text-start", onClick && "pressable hover:bg-hover", active && "bg-card-2")}>
      <span className="flex w-12 shrink-0 flex-col items-center rounded-[14px] py-1.5" style={{ background: `color-mix(in oklab, ${FESTIVAL_COLOR[e.kind]} 15%, transparent)`, color: FESTIVAL_COLOR[e.kind] }}>
        <span className="text-title-3 leading-6 tnum">{date.getUTCDate()}</span>
        <span className="text-micro">{new Intl.DateTimeFormat(intl, { weekday: "short", timeZone: "UTC" }).format(date)}</span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-body-sm font-semibold">{locale === "hi" ? e.name.hi : e.name.en}</span>
        {extra ? <span className="block text-caption text-ink-2">{extra}</span> : null}
        <span className="block text-micro text-ink-3">{e.rule}</span>
      </span>
    </Tag>
  );
}
