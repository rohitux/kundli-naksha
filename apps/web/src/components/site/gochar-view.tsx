"use client";

import type { GocharEvent, PlanetId } from "@naksha/engine";
import { SIGNS } from "@naksha/engine";
import { GOCHARA_GOOD } from "@naksha/core/rashifal";
import { useState, useSyncExternalStore } from "react";
import { PlanetOrb } from "@/components/charts/charts";
import { cx, ZodiacIcon } from "@/components/ui/primitives";
import { formatTime, planetName } from "@/lib/format";
import { ordHi } from "@/lib/site/hi-data";

type Lang = "en" | "hi";
const L = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);
const WESTERN = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const SLOW: PlanetId[] = ["jupiter", "saturn", "rahu"];
const ord = (n: number) => `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`;
const HOUSE_THEME = {
  en: ["self", "money and family", "courage", "home", "children", "work and health", "partners", "change", "fortune", "career", "gains", "spending and rest"],
  hi: ["स्वयं", "धन और परिवार", "पराक्रम", "घर", "संतान", "काम और स्वास्थ्य", "साझेदारी", "परिवर्तन", "भाग्य", "करियर", "लाभ", "व्यय और विश्राम"],
};

// The reader's Moon sign, remembered on this device.
const KEY = "naksha-moon-sign";
const listeners = new Set<() => void>();
const read = () => {
  try {
    const v = localStorage.getItem(KEY);
    return v === null ? -1 : Number(v);
  } catch {
    return -1;
  }
};
function useMoonSign(): [number, (s: number) => void] {
  const sign = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => -1,
  );
  const set = (s: number) => {
    try {
      if (s < 0) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, String(s));
    } catch {}
    for (const l of listeners) l();
  };
  return [sign, set];
}

type Filter = "all" | "ingress" | "station" | "slow";

