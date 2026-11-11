"use client";

/**
 * Date and time fields that replace the browser's native pickers.
 * Type the value (DD / MM / YYYY, HH : MM AM/PM, with auto-advance and paste),
 * or open a calendar / clock dial. Values use the same strings as the native
 * inputs: "YYYY-MM-DD" and 24-hour "HH:MM", so they drop in anywhere.
 */
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { type ClipboardEvent, type KeyboardEvent, type ReactNode, type RefObject, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { cx } from "./primitives";

type Loc = "en" | "hi";

const TXT = {
  day: { en: "Day", hi: "दिन" },
  month: { en: "Month", hi: "महीना" },
  year: { en: "Year", hi: "वर्ष" },
  openCal: { en: "Open calendar", hi: "कैलेंडर खोलें" },
  chooseDate: { en: "Choose a date", hi: "तारीख़ चुनें" },
  chooseMonthYear: { en: "Choose month and year", hi: "महीना और वर्ष चुनें" },
  prev: { en: "Previous", hi: "पिछला" },
  next: { en: "Next", hi: "अगला" },
  today: { en: "Today", hi: "आज" },
  done: { en: "Done", hi: "हो गया" },
  hour: { en: "Hour", hi: "घंटा" },
  minute: { en: "Minute", hi: "मिनट" },
  openClock: { en: "Open clock", hi: "घड़ी खोलें" },
  chooseTime: { en: "Choose a time", hi: "समय चुनें" },
  checkDate: { en: "Check the date", hi: "तारीख़ जाँचें" },
} as const;
const tx = (k: keyof typeof TXT, l: Loc) => TXT[k][l];

const pad = (n: number, w = 2) => String(n).padStart(w, "0");
const toISO = (y: number, m: number, d: number) => `${pad(y, 4)}-${pad(m)}-${pad(d)}`;
const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
function parseISO(v: string): { y: number; m: number; d: number } | null {
  const mt = /^(\d{4})-(\d{2})-(\d{2})/.exec(v);
  if (!mt) return null;
  const y = Number(mt[1]);
  const m = Number(mt[2]);
  const d = Number(mt[3]);
  if (m < 1 || m > 12 || d < 1 || d > daysIn(y, m)) return null;
  return { y, m, d };
}
const inRange = (iso: string, min?: string, max?: string) => (!min || iso >= min) && (!max || iso <= max);
const intlLoc = (l: Loc) => (l === "hi" ? "hi-IN" : "en-IN");

/* ------------------------------------------------------------------ */
/* Popover: anchored on desktop, bottom sheet on phones                 */
/* ------------------------------------------------------------------ */

const PHONE = "(max-width: 639px)";
function subscribeMq(cb: () => void) {
  const mq = matchMedia(PHONE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const usePhone = () => useSyncExternalStore(subscribeMq, () => matchMedia(PHONE).matches, () => false);

function Popover({ anchor, open, onClose, label, children, width = 336 }: { anchor: RefObject<HTMLElement | null>; open: boolean; onClose: (restoreFocus: boolean) => void; label: string; children: ReactNode; width?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const phone = usePhone();

  useLayoutEffect(() => {
    if (!open || phone) return;
    let first = true;
    const place = () => {
      const a = anchor.current;
      const p = ref.current;
      if (!a || !p) return;
      let r = a.getBoundingClientRect();
      const h = p.offsetHeight;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let below = vh - r.bottom;
      // On open, scroll a little so the panel fits under the field instead of covering the header.
      if (first) {
        first = false;
        const need = h + 16 - below;
        if (need > 0 && r.top - need > 88) {
          window.scrollBy({ top: need, behavior: "instant" });
          r = a.getBoundingClientRect();
          below = vh - r.bottom;
        }
      }
      const left = Math.min(Math.max(8, r.left), vw - width - 8);
      const top = below >= h + 12 || below >= r.top ? r.bottom + 8 : Math.max(8, r.top - h - 8);
      p.style.top = `${top}px`;
      p.style.left = `${left}px`;
    };
    place();
    const ro = new ResizeObserver(place);
    if (ref.current) ro.observe(ref.current);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, phone, anchor, width]);

  // Keep the latest onClose without re-binding listeners (and re-focusing) on every render.
  const closeRef = useRef(onClose);
  useLayoutEffect(() => {
    closeRef.current = onClose;
  });
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (ref.current?.contains(t) || anchor.current?.contains(t)) return;
      closeRef.current(false);
    };
    const key = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        closeRef.current(true);
      }
    };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open, anchor]);
  useEffect(() => {
    if (open) ref.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
  }, [open]);

  if (!open || typeof document === "undefined") return null;
  return createPortal(
    <>
      {phone ? <div className="picker-backdrop fixed inset-0 z-[60] bg-black/40" aria-hidden /> : null}
      <div
        ref={ref}
        role="dialog"
        aria-modal={phone || undefined}
        aria-label={label}
        className={cx("glass-strong z-[61] text-ink", phone ? "picker-sheet fixed inset-x-0 bottom-0 rounded-t-[30px] px-4 pt-2.5 pb-[max(18px,env(safe-area-inset-bottom))]" : "picker-in fixed rounded-[26px] p-3.5 shadow-[0_30px_70px_-24px_rgb(0_0_0/0.5)]")}
        style={phone ? undefined : { width, top: -9999, left: -9999 }}
      >
        {phone ? <div className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-fill-2" aria-hidden /> : null}
        {children}
      </div>
    </>,
    document.body,
  );
}

