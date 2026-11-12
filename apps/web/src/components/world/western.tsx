"use client";

import { findAspects, saturnReturns, tropicalSolarReturn, type WesternBody, westernChart, westernLongitude } from "@naksha/engine";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useNow } from "@/lib/use-now";
import { type ChosenPlace, PlaceCombobox } from "@/components/birth-form";
import { cx, Field, ZodiacIcon } from "@/components/ui/primitives";
import { ASPECT_INFO, compatibility, ELEMENT_INFO, LILITH_SIGN, MARS_SIGN, MODALITY_INFO, pairSlug, placementLine, SR_HOUSE, SR_RISING, sunSignByDate, VENUS_SIGN, WHOUSES, WPLANETS, WSIGNS } from "@/lib/world/zodiac";
import { ChartWheel, glyph } from "./chart-wheel";
import { type Birth, BirthInput, birthReady, birthUtc, Chip, EMPTY_BIRTH, Eyebrow, fmtDate, Headline, Meter, ScoreRing, ShareButton, StatTile, useStamp, WaitingOrb, WPanel } from "./kit";
import { WorldIcon } from "./world-icon";

const signOf = (lon: number) => Math.floor(lon / 30);
const deg = (lon: number) => `${Math.floor(lon % 30)}°${String(Math.floor(((lon % 30) % 1) * 60)).padStart(2, "0")}′`;

function chartFor(b: Birth) {
  const utc = birthUtc(b);
  return westernChart(utc, b.place?.latitude ?? 0, b.place?.longitude ?? 0, b.timeKnown && !!b.time && !!b.place);
}

/** When the time is unknown, a fast body can change sign during the day: return every sign it touched. */
function signRange(body: WesternBody, b: Birth): number[] {
  if (b.timeKnown && b.time) return [signOf(westernLongitude(body, birthUtc(b)))];
  const s = ["00:00", "12:00", "23:59"].map((time) => signOf(westernLongitude(body, birthUtc({ ...b, timeKnown: true, time }))));
  return [...new Set(s)];
}

/* ------------------------------------------------------------------ */
/* Big Three                                                             */
/* ------------------------------------------------------------------ */