export function GocharTimeline({ events, generatedAt, lang = "en" }: { events: GocharEvent[]; generatedAt: string; lang?: Lang }) {
  const [moon, setMoon] = useMoonSign();
  const [filter, setFilter] = useState<Filter>("all");
  const intl = lang === "hi" ? "hi-IN" : "en-IN";
  const shown = events
    .filter((e) => e.planet !== "ketu")
    .filter((e) => (filter === "all" ? true : filter === "ingress" ? e.kind === "ingress" : filter === "station" ? e.kind !== "ingress" : SLOW.includes(e.planet)));
  const recent = shown.filter((e) => e.at < generatedAt);
  const upcoming = shown.filter((e) => e.at >= generatedAt);
  const months = new Map<string, GocharEvent[]>();
  for (const e of upcoming) {
    const k = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date(e.at));
    months.set(k, [...(months.get(k) ?? []), e]);
  }
  const sname = (s: number) => (lang === "hi" ? SIGNS[s]!.hi : `${SIGNS[s]!.sa} (${WESTERN[s]})`);

  const row = (e: GocharEvent, past = false) => {
    const d = new Date(e.at);
    const house = moon >= 0 ? ((e.sign - moon + 12) % 12) + 1 : 0;
    const good = house ? GOCHARA_GOOD[e.planet].includes(house) : false;
    const kind = e.kind === "ingress" ? L(lang, "Changes sign", "राशि परिवर्तन") : e.kind === "retrograde" ? L(lang, "Turns retrograde", "वक्री") : L(lang, "Turns direct", "मार्गी");
    const kindCls = e.kind === "ingress" ? "bg-violet/14 text-violet" : e.kind === "retrograde" ? "bg-sun/14 text-sun" : "bg-sky/14 text-sky";
    return (
      <li key={e.planet + e.kind + e.at} className={cx("grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 py-4", past && "opacity-60")}>
        <div className="grid h-fit place-items-center rounded-[16px] bg-fill py-2 text-center">
          <span className="text-[1.35rem] leading-none font-semibold tnum">{new Intl.DateTimeFormat("en-IN", { day: "numeric", timeZone: "Asia/Kolkata" }).format(d)}</span>
          <span className="mt-0.5 text-[10px] font-semibold text-ink-3 uppercase">{new Intl.DateTimeFormat(intl, { weekday: "short", timeZone: "Asia/Kolkata" }).format(d)}</span>
        </div>
        <div className="flex min-w-0 items-start gap-3">
          <PlanetOrb id={e.planet} size={40} className="shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-body font-semibold">
              {e.kind === "ingress"
                ? L(lang, `${planetName(e.planet, "en")} enters ${sname(e.sign)}`, `${planetName(e.planet, "hi")} का ${SIGNS[e.sign]!.hi} में प्रवेश`)
                : L(lang, `${planetName(e.planet, "en")} turns ${e.kind === "retrograde" ? "retrograde" : "direct"} in ${SIGNS[e.sign]!.sa}`, `${planetName(e.planet, "hi")} ${SIGNS[e.sign]!.hi} में ${e.kind === "retrograde" ? "वक्री" : "मार्गी"}`)}
              {e.planet === "rahu" && e.kind === "ingress" ? <span className="font-normal text-ink-2">{L(lang, `, Ketu enters ${SIGNS[(e.sign + 6) % 12]!.sa}`, `, केतु ${SIGNS[(e.sign + 6) % 12]!.hi} में`)}</span> : null}
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-caption">
              <span className={cx("rounded-full px-2 py-0.5 font-semibold", kindCls)}>{kind}</span>
              <span className="text-ink-3 tnum">{formatTime(e.at, lang, "Asia/Kolkata")} IST</span>
              {house && e.kind === "ingress" ? (
                <span className={cx("rounded-full px-2 py-0.5 font-semibold", good ? "bg-mint/14 text-mint" : "bg-rose/12 text-rose")}>
                  {L(lang, `Your ${ord(house)} house (${HOUSE_THEME.en[house - 1]}) · ${good ? "favourable" : "challenging"}`, `आपका ${ordHi(house)} भाव (${HOUSE_THEME.hi[house - 1]}) · ${good ? "अनुकूल" : "चुनौतीपूर्ण"}`)}
                </span>
              ) : null}
            </p>
          </div>
        </div>
      </li>
    );
  };

  return (
    <div className="mt-10">
      <section className="surface rounded-[28px] p-5 sm:p-6" aria-labelledby="your-sign">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="your-sign" className="text-title-3">
            {L(lang, "See what each transit means for you", "जानें, हर गोचर आपके लिए कैसा है")}
          </h2>
          {moon >= 0 ? (
            <button type="button" onClick={() => setMoon(-1)} className="text-body-sm font-semibold text-ink-3 hover:text-ink">
              {L(lang, "Clear", "हटाएँ")}
            </button>
          ) : null}
        </div>
        <p className="mt-1 text-body-sm text-ink-2">{L(lang, "Pick your Moon sign (Rashi). Each sign change then shows which of your houses it falls in.", "अपनी चंद्र राशि चुनें, फिर हर गोचर के साथ दिखेगा कि ग्रह आपकी राशि से किस भाव में आ रहा है।")}</p>
        <div role="radiogroup" aria-label={L(lang, "Your Moon sign", "आपकी चंद्र राशि")} className="no-scrollbar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1">
          {SIGNS.map((s, i) => (
            <button key={s.sa} type="button" role="radio" aria-checked={moon === i} onClick={() => setMoon(i)} className={cx("flex w-[4.6rem] shrink-0 flex-col items-center gap-1 rounded-[18px] px-1 py-2.5 text-caption font-semibold transition-colors", moon === i ? "bg-violet/15 text-ink ring-1 ring-violet" : "bg-fill text-ink-2 hover:bg-fill-2")}>
              <ZodiacIcon sign={i} size={30} />
              {lang === "hi" ? s.hi : s.sa}
            </button>
          ))}
        </div>
      </section>

      <div role="radiogroup" aria-label={L(lang, "Show", "दिखाएँ")} className="no-scrollbar mt-6 flex gap-2 overflow-x-auto">
        {(
          [
            ["all", L(lang, "All", "सभी")],
            ["ingress", L(lang, "Sign changes", "राशि परिवर्तन")],
            ["station", L(lang, "Retrograde and direct", "वक्री और मार्गी")],
            ["slow", L(lang, "Jupiter, Saturn, Rahu", "गुरु, शनि, राहु")],
          ] as Array<[Filter, string]>
        ).map(([k, l]) => (
          <button key={k} type="button" role="radio" aria-checked={filter === k} onClick={() => setFilter(k)} className={cx("h-10 shrink-0 rounded-full px-4 text-body-sm font-semibold transition-colors", filter === k ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2 hover:text-ink")}>
            {l}
          </button>
        ))}
      </div>

      {recent.length ? (
        <details className="mt-6 rounded-[22px] bg-fill px-4 py-1">
          <summary className="cursor-pointer py-3 text-body-sm font-semibold text-ink-2">{L(lang, `In the past week (${recent.length})`, `पिछले सात दिनों में (${recent.length})`)}</summary>
          <ol className="divide-y divide-line">{recent.map((e) => row(e, true))}</ol>
        </details>
      ) : null}

      {[...months.entries()].map(([k, list]) => (
        <section key={k} className="mt-8" aria-label={k}>
          <h3 className="sticky top-[84px] z-10 -mx-1 w-fit rounded-full bg-card/90 px-3 py-1 text-title-3 backdrop-blur">{new Intl.DateTimeFormat(intl, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${k}-01T00:00:00Z`))}</h3>
          <ol className="surface mt-2 divide-y divide-line rounded-[26px] px-4 sm:px-5">{list.map((e) => row(e))}</ol>
        </section>
      ))}
      {!upcoming.length ? <p className="mt-6 text-body-sm text-ink-2">{L(lang, "Nothing in this filter for the next 12 months.", "अगले 12 महीनों में इस श्रेणी का कोई गोचर नहीं है।")}</p> : null}
    </div>
  );
}
