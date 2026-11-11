"use client";

import type { FestivalEvent } from "@naksha/engine";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cx } from "@/components/ui/primitives";
import { formatTime } from "@/lib/format";
import { useNow } from "@/lib/use-now";
import { DaysLeft } from "./live";

type Lang = "en" | "hi";
type Kind = FestivalEvent["kind"];
const L = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);
const lp = (lang: Lang) => (lang === "hi" ? "/hi" : "");

const KIND: Record<Kind, { en: string; hi: string; dot: string; chip: string }> = {
  festival: { en: "Festival", hi: "पर्व", dot: "bg-sun", chip: "bg-sun/14 text-sun" },
  ekadashi: { en: "Ekadashi", hi: "एकादशी", dot: "bg-mint", chip: "bg-mint/14 text-mint" },
  vrat: { en: "Vrat", hi: "व्रत", dot: "bg-violet", chip: "bg-violet/14 text-violet" },
  sankranti: { en: "Sankranti", hi: "संक्रांति", dot: "bg-sky", chip: "bg-sky/14 text-sky" },
};

function MiniMonth({ month, events, lang, today }: { month: string; events: FestivalEvent[]; lang: Lang; today: string }) {
  const first = new Date(`${month}-01T00:00:00Z`);
  const days = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const lead = first.getUTCDay();
  const byDay = new Map<number, FestivalEvent[]>();
  for (const e of events) byDay.set(Number(e.date.slice(8)), [...(byDay.get(Number(e.date.slice(8))) ?? []), e]);
  const wd = lang === "hi" ? ["र", "सो", "मं", "बु", "गु", "शु", "श"] : ["S", "M", "T", "W", "T", "F", "S"];
  return (
    <div aria-hidden className="rounded-[22px] bg-fill p-3">
      <div className="grid grid-cols-7 gap-0.5 text-center text-[10px] font-semibold text-ink-3">
        {wd.map((w, i) => (
          <span key={i} className="py-1">
            {w}
          </span>
        ))}
        {Array.from({ length: lead }, (_, i) => (
          <span key={`b${i}`} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const d = i + 1;
          const list = byDay.get(d) ?? [];
          const big = list.some((e) => e.kind === "festival");
          const iso = `${month}-${String(d).padStart(2, "0")}`;
          return (
            <span key={d} className={cx("relative grid h-8 place-items-center rounded-[9px] text-[11px] tnum", big ? "bg-sun/18 font-semibold text-ink" : list.length ? "font-semibold text-ink" : "text-ink-3", iso === today && "ring-1 ring-violet")}>
              {d}
              {list.length ? (
                <span className="absolute bottom-0.5 flex gap-0.5">
                  {[...new Set(list.map((e) => e.kind))].slice(0, 3).map((k) => (
                    <span key={k} className={cx("size-1 rounded-full", KIND[k].dot)} />
                  ))}
                </span>
              ) : null}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** The year's festivals: what's next, filters, and each month as a mini calendar beside its list. */
export function FestivalMonths({ events, year, linkMajor = true, lang = "en", showNext = true }: { events: FestivalEvent[]; year: number; linkMajor?: boolean; lang?: Lang; showNext?: boolean }) {
  const hi = lang === "hi";
  const intl = hi ? "hi-IN" : "en-IN";
  const [kinds, setKinds] = useState<Kind[] | null>(null);
  const now = useNow();
  const today = now ? new Date(now.getTime() + 330 * 60000).toISOString().slice(0, 10) : "";
  const present = [...new Set(events.map((e) => e.kind))] as Kind[];
  const shown = kinds ? events.filter((e) => kinds.includes(e.kind)) : events;
  const months = new Map<string, FestivalEvent[]>();
  for (const e of shown) months.set(e.date.slice(0, 7), [...(months.get(e.date.slice(0, 7)) ?? []), e]);
  // "Next" means the next festival, or the next item when the list has none (the Ekadashi list).
  const headline: Kind = present.includes("festival") ? "festival" : (present[0] ?? "festival");
  const next = today ? events.find((e) => e.kind === headline && e.date >= today) : undefined;
  const after = next ? events.filter((e) => e.kind === headline && e.date > next.date).slice(0, 3) : [];
  const nameOf = (e: FestivalEvent) => (hi ? e.name.hi : e.name.en);
  const toggle = (k: Kind) => setKinds((cur) => (cur && cur.length === 1 && cur[0] === k ? null : [k]));

  return (
    <div className="mt-8">
      {showNext && next ? (
        <section className="instrument relative overflow-hidden rounded-[32px] p-5 sm:p-7" aria-label={L(lang, "Next festival", "अगला पर्व")}>
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div>
              <p className="flex items-center gap-2 text-micro font-semibold tracking-wide text-ink-3 uppercase">
                {headline === "festival" ? L(lang, "Next festival", "अगला पर्व") : L(lang, `Next ${KIND[headline].en}`, `अगली ${KIND[headline].hi}`)} <DaysLeft date={next.date} lang={lang} />
              </p>
              <p className="mt-3 text-[2.2rem] leading-[1.05] font-semibold tracking-tight sm:text-[2.8rem]">{nameOf(next)}</p>
              <p className="mt-1 text-body-lg text-ink-2">{hi ? next.name.en : next.name.hi}</p>
              <p className="mt-3 text-body font-semibold">{new Intl.DateTimeFormat(intl, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${next.date}T00:00:00Z`))}</p>
              {next.window ? (
                <p className="mt-1 text-body-sm text-ink-2">
                  {L(lang, "Break the fast next day", "पारण अगले दिन")} {formatTime(next.window.start, lang, "Asia/Kolkata")} – {formatTime(next.window.end, lang, "Asia/Kolkata")}
                </p>
              ) : null}
              {linkMajor && headline === "festival" ? (
                <Link href={`${lp(lang)}/festivals/${next.date.slice(0, 4)}/${next.id}`} className="mt-4 inline-flex items-center gap-1.5 text-body-sm font-semibold text-violet hover:underline">
                  {L(lang, "Timings and why this date", "मुहूर्त और तिथि-निर्णय")} <ArrowRight className="size-4" aria-hidden />
                </Link>
              ) : null}
            </div>
            {after.length ? (
              <ul className="grid gap-2">
                {after.map((e) => {
                  const d = new Date(`${e.date}T00:00:00Z`);
                  return (
                    <li key={e.id + e.date} className="flex items-center gap-3 rounded-[18px] bg-fill p-3">
                      <span className="grid w-12 shrink-0 place-items-center rounded-[12px] bg-card-2 py-1">
                        <span className="text-body font-semibold leading-tight tnum">{d.getUTCDate()}</span>
                        <span className="text-[10px] font-semibold text-ink-3 uppercase">{new Intl.DateTimeFormat(intl, { month: "short", timeZone: "UTC" }).format(d)}</span>
                      </span>
                      <span className="min-w-0 flex-1 text-body-sm font-semibold">{nameOf(e)}</span>
                      <DaysLeft date={e.date} lang={lang} />
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label={L(lang, "Show", "दिखाएँ")}>
        <button type="button" aria-pressed={!kinds} onClick={() => setKinds(null)} className={cx("h-10 rounded-full px-4 text-body-sm font-semibold transition-colors", !kinds ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2 hover:text-ink")}>
          {L(lang, "Everything", "सभी")}
        </button>
        {present.map((k) => (
          <button key={k} type="button" aria-pressed={kinds?.[0] === k} onClick={() => toggle(k)} className={cx("inline-flex h-10 items-center gap-2 rounded-full px-4 text-body-sm font-semibold transition-colors", kinds?.[0] === k ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2 hover:text-ink")}>
            <span className={cx("size-2.5 rounded-full", KIND[k].dot)} aria-hidden />
            {KIND[k][lang]}
          </button>
        ))}
      </div>
      <nav aria-label={L(lang, "Months", "महीने")} className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto">
        {[...months.keys()].map((m) => (
          <a key={m} href={`#m-${m}`} className="shrink-0 rounded-full bg-fill px-3 py-1.5 text-caption font-semibold text-ink-2 hover:bg-fill-2 hover:text-ink">
            {new Intl.DateTimeFormat(intl, { month: "short", timeZone: "UTC" }).format(new Date(`${m}-01T00:00:00Z`))}
          </a>
        ))}
      </nav>

      <div className="mt-6 flex flex-col gap-8">
        {[...months.entries()].map(([m, list]) => (
          <section key={m} id={`m-${m}`} className="scroll-mt-28" aria-labelledby={`h-${m}`}>
            <h2 id={`h-${m}`} className="text-title-2">
              {new Intl.DateTimeFormat(intl, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${m}-01T00:00:00Z`))}
            </h2>
            <div className="mt-3 grid items-start gap-4 md:grid-cols-[15rem_minmax(0,1fr)]">
              <div className="hidden md:block md:sticky md:top-28">
                <MiniMonth month={m} events={list} lang={lang} today={today} />
              </div>
              <ol className="surface divide-y divide-line rounded-[26px] px-4 sm:px-5">
                {list.map((e) => {
                  const d = new Date(`${e.date}T00:00:00Z`);
                  const major = e.kind === "festival";
                  const title = <span className={cx("text-body font-semibold", major && "text-[1.05rem]")}>{nameOf(e)}</span>;
                  return (
                    <li key={e.id + e.date} className={cx("grid grid-cols-[3.4rem_minmax(0,1fr)] gap-4 py-3.5", e.date < today && "opacity-55")}>
                      <span className={cx("grid h-fit place-items-center rounded-[14px] py-1.5 text-center", major ? "bg-sun/16" : "bg-fill")}>
                        <span className="text-[1.25rem] leading-none font-semibold tnum">{d.getUTCDate()}</span>
                        <span className="mt-0.5 text-[10px] font-semibold text-ink-3 uppercase">{new Intl.DateTimeFormat(intl, { weekday: "short", timeZone: "UTC" }).format(d)}</span>
                      </span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-2">
                          {linkMajor && major ? (
                            <Link href={`${lp(lang)}/festivals/${year}/${e.id}`} className="hover:underline">
                              {title}
                            </Link>
                          ) : (
                            title
                          )}
                          <span className={cx("rounded-full px-2 py-0.5 text-micro font-semibold", KIND[e.kind].chip)}>{KIND[e.kind][lang]}</span>
                          {e.date === today ? <span className="rounded-full bg-violet px-2 py-0.5 text-micro font-semibold text-white">{L(lang, "Today", "आज")}</span> : null}
                        </span>
                        <span className="mt-0.5 block text-caption text-ink-3">{hi ? e.name.en : e.name.hi}</span>
                        {e.window ? (
                          <span className="mt-1 block text-body-sm text-ink-2">
                            {L(lang, "Break the fast next day", "पारण अगले दिन")} <span className="font-semibold tnum">{formatTime(e.window.start, lang, "Asia/Kolkata")} – {formatTime(e.window.end, lang, "Asia/Kolkata")}</span>
                          </span>
                        ) : null}
                        {hi ? null : <span className="mt-0.5 block text-caption text-ink-3">{e.rule}</span>}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
