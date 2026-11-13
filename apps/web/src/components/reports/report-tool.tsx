"use client";

import { Lock, Sparkles, UserPlus, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { type ChosenPlace, PlaceCombobox } from "@/components/birth-form";
import { cx, Field, Input } from "@/components/ui/primitives";
import { type Birth, BirthInput, birthReady, Chip, EMPTY_BIRTH, WPanel } from "@/components/world/kit";
import { WorldIcon } from "@/components/world/world-icon";
import { babyNameReport, careerReport, marriageReport, type PersonInput, type Report, weddingReport, yearReport } from "@/lib/reports/build";
import { useT } from "@/lib/i18n";
import { type ReportKind, reportByKind } from "@/lib/reports/catalog";
import { useNow } from "@/lib/use-now";
import { ReportDoc } from "./report-doc";

/**
 * Payment pages per report. Set these to Razorpay (or similar) payment pages whose
 * success redirect is /reports/thank-you?r=<slug>. Until set, the button explains
 * that checkout opens soon. Referenced one by one so Next inlines them at build.
 */
export const CHECKOUT: Record<ReportKind, string> = {
  marriage: process.env.NEXT_PUBLIC_REPORT_CHECKOUT_MARRIAGE || "",
  career: process.env.NEXT_PUBLIC_REPORT_CHECKOUT_CAREER || "",
  "year-2027": process.env.NEXT_PUBLIC_REPORT_CHECKOUT_YEAR || "",
  "baby-name": process.env.NEXT_PUBLIC_REPORT_CHECKOUT_BABY || "",
  "wedding-muhurat": process.env.NEXT_PUBLIC_REPORT_CHECKOUT_WEDDING || "",
};

/* ------------------------------------------------------------------ */
/* Unlocks and saved inputs (this device only)                           */
/* ------------------------------------------------------------------ */

const UNLOCK_KEY = "kn-reports";
const listeners = new Set<() => void>();
const readUnlocks = (): string => {
  try {
    return localStorage.getItem(UNLOCK_KEY) ?? "[]";
  } catch {
    return "[]";
  }
};
export function addUnlock(kinds: ReportKind[]) {
  try {
    const cur = JSON.parse(readUnlocks()) as string[];
    localStorage.setItem(UNLOCK_KEY, JSON.stringify([...new Set([...cur, ...kinds])]));
  } catch {
    /* storage blocked */
  }
  listeners.forEach((l) => l());
}
function useUnlocked(kind: ReportKind) {
  const raw = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    readUnlocks,
    () => "[]",
  );
  return useMemo(() => {
    try {
      return (JSON.parse(raw) as string[]).includes(kind);
    } catch {
      return false;
    }
  }, [raw, kind]);
}

const inputListeners = new Set<() => void>();
const readInput = (kind: ReportKind) => {
  try {
    return localStorage.getItem(`kn-report-input-${kind}`);
  } catch {
    return null;
  }
};
/** Saved details, read once per render pass. null while server-rendering and on first hydration. */
function useSavedInput(kind: ReportKind): Saved | null {
  const raw = useSyncExternalStore(
    (cb) => {
      inputListeners.add(cb);
      return () => inputListeners.delete(cb);
    },
    () => readInput(kind),
    () => null,
  );
  return useMemo(() => {
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Saved;
    } catch {
      return null;
    }
  }, [raw]);
}

const saveInput = (kind: ReportKind, v: unknown) => {
  try {
    localStorage.setItem(`kn-report-input-${kind}`, JSON.stringify(v));
  } catch {
    /* ignore */
  }
};
const toPerson = (name: string, b: Birth, fallback?: ChosenPlace | null): PersonInput => {
  const place = b.place ?? fallback!;
  return { name: name.trim(), date: b.date, time: b.timeKnown && b.time ? b.time : null, place: { name: place.name, latitude: place.latitude, longitude: place.longitude, timeZone: place.timeZone } };
};

/* ------------------------------------------------------------------ */
/* Unlock button                                                         */
/* ------------------------------------------------------------------ */

