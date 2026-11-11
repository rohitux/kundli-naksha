"use client";

import type { ChoghadiyaSlot, TimeWindow } from "@naksha/engine";
import { formatTime } from "@/lib/format";
import { choghadiyaHi } from "@naksha/core/panchang-names";
import { type Lang, tr } from "@/lib/site/lang";
import { useNow } from "@/lib/use-now";

/** "Is it a good time now?" from today's Choghadiya and Rahu Kaal, evaluated in the visitor's browser. */
export function NowStatus({ tz, choghadiya, rahu, date, lang = "en" }: { tz: string; choghadiya: ChoghadiyaSlot[]; rahu: TimeWindow | null; date: string; lang?: Lang }) {
  const ft = (iso: string) => formatTime(iso, lang, tz);
  const nm = (n: string) => (lang === "hi" ? choghadiyaHi(n) : n);
  const now = useNow();
  if (!now) return <div className="surface h-[92px] rounded-[28px]" aria-hidden />;
  const t = now.getTime();
  const inRange = (w: TimeWindow) => Date.parse(w.start) <= t && t < Date.parse(w.end);
  const cur = choghadiya.find(inRange);
  const inRahu = rahu ? inRange(rahu) : false;
  const next = choghadiya.find((c) => Date.parse(c.start) > t && c.quality === "good");
  if (!cur) {
    return (
      <div className="surface rounded-[28px] p-5">
        <p className="text-body-sm text-ink-2">{tr(lang, `These timings are for ${date}. Open today's page for live status.`, `ये समय ${date} के हैं।`)}</p>
      </div>
    );
  }
  const good = cur.quality === "good" && !inRahu;
  return (
    <div className={`rounded-[28px] p-5 ${good ? "bg-mint/15 ring-1 ring-mint/40" : "bg-rose/10 ring-1 ring-rose/30"}`}>
      <p className="text-caption font-semibold text-ink-3">{tr(lang, "Is it a good time now?", "क्या अभी शुभ समय है?")}</p>
      <p className="mt-1 text-title-3">
        {good
          ? tr(lang, `Yes: ${cur.name} Choghadiya until ${ft(cur.end)}`, `हाँ: ${nm(cur.name)} चौघड़िया ${ft(cur.end)} तक`)
          : inRahu
            ? tr(lang, `Not now: Rahu Kaal until ${ft(rahu!.end)}`, `अभी नहीं: राहु काल ${ft(rahu!.end)} तक`)
            : tr(lang, `Not now: ${cur.name} Choghadiya until ${ft(cur.end)}`, `अभी नहीं: ${nm(cur.name)} चौघड़िया ${ft(cur.end)} तक`)}
      </p>
      {!good && next ? (
        <p className="mt-1 text-body-sm text-ink-2">
          {tr(lang, "Next good time", "अगला शुभ समय")}: {nm(next.name)} {ft(next.start)} – {ft(next.end)}
        </p>
      ) : null}
    </div>
  );
}
