"use client";

import { chineseSign } from "@naksha/engine";
import { Camera, ChevronLeft, Search, Shuffle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useRef, useState } from "react";
import { DateField } from "@/components/ui/date-time";
import { cx, Field } from "@/components/ui/primitives";
import { animalMatch, ANIMALS, bestMatches, ELEMENT_TEXT } from "@/lib/world/chinese";
import { DREAM_CATEGORIES, DREAMS } from "@/lib/world/dreams";
import { PALM_STEPS, type PalmStep, palmReading } from "@/lib/world/palm";
import { Chip, Eyebrow, fmtDate, Headline, Meter, ShareButton, StatTile, useStamp, WaitingOrb, WPanel } from "./kit";
import { WorldIcon } from "./world-icon";

/* ------------------------------------------------------------------ */
/* Chinese zodiac                                                         */
/* ------------------------------------------------------------------ */

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function ChineseZodiacTool() {
  const id = useId();
  const [date, setDate] = useState("");
  const [other, setOther] = useState<number | null>(null);
  const r = useMemo(() => (date ? chineseSign(date) : null), [date]);
  useStamp("/chinese-zodiac", !!r);
  const a = r ? ANIMALS[r.animal]! : null;
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <WPanel>
        <Field label="Date of birth" htmlFor={`${id}-d`} hint="Born in January or February? We use the exact Lunar New Year date.">
          <DateField id={`${id}-d`} value={date} min="1900-01-01" max="2100-12-31" onChange={setDate} label="Date of birth" locale="en" />
        </Field>
      </WPanel>
      <div aria-live="polite">
        {r && a ? (
          <div className="flex flex-col gap-4">
            <WPanel className="rise-in" tone="var(--coral)">
              <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-start">
                <span className="animal-medal grid size-36 shrink-0 place-items-center rounded-full" aria-hidden>
                  <WorldIcon name={`animal-${a.slug}`} size={104} />
                </span>
                <div className="min-w-0 flex-1">
                  <Eyebrow>
                    Year of the {a.name} · {a.chinese}
                  </Eyebrow>
                  <h2 className="mt-1 text-title-1">
                    {cap(r.element)} {a.name}
                  </h2>
                  <p className="mt-2 text-body text-ink-2">
                    {a.traits} {ELEMENT_TEXT[r.element]}
                  </p>
                  <p className="mt-2 text-body-sm text-ink-3">
                    {r.yang ? "Yang" : "Yin"} year · Chinese New Year {fmtDate(`${r.newYear}T12:00:00Z`, { day: "numeric", month: "long", year: "numeric" }, "UTC")}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <ShareButton text={`I'm a ${cap(r.element)} ${a.name} in the Chinese zodiac.`} />
              </div>
            </WPanel>
            <div className="grid gap-3 sm:grid-cols-3">
              <StatTile label="Strengths" value={<span className="text-body">{a.strengths.join(", ")}</span>} tone="var(--mint)" />
              <StatTile label="Lucky numbers" value={a.luckyNumbers.join(", ")} tone="var(--sun)" />
              <StatTile label="Lucky colours" value={<span className="text-body">{a.luckyColours.join(", ")}</span>} tone="var(--violet)" />
            </div>
            <WPanel>
              <Eyebrow>Best matches for the {a.name}</Eyebrow>
              <div className="mt-3 flex flex-wrap gap-2">
                {bestMatches(r.animal)
                  .slice(0, 4)
                  .map((m) => (
                    <span key={m.b} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-mint/12 px-4 text-body-sm font-semibold">
                      <WorldIcon name={`animal-${ANIMALS[m.b]!.slug}`} size={26} /> {ANIMALS[m.b]!.name} <span className="text-caption text-ink-3">{m.label}</span>
                    </span>
                  ))}
              </div>
              <Eyebrow>
                <span className="mt-5 block">Check a match</span>
              </Eyebrow>
              <div className="mt-2 grid grid-cols-6 gap-1.5">
                {ANIMALS.map((x, i) => (
                  <button key={x.slug} type="button" onClick={() => setOther(i)} aria-pressed={other === i} className={cx("pressable flex flex-col items-center gap-1 rounded-[14px] py-2", other === i ? "bg-primary text-on-primary" : "bg-fill hover:bg-fill-2")} title={x.name}>
                    <WorldIcon name={`animal-${x.slug}`} size={34} />
                    <span className="text-[0.62rem] font-semibold">{x.name}</span>
                  </button>
                ))}
              </div>
              {other !== null ? (
                <div className="rise-in mt-4">
                  <Meter label={`${a.name} + ${ANIMALS[other]!.name} · ${animalMatch(r.animal, other).label}`} value={animalMatch(r.animal, other).score} tone="var(--rose)" />
                  <p className="mt-2 text-body-sm text-ink-2">{animalMatch(r.animal, other).note}</p>
                </div>
              ) : null}
            </WPanel>
            <Link href={`/chinese-zodiac/${a.slug}`} className="text-body-sm font-semibold text-violet hover:underline">
              All about the {a.name}: years, love and career →
            </Link>
          </div>
        ) : (
          <WaitingOrb icon="chinese" title="Which animal are you?" body="Enter your birth date. We check the exact Lunar New Year, so January and February birthdays are right." />
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dream dictionary search                                               */
/* ------------------------------------------------------------------ */

export function DreamSearch() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const router = useRouter();
  const list = DREAMS.filter((d) => (!cat || d.category === cat) && (!q.trim() || `${d.name} ${d.slug} ${d.summary}`.toLowerCase().includes(q.trim().toLowerCase())));
  const random = () => {
    const d = DREAMS[Math.floor(Math.random() * DREAMS.length)]!;
    router.push(`/dream-meaning/${d.slug}`);
  };
  useStamp("/dream-meaning", q.trim().length > 1 || cat !== null);
  return (
    <div className="mt-8 flex flex-col gap-4">
      <WPanel className="instrument">
        <label className="relative block">
          <span className="sr-only">Search dream symbols</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-3" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="What did you dream about? e.g. snake, falling, teeth" className="h-14 w-full rounded-full bg-fill-2 ps-12 pe-4 text-body-lg outline-none focus-visible:ring-2 focus-visible:ring-focus" />
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          <Chip active={cat === null} onClick={() => setCat(null)}>
            All
          </Chip>
          {DREAM_CATEGORIES.map((c) => (
            <Chip key={c} active={cat === c} onClick={() => setCat(cat === c ? null : c)}>
              {cap(c)}
            </Chip>
          ))}
          <Chip onClick={random}>
            <Shuffle className="size-4" aria-hidden /> Surprise me
          </Chip>
        </div>
      </WPanel>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {list.map((d) => (
          <Link key={d.slug} href={`/dream-meaning/${d.slug}`} className="tool-card surface flex items-start gap-3 rounded-[22px] p-4">
            <WorldIcon name={`dream-${d.slug}`} size={48} />
            <span className="min-w-0">
              <span className="block text-body font-semibold">Dreaming of {d.name.toLowerCase()}</span>
              <span className="line-clamp-2 block text-body-sm text-ink-2">{d.summary}</span>
            </span>
          </Link>
        ))}
        {list.length === 0 ? <p className="text-body-sm text-ink-2">No symbol matches yet. Try a simpler word, like &ldquo;water&rdquo; or &ldquo;dog&rdquo;.</p> : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Palm reading                                                          */
/* ------------------------------------------------------------------ */

/** A stylised palm with the five features; the current one glows. */
function PalmArt({ step }: { step: PalmStep["id"] | null }) {
  const on = (id: PalmStep["id"]) => (step === id ? "palm-line is-on" : "palm-line");
  return (
    <svg viewBox="0 0 200 260" className="mx-auto w-full max-w-[220px]" role="img" aria-label="Palm diagram">
      <g className={step === "shape" ? "palm-hand is-on" : "palm-hand"}>
        <rect x="44" y="104" width="112" height="134" rx="42" />
        <rect x="48" y="32" width="24" height="96" rx="12" />
        <rect x="76" y="16" width="24" height="108" rx="12" />
        <rect x="104" y="24" width="24" height="100" rx="12" />
        <rect x="132" y="48" width="21" height="80" rx="10.5" />
        <rect x="14" y="118" width="26" height="80" rx="13" transform="rotate(-34 27 158)" />
      </g>
      <path className={on("heart")} d="M152 134c-18 6-40 6-60 2-12-2-24 0-34 8" />
      <path className={on("head")} d="M58 152c22 2 44 6 62 16 10 6 18 14 22 24" />
      <path className={on("life")} d="M68 128c-12 24-12 52-2 78 4 10 8 20 8 28" />
      <path className={on("fate")} d="M106 232c-2-28-2-58 2-90" />
    </svg>
  );
}

type Choices = Partial<Record<PalmStep["id"], string>>;

export function PalmReader() {
  const [i, setI] = useState(0);
  const [choices, setChoices] = useState<Choices>({});
  const [done, setDone] = useState(false);
  const [ai, setAi] = useState<{ status: "idle" | "busy" | "error" | "off"; note?: string }>({ status: "idle" });
  const file = useRef<HTMLInputElement>(null);
  useStamp("/palm-reading", done);
  const step = PALM_STEPS[i]!;
  const choose = (id: string) => {
    const next = { ...choices, [step.id]: id };
    setChoices(next);
    window.setTimeout(() => (i < PALM_STEPS.length - 1 ? setI(i + 1) : setDone(true)), 220);
  };
  const upload = async (f: File) => {
    setAi({ status: "busy" });
    const body = new FormData();
    body.append("file", f);
    try {
      const res = await fetch("/api/palm", { method: "POST", body });
      if (res.status === 503) return setAi({ status: "off" });
      const j = (await res.json()) as { error?: string; choices?: Choices; notes?: string };
      if (!res.ok || !j.choices) return setAi({ status: "error", note: j.error ?? "We couldn't read that photo." });
      setChoices(j.choices);
      setDone(true);
      setAi({ status: "idle", note: j.notes });
    } catch {
      setAi({ status: "error", note: "Network error. Try again, or answer the questions instead." });
    }
  };
  const reading = palmReading(choices);
  if (done) {
    return (
      <div className="mt-8 flex flex-col gap-4" aria-live="polite">
        <Headline icon={<WorldIcon name="palm" size={52} />} label="Your palm reading" action={<ShareButton text="I just had my palm read on Kundli Naksha." />}>
          {reading.find((r) => r.step.id === "shape")?.option?.reading ?? "Your reading is below."}
        </Headline>
        {ai.note ? <p className="rounded-[18px] bg-sky/12 p-4 text-body-sm">From your photo: {ai.note} Check each line below and adjust anything that looks wrong.</p> : null}
        <div className="grid gap-3 sm:grid-cols-2">
          {reading
            .filter((r) => r.step.id !== "shape")
            .map((r) => (
              <WPanel key={r.step.id} className="rise-in">
                <div className="flex items-start gap-3">
                  <div className="w-16 shrink-0">
                    <PalmArt step={r.step.id} />
                  </div>
                  <div className="min-w-0">
                    <Eyebrow>{r.step.title}</Eyebrow>
                    <p className="mt-1 text-body-sm text-ink-2">{r.option?.reading ?? "Not answered."}</p>
                    <button type="button" onClick={() => { setI(PALM_STEPS.findIndex((s) => s.id === r.step.id)); setDone(false); }} className="mt-2 text-caption font-semibold text-violet hover:underline">
                      Change
                    </button>
                  </div>
                </div>
              </WPanel>
            ))}
        </div>
        <p className="text-caption text-ink-3">Palmistry is a traditional art for reflection. Lines describe temperament and change; they never predict lifespan, illness or fate.</p>
        <button type="button" onClick={() => { setChoices({}); setI(0); setDone(false); }} className="pressable h-11 w-fit rounded-full bg-fill-2 px-5 text-body-sm font-semibold">
          Start again
        </button>
      </div>
    );
  }
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
      <WPanel className="text-center">
        <PalmArt step={step.id} />
        <div className="mt-4 flex justify-center gap-1.5" aria-label={`Step ${i + 1} of ${PALM_STEPS.length}`}>
          {PALM_STEPS.map((s, k) => (
            <span key={s.id} className={cx("h-1.5 rounded-full transition-all", k === i ? "w-6 bg-violet" : k < i ? "w-3 bg-violet/50" : "w-3 bg-fill-2")} />
          ))}
        </div>
        <p className="mt-3 text-caption text-ink-3">Use your dominant hand: it shows who you are becoming.</p>
      </WPanel>
      <WPanel>
        <div className="flex items-center justify-between gap-3">
          <Eyebrow>
            Step {i + 1} of {PALM_STEPS.length} · {step.title}
          </Eyebrow>
          {i > 0 ? (
            <button type="button" onClick={() => setI(i - 1)} className="pressable inline-flex h-9 items-center gap-1 rounded-full bg-fill-2 px-3 text-caption font-semibold">
              <ChevronLeft className="size-4" aria-hidden /> Back
            </button>
          ) : null}
        </div>
        <h2 className="mt-2 text-title-2">{step.question}</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {step.options.map((o) => (
            <button key={o.id} type="button" onClick={() => choose(o.id)} aria-pressed={choices[step.id] === o.id} className={cx("pressable rounded-[20px] p-4 text-start", choices[step.id] === o.id ? "bg-primary text-on-primary" : "bg-fill hover:bg-fill-2")}>
              <span className="block text-body font-semibold">{o.label}</span>
              <span className={cx("block text-caption", choices[step.id] === o.id ? "opacity-80" : "text-ink-3")}>{o.hint}</span>
            </button>
          ))}
        </div>
        {i === 0 ? (
          <div className="mt-5 rounded-[20px] border border-dashed border-line-2 p-4">
            <p className="text-body-sm font-semibold">Or let AI look at a photo of your palm</p>
            <p className="mt-1 text-caption text-ink-3">A clear, well-lit photo of your open palm. It is read in memory and never stored.</p>
            <input ref={file} type="file" accept="image/jpeg,image/png" className="sr-only" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
            <button type="button" disabled={ai.status === "busy"} onClick={() => file.current?.click()} className="pressable mt-3 inline-flex h-10 items-center gap-2 rounded-full bg-fill-2 px-4 text-body-sm font-semibold disabled:opacity-60">
              <Camera className="size-4" aria-hidden /> {ai.status === "busy" ? "Reading your palm…" : "Upload a palm photo"}
            </button>
            {ai.status === "off" ? <p className="mt-2 text-caption text-sun">Photo reading isn&apos;t switched on yet. Answer the questions above instead.</p> : null}
            {ai.status === "error" ? <p className="mt-2 text-caption text-rose">{ai.note}</p> : null}
          </div>
        ) : null}
      </WPanel>
    </div>
  );
}