export function UnlockButton({ kind, className, hidePrice = false }: { kind: ReportKind; className?: string; hidePrice?: boolean }) {
  const info = reportByKind(kind);
  const bought = useUnlocked(kind);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const cls = cx("pro-glow pressable inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-body font-semibold", className);
  /* The paywall sets the price in large type right beside this button, so
     repeating it on the button reads as two prices. */
  const label = (
    <>
      <Lock className="size-4" aria-hidden /> {hidePrice ? "Unlock my report" : `Unlock full report · ₹${info.price}`}
    </>
  );
  if (bought) {
    return (
      <a href="#build" className={cls}>
        <Sparkles className="size-4" aria-hidden /> Open your report
      </a>
    );
  }
  if (CHECKOUT[kind]) {
    return (
      <a href={CHECKOUT[kind]} className={cls}>
        {label}
      </a>
    );
  }
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cls}>
        {label}
      </button>
      <dialog ref={ref} onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && setOpen(false)} aria-labelledby={`soon-${kind}`} className="pro-dialog m-auto w-[min(440px,calc(100vw-32px))] rounded-[30px] bg-transparent p-0 text-ink backdrop:bg-black/50">
        <div className="pro-frame relative overflow-hidden rounded-[30px] p-6">
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute end-4 top-4 grid size-9 place-items-center rounded-full bg-fill-2 text-ink-2 hover:text-ink">
            <X className="size-4" aria-hidden />
          </button>
          <WorldIcon name={info.icon} size={56} />
          <h2 id={`soon-${kind}`} className="mt-3 text-title-2">
            {info.title} · ₹{info.price}
          </h2>
          <p className="mt-1.5 text-body-sm text-ink-2">Secure checkout opens on launch day. Your report is already calculated on this device and will unlock as soon as payment goes live.</p>
          <div className="mt-6 grid gap-2.5">
            <a href={`mailto:hello@kundlinaksha.com?subject=${encodeURIComponent(`Notify me: ${info.title}`)}`} className="pro-glow pressable inline-flex h-12 items-center justify-center gap-2 rounded-full text-body font-semibold">
              <Sparkles className="size-4" aria-hidden /> Email me when it opens
            </a>
            <Link href={`/reports/${info.slug}/sample`} className="pressable inline-flex h-12 items-center justify-center rounded-full bg-fill-2 text-body font-semibold hover:bg-hover">
              See a full sample report
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Builder                                                               */
/* ------------------------------------------------------------------ */

type Saved = { name?: string; birth?: Birth; partner?: { name: string; birth: Birth } | null; gender?: "m" | "f" | "any"; city?: ChosenPlace | null; start?: string; months?: number; partnerName?: string };

function nextMonths(now: Date, n = 13) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + i, 1));
    return { value: d.toISOString().slice(0, 7), label: new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" }).format(d) };
  });
}

/** Keyed so that details saved before checkout remount the form with them, with no hydration mismatch. */
export function ReportBuilder({ kind }: { kind: ReportKind }) {
  const saved = useSavedInput(kind);
  return <BuilderForm key={saved ? "saved" : "fresh"} kind={kind} initial={saved} />;
}

