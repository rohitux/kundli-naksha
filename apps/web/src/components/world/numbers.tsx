"use client";

import { NUMBER_INFO, numerology } from "@naksha/core/numerology";
import { Plus, X } from "lucide-react";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { DateField } from "@/components/ui/date-time";
import { cx, Field, Input } from "@/components/ui/primitives";
import { ANGEL, chaldeanValue, DIGIT, interpretNumber, KUA_INFO, LO_SHU, LO_SHU_INFO, LO_SHU_PLANES, lifePath, lifePathMatch, loShu, NUMBERS, pythagoreanValue, REPEAT_NOTE, reductionSteps } from "@/lib/world/numbers";
import { Chip, CountUp, Eyebrow, Headline, Meter, ShareButton, StatTile, useStamp, WaitingOrb, WPanel } from "./kit";
import { WorldIcon } from "./world-icon";

/** A glowing number medallion that counts up. */
function Medallion({ n, label, size = "lg" }: { n: number; label: string; size?: "lg" | "md" }) {
  return (
    <div className={cx("num-medallion grid place-items-center rounded-full", size === "lg" ? "size-36" : "size-24")} aria-label={`${label}: ${n}`}>
      <div className="text-center">
        <p className={cx("leading-none font-semibold tracking-tight", size === "lg" ? "text-[3.6rem]" : "text-[2.4rem]")}>
          <CountUp to={n} />
        </p>
        <p className="mt-1 text-micro font-semibold tracking-wide text-ink-3 uppercase">{label}</p>
      </div>
    </div>
  );
}