/* ------------------------------------------------------------------ */
/* Calendar                                                            */
/* ------------------------------------------------------------------ */

type View = "days" | "months" | "years";

function Calendar({ value, min, max, locale, onPick, onDone }: { value: string; min?: string; max?: string; locale: Loc; onPick: (iso: string) => void; onDone: () => void }) {
  const sel = parseISO(value);
  const today = useMemo(() => {
    const n = new Date();
    return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() };
  }, []);
  const todayISO = toISO(today.y, today.m, today.d);
  const minY = parseISO(min ?? "")?.y ?? 1800;
  const maxY = parseISO(max ?? "")?.y ?? 2200;
  const startY = sel?.y ?? Math.min(maxY, Math.max(minY, today.y - 25));
  const [view, setView] = useState<View>(sel ? "days" : "years");
  const [y, setY] = useState(startY);
  const [m, setM] = useState(sel?.m ?? 1);
  const [cursor, setCursor] = useState(sel ? toISO(sel.y, sel.m, sel.d) : toISO(startY, 1, 1));
  const [yearBase, setYearBase] = useState(startY - (((startY % 20) + 20) % 20));
  const gridRef = useRef<HTMLDivElement>(null);
  const kbd = useRef(false);

  useEffect(() => {
    if (!kbd.current) return;
    kbd.current = false;
    gridRef.current?.querySelector<HTMLElement>('[data-cursor="true"]')?.focus();
  }, [cursor, view]);
  // After switching between years, months and days, keep focus inside the calendar.
  const firstView = useRef(true);
  useEffect(() => {
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    gridRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
  }, [view]);

  const monthFmt = new Intl.DateTimeFormat(intlLoc(locale), { month: "long", timeZone: "UTC" });
  const monthShort = new Intl.DateTimeFormat(intlLoc(locale), { month: "short", timeZone: "UTC" });
  const dayFmt = new Intl.DateTimeFormat(intlLoc(locale), { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const weekdays = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(intlLoc(locale), { weekday: "narrow", timeZone: "UTC" }).format(new Date(Date.UTC(2023, 0, 1 + i))));

  const goMonth = (delta: number) => {
    const d = new Date(Date.UTC(y, m - 1 + delta, 1));
    const ny = d.getUTCFullYear();
    if (ny < minY || ny > maxY) return;
    setY(ny);
    setM(d.getUTCMonth() + 1);
  };
  const nav = (dir: 1 | -1) => {
    if (view === "days") goMonth(dir);
    else if (view === "months") setY((v) => Math.min(maxY, Math.max(minY, v + dir)));
    else setYearBase((b) => b + dir * 20);
  };

  const onDayKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const c = parseISO(cursor)!;
    let next: Date | null = null;
    const at = (dd: number, mm = c.m) => new Date(Date.UTC(c.y, mm - 1, dd));
    if (e.key === "ArrowLeft") next = at(c.d - 1);
    else if (e.key === "ArrowRight") next = at(c.d + 1);
    else if (e.key === "ArrowUp") next = at(c.d - 7);
    else if (e.key === "ArrowDown") next = at(c.d + 7);
    else if (e.key === "PageUp" || e.key === "PageDown") {
      const mm = c.m + (e.key === "PageUp" ? -1 : 1);
      const base = new Date(Date.UTC(c.y, mm - 1, 1));
      next = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), Math.min(c.d, daysIn(base.getUTCFullYear(), base.getUTCMonth() + 1))));
    } else if (e.key === "Home") next = at(c.d - at(c.d).getUTCDay());
    else if (e.key === "End") next = at(c.d + 6 - at(c.d).getUTCDay());
    if (!next) return;
    e.preventDefault();
    const iso = toISO(next.getUTCFullYear(), next.getUTCMonth() + 1, next.getUTCDate());
    if (!inRange(iso, min, max)) return;
    kbd.current = true;
    setCursor(iso);
    setY(next.getUTCFullYear());
    setM(next.getUTCMonth() + 1);
  };

  const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const dim = daysIn(y, m);
  const title = view === "years" ? `${yearBase} – ${yearBase + 19}` : view === "months" ? String(y) : `${monthFmt.format(new Date(Date.UTC(y, m - 1, 1)))} ${y}`;
  const canPrev = view === "years" ? yearBase > minY : view === "months" ? y > minY : y > minY || m > 1;
  const canNext = view === "years" ? yearBase + 19 < maxY : view === "months" ? y < maxY : y < maxY || m < 12;

  return (
    <div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setView(view === "days" ? "years" : "days")}
          aria-label={tx("chooseMonthYear", locale)}
          className="me-auto inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-body font-semibold transition-colors hover:bg-hover"
        >
          <span className="tnum">{title}</span>
          <ChevronDown className={cx("size-4 text-ink-3 transition-transform duration-200", view !== "days" && "rotate-180")} aria-hidden />
        </button>
        <button type="button" onClick={() => nav(-1)} disabled={!canPrev} aria-label={tx("prev", locale)} className="grid size-10 place-items-center rounded-full text-ink-2 transition-colors hover:bg-hover hover:text-ink disabled:opacity-30">
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" onClick={() => nav(1)} disabled={!canNext} aria-label={tx("next", locale)} className="grid size-10 place-items-center rounded-full text-ink-2 transition-colors hover:bg-hover hover:text-ink disabled:opacity-30">
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>

      <div ref={gridRef} key={view} className="picker-fade mt-2">
        {view === "days" ? (
          <>
            <div className="grid grid-cols-7 text-center text-micro font-semibold text-ink-3" aria-hidden>
              {weekdays.map((w, i) => (
                <span key={i} className="py-1.5">
                  {w}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-1">
              {Array.from({ length: first }, (_, i) => (
                <span key={`b${i}`} />
              ))}
              {Array.from({ length: dim }, (_, i) => {
                const d = i + 1;
                const iso = toISO(y, m, d);
                const selected = sel !== null && iso === toISO(sel.y, sel.m, sel.d);
                const isToday = iso === todayISO;
                const isCursor = iso === cursor || (!parseISO(cursor) && d === 1);
                const ok = inRange(iso, min, max);
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={!ok}
                    tabIndex={isCursor ? 0 : -1}
                    data-cursor={isCursor || undefined}
                    data-autofocus={isCursor || undefined}
                    aria-pressed={selected}
                    aria-label={dayFmt.format(new Date(Date.UTC(y, m - 1, d)))}
                    onKeyDown={onDayKey}
                    onFocus={() => setCursor(iso)}
                    onClick={() => onPick(iso)}
                    className={cx(
                      "picker-day mx-auto grid size-10 place-items-center rounded-full text-body-sm font-semibold tnum transition-[background-color,color,transform] duration-150 disabled:opacity-25 sm:size-[42px]",
                      selected ? "bg-primary text-on-primary" : isToday ? "text-violet ring-1 ring-violet/60 hover:bg-violet/12" : "hover:bg-hover",
                    )}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
          </>
        ) : view === "months" ? (
          <div className="grid grid-cols-3 gap-2 py-1">
            {Array.from({ length: 12 }, (_, i) => {
              const mm = i + 1;
              const ok = inRange(toISO(y, mm, daysIn(y, mm)), min, undefined) && inRange(toISO(y, mm, 1), undefined, max);
              const on = sel?.y === y && sel.m === mm;
              return (
                <button
                  key={mm}
                  type="button"
                  disabled={!ok}
                  data-autofocus={(sel ? on : mm === m) || undefined}
                  onClick={() => {
                    setM(mm);
                    setCursor(toISO(y, mm, Math.min(sel?.d ?? 1, daysIn(y, mm))));
                    setView("days");
                  }}
                  className={cx("h-12 rounded-[16px] text-body-sm font-semibold transition-colors disabled:opacity-25", on ? "bg-primary text-on-primary" : "bg-fill hover:bg-fill-2")}
                >
                  {monthShort.format(new Date(Date.UTC(2023, i, 1)))}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 py-1">
            {Array.from({ length: 20 }, (_, i) => {
              const yy = yearBase + i;
              const ok = yy >= minY && yy <= maxY;
              const on = sel?.y === yy;
              return (
                <button
                  key={yy}
                  type="button"
                  disabled={!ok}
                  data-autofocus={yy === y || undefined}
                  onClick={() => {
                    setY(yy);
                    setView("months");
                  }}
                  className={cx("h-11 rounded-[14px] text-body-sm font-semibold tnum transition-colors disabled:opacity-25", on ? "bg-primary text-on-primary" : yy === today.y ? "text-violet ring-1 ring-violet/50 hover:bg-violet/12" : "bg-fill hover:bg-fill-2")}
                >
                  {yy}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
        {inRange(todayISO, min, max) ? (
          <button type="button" onClick={() => onPick(todayISO)} className="h-9 rounded-full px-3.5 text-body-sm font-semibold text-violet transition-colors hover:bg-violet/12">
            {tx("today", locale)}
          </button>
        ) : (
          <span />
        )}
        <button type="button" onClick={onDone} className="pressable h-9 rounded-full bg-primary px-4 text-body-sm font-semibold text-on-primary">
          {tx("done", locale)}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Date field                                                          */
/* ------------------------------------------------------------------ */

interface DateParts {
  d: string;
  m: string;
  y: string;
}
const splitDate = (v: string): DateParts => {
  const p = parseISO(v);
  return p ? { d: pad(p.d), m: pad(p.m), y: pad(p.y, 4) } : { d: "", m: "", y: "" };
};
function composeDate(p: DateParts, min?: string, max?: string) {
  if (p.d.length < 1 || p.m.length < 1 || p.y.length !== 4) return "";
  const iso = toISO(Number(p.y), Number(p.m), Number(p.d));
  return parseISO(iso) && inRange(iso, min, max) ? iso : "";
}

const segClass =
  "seg-input rounded-[8px] bg-transparent py-1 text-center text-base font-medium text-ink tnum outline-none placeholder:font-normal placeholder:text-ink-3 focus:bg-violet/12 disabled:cursor-not-allowed";

function segKeys(e: KeyboardEvent<HTMLInputElement>, prev?: HTMLInputElement | null, next?: HTMLInputElement | null) {
  const el = e.currentTarget;
  if (e.key === "Backspace" && !el.value && prev) {
    e.preventDefault();
    prev.focus();
  } else if (e.key === "ArrowLeft" && el.selectionStart === 0 && prev) {
    e.preventDefault();
    prev.focus();
  } else if (e.key === "ArrowRight" && el.selectionStart === el.value.length && next) {
    e.preventDefault();
    next.focus();
  } else if ((e.key === "/" || e.key === "-" || e.key === "." || e.key === ":" || e.key === " ") && next) {
    e.preventDefault();
    next.focus();
  }
}

export function DateField({
  id,
  value,
  onChange,
  min = "1800-01-01",
  max,
  invalid,
  disabled,
  locale = "en",
  label,
}: {
  id?: string;
  value: string;
  onChange: (iso: string) => void;
  min?: string;
  max?: string;
  invalid?: boolean;
  disabled?: boolean;
  locale?: Loc;
  label?: string;
}) {
  const [parts, setParts] = useState<DateParts>(() => splitDate(value));
  const [seen, setSeen] = useState(value);
  if (value !== seen) {
    setSeen(value);
    if (value !== composeDate(parts, min, max)) setParts(splitDate(value));
  }
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const dRef = useRef<HTMLInputElement>(null);
  const mRef = useRef<HTMLInputElement>(null);
  const yRef = useRef<HTMLInputElement>(null);
  /** What the boxes show right now (state can lag one keystroke behind during a focus move). */
  const domDate = (): DateParts => ({ d: dRef.current?.value ?? parts.d, m: mRef.current?.value ?? parts.m, y: yRef.current?.value ?? parts.y });

  const emit = (next: DateParts) => {
    setParts(next);
    const iso = composeDate(next, min, max);
    if (iso !== value) {
      setSeen(iso);
      onChange(iso);
    }
  };
  const digits = (s: string, n: number) => s.replace(/\D/g, "").slice(0, n);
  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const txt = e.clipboardData.getData("text").trim();
    const dmy = /^(\d{1,2})\D(\d{1,2})\D(\d{4})$/.exec(txt);
    const ymd = /^(\d{4})\D(\d{1,2})\D(\d{1,2})$/.exec(txt);
    const hit = dmy ? { d: dmy[1]!, m: dmy[2]!, y: dmy[3]! } : ymd ? { d: ymd[3]!, m: ymd[2]!, y: ymd[1]! } : null;
    if (!hit) return;
    e.preventDefault();
    emit({ d: hit.d.padStart(2, "0"), m: hit.m.padStart(2, "0"), y: hit.y });
    yRef.current?.focus();
  };

  const iso = composeDate(parts, min, max);
  const filled = parts.d.length > 0 && parts.m.length > 0 && parts.y.length === 4;
  const bad = filled && !iso;
  const hint = iso ? new Intl.DateTimeFormat(intlLoc(locale), { weekday: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`)) : bad ? tx("checkDate", locale) : "";

  return (
    <div
      ref={wrap}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          e.preventDefault();
          (!parts.d ? dRef : !parts.m ? mRef : yRef).current?.focus();
        }
      }}
      className={cx(
        "picker-field @container flex h-14 w-full items-center rounded-[18px] border border-transparent bg-card-2 ps-3 pe-1.5 transition-[border-color,background-color,box-shadow] duration-150 hover:bg-card-3 focus-within:border-focus/60 focus-within:bg-card focus-within:ring-4 focus-within:ring-focus/15",
        (invalid || bad) && "border-rose/70",
        open && "border-focus/60 bg-card ring-4 ring-focus/15",
        disabled && "pointer-events-none opacity-50",
      )}
    >
      <div role="group" aria-label={label} className="flex items-center" dir="ltr">
        <input
          id={id}
          ref={dRef}
          aria-label={tx("day", locale)}
          inputMode="numeric"
          autoComplete="off"
          placeholder="DD"
          disabled={disabled}
          value={parts.d}
          aria-invalid={invalid || bad || undefined}
          onPaste={onPaste}
          onChange={(e) => {
            const raw = e.target.value.replace(/\D/g, "");
            if (raw.length > 2) {
              // Typed straight through or autofilled: carry the extra digits into month and year.
              const m = raw.slice(2, 4);
              const y = raw.slice(4, 8);
              emit({ d: raw.slice(0, 2), m: m || parts.m, y: y || parts.y });
              (y ? yRef : mRef).current?.focus();
              return;
            }
            let v = raw;
            if (v.length === 1 && Number(v) > 3) v = `0${v}`;
            emit({ ...parts, d: v });
            if (v.length === 2) mRef.current?.focus();
          }}
          onBlur={() => {
            // Read the boxes, not state: when the 2nd digit moves focus on, state still holds the 1st digit.
            const cur = domDate();
            if (cur.d.length === 1 && cur.d !== "0") emit({ ...cur, d: `0${cur.d}` });
          }}
          onKeyDown={(e) => segKeys(e, null, mRef.current)}
          className={cx(segClass, "w-[2.9ch]")}
        />
        <span className="text-ink-3" aria-hidden>
          /
        </span>
        <input
          ref={mRef}
          aria-label={tx("month", locale)}
          inputMode="numeric"
          autoComplete="off"
          placeholder="MM"
          disabled={disabled}
          value={parts.m}
          onPaste={onPaste}
          onChange={(e) => {
            const raw = e.target.value.replace(/\D/g, "");
            if (raw.length > 2) {
              emit({ ...parts, m: raw.slice(0, 2), y: raw.slice(2, 6) });
              yRef.current?.focus();
              return;
            }
            let v = raw;
            if (v.length === 1 && Number(v) > 1) v = `0${v}`;
            emit({ ...parts, m: v });
            if (v.length === 2) yRef.current?.focus();
          }}
          onBlur={() => {
            const cur = domDate();
            if (cur.m.length === 1 && cur.m !== "0") emit({ ...cur, m: `0${cur.m}` });
          }}
          onKeyDown={(e) => segKeys(e, dRef.current, yRef.current)}
          className={cx(segClass, "w-[3.2ch]")}
        />
        <span className="text-ink-3" aria-hidden>
          /
        </span>
        <input
          ref={yRef}
          aria-label={tx("year", locale)}
          inputMode="numeric"
          autoComplete="off"
          placeholder="YYYY"
          disabled={disabled}
          value={parts.y}
          onPaste={onPaste}
          onChange={(e) => emit({ ...parts, y: digits(e.target.value, 4) })}
          onKeyDown={(e) => segKeys(e, mRef.current, null)}
          className={cx(segClass, "w-[5ch]")}
        />
      </div>
      {/* The weekday only shows when the field is wide enough to fit it whole. */}
      <span aria-live="polite" className={cx("ms-2 min-w-0 flex-1 text-caption whitespace-nowrap", bad ? "font-semibold text-rose" : "hidden text-ink-3 @[19rem]:block")} onMouseDown={(e) => e.preventDefault()}>
        {hint}
      </span>
      <button
        ref={btn}
        type="button"
        disabled={disabled}
        aria-label={tx("openCal", locale)}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cx("ms-auto grid size-11 shrink-0 place-items-center rounded-[14px] transition-colors", open ? "bg-violet/15 text-violet" : "text-ink-2 hover:bg-hover hover:text-ink")}
      >
        <CalendarDays className="size-5" strokeWidth={2} aria-hidden />
      </button>
      <Popover
        anchor={wrap}
        open={open}
        label={tx("chooseDate", locale)}
        onClose={(restore) => {
          setOpen(false);
          if (restore) btn.current?.focus();
        }}
      >
        <Calendar
          value={iso}
          min={min}
          max={max}
          locale={locale}
          onPick={(v) => {
            emit(splitDate(v));
            setOpen(false);
            btn.current?.focus();
          }}
          onDone={() => {
            setOpen(false);
            btn.current?.focus();
          }}
        />
      </Popover>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Time field and clock dial                                            */
/* ------------------------------------------------------------------ */

type Meridiem = "AM" | "PM";
interface TimeParts {
  h: string;
  m: string;
  ap: Meridiem;
}
function splitTime(v: string): TimeParts {
  const mt = /^(\d{1,2}):(\d{2})/.exec(v);
  if (!mt) return { h: "", m: "", ap: "AM" };
  const h24 = Number(mt[1]);
  return { h: String(h24 % 12 === 0 ? 12 : h24 % 12), m: mt[2]!, ap: h24 >= 12 ? "PM" : "AM" };
}
function composeTime(p: TimeParts) {
  const h = Number(p.h);
  if (!p.h || p.m.length !== 2 || h < 1 || h > 12 || Number(p.m) > 59) return "";
  const h24 = (h % 12) + (p.ap === "PM" ? 12 : 0);
  return `${pad(h24)}:${p.m}`;
}

function Dial({ mode, parts, onSet, onHourDone, locale }: { mode: "hour" | "minute"; parts: TimeParts; onSet: (p: TimeParts) => void; onHourDone: () => void; locale: Loc }) {
  const ref = useRef<SVGSVGElement>(null);
  const drag = useRef(false);
  const C = 120;
  const R = 104;
  const NR = 82;
  const hour = Number(parts.h) || 0;
  const minute = parts.m ? Number(parts.m) : -1;
  const has = mode === "hour" ? hour > 0 : minute >= 0;
  const angle = mode === "hour" ? (hour % 12) * 30 : minute * 6;
  const rad = ((angle - 90) * Math.PI) / 180;
  const kx = C + NR * Math.cos(rad);
  const ky = C + NR * Math.sin(rad);

  const pick = (clientX: number, clientY: number) => {
    const r = ref.current!.getBoundingClientRect();
    const x = clientX - (r.left + r.width / 2);
    const y = clientY - (r.top + r.height / 2);
    let a = (Math.atan2(x, -y) * 180) / Math.PI;
    if (a < 0) a += 360;
    if (mode === "hour") {
      const h = Math.round(a / 30) % 12 || 12;
      onSet({ ...parts, h: String(h) });
    } else {
      onSet({ ...parts, m: pad(Math.round(a / 6) % 60) });
    }
  };
  const step = (d: number) => {
    if (mode === "hour") onSet({ ...parts, h: String((((hour || 12) - 1 + d + 12) % 12) + 1) });
    else onSet({ ...parts, m: pad((((minute < 0 ? 0 : minute) + d) % 60 + 60) % 60) });
  };

  return (
    <svg
      ref={ref}
      viewBox="0 0 240 240"
      role="slider"
      tabIndex={0}
      data-autofocus
      aria-label={tx(mode, locale)}
      aria-valuemin={mode === "hour" ? 1 : 0}
      aria-valuemax={mode === "hour" ? 12 : 59}
      aria-valuenow={mode === "hour" ? hour || undefined : minute >= 0 ? minute : undefined}
      className="dial mx-auto block w-full max-w-[260px] cursor-pointer touch-none rounded-full outline-none select-none focus-visible:ring-4 focus-visible:ring-focus/30"
      onPointerDown={(e) => {
        drag.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        pick(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => drag.current && pick(e.clientX, e.clientY)}
      onPointerUp={(e) => {
        if (!drag.current) return;
        drag.current = false;
        pick(e.clientX, e.clientY);
        if (mode === "hour") onHourDone();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowUp" || e.key === "ArrowRight") step(1);
        else if (e.key === "ArrowDown" || e.key === "ArrowLeft") step(-1);
        else if (e.key === "PageUp") step(mode === "hour" ? 3 : 5);
        else if (e.key === "PageDown") step(mode === "hour" ? -3 : -5);
        else if (e.key === "Enter" && mode === "hour") onHourDone();
        else return;
        e.preventDefault();
      }}
    >
      <circle cx={C} cy={C} r={R + 12} className="dial-face" />
      {has ? (
        <g className="dial-hand">
          <line x1={C} y1={C} x2={kx} y2={ky} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={C} cy={C} r="4.5" />
          <circle cx={kx} cy={ky} r="19" />
        </g>
      ) : null}
      {Array.from({ length: 12 }, (_, i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180;
        const val = mode === "hour" ? (i === 0 ? 12 : i) : i * 5;
        const on = has && (mode === "hour" ? (hour % 12) === i : minute === i * 5);
        return (
          <text key={i} x={C + NR * Math.cos(a)} y={C + NR * Math.sin(a)} dy="0.35em" textAnchor="middle" className={cx("dial-num tnum", on && "dial-num-on")}>
            {mode === "hour" ? val : pad(val)}
          </text>
        );
      })}
      {mode === "minute" && has && minute % 5 !== 0 ? <circle cx={kx} cy={ky} r="3" className="dial-dot" /> : null}
    </svg>
  );
}

function ClockPanel({ parts, onSet, onDone, locale }: { parts: TimeParts; onSet: (p: TimeParts) => void; onDone: () => void; locale: Loc }) {
  const [mode, setMode] = useState<"hour" | "minute">("hour");
  const dialWrap = useRef<HTMLDivElement>(null);
  const firstMode = useRef(true);
  useEffect(() => {
    if (firstMode.current) {
      firstMode.current = false;
      return;
    }
    dialWrap.current?.querySelector<SVGElement>("svg")?.focus({ preventScroll: true });
  }, [mode]);
  const seg = (m: "hour" | "minute", text: string) => (
    <button
      type="button"
      onClick={() => setMode(m)}
      aria-pressed={mode === m}
      aria-label={tx(m, locale)}
      className={cx("h-16 min-w-[4.2rem] rounded-[18px] px-2 text-[2.3rem] leading-none font-semibold tracking-tight tnum transition-colors", mode === m ? "bg-violet/15 text-violet" : "bg-fill text-ink hover:bg-fill-2")}
    >
      {text}
    </button>
  );
  return (
    <div>
      <div className="flex items-center justify-center gap-2">
        {seg("hour", parts.h ? pad(Number(parts.h)) : "--")}
        <span className="text-[2rem] font-semibold text-ink-3" aria-hidden>
          :
        </span>
        {seg("minute", parts.m || "--")}
        <div role="radiogroup" aria-label="AM or PM" className="ms-1 flex flex-col gap-1">
          {(["AM", "PM"] as const).map((ap) => (
            <button key={ap} type="button" role="radio" aria-checked={parts.ap === ap} onClick={() => onSet({ ...parts, ap })} className={cx("h-[30px] w-12 rounded-[10px] text-caption font-semibold transition-colors", parts.ap === ap ? "bg-primary text-on-primary" : "bg-fill text-ink-2 hover:bg-fill-2")}>
              {ap}
            </button>
          ))}
        </div>
      </div>
      <div ref={dialWrap} key={mode} className="picker-fade mt-3">
        <Dial mode={mode} parts={parts} onSet={onSet} onHourDone={() => setMode("minute")} locale={locale} />
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
        <span className="ps-1 text-caption text-ink-3">{mode === "hour" ? tx("hour", locale) : tx("minute", locale)}</span>
        <button type="button" onClick={onDone} className="pressable h-9 rounded-full bg-primary px-4 text-body-sm font-semibold text-on-primary">
          {tx("done", locale)}
        </button>
      </div>
    </div>
  );
}

export function TimeField({ id, value, onChange, invalid, disabled, locale = "en", label }: { id?: string; value: string; onChange: (hhmm: string) => void; invalid?: boolean; disabled?: boolean; locale?: Loc; label?: string }) {
  const [parts, setParts] = useState<TimeParts>(() => splitTime(value));
  const [seen, setSeen] = useState(value);
  if (value !== seen) {
    setSeen(value);
    if (value.slice(0, 5) !== composeTime(parts)) setParts(splitTime(value));
  }
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const hRef = useRef<HTMLInputElement>(null);
  const mRef = useRef<HTMLInputElement>(null);
  const domTime = (): TimeParts => ({ h: hRef.current?.value ?? parts.h, m: mRef.current?.value ?? parts.m, ap: parts.ap });

  const emit = (next: TimeParts) => {
    setParts(next);
    const v = composeTime(next);
    if (v !== value.slice(0, 5)) {
      setSeen(v);
      onChange(v);
    }
  };
  const letters = (e: KeyboardEvent<HTMLInputElement>) => {
    const k = e.key.toLowerCase();
    if (k === "a" || k === "p") {
      e.preventDefault();
      emit({ ...parts, ap: k === "a" ? "AM" : "PM" });
      return true;
    }
    return false;
  };
  const filled = parts.h.length > 0 && parts.m.length === 2;
  const bad = filled && !composeTime(parts);

  return (
    <div
      ref={wrap}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          e.preventDefault();
          (!parts.h ? hRef : mRef).current?.focus();
        }
      }}
      className={cx(
        "picker-field flex h-14 w-full items-center rounded-[18px] border border-transparent bg-card-2 ps-3 pe-1.5 transition-[border-color,background-color,box-shadow] duration-150 hover:bg-card-3 focus-within:border-focus/60 focus-within:bg-card focus-within:ring-4 focus-within:ring-focus/15",
        (invalid || bad) && "border-rose/70",
        open && "border-focus/60 bg-card ring-4 ring-focus/15",
        disabled && "pointer-events-none opacity-50",
      )}
    >
      <div role="group" aria-label={label} className="flex items-center" dir="ltr">
        <input
          id={id}
          ref={hRef}
          aria-label={tx("hour", locale)}
          inputMode="numeric"
          autoComplete="off"
          placeholder="HH"
          disabled={disabled}
          value={parts.h}
          aria-invalid={invalid || bad || undefined}
          onChange={(e) => {
            const raw = e.target.value.replace(/\D/g, "");
            if (raw.length > 2) {
              const two = Number(raw.slice(0, 2)) >= 1 && Number(raw.slice(0, 2)) <= 12;
              const h = two ? raw.slice(0, 2) : raw.slice(0, 1);
              const rest = raw.slice(h.length, h.length + 2);
              emit({ ...parts, h, m: rest.length === 2 && Number(rest) <= 59 ? rest : parts.m });
              mRef.current?.focus();
              return;
            }
            let v = raw;
            if (v.length === 2 && (Number(v) < 1 || Number(v) > 12)) v = v.slice(0, 1);
            if (v.length === 1 && Number(v) > 1) {
              emit({ ...parts, h: v });
              mRef.current?.focus();
              return;
            }
            emit({ ...parts, h: v });
            if (v.length === 2) mRef.current?.focus();
          }}
          onBlur={() => {
            const cur = domTime();
            if (cur.h === "0") emit({ ...cur, h: "" });
          }}
          onKeyDown={(e) => {
            if (letters(e)) return;
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              const h = Number(parts.h) || (e.key === "ArrowUp" ? 12 : 1);
              emit({ ...parts, h: String(((h - 1 + (e.key === "ArrowUp" ? 1 : -1) + 12) % 12) + 1) });
              return;
            }
            segKeys(e, null, mRef.current);
          }}
          className={cx(segClass, "w-[2.9ch]")}
        />
        <span className="text-ink-3" aria-hidden>
          :
        </span>
        <input
          ref={mRef}
          aria-label={tx("minute", locale)}
          inputMode="numeric"
          autoComplete="off"
          placeholder="MM"
          disabled={disabled}
          value={parts.m}
          onChange={(e) => {
            let v = e.target.value.replace(/\D/g, "").slice(0, 2);
            if (v.length === 1 && Number(v) > 5) v = `0${v}`;
            emit({ ...parts, m: v });
          }}
          onBlur={() => {
            const cur = domTime();
            if (cur.m.length === 1) emit({ ...cur, m: `0${cur.m}` });
          }}
          onKeyDown={(e) => {
            if (letters(e)) return;
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              const m = parts.m ? Number(parts.m) : 0;
              emit({ ...parts, m: pad((m + (e.key === "ArrowUp" ? 1 : -1) + 60) % 60) });
              return;
            }
            segKeys(e, hRef.current, null);
          }}
          className={cx(segClass, "w-[3.2ch]")}
        />
      </div>
      <div role="radiogroup" aria-label="AM or PM" className="ms-2 flex rounded-full bg-fill-2 p-0.5">
        {(["AM", "PM"] as const).map((ap) => (
          <button key={ap} type="button" role="radio" aria-checked={parts.ap === ap} disabled={disabled} onClick={() => emit({ ...parts, ap })} className={cx("h-8 rounded-full px-2.5 text-caption font-semibold transition-colors", parts.ap === ap ? "bg-card text-ink shadow-[0_2px_8px_-3px_rgb(0_0_0/0.35)]" : "text-ink-3 hover:text-ink")}>
            {ap}
          </button>
        ))}
      </div>
      <span className="flex-1" onMouseDown={(e) => e.preventDefault()} />
      <button
        ref={btn}
        type="button"
        disabled={disabled}
        aria-label={tx("openClock", locale)}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cx("grid size-11 shrink-0 place-items-center rounded-[14px] transition-colors", open ? "bg-violet/15 text-violet" : "text-ink-2 hover:bg-hover hover:text-ink")}
      >
        <Clock className="size-5" strokeWidth={2} aria-hidden />
      </button>
      <Popover
        anchor={wrap}
        open={open}
        width={320}
        label={tx("chooseTime", locale)}
        onClose={(restore) => {
          setOpen(false);
          if (restore) btn.current?.focus();
        }}
      >
        <ClockPanel
          parts={parts}
          onSet={emit}
          locale={locale}
          onDone={() => {
            setOpen(false);
            btn.current?.focus();
          }}
        />
      </Popover>
    </div>
  );
}