function BuilderForm({ kind, initial }: { kind: ReportKind; initial: Saved | null }) {
  const id = useId();
  /* The report is written in whichever language the site is switched to. */
  const { locale } = useT();
  const loc: "en" | "hi" = locale === "hi" ? "hi" : "en";
  const info = reportByKind(kind);
  const unlocked = useUnlocked(kind);
  const clock = useNow();
  const s0 = initial;
  const [name, setName] = useState(s0?.name ?? "");
  const [birth, setBirth] = useState<Birth>(s0?.birth ?? EMPTY_BIRTH);
  const [withPartner, setWithPartner] = useState(!!s0?.partner);
  const [pName, setPName] = useState(s0?.partner?.name ?? "");
  const [pBirth, setPBirth] = useState<Birth>(s0?.partner?.birth ?? EMPTY_BIRTH);
  const [gender, setGender] = useState<"m" | "f" | "any">(s0?.gender ?? "any");
  const [city, setCity] = useState<ChosenPlace | null>(s0?.city ?? null);
  const [start, setStart] = useState(s0?.start ?? "");
  const [months, setMonths] = useState(s0?.months ?? 12);
  const [report, setReport] = useState<Report | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const docRef = useRef<HTMLDivElement>(null);

  const monthOptions = useMemo(() => (clock ? nextMonths(clock) : []), [clock]);
  const startMonth = start || monthOptions[0]?.value || "";
  const wedding = kind === "wedding-muhurat";
  const ready = wedding ? birthReady(birth) && birthReady(pBirth) && !!city && !!startMonth : kind === "baby-name" ? birthReady(birth, { time: true, place: true }) && birth.timeKnown : birthReady(birth, { time: true, place: true }) && (!withPartner || birthReady(pBirth, { place: true }));

  const generate = () => {
    if (!ready) return;
    setBusy(true);
    setError(null);
    saveInput(kind, { name, birth, partner: withPartner || wedding ? { name: pName, birth: pBirth } : null, gender, city, start: startMonth, months } satisfies Saved);
    window.setTimeout(() => {
      try {
        const now = new Date();
        const me = toPerson(name, birth, city);
        const r =
          kind === "marriage"
            ? marriageReport(me, withPartner ? toPerson(pName, pBirth) : null, now, loc)
            : kind === "career"
              ? careerReport(me, now, loc)
              : kind === "year-2027"
                ? yearReport(me, 2027, now, loc)
                : kind === "baby-name"
                  ? babyNameReport(me, gender, now, loc)
                  : weddingReport(toPerson(name || "Bride", birth, city), toPerson(pName || "Groom", pBirth, city), { name: city!.name, latitude: city!.latitude, longitude: city!.longitude, timeZone: city!.timeZone }, startMonth, months, now, loc);
        setReport(r);
        window.setTimeout(() => docRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong while calculating.");
      } finally {
        setBusy(false);
      }
    }, 40);
  };

  return (
    <div className="flex flex-col gap-6">
      <WPanel className="report-form" tone={info.tone}>
        <div className="flex items-center gap-3">
          <WorldIcon name={info.icon} size={44} />
          <div>
            <h2 className="text-title-3">{wedding ? "The couple's details" : kind === "baby-name" ? "Your baby's details" : "Your birth details"}</h2>
            <p className="text-body-sm text-ink-2">{info.needs}</p>
          </div>
        </div>
        <div className={cx("mt-5 grid gap-6", (withPartner || wedding) && "lg:grid-cols-2")}>
          <div className="flex flex-col gap-4">
            <Field label={wedding ? "Bride's name" : kind === "baby-name" ? "Baby's name or surname (optional)" : "Your name"} htmlFor={`${id}-n`}>
              <Input id={`${id}-n`} value={name} onChange={(e) => setName(e.target.value)} placeholder={wedding ? "e.g. Ananya" : kind === "baby-name" ? "e.g. Baby Mehta" : "e.g. Ananya Sharma"} autoComplete="off" />
            </Field>
            <BirthInput value={birth} onChange={setBirth} needPlace={!wedding} timeHint={kind === "baby-name" ? "Needed: the time decides the lucky syllable." : wedding ? "Optional; makes the birth star exact." : undefined} />
          </div>
          {withPartner || wedding ? (
            <div className="flex flex-col gap-4">
              <Field label={wedding ? "Groom's name" : "Partner's name"} htmlFor={`${id}-p`}>
                <div className="flex gap-2">
                  <Input id={`${id}-p`} value={pName} onChange={(e) => setPName(e.target.value)} placeholder="e.g. Rahul" autoComplete="off" />
                  {!wedding ? (
                    <button type="button" onClick={() => setWithPartner(false)} aria-label="Remove partner" className="pressable grid size-12 shrink-0 place-items-center rounded-full bg-fill-2">
                      <X className="size-4" />
                    </button>
                  ) : null}
                </div>
              </Field>
              <BirthInput value={pBirth} onChange={setPBirth} needPlace={!wedding} timeHint="Optional; makes the birth star exact." />
            </div>
          ) : null}
        </div>
        {kind === "marriage" && !withPartner ? (
          <button
            type="button"
            onClick={() => setWithPartner(true)}
            className="pressable mt-4 flex w-full items-center gap-2.5 rounded-[16px] bg-fill-2 px-4 py-3 text-start text-body-sm font-semibold sm:w-auto sm:rounded-full sm:py-2.5"
          >
            <UserPlus className="size-4 shrink-0" aria-hidden />
            <span className="min-w-0">
              Add your partner <span className="font-normal text-ink-2">for the full 36-guna match</span>
            </span>
          </button>
        ) : null}
        {kind === "baby-name" ? (
          <div className="mt-4">
            <p className="text-body-sm font-medium text-ink-2">Names for</p>
            <div className="mt-2 flex gap-2">
              {(
                [
                  ["f", "A girl"],
                  ["m", "A boy"],
                  ["any", "Both"],
                ] as const
              ).map(([g, l]) => (
                <Chip key={g} active={gender === g} onClick={() => setGender(g)}>
                  {l}
                </Chip>
              ))}
            </div>
          </div>
        ) : null}
        {wedding ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,0.8fr)]">
            <Field label="Wedding city" htmlFor={`${id}-city`}>
              <PlaceCombobox id={`${id}-city`} value={city} onChange={setCity} locale="en" />
            </Field>
            <Field label="Starting from" htmlFor={`${id}-m`}>
              <select id={`${id}-m`} value={startMonth} onChange={(e) => setStart(e.target.value)} className="h-12 w-full rounded-[14px] border border-line-2 bg-card px-3 text-body">
                {monthOptions.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Window" htmlFor={`${id}-w`}>
              <select id={`${id}-w`} value={months} onChange={(e) => setMonths(Number(e.target.value))} className="h-12 w-full rounded-[14px] border border-line-2 bg-card px-3 text-body">
                {[3, 6, 9, 12].map((m) => (
                  <option key={m} value={m}>
                    {m} months
                  </option>
                ))}
              </select>
            </Field>
          </div>
        ) : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <button
            type="button"
            onClick={generate}
            disabled={!ready || busy}
            className="pro-glow pressable inline-flex h-13 min-h-12 w-full items-center justify-center gap-2 rounded-full px-7 text-body font-semibold disabled:opacity-50 sm:w-auto sm:justify-start"
          >
            <Sparkles className="size-4" aria-hidden /> {busy ? "Calculating your report…" : report ? "Update my report" : "Create my report"}
          </button>
          <p className="text-caption text-ink-3">Free preview instantly · calculated on your device · nothing is uploaded</p>
        </div>
        {error ? <p className="mt-3 text-body-sm text-rose">{error}</p> : null}
      </WPanel>

      {busy ? (
        <div className="report-busy surface flex items-center gap-4 rounded-[24px] p-5" aria-live="polite">
          <span className="report-spinner size-10 shrink-0 rounded-full" aria-hidden />
          <div>
            <p className="text-body font-semibold">Reading your chart</p>
            <p className="text-body-sm text-ink-2">{wedding ? "Scoring every day in your window for both birth stars…" : "Calculating dashas, divisional charts and transits…"}</p>
          </div>
        </div>
      ) : null}

      {report ? (
        <div ref={docRef} className="scroll-mt-24">
          {!unlocked ? (
            <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[22px] bg-fill px-5 py-3">
              <p className="text-body-sm text-ink-2">
                <span className="font-semibold text-ink">Free preview.</span> {report.sections.filter((s) => s.free).length} of {report.sections.length} sections are open.
              </p>
              <UnlockButton kind={kind} className="h-10 px-5 text-body-sm" />
            </div>
          ) : null}
          <ReportDoc report={report} unlocked={unlocked} cta={<UnlockButton kind={kind} hidePrice />} variant="patri" />
        </div>
      ) : null}
    </div>
  );
}

/** The thank-you page marks the purchase on this device and sends the buyer back to their report. */
export function ThankYou({ slugs }: { slugs: Record<string, ReportKind[]> }) {
  const [done, setDone] = useState<ReportKind[] | null>(null);
  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get("r") ?? "";
    const kinds = slugs[r] ?? [];
    if (kinds.length) addUnlock(kinds);
    setDone(kinds); // eslint-disable-line react-hooks/set-state-in-effect -- reads the URL once on arrival
  }, [slugs]);
  if (done === null) return null;
  if (!done.length) return <p className="text-body text-ink-2">We couldn&apos;t tell which report you bought. Please write to hello@kundlinaksha.com and we will unlock it for you.</p>;
  return (
    <div className="flex flex-col items-center gap-3">
      {done.map((k) => {
        const info = reportByKind(k);
        return (
          <Link key={k} href={`/reports/${info.slug}#build`} className="pro-glow pressable inline-flex h-12 items-center gap-2 rounded-full px-6 text-body font-semibold">
            <Sparkles className="size-4" aria-hidden /> Open my {info.short}
          </Link>
        );
      })}
    </div>
  );
}