function Steps({ label, steps }: { label: string; steps: number[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-body-sm">
      <span className="w-14 shrink-0 text-ink-3">{label}</span>
      {steps.map((s, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 ? <span className="text-ink-3">→</span> : null}
          <span className={cx("step-chip rounded-full px-2.5 py-0.5 font-semibold tabular-nums", i === steps.length - 1 ? "bg-violet/15 text-violet" : "bg-fill-2")} style={{ animationDelay: `${i * 140}ms` }}>
            {s}
          </span>
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Life path                                                            */
/* ------------------------------------------------------------------ */

export function LifePathTool() {
  const id = useId();
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [partner, setPartner] = useState("");
  const r = useMemo(() => (date ? lifePath(date, name) : null), [date, name]);
  const p = useMemo(() => (partner ? lifePath(partner) : null), [partner]);
  useStamp("/life-path-number-calculator", !!r);
  const m = r ? NUMBERS[r.lifePath]! : null;
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <WPanel className="flex flex-col gap-4">
        <Field label="Date of birth" htmlFor={`${id}-d`}>
          <DateField id={`${id}-d`} value={date} min="1800-01-01" max="2100-12-31" onChange={setDate} label="Date of birth" locale="en" />
        </Field>
        <Field label="Full birth name (optional)" htmlFor={`${id}-n`} hint="Adds your expression, soul urge and personality numbers.">
          <Input id={`${id}-n`} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ananya Sharma" autoComplete="off" />
        </Field>
      </WPanel>
      <div aria-live="polite">
        {r && m ? (
          <div className="flex flex-col gap-5">
            <WPanel className="rise-in" tone="var(--violet)">
              <div className="flex flex-col items-center gap-5 sm:flex-row">
                <Medallion n={r.lifePath} label="Life path" />
                <div className="min-w-0 flex-1 text-center sm:text-start">
                  <Eyebrow>Life path {r.lifePath}</Eyebrow>
                  <h2 className="mt-1 text-title-1">{m.title}</h2>
                  <p className="mt-2 text-body text-ink-2">{m.summary}</p>
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5 sm:justify-start">
                    {m.keywords.map((k) => (
                      <span key={k} className="rounded-full bg-fill-2 px-3 py-1 text-caption font-semibold">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-5 flex flex-col gap-2 rounded-[20px] bg-fill p-4">
                <Eyebrow>How it was calculated</Eyebrow>
                <Steps label="Month" steps={r.lifePathSteps.month} />
                <Steps label="Day" steps={r.lifePathSteps.day} />
                <Steps label="Year" steps={r.lifePathSteps.year} />
                <Steps label="Total" steps={r.lifePathSteps.total} />
              </div>
              <div className="mt-4 flex justify-end">
                <ShareButton text={`My life path number is ${r.lifePath}: ${m.title}.`} />
              </div>
            </WPanel>
            <div className="grid gap-3 sm:grid-cols-2">
              <WPanel>
                <Eyebrow>Strengths</Eyebrow>
                <p className="mt-2 text-body">{m.strengths.join(" · ")}</p>
                <Eyebrow>
                  <span className="mt-4 block">Growth edges</span>
                </Eyebrow>
                <p className="mt-2 text-body">{m.challenges.join(" · ")}</p>
              </WPanel>
              <WPanel>
                <Eyebrow>Love</Eyebrow>
                <p className="mt-2 text-body-sm text-ink-2">{m.love}</p>
                <Eyebrow>
                  <span className="mt-4 block">Careers that suit you</span>
                </Eyebrow>
                <p className="mt-2 text-body-sm text-ink-2">{m.careers.join(", ")}</p>
              </WPanel>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <StatTile label="Birthday number" value={r.birthday} sub={NUMBERS[r.birthday]?.title} />
              <StatTile label={`Personal year ${new Date().getFullYear()}`} value={r.personalYear} sub={NUMBERS[r.personalYear]!.year.split(":")[0]} />
              {r.expression !== null ? <StatTile label="Expression (destiny)" value={r.expression} sub={NUMBERS[r.expression]!.expression} /> : <StatTile label="Expression" value="—" sub="Add your name" />}
              {r.soulUrge !== null ? <StatTile label="Soul urge (heart's desire)" value={r.soulUrge} sub={NUMBERS[r.soulUrge]!.soul} /> : null}
              {r.personality !== null ? <StatTile label="Personality" value={r.personality} sub={NUMBERS[r.personality]!.personality} /> : null}
              {r.maturity !== null ? <StatTile label="Maturity" value={r.maturity} sub={NUMBERS[r.maturity]!.title} /> : null}
            </div>
            <WPanel>
              <Eyebrow>Your personal year</Eyebrow>
              <p className="mt-2 text-body text-ink-2">{NUMBERS[r.personalYear]!.year}</p>
            </WPanel>
            <WPanel tone="var(--rose)">
              <Eyebrow>Bonus · Life path compatibility</Eyebrow>
              <div className="mt-3 grid items-end gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <Field label="Their date of birth" htmlFor={`${id}-p`}>
                  <DateField id={`${id}-p`} value={partner} min="1800-01-01" max="2100-12-31" onChange={setPartner} label="Their date of birth" locale="en" />
                </Field>
                {p ? (
                  <div className="rise-in">
                    <p className="text-body-sm text-ink-2">
                      {r.lifePath} + {p.lifePath}
                    </p>
                    <Meter label="Match" value={lifePathMatch(r.lifePath, p.lifePath).score} tone="var(--rose)" />
                  </div>
                ) : null}
              </div>
              {p ? <p className="mt-3 text-body-sm text-ink-2">{lifePathMatch(r.lifePath, p.lifePath).note}</p> : null}
            </WPanel>
          </div>
        ) : (
          <WaitingOrb icon="lifepath" title="Your numbers appear here" body="Enter your date of birth. Add your name for the full profile." />
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Name numerology                                                       */
/* ------------------------------------------------------------------ */

function LetterTiles({ name, system }: { name: string; system: "pythagorean" | "chaldean" }) {
  const letters = name.toUpperCase().replace(/[^A-Z ]/g, "").split("");
  const val = system === "pythagorean" ? pythagoreanValue : chaldeanValue;
  return (
    <div className="flex flex-wrap gap-1">
      {letters.map((c, i) =>
        c === " " ? (
          <span key={i} className="w-2" />
        ) : (
          <span key={i} className="letter-tile flex w-8 flex-col items-center rounded-[10px] bg-fill-2 py-1" style={{ animationDelay: `${i * 40}ms` }}>
            <span className="text-body-sm font-semibold">{c}</span>
            <span className="text-caption text-violet tabular-nums">{val(c)}</span>
          </span>
        ),
      )}
    </div>
  );
}

function nameTotals(name: string) {
  const letters = name.toLowerCase().replace(/[^a-z]/g, "").split("");
  const py = letters.reduce((s, c) => s + pythagoreanValue(c), 0);
  const ch = letters.reduce((s, c) => s + chaldeanValue(c), 0);
  return { py, ch, pySteps: reductionSteps(py), chSteps: reductionSteps(ch, false) };
}

export function NameNumerologyTool() {
  const id = useId();
  const [names, setNames] = useState<string[]>([""]);
  const [date, setDate] = useState("");
  const filled = names.filter((n) => n.replace(/[^a-z]/gi, "").length > 0);
  useStamp("/name-numerology-calculator", filled.length > 0);
  const set = (i: number, v: string) => setNames(names.map((n, k) => (k === i ? v : n)));
  return (
    <div className="mt-8 flex flex-col gap-5">
      <WPanel className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-3">
          {names.map((n, i) => (
            <Field key={i} label={i === 0 ? "Name" : `Spelling ${i + 1}`} htmlFor={`${id}-${i}`}>
              <div className="flex gap-2">
                <Input id={`${id}-${i}`} value={n} onChange={(e) => set(i, e.target.value)} placeholder={i === 0 ? "e.g. Rohit Sharma" : "Try another spelling"} autoComplete="off" />
                {i > 0 ? (
                  <button type="button" onClick={() => setNames(names.filter((_, k) => k !== i))} className="pressable grid size-12 shrink-0 place-items-center rounded-full bg-fill-2" aria-label="Remove spelling">
                    <X className="size-4" />
                  </button>
                ) : null}
              </div>
            </Field>
          ))}
          {names.length < 3 ? (
            <button type="button" onClick={() => setNames([...names, names[0] ?? ""])} className="pressable inline-flex h-10 w-fit items-center gap-1.5 rounded-full bg-fill-2 px-4 text-body-sm font-semibold">
              <Plus className="size-4" aria-hidden /> Compare another spelling
            </button>
          ) : null}
        </div>
        <Field label="Date of birth (optional)" htmlFor={`${id}-d`} hint="Checks each spelling against your birth numbers.">
          <DateField id={`${id}-d`} value={date} min="1800-01-01" max="2100-12-31" onChange={setDate} label="Date of birth" locale="en" />
        </Field>
      </WPanel>
      {filled.length ? (
        <div className={cx("grid gap-4", filled.length > 1 && "lg:grid-cols-2", filled.length > 2 && "xl:grid-cols-3")} aria-live="polite">
          {filled.map((n) => {
            const t = nameTotals(n);
            const py = t.pySteps.at(-1)!;
            const ch = t.chSteps.at(-1)!;
            const indian = date ? numerology(date, n) : null;
            return (
              <WPanel key={n} className="rise-in flex flex-col gap-4" tone="var(--violet)">
                <h3 className="text-title-2 break-words">{n}</h3>
                <div className="flex items-center gap-4">
                  <Medallion n={py} label="Pythagorean" size="md" />
                  <Medallion n={ch} label="Chaldean" size="md" />
                </div>
                <div>
                  <Eyebrow>Pythagorean letters</Eyebrow>
                  <div className="mt-2">
                    <LetterTiles name={n} system="pythagorean" />
                  </div>
                  <p className="mt-2 text-caption text-ink-3">
                    Total {t.pySteps.join(" → ")} · {NUMBERS[py]?.title}
                  </p>
                </div>
                <div>
                  <Eyebrow>Chaldean letters</Eyebrow>
                  <div className="mt-2">
                    <LetterTiles name={n} system="chaldean" />
                  </div>
                  <p className="mt-2 text-caption text-ink-3">
                    Compound {t.ch}, reduced to {ch} · ruled by {NUMBER_INFO[ch]?.planet}
                  </p>
                </div>
                <p className="text-body-sm text-ink-2">
                  <span className="font-semibold text-ink">Expression {py}: </span>
                  {NUMBERS[py]?.summary.replace(/^Life path \d+ is |^Master number \d+ /, "")}
                </p>
                {indian?.compatible !== null && indian ? (
                  <p className={cx("rounded-[16px] px-3 py-2 text-body-sm font-semibold", indian.compatible ? "bg-mint/15 text-mint" : "bg-sun/15 text-sun")}>
                    {indian.compatible ? `In harmony with your Moolank ${indian.moolank} and Bhagyank ${indian.bhagyank}` : `Not a traditional friend of your Moolank ${indian.moolank} or Bhagyank ${indian.bhagyank}`}
                  </p>
                ) : null}
              </WPanel>
            );
          })}
        </div>
      ) : (
        <WaitingOrb icon="name" title="Type a name to see its numbers" body="Every letter lights up with its value in both systems. Add spellings to compare." />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lo Shu grid                                                           */
/* ------------------------------------------------------------------ */

export function LoShuTool() {
  const id = useId();
  const [date, setDate] = useState("");
  const [gender, setGender] = useState<"male" | "female" | null>(null);
  const r = useMemo(() => (date ? loShu(date, gender) : null), [date, gender]);
  const [plane, setPlane] = useState<string | null>(null);
  useStamp("/lo-shu-grid-calculator", !!r);
  const hl = plane ? LO_SHU_PLANES.find((p) => p.id === plane)!.cells : [];
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <WPanel className="flex flex-col gap-4">
        <Field label="Date of birth" htmlFor={`${id}-d`}>
          <DateField id={`${id}-d`} value={date} min="1800-01-01" max="2100-12-31" onChange={setDate} label="Date of birth" locale="en" />
        </Field>
        <div>
          <p className="text-body-sm font-medium text-ink-2">For the Kua number (optional)</p>
          <div className="mt-2 flex gap-2">
            <Chip active={gender === "male"} onClick={() => setGender(gender === "male" ? null : "male")}>
              Male
            </Chip>
            <Chip active={gender === "female"} onClick={() => setGender(gender === "female" ? null : "female")}>
              Female
            </Chip>
          </div>
          <p className="mt-2 text-caption text-ink-3">The traditional feng shui formula differs by gender; skip it if you prefer.</p>
        </div>
      </WPanel>
      <div aria-live="polite">
        {r ? (
          <div className="flex flex-col gap-5">
            <WPanel className="rise-in" tone="var(--sun)">
              <div className="grid items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)]">
                <div className="loshu-grid mx-auto grid grid-cols-3 gap-2" role="table" aria-label="Your Lo Shu grid">
                  {LO_SHU.flat().map((n, i) => {
                    const c = r.counts[n]!;
                    return (
                      <div key={n} role="cell" className={cx("loshu-cell grid size-[84px] place-items-center rounded-[20px] text-center", c ? "is-on" : "is-off", hl.includes(n) && "is-hl")} style={{ animationDelay: `${i * 90}ms` }}>
                        <div>
                          <p className="text-[1.6rem] leading-none font-semibold tracking-tight">{c ? String(n).repeat(Math.min(c, 4)) : "·"}</p>
                          <p className="mt-1 text-[0.62rem] font-semibold tracking-wide text-ink-3 uppercase">{c ? LO_SHU_INFO[n]!.planet : `${n} missing`}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-col gap-3">
                  <div className="grid grid-cols-2 gap-3">
                    <StatTile label="Driver (Moolank)" value={r.driver} />
                    <StatTile label="Conductor (Bhagyank)" value={r.conductor} />
                  </div>
                  {r.kua !== null ? <StatTile label="Kua number" value={r.kua} sub={`${KUA_INFO[r.kua]!.group} group · ${KUA_INFO[r.kua]!.element}`} /> : null}
                  <ShareButton text={`My Lo Shu grid is missing ${r.missing.length ? r.missing.join(", ") : "nothing"}.`} className="w-fit" />
                </div>
              </div>
            </WPanel>
            <WPanel>
              <Eyebrow>Planes (tap to highlight)</Eyebrow>
              <div className="mt-3 flex flex-wrap gap-2">
                {LO_SHU_PLANES.map((p) => {
                  const has = r.planes.includes(p.id);
                  return (
                    <Chip key={p.id} active={plane === p.id} onClick={() => setPlane(plane === p.id ? null : p.id)} className={has ? "" : "opacity-60"}>
                      {has ? "✓ " : ""}
                      {p.name}
                    </Chip>
                  );
                })}
              </div>
              <p className="mt-3 text-body-sm text-ink-2">
                {plane ? `${LO_SHU_PLANES.find((p) => p.id === plane)!.meaning} ${r.planes.includes(plane) ? "You have this plane complete." : "This plane is incomplete in your grid."}` : r.planes.length ? `You have ${r.planes.length} complete plane${r.planes.length > 1 ? "s" : ""}.` : "No plane is complete; that is common and simply means your strengths are spread out."}
              </p>
            </WPanel>
            <div className="grid gap-3 sm:grid-cols-2">
              <WPanel>
                <Eyebrow>Missing numbers</Eyebrow>
                {r.missing.length ? (
                  <ul className="mt-2 flex flex-col gap-2 text-body-sm">
                    {r.missing.map((n) => (
                      <li key={n}>
                        <span className="font-semibold">{n} ({LO_SHU_INFO[n]!.area}): </span>
                        <span className="text-ink-2">{LO_SHU_INFO[n]!.missing}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-body-sm text-ink-2">None: every number is present.</p>
                )}
              </WPanel>
              <WPanel>
                <Eyebrow>Your strongest numbers</Eyebrow>
                <ul className="mt-2 flex flex-col gap-2 text-body-sm">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9]
                    .filter((n) => r.counts[n]! > 0)
                    .map((n) => (
                      <li key={n}>
                        <span className="font-semibold">
                          {String(n).repeat(Math.min(r.counts[n]!, 4))} ({LO_SHU_INFO[n]!.area}):{" "}
                        </span>
                        <span className="text-ink-2">{r.counts[n]! >= 2 ? `${n} ${REPEAT_NOTE[Math.min(r.counts[n]!, 4)]}` : LO_SHU_INFO[n]!.present}</span>
                      </li>
                    ))}
                </ul>
              </WPanel>
            </div>
            {r.kua !== null ? (
              <WPanel>
                <Eyebrow>Kua number {r.kua}</Eyebrow>
                <p className="mt-2 text-body-sm text-ink-2">
                  {KUA_INFO[r.kua]!.group} group, {KUA_INFO[r.kua]!.element} element. Traditionally favourable directions: {KUA_INFO[r.kua]!.good}.
                </p>
              </WPanel>
            ) : null}
          </div>
        ) : (
          <WaitingOrb icon="loshu" title="Your grid fills in here" body="Enter your date of birth to light up your Lo Shu square." />
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Angel numbers                                                          */
/* ------------------------------------------------------------------ */

const POPULAR = ["111", "222", "333", "444", "555", "777", "888", "1111", "1212", "1234"];

export function AngelNumberTool() {
  const [value, setValue] = useState("");
  const r = value.replace(/\D/g, "") ? interpretNumber(value) : null;
  useStamp("/angel-numbers", !!r);
  return (
    <div className="mt-8 flex flex-col gap-5">
      <WPanel className="instrument" tone="var(--sun)">
        <Eyebrow>Which number keeps appearing?</Eyebrow>
        <input
          inputMode="numeric"
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/\D/g, "").slice(0, 8))}
          placeholder="1111"
          aria-label="Number"
          className="angel-input mt-2 w-full bg-transparent text-center text-[3.4rem] leading-tight font-semibold tracking-[0.12em] outline-none placeholder:text-ink-3/40 sm:text-[4.4rem]"
        />
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {POPULAR.map((n) => (
            <Chip key={n} active={value === n} onClick={() => setValue(n)}>
              {n}
            </Chip>
          ))}
        </div>
      </WPanel>
      {r ? (
        r.known ? (
          <div className="rise-in flex flex-col gap-4" aria-live="polite">
            <Headline icon={<WorldIcon name="angel" size={52} />} label={`Angel number ${r.known.number}`} tone="var(--sun)" action={<ShareButton text={`Angel number ${r.known.number}: ${r.known.title}.`} />}>
              <strong>{r.known.title}.</strong> {r.known.meaning}
            </Headline>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <StatTile label="Love" value={<span className="text-body">{r.known.love}</span>} tone="var(--rose)" />
              <StatTile label="Career and money" value={<span className="text-body">{r.known.career}</span>} tone="var(--mint)" />
              <StatTile label="Twin flame" value={<span className="text-body">{r.known.twinFlame}</span>} tone="var(--violet)" />
              <StatTile label="Try this" value={<span className="text-body">{r.known.action}</span>} tone="var(--sun)" />
            </div>
            <Link href={`/angel-numbers/${r.known.slug}`} className="text-body-sm font-semibold text-violet hover:underline">
              Read the full meaning of {r.known.number} →
            </Link>
          </div>
        ) : (
          <div className="rise-in flex flex-col gap-4" aria-live="polite">
            <Headline icon={<WorldIcon name="angel" size={52} />} label={`Number ${value}`} tone="var(--sun)" action={<ShareButton text={`What does ${value} mean? Root number ${r.root}.`} />}>
              {r.repeated !== null ? (
                <>
                  The repeated <strong>{r.repeated}</strong> amplifies {DIGIT[r.repeated]}.{" "}
                </>
              ) : null}
              Its digits add up to root number <strong>{r.root}</strong>: {DIGIT[r.root]}.
            </Headline>
            <WPanel>
              <Eyebrow>Digit by digit</Eyebrow>
              <ul className="mt-2 flex flex-col gap-1.5 text-body-sm text-ink-2">
                {r.parts.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </WPanel>
          </div>
        )
      ) : null}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-5">
        {ANGEL.map((a) => (
          <Link key={a.slug} href={`/angel-numbers/${a.slug}`} className="tool-card surface rounded-[20px] p-3 text-center">
            <span className="block text-title-3 tabular-nums">{a.number}</span>
            <span className="block text-caption text-ink-3">{a.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
