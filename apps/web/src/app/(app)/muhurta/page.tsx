"use client";

import { findMuhurtas, MUHURTA_ACTIVITIES, type MuhurtaActivity, type MuhurtaDay } from "@naksha/engine";
import { Clock } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { PageHeader, PageSkeleton } from "@/components/shell/page-states";
import { Aurora, cx, Ring, Segmented, Spinner, Tag } from "@/components/ui/primitives";
import { useChart } from "@/lib/chart-hooks";
import { formatTime, localDateString } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { usePlace } from "@/lib/place";
import { useActiveProfile, useAppState } from "@/lib/store";
import { useNow } from "@/lib/use-now";

const ACTIVITIES = Object.keys(MUHURTA_ACTIVITIES) as MuhurtaActivity[];

export default function MuhurtaPage() {
  const { locale } = useT();
  const hi = locale === "hi";
  const ready = useAppState((s) => s.ready);
  const settings = useAppState((s) => s.settings);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  const place = usePlace();
  const now = useNow();
  const today = now ? localDateString(now, place.timeZone) : null;
  const [activity, setActivity] = useState<MuhurtaActivity>("general");
  const [span, setSpan] = useState<"30" | "60" | "90">("30");
  const [all, setAll] = useState(false);
  const moon = chart?.planets.find((p) => p.id === "moon");
  // Results are tagged with the query they answer, so a stale list never shows for a new query.
  const query = JSON.stringify([activity, span, today, place.latitude, place.longitude, place.timeZone, settings.ayanamsha, moon?.nakshatra, moon?.sign]);
  const [result, setResult] = useState<{ query: string; days: MuhurtaDay[] } | null>(null);
  const days = result?.query === query ? result.days : null;

  useEffect(() => {
    if (!today) return;
    const id = setTimeout(() => setResult({ query, days: findMuhurtas(activity, today, Number(span), place.latitude, place.longitude, place.timeZone, { ayanamsha: settings.ayanamsha, birthNakshatra: moon?.nakshatra, birthMoonSign: moon?.sign }) }), 0);
    return () => clearTimeout(id);
  }, [query, activity, span, today, place.latitude, place.longitude, place.timeZone, settings.ayanamsha, moon?.nakshatra, moon?.sign]);

  const shown = useMemo(() => (days ?? []).filter((d) => all || d.grade === "excellent" || d.grade === "good"), [days, all]);
  const col = (g: MuhurtaDay["grade"]) => (g === "excellent" ? "var(--mint)" : g === "good" ? "var(--sky)" : g === "fair" ? "var(--sun)" : "var(--rose)");
  const label = (g: MuhurtaDay["grade"]) => (g === "excellent" ? (hi ? "उत्तम" : "Excellent") : g === "good" ? (hi ? "शुभ" : "Good") : g === "fair" ? (hi ? "सामान्य" : "Fair") : hi ? "वर्जित" : "Avoid");

  if (!ready) return <PageSkeleton />;
  return (
    <div className="relative">
      <Aurora tone="teal" />
      <div className="relative mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <PageHeader
          title={hi ? "मुहूर्त" : "Muhurta"}
          subtitle={
            hi
              ? `हर दिन को उस कार्य के शास्त्रीय नियमों${moon ? `, और ${profile?.name.split(" ")[0]} के ताराबल व चंद्रबल` : ""} पर जाँचा जाता है।`
              : `Each day is checked against the classical rules for the activity${moon ? `, and against ${profile?.name.split(" ")[0]}'s Tarabala and Chandrabala` : ""}.`
          }
        />
        <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {ACTIVITIES.map((a) => (
            <button key={a} onClick={() => setActivity(a)} className={cx("h-10 shrink-0 rounded-full px-4 text-body-sm font-semibold transition-colors", a === activity ? "bg-primary text-on-primary" : "bg-card-2/80 text-ink-2 hover:text-ink")}>
              {hi ? MUHURTA_ACTIVITIES[a].hi : MUHURTA_ACTIVITIES[a].en}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Segmented
            size="sm"
            label={hi ? "अवधि" : "Range"}
            value={span}
            onChange={setSpan}
            options={[
              { value: "30", label: hi ? "30 दिन" : "30 days" },
              { value: "60", label: hi ? "60 दिन" : "60 days" },
              { value: "90", label: hi ? "90 दिन" : "90 days" },
            ]}
          />
          <button onClick={() => setAll((v) => !v)} className="h-9 rounded-full bg-card-2 px-4 text-body-sm font-semibold">
            {all ? (hi ? "केवल शुभ" : "Best only") : hi ? "हर दिन" : "Every day"}
          </button>
        </div>
        {!days ? (
          <div className="mt-10 flex items-center gap-3 text-ink-3">
            <Spinner /> {hi ? "दिन जाँचे जा रहे हैं…" : "Checking days…"}
          </div>
        ) : shown.length === 0 ? (
          <p className="mt-8 text-body text-ink-2">{hi ? "इस अवधि में कोई प्रबल दिन नहीं। लंबी अवधि चुनें या “हर दिन” देखें।" : "No strong days in this range. Try a longer range, or show every day to see why."}</p>
        ) : (
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {shown.map((d) => (
              <li key={d.date} className="surface rounded-[24px] p-4">
                <div className="flex items-center gap-3">
                  <Ring value={d.score / 100} size={54} stroke={5} color={col(d.grade)} label={`${d.score}`}>
                    <span className="text-body-sm font-bold tnum">{d.score}</span>
                  </Ring>
                  <div className="min-w-0 flex-1">
                    <p className="text-body font-semibold">{new Intl.DateTimeFormat(hi ? "hi-IN" : "en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(d.date + "T00:00:00Z"))}</p>
                    <p className="text-caption text-ink-2">
                      {d.tithi} · {d.nakshatra}
                    </p>
                  </div>
                  <Tag tone={d.grade === "excellent" ? "mint" : d.grade === "good" ? "sky" : d.grade === "fair" ? "sun" : "rose"}>{label(d.grade)}</Tag>
                </div>
                {d.windows.length ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {d.windows.map((w) => (
                      <span key={w.start} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-micro font-semibold" style={{ color: col(d.grade), background: `color-mix(in oklab, ${col(d.grade)} 14%, transparent)` }}>
                        <Clock className="size-3" />
                        {formatTime(w.start, locale, place.timeZone)} – {formatTime(w.end, locale, place.timeZone)}
                        {w.abhijit ? " · Abhijit" : ""}
                      </span>
                    ))}
                  </div>
                ) : null}
                <details className="mt-2">
                  <summary className="cursor-pointer text-micro text-ink-3">{hi ? "कारण" : "Reasons"}</summary>
                  <ul className="mt-1.5 flex flex-col gap-1 text-caption text-ink-2">
                    {d.good.map((g) => (
                      <li key={g}>
                        <span className="text-mint">✓</span> {g}
                      </li>
                    ))}
                    {d.bad.map((b) => (
                      <li key={b}>
                        <span className="text-rose">✕</span> {b}
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 max-w-[70ch] text-caption text-ink-3">
          {hi
            ? "समय राहु काल, यमगंड, गुलिक, दुर्मुहूर्त और वर्ज्यम् से बचाकर अमृत, शुभ या लाभ चौघड़िया में चुना गया है। विवाह या गृह प्रवेश का अंतिम समय अपने ज्योतिषी से पक्का करें।"
            : "Windows avoid Rahu Kaal, Yamaganda, Gulika, Durmuhurta and Varjyam and sit in an Amrit, Shubh or Labh Choghadiya. For a wedding or griha pravesh, confirm the final time with your family astrologer."}
        </p>
      </div>
    </div>
  );
}