export function BigThreeTool() {
  const [b, setB] = useState<Birth>(EMPTY_BIRTH);
  const ok = birthReady(b, { place: true, time: true });
  const data = useMemo(() => {
    if (!ok) return null;
    const ch = chartFor(b);
    const sun = ch.points.find((p) => p.id === "sun")!;
    return { sun: sun.sign, moon: signRange("moon", b), rising: ch.ascendant !== null ? signOf(ch.ascendant) : null };
  }, [b, ok]);
  useStamp("/rising-sign-calculator", !!data);
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <WPanel>
        <BirthInput value={b} onChange={setB} />
      </WPanel>
      <div aria-live="polite">
        {data ? (
          <div className="flex flex-col gap-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { k: "Sun", sign: data.sun, sub: "Who you are" },
                { k: "Moon", sign: data.moon[0]!, sub: data.moon.length > 1 ? `or ${WSIGNS[data.moon[1]!]!.name}` : "What you need" },
                { k: "Rising", sign: data.rising, sub: "How you come across" },
              ].map((x, i) => (
                <WPanel key={x.k} className="big3-card rise-in text-center" tone={x.sign !== null ? ELEMENT_INFO[WSIGNS[x.sign]!.element].colour : undefined}>
                  <div style={{ animationDelay: `${i * 140}ms` }} className="flex flex-col items-center gap-2">
                    <Eyebrow>{x.k}</Eyebrow>
                    {x.sign !== null ? <ZodiacIcon sign={x.sign} size={72} /> : <span className="grid size-[72px] place-items-center text-[2rem] text-ink-3">?</span>}
                    <p className="text-title-2">{x.sign !== null ? WSIGNS[x.sign]!.name : "Need birth time"}</p>
                    <p className="text-caption text-ink-3">{x.sub}</p>
                  </div>
                </WPanel>
              ))}
            </div>
            <Headline icon={<WorldIcon name="rising" size={52} />} label="Your Big Three" action={<ShareButton text={`My Big Three: ${WSIGNS[data.sun]!.name} Sun, ${WSIGNS[data.moon[0]!]!.name} Moon${data.rising !== null ? `, ${WSIGNS[data.rising]!.name} Rising` : ""}.`} />}>
              <strong>{WSIGNS[data.sun]!.name} Sun</strong>, <strong>{WSIGNS[data.moon[0]!]!.name} Moon</strong>
              {data.rising !== null ? (
                <>
                  , <strong>{WSIGNS[data.rising]!.name} Rising</strong>
                </>
              ) : null}
              .
            </Headline>
            <WPanel>
              <h3 className="text-title-3">☉ Sun in {WSIGNS[data.sun]!.name}</h3>
              <p className="mt-1 text-body text-ink-2">{WSIGNS[data.sun]!.sun}</p>
              <h3 className="mt-5 text-title-3">☽ Moon in {WSIGNS[data.moon[0]!]!.name}</h3>
              <p className="mt-1 text-body text-ink-2">{WSIGNS[data.moon[0]!]!.moon}</p>
              {data.moon.length > 1 ? <p className="mt-2 text-body-sm text-sun">The Moon changed sign on your birth day. With your birth time we can tell whether it was {WSIGNS[data.moon[0]!]!.name} or {WSIGNS[data.moon[1]!]!.name}.</p> : null}
              {data.rising !== null ? (
                <>
                  <h3 className="mt-5 text-title-3">↑ {WSIGNS[data.rising]!.name} Rising</h3>
                  <p className="mt-1 text-body text-ink-2">{WSIGNS[data.rising]!.rising}</p>
                </>
              ) : (
                <p className="mt-5 text-body-sm text-ink-3">Add your birth time to find your Rising sign; it changes about every two hours.</p>
              )}
            </WPanel>
            <p className="text-body-sm text-ink-2">
              Want every planet, house and aspect?{" "}
              <Link href="/birth-chart-calculator" className="font-semibold text-violet hover:underline">
                See your full birth chart →
              </Link>
            </p>
          </div>
        ) : (
          <WaitingOrb icon="rising" title="Sun, Moon and Rising" body="Enter your birth date, time and place to reveal your Big Three." />
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Birth chart                                                           */
/* ------------------------------------------------------------------ */

export function BirthChartTool() {
  const [b, setB] = useState<Birth>(EMPTY_BIRTH);
  const ok = birthReady(b, { place: true, time: true });
  const ch = useMemo(() => (ok ? chartFor(b) : null), [b, ok]);
  const [focus, setFocus] = useState<WesternBody | null>(null);
  useStamp("/birth-chart-calculator", !!ch);
  const totalEl = ch ? Object.values(ch.elements).reduce((s, n) => s + n, 0) : 1;
  const totalMod = ch ? Object.values(ch.modalities).reduce((s, n) => s + n, 0) : 1;
  const domEl = ch ? (Object.entries(ch.elements).sort((a, b2) => b2[1] - a[1])[0]![0] as keyof typeof ELEMENT_INFO) : "fire";
  const domMod = ch ? (Object.entries(ch.modalities).sort((a, b2) => b2[1] - a[1])[0]![0] as keyof typeof MODALITY_INFO) : "cardinal";
  return (
    <div className="mt-8 flex flex-col gap-5">
      {ch ? null : (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <WPanel>
            <BirthInput value={b} onChange={setB} />
          </WPanel>
          <WaitingOrb icon="chart" title="Your chart wheel draws here" body="Enter your birth date, time and place. Each planet appears in its sign and house." />
        </div>
      )}
      {ch ? (
        <>
          <WPanel className="flex flex-wrap items-center gap-3 py-3">
            <p className="min-w-0 flex-1 text-body-sm">
              <span className="font-semibold">Born {fmtDate(`${b.date}T12:00:00Z`, { day: "numeric", month: "long", year: "numeric" }, "UTC")}</span>
              <span className="text-ink-2">
                {" · "}
                {b.timeKnown && b.time ? b.time : "time unknown"} · {b.place?.name}
              </span>
            </p>
            <button type="button" onClick={() => setB(EMPTY_BIRTH)} className="pressable h-10 rounded-full bg-fill-2 px-4 text-body-sm font-semibold">
              New chart
            </button>
          </WPanel>
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
            <WPanel className="rise-in">
              <ChartWheel points={ch.points} ascendant={ch.ascendant} cusps={ch.cusps} aspects={ch.aspects} />
              <p className="mt-3 text-center text-caption text-ink-3">
                Tropical zodiac · {ch.houseSystem === "placidus" ? "Placidus houses" : ch.houseSystem === "porphyry" ? "Porphyry houses (Placidus is undefined at this latitude)" : "no houses without a birth time"} · true node
              </p>
            </WPanel>
            <div className="flex flex-col gap-4">
              <Headline icon={<ZodiacIcon sign={ch.points[0]!.sign} size={52} />} label="Your chart signature" action={<ShareButton text={`My birth chart: ${WSIGNS[ch.points[0]!.sign]!.name} Sun, ${WSIGNS[ch.points[1]!.sign]!.name} Moon${ch.ascendant !== null ? `, ${WSIGNS[signOf(ch.ascendant)]!.name} Rising` : ""}.`} />}>
                Mostly <strong>{ELEMENT_INFO[domEl].name}</strong> ({ELEMENT_INFO[domEl].body}) and <strong>{MODALITY_INFO[domMod].name}</strong> ({MODALITY_INFO[domMod].body}).
              </Headline>
              <WPanel>
                <Eyebrow>Elements</Eyebrow>
                <div className="mt-3 flex flex-col gap-3">
                  {(Object.keys(ch.elements) as Array<keyof typeof ELEMENT_INFO>).map((k, i) => (
                    <Meter key={k} label={ELEMENT_INFO[k].name} value={Math.round((ch.elements[k] / totalEl) * 100)} tone={ELEMENT_INFO[k].colour} delay={i * 80} />
                  ))}
                </div>
                <Eyebrow>
                  <span className="mt-5 block">Modes</span>
                </Eyebrow>
                <div className="mt-3 flex flex-col gap-3">
                  {(Object.keys(ch.modalities) as Array<keyof typeof MODALITY_INFO>).map((k, i) => (
                    <Meter key={k} label={MODALITY_INFO[k].name} value={Math.round((ch.modalities[k] / totalMod) * 100)} tone="var(--violet)" delay={i * 80} />
                  ))}
                </div>
              </WPanel>
            </div>
          </div>
          <WPanel>
            <h2 className="text-title-2">Planets</h2>
            <p className="mt-1 text-body-sm text-ink-2">Tap a planet for its reading.</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {ch.points.map((p) => (
                <button key={p.id} type="button" onClick={() => setFocus(focus === p.id ? null : p.id)} aria-expanded={focus === p.id} className={cx("pressable flex items-center gap-3 rounded-[18px] p-3 text-start", focus === p.id ? "bg-fill-2" : "bg-fill hover:bg-fill-2")}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full text-[1.2rem]" style={{ color: WPLANETS[p.id].tone, background: `color-mix(in oklab, ${WPLANETS[p.id].tone} 14%, transparent)` }}>
                    {glyph(WPLANETS[p.id].glyph)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-body-sm font-semibold">
                      {WPLANETS[p.id].name}
                      {p.retrograde ? <span className="ms-1 text-coral">℞</span> : null}
                    </span>
                    <span className="block text-caption text-ink-2">
                      {deg(p.longitude)} {WSIGNS[p.sign]!.name}
                      {p.house ? ` · house ${p.house}` : ""}
                    </span>
                  </span>
                </button>
              ))}
              {ch.ascendant !== null ? (
                <div className="flex items-center gap-3 rounded-[18px] bg-fill p-3">
                  <span className="grid size-10 place-items-center rounded-full bg-fill-2 text-body-sm font-bold">AC</span>
                  <span className="text-body-sm">
                    <span className="block font-semibold">Ascendant</span>
                    <span className="block text-caption text-ink-2">
                      {deg(ch.ascendant)} {WSIGNS[signOf(ch.ascendant)]!.name}
                    </span>
                  </span>
                </div>
              ) : null}
              {ch.mc !== null ? (
                <div className="flex items-center gap-3 rounded-[18px] bg-fill p-3">
                  <span className="grid size-10 place-items-center rounded-full bg-fill-2 text-body-sm font-bold">MC</span>
                  <span className="text-body-sm">
                    <span className="block font-semibold">Midheaven</span>
                    <span className="block text-caption text-ink-2">
                      {deg(ch.mc)} {WSIGNS[signOf(ch.mc)]!.name}
                    </span>
                  </span>
                </div>
              ) : null}
            </div>
            {focus ? (
              <p className="rise-in mt-4 rounded-[18px] bg-fill p-4 text-body text-ink-2">
                {(() => {
                  const p = ch.points.find((x) => x.id === focus)!;
                  return placementLine(p.id, p.sign, p.house);
                })()}
              </p>
            ) : null}
          </WPanel>
          <WPanel>
            <h2 className="text-title-2">Aspects</h2>
            <p className="mt-1 text-body-sm text-ink-2">The angles between planets, tightest first.</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {ch.aspects.slice(0, 14).map((a, i) => (
                <li key={i} className="flex items-center gap-3 rounded-[16px] bg-fill p-3 text-body-sm">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full text-body font-bold" style={{ color: ASPECT_INFO[a.kind].tone, background: `color-mix(in oklab, ${ASPECT_INFO[a.kind].tone} 14%, transparent)` }}>
                    {glyph(ASPECT_INFO[a.kind].glyph)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">
                      {WPLANETS[a.a].name} {ASPECT_INFO[a.kind].name.toLowerCase()} {WPLANETS[a.b].name}
                    </span>
                    <span className="block text-caption text-ink-2">
                      They {ASPECT_INFO[a.kind].body} · orb {a.orb}°
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </WPanel>
          {ch.cusps ? (
            <WPanel>
              <h2 className="text-title-2">Houses</h2>
              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {ch.cusps.map((cu, i) => (
                  <div key={i} className="rounded-[16px] bg-fill p-3 text-body-sm">
                    <span className="font-semibold">
                      {i + 1}. {WHOUSES[i]!.name}
                    </span>{" "}
                    <span className="text-ink-2">
                      · {WSIGNS[signOf(cu)]!.name} {deg(cu)}
                    </span>
                    <span className="mt-0.5 block text-caption text-ink-3">{WHOUSES[i]!.area}</span>
                  </div>
                ))}
              </div>
            </WPanel>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Venus, Mars and Lilith                                               */
/* ------------------------------------------------------------------ */

const PLANET_TOOL = {
  venus: { href: "/venus-sign-calculator", texts: VENUS_SIGN, label: "Venus sign", theme: "how you love" },
  mars: { href: "/mars-sign-calculator", texts: MARS_SIGN, label: "Mars sign", theme: "what drives you" },
  lilith: { href: "/lilith-sign-calculator", texts: LILITH_SIGN, label: "Lilith sign", theme: "your untamed side" },
} as const;

export function PlanetSignTool({ body }: { body: "venus" | "mars" | "lilith" }) {
  const [b, setB] = useState<Birth>({ ...EMPTY_BIRTH, timeKnown: false });
  const ok = birthReady(b);
  const res = useMemo(() => (ok ? { venus: signRange("venus", b), mars: signRange("mars", b), lilith: signRange("lilith", b) } : null), [b, ok]);
  useStamp("/venus-sign-calculator", !!res);
  const cfg = PLANET_TOOL[body];
  const main = res?.[body];
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <WPanel className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PLANET_TOOL) as Array<keyof typeof PLANET_TOOL>).map((k) => (
            <Link key={k} href={PLANET_TOOL[k].href} className={cx("pressable inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-body-sm font-semibold", k === body ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2 hover:text-ink")}>
              <span aria-hidden className="text-[1.05rem]">{glyph(WPLANETS[k].glyph)}</span> {WPLANETS[k].name.replace("Black Moon ", "")}
            </Link>
          ))}
        </div>
        <BirthInput value={b} onChange={setB} needPlace={false} timeHint="Only matters if the planet changed sign that day." />
      </WPanel>
      <div aria-live="polite">
        {res && main ? (
          <div className="flex flex-col gap-4">
            <WPanel className="rise-in" tone={WPLANETS[body].tone}>
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-start">
                <div className="relative">
                  <ZodiacIcon sign={main[0]!} size={104} />
                  <span className="absolute -right-2 -bottom-2 grid size-10 place-items-center rounded-full bg-card text-[1.3rem] shadow" style={{ color: WPLANETS[body].tone }}>
                    {glyph(WPLANETS[body].glyph)}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <Eyebrow>Your {cfg.label}</Eyebrow>
                  <h2 className="mt-1 text-title-1">
                    {WPLANETS[body].name.replace("Black Moon ", "")} in {WSIGNS[main[0]!]!.name}
                  </h2>
                  <p className="mt-2 text-body text-ink-2">{cfg.texts[main[0]!]}</p>
                </div>
              </div>
              {main.length > 1 ? <p className="mt-4 rounded-[16px] bg-sun/12 p-3 text-body-sm">It changed sign on your birth day: it was either {WSIGNS[main[0]!]!.name} or {WSIGNS[main[1]!]!.name}. Add your birth time to be sure.</p> : null}
              <div className="mt-4 flex justify-end">
                <ShareButton text={`My ${cfg.label} is ${WSIGNS[main[0]!]!.name}: ${cfg.theme}.`} />
              </div>
            </WPanel>
            <div className="grid gap-3 sm:grid-cols-3">
              {(Object.keys(PLANET_TOOL) as Array<keyof typeof PLANET_TOOL>).map((k) => (
                <StatTile key={k} icon={<ZodiacIcon sign={res[k][0]!} size={36} />} label={PLANET_TOOL[k].label} value={WSIGNS[res[k][0]!]!.name} sub={PLANET_TOOL[k].theme} tone={k === body ? WPLANETS[k].tone : undefined} />
              ))}
            </div>
            {body !== "lilith" ? (
              <WPanel>
                <Eyebrow>{body === "venus" ? "Your Mars sign" : "Your Venus sign"}</Eyebrow>
                <p className="mt-2 text-body-sm text-ink-2">{body === "venus" ? MARS_SIGN[res.mars[0]!] : VENUS_SIGN[res.venus[0]!]}</p>
              </WPanel>
            ) : null}
          </div>
        ) : (
          <WaitingOrb icon="venus" title={`Find your ${cfg.label}`} body="Enter your date of birth. The time only matters if the planet changed sign that day." />
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Saturn return                                                         */
/* ------------------------------------------------------------------ */

export function SaturnReturnTool() {
  const [b, setB] = useState<Birth>({ ...EMPTY_BIRTH, timeKnown: false });
  const ok = birthReady(b);
  const data = useMemo(() => {
    if (!ok) return null;
    const utc = birthUtc(b);
    return { utc, natal: westernLongitude("saturn", utc), returns: saturnReturns(utc) };
  }, [b, ok]);
  useStamp("/saturn-return-calculator", !!data);
  const clock = useNow();
  const now = clock ? clock.getTime() : 0;
  const year = 365.2422 * 86400000;
  const age = data ? (now - data.utc.getTime()) / year : 0;
  const active = data?.returns.find((r) => r.entersSign && r.leavesSign && Date.parse(r.entersSign) <= now && Date.parse(r.leavesSign) >= now);
  const next = data?.returns.find((r) => r.entersSign && Date.parse(r.entersSign) > now);
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <WPanel>
        <BirthInput value={b} onChange={setB} needPlace={false} timeHint="Optional: Saturn moves slowly, so the date is enough." />
      </WPanel>
      <div aria-live="polite">
        {data ? (
          <div className="flex flex-col gap-4">
            <Headline icon={<WorldIcon name="saturn" size={52} />} tone="var(--blue)" label="Your Saturn return" action={<ShareButton text={next ? `My next Saturn return starts ${fmtDate(next.entersSign!)}.` : "Checking my Saturn returns."} />}>
              {active ? (
                <>
                  <strong>You are in your {["first", "second", "third"][active.number - 1]} Saturn return right now</strong>, until {fmtDate(active.leavesSign!)}.
                </>
              ) : next ? (
                <>
                  Your {["first", "second", "third"][next.number - 1]} Saturn return begins on <strong>{fmtDate(next.entersSign!)}</strong>, in about <strong>{Math.max(0, (Date.parse(next.entersSign!) - now) / year).toFixed(1)} years</strong>.
                </>
              ) : (
                <>Your Saturn returns are behind you. Each one marked a turning point.</>
              )}{" "}
              Natal Saturn: {deg(data.natal)} {WSIGNS[signOf(data.natal)]!.name}.
            </Headline>
            <WPanel>
              <Eyebrow>Your life on Saturn&apos;s clock</Eyebrow>
              <div className="saturn-track relative mt-8 mb-6 h-3 rounded-full bg-fill-2">
                <span className="absolute inset-y-0 left-0 rounded-full bg-blue/40" style={{ width: `${Math.min(100, (age / 90) * 100)}%` }} />
                <span className="absolute -top-7 -translate-x-1/2 text-caption font-semibold" style={{ left: `${Math.min(100, (age / 90) * 100)}%` }}>
                  You · {Math.floor(age)}
                </span>
                {data.returns.map((r) => {
                  const s = r.entersSign ? (Date.parse(r.entersSign) - data.utc.getTime()) / year : 29.5 * r.number - 1;
                  const e = r.leavesSign ? (Date.parse(r.leavesSign) - data.utc.getTime()) / year : 29.5 * r.number + 1;
                  return (
                    <span key={r.number} className="absolute -top-1 h-5 rounded-full bg-blue" style={{ left: `${(s / 90) * 100}%`, width: `${Math.max(1.5, ((e - s) / 90) * 100)}%` }} title={`Return ${r.number}`}>
                      <span className="absolute top-6 left-1/2 -translate-x-1/2 text-caption whitespace-nowrap text-ink-2">~{Math.round(s)}–{Math.round(e)}</span>
                    </span>
                  );
                })}
              </div>
            </WPanel>
            <div className="grid gap-3 sm:grid-cols-3">
              {data.returns.map((r) => (
                <WPanel key={r.number} className={cx(active?.number === r.number && "ring-2 ring-blue")}>
                  <Eyebrow>{["First", "Second", "Third"][r.number - 1]} return</Eyebrow>
                  <p className="mt-1 text-body-sm">
                    <span className="text-ink-3">Begins </span>
                    {r.entersSign ? fmtDate(r.entersSign) : "—"}
                  </p>
                  <p className="text-body-sm">
                    <span className="text-ink-3">Exact </span>
                    {r.passes.map((x) => fmtDate(x, { day: "numeric", month: "short", year: "numeric" })).join(", ") || "—"}
                  </p>
                  <p className="text-body-sm">
                    <span className="text-ink-3">Ends </span>
                    {r.leavesSign ? fmtDate(r.leavesSign) : "—"}
                  </p>
                </WPanel>
              ))}
            </div>
            <p className="text-caption text-ink-3">&ldquo;Begins&rdquo; and &ldquo;ends&rdquo; are when Saturn enters and leaves your natal Saturn sign; &ldquo;exact&rdquo; is each time it crosses your natal degree (retrograde loops can make it three).</p>
          </div>
        ) : (
          <WaitingOrb icon="saturn" title="When does Saturn come back?" body="Enter your date of birth to see your Saturn returns." />
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Solar return                                                          */
/* ------------------------------------------------------------------ */

export function SolarReturnTool() {
  const [b, setB] = useState<Birth>(EMPTY_BIRTH);
  const clock = useNow();
  const thisYear = clock ? clock.getFullYear() : null;
  const [picked, setYear] = useState<number | null>(null);
  const year = picked ?? thisYear ?? 0;
  const [where, setWhere] = useState<ChosenPlace | null>(null);
  const ok = birthReady(b, { place: true, time: true });
  const data = useMemo(() => {
    if (!ok) return null;
    const utc = birthUtc(b);
    if (!year) return null;
    const at = tropicalSolarReturn(utc, year);
    if (!at) return null;
    const loc = where ?? b.place!;
    const ch = westernChart(at, loc.latitude, loc.longitude, b.timeKnown && !!b.time);
    const sun = ch.points.find((p) => p.id === "sun")!;
    const moon = ch.points.find((p) => p.id === "moon")!;
    return { at, ch, sun, moon, loc };
  }, [b, ok, year, where]);
  useStamp("/solar-return-chart", !!data);
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <WPanel className="flex flex-col gap-4">
        <BirthInput value={b} onChange={setB} timeHint="Needed for the year's Rising sign and houses." />
        <div>
          <p className="text-body-sm font-medium text-ink-2">Year</p>
          <div className="mt-2 flex gap-2">
            {(thisYear ? [thisYear, thisYear + 1] : []).map((y) => (
              <Chip key={y} active={year === y} onClick={() => setYear(y)}>
                {y}
              </Chip>
            ))}
          </div>
        </div>
        <Field label="Where you'll be on your birthday (optional)" hint="Traditionally the chart is cast for where you spend your birthday.">
          <PlaceCombobox value={where} onChange={setWhere} locale="en" />
        </Field>
      </WPanel>
      <div aria-live="polite">
        {data ? (
          <div className="flex flex-col gap-4">
            <Headline icon={<WorldIcon name="solar" size={52} />} tone="var(--sun)" label={`Your ${year} solar return`} action={<ShareButton text={`My ${year} solar return: a year of ${data.sun.house ? WHOUSES[data.sun.house - 1]!.name.toLowerCase() : "growth"}.`} />}>
              The Sun returns to its birth position on <strong>{fmtDate(data.at.toISOString(), { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" }, data.loc.timeZone)}</strong> ({data.loc.name} time).
            </Headline>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <WPanel>
                <ChartWheel points={data.ch.points} ascendant={data.ch.ascendant} cusps={data.ch.cusps} aspects={data.ch.aspects} size={360} label="Solar return chart" />
              </WPanel>
              <div className="flex flex-col gap-3">
                {data.sun.house ? (
                  <WPanel tone="var(--sun)">
                    <Eyebrow>Focus of the year · Sun in house {data.sun.house}</Eyebrow>
                    <p className="mt-2 text-body text-ink-2">{SR_HOUSE[data.sun.house - 1]}</p>
                  </WPanel>
                ) : null}
                {data.ch.ascendant !== null ? (
                  <WPanel>
                    <Eyebrow>Tone of the year · {WSIGNS[signOf(data.ch.ascendant)]!.name} rising</Eyebrow>
                    <p className="mt-2 text-body text-ink-2">{SR_RISING[signOf(data.ch.ascendant)]}</p>
                  </WPanel>
                ) : (
                  <WPanel>
                    <p className="text-body-sm text-ink-2">Add your birth time to see the year&apos;s Rising sign and which area of life the Sun lights up.</p>
                  </WPanel>
                )}
                <WPanel>
                  <Eyebrow>Emotional weather · Moon in {WSIGNS[data.moon.sign]!.name}</Eyebrow>
                  <p className="mt-2 text-body-sm text-ink-2">{WSIGNS[data.moon.sign]!.moon}</p>
                </WPanel>
              </div>
            </div>
          </div>
        ) : (
          <WaitingOrb icon="solar" title="Your birthday chart" body="Enter your birth details to see the themes of your year ahead." />
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Synastry                                                              */
/* ------------------------------------------------------------------ */

const SYN_BODIES: WesternBody[] = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn"];
const WEIGHT: Partial<Record<WesternBody, number>> = { sun: 3, moon: 3, venus: 3, mars: 2.5, mercury: 1.5, jupiter: 1.5, saturn: 1.5 };
const SYN_WORD: Partial<Record<WesternBody, string>> = { sun: "identity", moon: "feelings", mercury: "communication", venus: "affection", mars: "desire", jupiter: "growth", saturn: "commitment" };

export function SynastryTool() {
  const [a, setA] = useState<Birth>({ ...EMPTY_BIRTH, timeKnown: false });
  const [b, setB] = useState<Birth>({ ...EMPTY_BIRTH, timeKnown: false });
  const ok = birthReady(a) && birthReady(b);
  const data = useMemo(() => {
    if (!ok) return null;
    const ca = westernChart(birthUtc(a), 0, 0, false, SYN_BODIES);
    const cb = westernChart(birthUtc(b), 0, 0, false, SYN_BODIES);
    const asp = findAspects(ca.points, cb.points, 0.75, false);
    let score = 0;
    let max = 0;
    for (const x of asp) {
      const w = (WEIGHT[x.a] ?? 1) * (WEIGHT[x.b] ?? 1) * (1 - x.orb / 10);
      max += w;
      const harsh = x.a === "saturn" || x.b === "saturn" || (x.a === "mars" && x.b === "mars");
      score += x.harmonious === true ? w : x.harmonious === false ? -0.6 * w : harsh ? 0.2 * w : 0.8 * w;
    }
    const pct = Math.round(Math.max(28, Math.min(96, 58 + (max ? (score / max) * 38 : 0))));
    return { ca, cb, asp, pct };
  }, [a, b, ok]);
  useStamp("/synastry-chart", !!data);
  const key = (p: WesternBody, q: WesternBody) => data?.asp.find((x) => x.a === p && x.b === q);
  return (
    <div className="mt-8 flex flex-col gap-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <WPanel tone="var(--violet)">
          <BirthInput value={a} onChange={setA} title="You" needPlace={false} timeHint="Optional; makes the Moon exact." />
        </WPanel>
        <WPanel tone="var(--rose)">
          <BirthInput value={b} onChange={setB} title="Them" needPlace={false} timeHint="Optional; makes the Moon exact." />
        </WPanel>
      </div>
      {data ? (
        <div className="flex flex-col gap-5" aria-live="polite">
          <WPanel className="rise-in grid items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)]" tone="var(--rose)">
            <div className="mx-auto">
              <ScoreRing value={data.pct} label="Connection" tone="var(--rose)" />
            </div>
            <div className="min-w-0">
              <Eyebrow>Your synastry</Eyebrow>
              <p className="mt-1 text-title-2">
                {data.asp.filter((x) => x.harmonious).length} easy links, {data.asp.filter((x) => x.harmonious === false).length} growth edges, {data.asp.filter((x) => x.harmonious === null).length} fusions
              </p>
              <p className="mt-2 text-body-sm text-ink-2">The score weighs how your personal planets connect. Challenging aspects are not bad news: they are where couples grow, and many lasting relationships have plenty.</p>
              <div className="mt-3">
                <ShareButton text={`Our synastry connection score is ${data.pct}%.`} />
              </div>
            </div>
          </WPanel>
          <WPanel>
            <h2 className="text-title-2">Key connections</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {data.asp.slice(0, 10).map((x, i) => (
                <li key={i} className="flex items-start gap-3 rounded-[16px] bg-fill p-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full text-body font-bold" style={{ color: ASPECT_INFO[x.kind].tone, background: `color-mix(in oklab, ${ASPECT_INFO[x.kind].tone} 14%, transparent)` }}>
                    {glyph(ASPECT_INFO[x.kind].glyph)}
                  </span>
                  <span className="min-w-0 text-body-sm">
                    <span className="block font-semibold">
                      Your {WPLANETS[x.a].name} {ASPECT_INFO[x.kind].name.toLowerCase()} their {WPLANETS[x.b].name}
                    </span>
                    <span className="block text-ink-2">
                      Your {SYN_WORD[x.a]} and their {SYN_WORD[x.b]} {ASPECT_INFO[x.kind].body}.
                    </span>
                  </span>
                </li>
              ))}
              {data.asp.length === 0 ? <li className="text-body-sm text-ink-2">No close aspects between personal planets: a quieter connection that grows through shared experience.</li> : null}
            </ul>
          </WPanel>
          <WPanel className="overflow-x-auto">
            <h2 className="text-title-2">Aspect grid</h2>
            <table className="mt-4 w-full min-w-[460px] border-separate border-spacing-1 text-center text-body-sm">
              <thead>
                <tr>
                  <th className="text-caption text-ink-3">You ↓ · Them →</th>
                  {SYN_BODIES.map((q) => (
                    <th key={q} className="text-[1.05rem]" style={{ color: WPLANETS[q].tone }} title={WPLANETS[q].name}>
                      {glyph(WPLANETS[q].glyph)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SYN_BODIES.map((p) => (
                  <tr key={p}>
                    <th className="text-[1.05rem]" style={{ color: WPLANETS[p].tone }} title={WPLANETS[p].name}>
                      {glyph(WPLANETS[p].glyph)}
                    </th>
                    {SYN_BODIES.map((q) => {
                      const x = key(p, q);
                      return (
                        <td key={q} className="h-9 rounded-[10px] bg-fill" style={x ? { background: `color-mix(in oklab, ${ASPECT_INFO[x.kind].tone} 20%, transparent)`, color: ASPECT_INFO[x.kind].tone } : undefined} title={x ? `${WPLANETS[p].name} ${x.kind} ${WPLANETS[q].name} (${x.orb}°)` : undefined}>
                          {x ? glyph(ASPECT_INFO[x.kind].glyph) : ""}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </WPanel>
        </div>
      ) : (
        <WaitingOrb icon="synastry" title="Two charts, one story" body="Enter both birth dates to see how your planets connect." />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sun-sign compatibility                                                */
/* ------------------------------------------------------------------ */

function SignPicker({ value, onChange, label }: { value: number | null; onChange: (i: number) => void; label: string }) {
  return (
    <div>
      <Eyebrow>{label}</Eyebrow>
      <div className="mt-2 grid grid-cols-4 gap-1.5 sm:grid-cols-6">
        {WSIGNS.map((s, i) => (
          <button key={s.slug} type="button" onClick={() => onChange(i)} aria-pressed={value === i} className={cx("pressable flex flex-col items-center gap-1 rounded-[16px] p-2", value === i ? "bg-primary text-on-primary" : "bg-fill hover:bg-fill-2")}>
            <ZodiacIcon sign={i} size={34} />
            <span className="text-[0.68rem] font-semibold">{s.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function CompatibilityTool() {
  const [a, setA] = useState<number | null>(null);
  const [b, setB] = useState<number | null>(null);
  const r = a !== null && b !== null ? compatibility(a, b) : null;
  useStamp("/zodiac-compatibility", !!r);
  return (
    <div className="mt-8 flex flex-col gap-5">
      <WPanel className="grid gap-6 lg:grid-cols-2">
        <SignPicker value={a} onChange={setA} label="Your sign" />
        <SignPicker value={b} onChange={setB} label="Their sign" />
      </WPanel>
      <SignByBirthday />
      {r ? (
        <div className="rise-in flex flex-col gap-4" aria-live="polite">
          <WPanel className="grid items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)]" tone="var(--rose)">
            <div className="mx-auto flex items-center gap-2">
              <ZodiacIcon sign={r.a} size={56} />
              <ScoreRing value={r.score} label={r.title} tone="var(--rose)" size={124} />
              <ZodiacIcon sign={r.b} size={56} />
            </div>
            <div className="flex flex-col gap-3">
              <Meter label="Love" value={r.love} tone="var(--rose)" />
              <Meter label="Friendship" value={r.friendship} tone="var(--sky)" delay={80} />
              <Meter label="Work" value={r.work} tone="var(--mint)" delay={160} />
              <Meter label="Communication" value={r.communication} tone="var(--sun)" delay={240} />
            </div>
          </WPanel>
          <WPanel>
            <p className="text-body text-ink-2">{r.overview}</p>
            <p className="mt-3 text-body text-ink-2">{r.elements}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <StatTile label="Strengths" value={<span className="text-body">{r.strengths}</span>} tone="var(--mint)" />
              <StatTile label="Challenges" value={<span className="text-body">{r.challenges}</span>} tone="var(--coral)" />
              <StatTile label="Tip" value={<span className="text-body">{r.tip}</span>} tone="var(--violet)" />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <Link href={`/zodiac-compatibility/${pairSlug(r.a, r.b)}`} className="text-body-sm font-semibold text-violet hover:underline">
                Full {WSIGNS[r.a]!.name} and {WSIGNS[r.b]!.name} guide →
              </Link>
              <ShareButton text={`${WSIGNS[r.a]!.name} + ${WSIGNS[r.b]!.name}: ${r.score}% compatible (${r.title}).`} />
            </div>
          </WPanel>
          <p className="text-body-sm text-ink-2">
            Sun signs are only the start.{" "}
            <Link href="/synastry-chart" className="font-semibold text-violet hover:underline">
              Compare your full charts with synastry →
            </Link>
          </p>
        </div>
      ) : null}
    </div>
  );
}

function SignByBirthday() {
  const [d, setD] = useState("");
  const s = d ? sunSignByDate(Number(d.slice(5, 7)), Number(d.slice(8, 10))) : null;
  return (
    <details className="surface rounded-[22px] px-5 py-3 text-body-sm">
      <summary className="cursor-pointer font-semibold">Don&apos;t know a sign? Find it from a birthday</summary>
      <div className="mt-3 flex flex-wrap items-center gap-3 pb-2">
        <input type="date" value={d} onChange={(e) => setD(e.target.value)} className="h-11 rounded-[14px] bg-fill-2 px-3" aria-label="Birthday" />
        {s !== null ? (
          <span className="inline-flex items-center gap-2 font-semibold">
            <ZodiacIcon sign={s} size={28} /> {WSIGNS[s]!.name} ({WSIGNS[s]!.dates})
          </span>
        ) : null}
      </div>
    </details>
  );
}

