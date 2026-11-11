"use client";

import { Check, ChevronDown, MapPin, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { cx } from "@/components/ui/primitives";
import { CITIES, type SiteCity, STATE_HI } from "@/lib/site/cities";

type Lang = "en" | "hi";
const L = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);
const POPULAR = ["delhi", "mumbai", "bengaluru", "kolkata", "chennai", "hyderabad", "pune", "ahmedabad", "jaipur", "lucknow", "varanasi", "patna"];
const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

/** Remember the last city so other pages can default to it. */
export function rememberCity(slug: string) {
  try {
    localStorage.setItem("naksha-city", slug);
  } catch {}
}

function CityDialog({ open, onClose, current, lang, onPick }: { open: boolean; onClose: () => void; current: string; lang: Lang; onPick: (c: SiteCity) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      requestAnimationFrame(() => input.current?.focus());
    }
    if (!open && d.open) d.close();
  }, [open]);

  const name = (c: SiteCity) => (lang === "hi" ? c.hi || c.name : c.name);
  const other = (c: SiteCity) => (lang === "hi" ? c.name : c.hi);
  const state = (s: string) => (lang === "hi" ? (STATE_HI[s] ?? s) : s);
  const results = useMemo(() => {
    const n = norm(q.trim());
    if (!n) return [];
    return CITIES.filter((c) => norm(c.name).includes(n) || c.hi.includes(q.trim()) || norm(c.state).includes(n) || (STATE_HI[c.state] ?? "").includes(q.trim())).sort((a, b) => Number(!norm(a.name).startsWith(n)) - Number(!norm(b.name).startsWith(n)));
  }, [q]);
  const byState = useMemo(() => {
    const m = new Map<string, SiteCity[]>();
    for (const c of [...CITIES].sort((a, b) => a.name.localeCompare(b.name))) m.set(c.state, [...(m.get(c.state) ?? []), c]);
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, []);

  const cityButton = (c: SiteCity, compact = false) => {
    const on = c.slug === current;
    return (
      <button
        type="button"
        onClick={() => onPick(c)}
        aria-current={on || undefined}
        className={cx(
          "city-option group flex w-full items-center gap-2.5 rounded-[14px] text-start transition-colors",
          compact ? "px-3 py-2" : "px-3.5 py-2.5",
          on ? "bg-violet/14 text-ink ring-1 ring-violet/50" : "hover:bg-hover",
        )}
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate text-body-sm font-semibold">{name(c)}</span>
          {!compact ? <span className="block truncate text-caption text-ink-3">{other(c)}</span> : null}
        </span>
        {on ? <Check className="size-4 shrink-0 text-violet" strokeWidth={2.6} aria-hidden /> : null}
      </button>
    );
  };

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} aria-labelledby="city-dialog-title" className="city-dialog bg-transparent p-0 text-ink backdrop:bg-black/55">
      <div className="city-sheet flex max-h-[min(720px,86dvh)] flex-col overflow-hidden rounded-[30px] border border-line-2 bg-card shadow-[0_40px_90px_-30px_rgb(0_0_0/0.6)]">
        <div className="relative border-b border-line px-5 pt-5 pb-4 sm:px-6">
          <span className="mx-auto mb-3 block h-1.5 w-10 rounded-full bg-fill-2 sm:hidden" aria-hidden />
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="city-dialog-title" className="text-title-2">
                {L(lang, "Choose your city", "अपना शहर चुनें")}
              </h2>
              <p className="mt-1 text-body-sm text-ink-2">{L(lang, "Every timing is calculated from your city's own sunrise.", "सारे समय आपके शहर के सूर्योदय के हिसाब से निकाले जाते हैं।")}</p>
            </div>
            <button type="button" onClick={onClose} aria-label={L(lang, "Close", "बंद करें")} className="grid size-10 shrink-0 place-items-center rounded-full bg-fill-2 text-ink-2 hover:text-ink">
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <label className="mt-4 flex h-12 items-center gap-2.5 rounded-[16px] bg-fill-2 px-4 focus-within:ring-2 focus-within:ring-violet/50">
            <Search className="size-4 shrink-0 text-ink-3" aria-hidden />
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && results[0]) onPick(results[0]);
              }}
              placeholder={L(lang, "Search city or state", "शहर या राज्य खोजें")}
              aria-label={L(lang, "Search city or state", "शहर या राज्य खोजें")}
              className="min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-ink-3"
            />
            {q ? (
              <button type="button" onClick={() => setQ("")} className="text-caption font-semibold text-ink-3 hover:text-ink">
                {L(lang, "Clear", "हटाएँ")}
              </button>
            ) : null}
          </label>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pt-3 pb-5 sm:px-4">
          {q.trim() ? (
            results.length ? (
              <ul className="grid gap-1 sm:grid-cols-2">
                {results.map((c) => (
                  <li key={c.slug}>
                    <button type="button" onClick={() => onPick(c)} className={cx("flex w-full items-center gap-3 rounded-[14px] px-3.5 py-2.5 text-start hover:bg-hover", c.slug === current && "bg-violet/14")}>
                      <MapPin className="size-4 shrink-0 text-violet" aria-hidden />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-body-sm font-semibold">
                          {name(c)} <span className="font-normal text-ink-3">· {other(c)}</span>
                        </span>
                        <span className="block truncate text-caption text-ink-3">{state(c.state)}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-3 py-8 text-center text-body-sm text-ink-2">{L(lang, "No city found. Choose the nearest one: timings change by only a few minutes per 100 km.", "यह शहर सूची में नहीं है। सबसे पास का शहर चुन लें, 100 किमी की दूरी पर समय में बस कुछ मिनट का फ़र्क आता है।")}</p>
            )
          ) : (
            <>
              <p className="px-2 pb-2 text-micro font-semibold tracking-wide text-ink-3 uppercase">{L(lang, "Popular", "लोकप्रिय")}</p>
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {POPULAR.map((s) => CITIES.find((c) => c.slug === s)!).map((c) => (
                  <li key={c.slug}>
                    {cityButton(c)}
                  </li>
                ))}
              </ul>
              <p className="mt-5 px-2 pb-1 text-micro font-semibold tracking-wide text-ink-3 uppercase">{L(lang, "All cities by state", "राज्य के अनुसार सभी शहर")}</p>
              {byState.map(([st, list]) => (
                <section key={st} className="mt-2">
                  <h3 className="sticky top-0 z-10 bg-card/95 px-2 py-1.5 text-caption font-semibold text-ink-2 backdrop-blur">{state(st)}</h3>
                  <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3">
                    {list.map((c) => (
                      <li key={c.slug}>
                        {cityButton(c, true)}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}

/**
 * The city in a page title, as a button: tap it to switch cities in a searchable sheet.
 * With `base`, picking a city opens that city's page; with `onSelect`, it just reports the choice.
 */
export function CityPicker({ current, base, lang = "en", onSelect, variant = "title" }: { current: string; base?: string; lang?: Lang; onSelect?: (slug: string) => void; variant?: "title" | "field" | "chip" }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const city = CITIES.find((c) => c.slug === current) ?? CITIES[0]!;
  const label = lang === "hi" ? city.hi || city.name : city.name;
  const pick = (c: SiteCity) => {
    rememberCity(c.slug);
    setOpen(false);
    if (onSelect) onSelect(c.slug);
    else if (base && c.slug !== current) router.push(`${base}/${c.slug}`);
  };
  const aria = L(lang, `Change city (now ${city.name})`, `शहर बदलें (अभी ${label})`);
  return (
    <>
      {variant === "title" ? (
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={aria} className="city-trigger group inline-flex items-baseline gap-1.5 rounded-[12px] text-violet">
          <span className="underline decoration-violet/40 decoration-dashed decoration-2 underline-offset-[0.18em] transition-colors group-hover:decoration-violet">{label}</span>
          <ChevronDown className="size-[0.62em] translate-y-[0.06em] self-center transition-transform group-hover:translate-y-[0.12em]" strokeWidth={2.6} aria-hidden />
        </button>
      ) : variant === "chip" ? (
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={aria} className="pressable inline-flex h-10 items-center gap-2 rounded-full bg-fill-2 ps-3 pe-3.5 text-body-sm font-semibold hover:bg-hover">
          <MapPin className="size-4 text-violet" aria-hidden />
          {label}
          <span className="text-ink-3">· {L(lang, "Change", "बदलें")}</span>
        </button>
      ) : (
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={aria} className="flex h-12 min-w-56 items-center gap-2.5 rounded-[16px] bg-card-2 px-4 text-start text-body font-medium transition-colors hover:bg-card-3">
          <MapPin className="size-4 shrink-0 text-violet" aria-hidden />
          <span className="min-w-0 flex-1 truncate">{label}</span>
          <ChevronDown className="size-4 text-ink-3" aria-hidden />
        </button>
      )}
      {open ? <CityDialog open onClose={() => setOpen(false)} current={current} lang={lang} onPick={pick} /> : null}
    </>
  );
}
