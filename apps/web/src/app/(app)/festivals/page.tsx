"use client";

import { type FestivalEvent, festivalsBetween } from "@naksha/engine";
import { useEffect, useMemo, useState } from "react";
import { FestivalItem } from "@/components/calendar/day-extra";
import { PageHeader, PageSkeleton } from "@/components/shell/page-states";
import { Aurora, Segmented, Spinner } from "@/components/ui/primitives";
import { localDateString } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { usePlace } from "@/lib/place";
import { useAppState } from "@/lib/store";
import { useNow } from "@/lib/use-now";

type Filter = "festival" | "ekadashi" | "vrat" | "all";

export default function FestivalsPage() {
  const { locale } = useT();
  const hi = locale === "hi";
  const ready = useAppState((s) => s.ready);
  const ayanamsha = useAppState((s) => s.settings.ayanamsha);
  const place = usePlace();
  const now = useNow();
  const today = now ? localDateString(now, place.timeZone) : null;
  const [filter, setFilter] = useState<Filter>("festival");
  const [events, setEvents] = useState<FestivalEvent[] | null>(null);

  useEffect(() => {
    if (!today) return;
    const id = setTimeout(() => {
      const end = new Date(Date.parse(today + "T00:00:00Z") + 365 * 86400000).toISOString().slice(0, 10);
      setEvents(festivalsBetween(today, end, place.latitude, place.longitude, place.timeZone, ayanamsha));
    }, 0);
    return () => clearTimeout(id);
  }, [today, place.latitude, place.longitude, place.timeZone, ayanamsha]);

  const groups = useMemo(() => {
    const list = (events ?? []).filter((e) => filter === "all" || (filter === "vrat" ? e.kind === "vrat" || e.kind === "sankranti" : e.kind === filter));
    const out: Array<{ key: string; label: string; items: FestivalEvent[] }> = [];
    for (const e of list) {
      const key = e.date.slice(0, 7);
      let g = out[out.length - 1];
      if (!g || g.key !== key) {
        g = { key, label: new Intl.DateTimeFormat(hi ? "hi-IN" : "en-IN", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(e.date + "T00:00:00Z")), items: [] };
        out.push(g);
      }
      g.items.push(e);
    }
    return out;
  }, [events, filter, hi]);

  if (!ready) return <PageSkeleton />;
  return (
    <div className="relative">
      <Aurora tone="gold" />
      <div className="relative mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <PageHeader
          title={hi ? "पर्व-त्योहार" : "Festivals"}
          subtitle={hi ? `${place.name} के लिए अगले 12 महीनों के पर्व, एकादशी और व्रत।` : `Festivals, Ekadashis and vrats for the next 12 months in ${place.name}.`}
        />
        <div className="mt-6">
          <Segmented
            label={hi ? "प्रकार" : "Kind"}
            value={filter}
            onChange={setFilter}
            options={[
              { value: "festival", label: hi ? "पर्व" : "Festivals" },
              { value: "ekadashi", label: hi ? "एकादशी" : "Ekadashi" },
              { value: "vrat", label: hi ? "व्रत" : "Vrats" },
              { value: "all", label: hi ? "सभी" : "All" },
            ]}
          />
        </div>
        {!events ? (
          <div className="mt-10 flex items-center gap-3 text-ink-3">
            <Spinner /> {hi ? "तिथियाँ निकाली जा रही हैं…" : "Working out the dates…"}
          </div>
        ) : (
          <div className="mt-5 grid items-start gap-4 md:grid-cols-2">
            {groups.map((g) => (
              <section key={g.key} className="surface rounded-[28px] p-4">
                <h2 className="px-1 text-caption font-semibold text-ink-3">{g.label}</h2>
                <div className="mt-1 flex flex-col">
                  {g.items.map((e) => (
                    <FestivalItem key={e.id + e.date} e={e} locale={locale} tz={place.timeZone} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
        <p className="mt-6 max-w-[70ch] text-caption text-ink-3">
          {hi
            ? "उत्तर भारतीय स्मार्त नियम: सही समय (सूर्योदय, मध्याह्न, अपराह्न, प्रदोष, निशीथ या चंद्रोदय) पर रहने वाली तिथि; होलिका दहन और रक्षा बंधन में भद्रा का त्याग। क्षेत्रीय और वैष्णव पंचांग में एक दिन का अंतर हो सकता है।"
            : "North Indian Smarta rules: the tithi that prevails at the right time of day (sunrise, midday, afternoon, evening, midnight or moonrise), with Bhadra avoided for Holika Dahan and Raksha Bandhan. Regional and Vaishnava calendars can differ by a day."}
        </p>
      </div>
    </div>
  );
}
