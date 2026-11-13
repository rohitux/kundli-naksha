"use client";

/**
 * Renders a generated report as a designed document: cover, summary, contents
 * and numbered sections, with locked sections shown as previews until the
 * report is unlocked. The same markup prints as a clean A4 PDF.
 */
import { AlertCircle, Check, Download, Lock, Sparkles, Star } from "lucide-react";
import { createContext, type CSSProperties, Fragment, type ReactNode, useContext, useEffect } from "react";
import { NorthChart } from "@/components/charts/charts";
import { cx } from "@/components/ui/primitives";
import { WorldIcon } from "@/components/world/world-icon";
import type { Block, Report, Section } from "@/lib/reports/build";
import { reportByKind } from "@/lib/reports/catalog";
import { reportUi } from "@/lib/reports/ui-text";
import { useT } from "@/lib/i18n";
import { sectionTerm } from "@/lib/reports/tradition";
import "./patri.css";

const fmtIn = (locale: string, iso: string, o: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) =>
  new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { ...o, timeZone: "Asia/Kolkata" }).format(new Date(iso));
/** English fallback for the few places outside the document tree. */
/**
 * How the report is set. "app" is the product document; "patri" is the janam
 * patri register. Only the block treatments differ, so this is a setting on
 * one renderer rather than a second one.
 */
export type DocVariant = "app" | "patri";
const Variant = createContext<DocVariant>("app");
const usePatri = () => useContext(Variant) === "patri";

/** The report follows the site's own language switch. */
const Lang = createContext<"en" | "hi">("en");
const useUi = () => reportUi(useContext(Lang));
const useHi = () => useContext(Lang) === "hi";

/** Double danda, used in place of the tick, the bullet and the sparkle. */
function Danda({ tone = "rt" }: { tone?: "rt" | "ink" }) {
  return (
    <span className={cx("rd-danda", tone === "ink" && "rd-danda--ink")} aria-hidden>
      ॥
    </span>
  );
}

/** One sequential hue, low to high. Both ends are contrast-validated against
 *  the chart surface in globals.css. */
const RAMP = ["var(--viz-1)", "var(--viz-2)", "var(--viz-3)", "var(--viz-4)", "var(--viz-5)"];
const scoreTone = (n: number) => RAMP[Math.min(RAMP.length - 1, Math.max(0, Math.floor((n / 100) * RAMP.length)))]!;

function Facts({ items }: { items: Extract<Block, { t: "facts" }>["items"] }) {
  // Label left, value right, one hairline per row.
  if (usePatri())
    return (
      <dl className="rd-register">
        {items.map((f) => (
          <div key={f.label} className="rd-row">
            <dt>{f.label}</dt>
            <dd>
              {f.value}
              {f.sub ? <small>{f.sub}</small> : null}
            </dd>
          </div>
        ))}
      </dl>
    );
  return (
    <dl className="rd-facts grid gap-2.5 sm:grid-cols-2">
      {items.map((f) => (
        <div key={f.label} className="rounded-[16px] bg-fill px-4 py-3">
          <dt className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{f.label}</dt>
          <dd className="mt-0.5 text-body font-semibold">{f.value}</dd>
          {f.sub ? <dd className="text-caption text-ink-2">{f.sub}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

/** Meter list: a name, a bar and a figure per row, every bar on one baseline. */
function Meters({ items }: { items: Extract<Block, { t: "meters" }>["items"] }) {
  const ui = useUi();
  // Strength as a figure and a rule length; the strongest row in rubric red.
  if (usePatri()) {
    const top = items.length > 1 ? Math.max(...items.map((m) => m.value)) : Infinity;
    return (
      <dl className="rd-gauges">
        {items.map((m) => (
          <div key={m.label} className="rd-gauge">
            <dt>{m.label}</dt>
            <dd>
              {m.raw ? m.raw.value : m.value}
              <small>{m.raw ? `/${m.raw.max}` : ui.outOf}</small>
            </dd>
            <span className="rd-gauge-track" data-top={m.value === top ? 1 : 0} aria-hidden>
              <span style={{ width: `${Math.max(1.5, m.value)}%` }} />
            </span>
            {m.note ? <p>{m.note}</p> : null}
          </div>
        ))}
      </dl>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      {items.map((m) => (
        <div key={m.label}>
          <div className="flex items-baseline justify-between gap-3 text-body-sm">
            <span className="font-medium text-ink">{m.label}</span>
            <span className="font-semibold text-ink tabular-nums">{m.value}</span>
          </div>
          <div className="viz-meter mt-2" role="img" aria-label={`${m.label}: ${m.value} out of 100`}>
            <span style={{ width: `${Math.max(1.5, m.value)}%`, background: scoreTone(m.value) }} />
          </div>
          {m.note ? <p className="mt-1.5 text-caption text-ink-2">{m.note}</p> : null}
        </div>
      ))}
    </div>
  );
}

/**
 * Periods over time: each bar is positioned and sized by its real dates on one
 * shared axis, so the reader can see WHEN a period falls and how long it runs.
 * The sequential fill carries the score; the figure at the row end prints it.
 */
function Timeline({ items }: { items: Extract<Block, { t: "timeline" }>["items"] }) {
  const ui = useUi();
  const loc = useHi() ? "hi" : "en";
  if (!items.length) return null;
  const t0 = Math.min(...items.map((i) => Date.parse(i.start)));
  const t1 = Math.max(...items.map((i) => Date.parse(i.end)));
  const span = Math.max(1, t1 - t0);
  const pct = (t: number) => ((t - t0) / span) * 100;
  const years: number[] = [];
  for (let y = new Date(t0).getUTCFullYear(); y <= new Date(t1).getUTCFullYear(); y++) years.push(y);
  const inRange = years.filter((y) => Date.UTC(y, 0, 1) >= t0 && Date.UTC(y, 0, 1) <= t1);
  const step = Math.max(1, Math.ceil(inRange.length / 7));
  const ticks = inRange.filter((_, i) => i % step === 0);
  const best = items.reduce((a2, b2) => (b2.score > a2.score ? b2 : a2), items[0]!);
  return (
    <figure className="rd-timeline">
      <div className="viz-gantt-row pb-1">
        <span />
        <div className="viz-axis" aria-hidden>
          {ticks.map((y) => (
            <span key={y} className="viz-tick" style={{ insetInlineStart: `${pct(Date.UTC(y, 0, 1))}%` }}>
              {y}
            </span>
          ))}
        </div>
        <span />
      </div>
      <div className="flex flex-col gap-1">
        {items.map((it, i) => (
          <div key={i} className="viz-gantt-row rounded-[10px] px-1.5 py-1 odd:bg-fill">
            <div className="min-w-0">
              <p className="truncate text-body-sm font-medium text-ink">{it.label}</p>
              <p className="truncate text-[0.68rem] text-ink-3">{it.note}</p>
            </div>
            <div className="viz-track-line" role="img" aria-label={ui.timelineAria(it.label, fmtIn(loc, it.start), fmtIn(loc, it.end), it.score)}>
              {ticks.map((y) => (
                <span key={y} className="viz-rule" style={{ insetInlineStart: `${pct(Date.UTC(y, 0, 1))}%` }} aria-hidden />
              ))}
              <span
                className="viz-bar"
                style={{
                  insetInlineStart: `${pct(Date.parse(it.start))}%`,
                  width: `${Math.max(0.6, pct(Date.parse(it.end)) - pct(Date.parse(it.start)))}%`,
                  background: scoreTone(it.score),
                  boxShadow: it === best ? "0 0 0 2px var(--card), 0 0 0 3.5px var(--viz-5)" : undefined,
                }}
              />
            </div>
            <span className="text-end text-body-sm font-semibold text-ink tabular-nums">{it.score}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-caption text-ink-3">
        <span>{ui.timelineNote}</span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-2.5 rounded-[3px]" style={{ background: "var(--viz-5)" }} aria-hidden />
          {ui.strongest}: {best.label}, {fmtIn(loc, best.start, { month: "short", year: "numeric" })}
        </span>
      </figcaption>
    </figure>
  );
}

function BlockView({ b }: { b: Block }) {
  const patri = usePatri();
  const ui = useUi();
  const hi = useHi();
  const loc = hi ? "hi" : "en";
  switch (b.t) {
    case "p":
      return <p className="text-body leading-relaxed text-ink-2">{b.text}</p>;
    case "facts":
      return <Facts items={b.items} />;
    case "callout":
      // A rule in the margin, not a tinted status panel.
      if (patri)
        return (
          <div className="rd-remark" data-tone={b.tone}>
            {b.title ? <p>{b.title}</p> : null}
            <p>{b.text}</p>
          </div>
        );
      return (
        <div className={cx("rd-callout rounded-[18px] border-s-4 px-4 py-3.5", b.tone === "good" ? "border-mint bg-mint/10" : b.tone === "care" ? "border-coral bg-coral/10" : "border-violet bg-violet/8")}>
          {b.title ? <p className="text-body font-semibold">{b.title}</p> : null}
          <p className="text-body-sm leading-relaxed text-ink-2">{b.text}</p>
        </div>
      );
    case "list":
      if (patri)
        return (
          <ul className="rd-points">
            {b.items.map((x, i) => (
              <li key={i}>
                <Danda />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        );
      return (
        <ul className="flex flex-col gap-2">
          {b.items.map((x, i) => (
            <li key={i} className="flex items-start gap-2.5 text-body-sm leading-relaxed">
              {b.style === "check" ? (
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
              ) : b.style === "care" ? (
                <AlertCircle className="mt-0.5 size-5 shrink-0 text-coral" aria-hidden />
              ) : (
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet" aria-hidden />
              )}
              <span className="text-ink-2">{x}</span>
            </li>
          ))}
        </ul>
      );
    case "table":
      // Panchang register: hairline on every cell edge, no card, no striping.
      if (patri)
        return (
          <div tabIndex={0} role="region" aria-label={b.caption ?? ui.table} className={cx("rd-sheet overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]", b.rows.length <= 6 && "rd-sheet--whole")}>
            <table>
              <thead>
                <tr>
                  {b.head.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {b.caption ? <p className="rd-sheet-note">{b.caption}</p> : null}
          </div>
        );
      return (
        <div tabIndex={0} role="region" aria-label={b.caption ?? ui.table} className="overflow-x-auto rounded-[16px] border border-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]">
          <table className="w-full min-w-[460px] text-start text-body-sm">
            <thead className="bg-fill text-caption text-ink-3">
              <tr>
                {b.head.map((h) => (
                  <th key={h} className="px-3 py-2 text-start font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-t border-line align-top">
                  {r.map((cell, j) => (
                    <td key={j} className={cx("px-3 py-2", j === 0 ? "font-semibold" : "text-ink-2")}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {b.caption ? <p className="border-t border-line px-3 py-2 text-caption text-ink-3">{b.caption}</p> : null}
        </div>
      );
    case "meters":
      return <Meters items={b.items} />;
    case "timeline":
      // Dashas as a register: period, from, to, strength.
      if (patri) {
        const peak = Math.max(...b.items.map((i) => i.score));
        return (
          <>
          <Timeline items={b.items} />
          <div tabIndex={0} role="region" aria-label={ui.period} className={cx("rd-sheet mt-5 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]", b.items.length <= 6 && "rd-sheet--whole")}>
            <table>
              <thead>
                <tr>
                  <th>{ui.period}</th>
                  <th>{ui.from}</th>
                  <th>{ui.to}</th>
                  <th>{ui.bala}</th>
                  <th>{b.items[0]?.noteLabel ?? ui.theme}</th>
                </tr>
              </thead>
              <tbody>
                {b.items.map((it, i) => (
                  <tr key={i} data-mark={it.score === peak ? "red" : undefined}>
                    <td>{it.label}</td>
                    <td>{fmtIn(loc, it.start)}</td>
                    <td>{fmtIn(loc, it.end)}</td>
                    <td>{it.score}</td>
                    <td>{it.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        );
      }
      return <Timeline items={b.items} />;
    case "chart":
      return (
        <figure className={cx("rd-chart mx-auto w-full", patri ? "max-w-[440px]" : "max-w-[360px]")}>
          <div className="rounded-[20px] bg-fill p-3">
            <NorthChart lagnaSign={b.lagnaSign} fallbackSign={b.fallbackSign} placements={b.placements} locale={loc} script={patri ? (hi ? "deva" : "mark") : "orb"} mode="simple" title={b.title} className="w-full" />
          </div>
          <figcaption className="mt-2 text-center text-caption text-ink-3">
            {b.title}
            {b.caption ? ` · ${b.caption}` : ""}
          </figcaption>
          {/* Without this a first-time reader cannot tell what the twelve
              compartments or the small numbers are. */}
          {patri ? (
            <ul className="rd-chart-key">
              <li>{hi ? "सबसे ऊपर बीच वाला खाना पहला भाव (लग्न) है; भाव वहाँ से वामावर्त चलते हैं।" : "The top-centre compartment is the 1st house (Lagna); houses run anticlockwise from there."}</li>
              <li>{hi ? "हर खाने में लिखा छोटा अंक उस भाव की राशि है, 1 मेष से 12 मीन तक।" : "The small number in each compartment is its sign, 1 for Aries through 12 for Pisces."}</li>
              <li>{hi ? "अक्षर ग्रहों के संक्षिप्त नाम हैं; हर ग्रह उसी भाव में बैठा है जहाँ लिखा है।" : "The letters are the planets, abbreviated; each sits in the house it occupies."}</li>
            </ul>
          ) : null}
        </figure>
      );
    case "names":
      // A danda tally in place of star ratings.
      if (patri)
        return (
          <dl className="rd-register">
            {b.items.map((n) => (
              <div key={`${n.en}-${n.hi}`} className="rd-row rd-row--name">
                <dt>
                  <span lang="hi" className="rd-name-deva">
                    {n.hi}
                  </span>
                  <span className="rd-name-en">{n.en}</span>
                </dt>
                <dd>
                  {n.meaning}
                  {n.tag ? <small>{n.tag}</small> : null}
                </dd>
                <span className="rd-tally" role="img" aria-label={ui.strengthOf(n.stars)}>
                  {"।".repeat(n.stars)}
                </span>
                <span className="rd-anka" aria-label={`number ${n.number}`}>
                  {n.number}
                </span>
              </div>
            ))}
          </dl>
        );
      return (
        <div className="grid gap-2 sm:grid-cols-2">
          {b.items.map((n) => (
            <div key={`${n.en}-${n.hi}`} className="rd-name flex items-center gap-3 rounded-[16px] bg-fill px-3.5 py-2.5">
              <div className="min-w-0 flex-1">
                <p className="text-body font-semibold">
                  {n.en} <span className="text-body-sm font-normal text-ink-3">{n.hi}</span>
                </p>
                <p className="truncate text-caption text-ink-2">
                  {n.meaning}
                  {n.tag ? <span className="text-ink-3"> · {n.tag}</span> : null}
                </p>
              </div>
              <div className="shrink-0 text-end">
                <span className="flex gap-px text-sun" role="img" aria-label={`${n.stars} of 5 stars`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className={cx("size-3", i < n.stars ? "fill-current" : "opacity-25")} aria-hidden />
                  ))}
                </span>
                <span className="text-[0.68rem] text-ink-3">No. {n.number}</span>
              </div>
            </div>
          ))}
        </div>
      );
    case "dates":
      // Dated register. Red marks only the best day(s) in the list: a whole
      // column of red says nothing, which is why a panchang reddens few rows.
      if (patri) {
        const best = Math.max(...b.items.map((d) => d.score));
        return (
          <dl className="rd-register">
            {b.items.map((d) => (
              <div key={d.date} className="rd-row rd-row--date" data-best={d.score === best ? "1" : undefined}>
                <dt>
                  {fmtIn(loc, `${d.date}T12:00:00Z`, { day: "numeric", month: "short", year: "numeric" })}
                  <small>{hi ? d.weekday : d.weekday.slice(0, 3)}</small>
                </dt>
                <dd>
                  {d.windows.length ? <strong>{d.windows.join(" · ")}</strong> : null}
                  <small>
                    {d.tithi} · {d.nakshatra}
                    {d.why.length ? ` · ${d.why.join(" · ")}` : ""}
                  </small>
                </dd>
                <span className="rd-anka">{d.score}</span>
              </div>
            ))}
          </dl>
        );
      }
      return (
        <div className="flex flex-col gap-2.5">
          {b.items.map((d) => {
            const dt = new Date(`${d.date}T12:00:00Z`);
            return (
              <div key={d.date} className="rd-date grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 rounded-[18px] bg-fill p-3.5">
                <div className={cx("grid place-items-center rounded-[14px] py-2 text-center", d.grade === "excellent" ? "bg-mint/15 text-mint" : "bg-sun/15 text-sun")}>
                  <span className="text-micro font-semibold uppercase">{new Intl.DateTimeFormat(hi ? "hi-IN" : "en-IN", { month: "short", timeZone: "UTC" }).format(dt)}</span>
                  <span className="text-[1.6rem] leading-none font-semibold">{dt.getUTCDate()}</span>
                  <span className="text-[0.65rem] font-semibold">{hi ? d.weekday : d.weekday.slice(0, 3)}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-body font-semibold">
                    {fmtIn(hi ? "hi" : "en", `${d.date}T12:00:00Z`, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                    <span className={cx("ms-2 rounded-full px-2 py-0.5 text-micro font-bold uppercase", d.grade === "excellent" ? "bg-mint/15 text-mint" : "bg-sun/15 text-sun")}>{ui.grade[d.grade] ?? d.grade}</span>
                  </p>
                  <p className="text-caption text-ink-2">
                    {d.tithi} · {d.nakshatra} · {ui.score} {d.score}
                  </p>
                  {d.windows.length ? <p className="mt-1 text-body-sm font-semibold">{d.windows.join(" · ")}</p> : null}
                  {d.why.length ? <p className="mt-1 text-caption text-ink-3">{d.why.join(" · ")}</p> : null}
                </div>
              </div>
            );
          })}
        </div>
      );
    case "h3":
      return <h3 className="rd-subhead">{b.text}</h3>;
    case "kootas":
      return <KootaRing items={b.items} total={b.total} />;
    case "months": {
      if (patri) {
        const cols = b.items[0]?.areas.map((a2) => a2.label) ?? [];
        const peak = Math.max(...b.items.map((m) => m.score));
        return (
          <div className="rd-sheet overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>{ui.monthIndex}</th>
                  <th>{ui.month}</th>
                  {cols.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                  <th>{ui.overall}</th>
                </tr>
              </thead>
              <tbody>
                {b.items.map((m, i) => (
                  <tr key={m.month} data-mark={m.score === peak ? "red" : undefined}>
                    <td>{i + 1}</td>
                    <td>{m.month}</td>
                    {m.areas.map((a2) => (
                      <td key={a2.label}>{a2.value}</td>
                    ))}
                    <td>{m.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }

      // Twelve months x four areas: a heatmap reads the grid in one pass.
      const areas = b.items[0]?.areas.map((a2) => a2.label) ?? [];
      const best = b.items.reduce((x, y) => (y.score > x.score ? y : x), b.items[0]!);
      return (
        <figure>
          <div className="overflow-x-auto">
            <div className="min-w-[520px]">
              <div className="grid gap-x-[2px]" style={{ gridTemplateColumns: `5.6rem repeat(${b.items.length}, minmax(0, 1fr))` }}>
                <span />
                {b.items.map((m) => (
                  <span key={m.month} className={cx("pb-1 text-center text-[0.66rem]", m === best ? "font-bold text-ink" : "text-ink-3")}>
                    {m.month.slice(0, 3)}
                  </span>
                ))}
                <span className="pe-2 text-end text-[0.7rem] font-semibold text-ink-2">Overall</span>
                {b.items.map((m) => (
                  <span key={m.month} className="pb-1 text-center text-[0.72rem] font-semibold text-ink tabular-nums">
                    {m.score}
                  </span>
                ))}
                {areas.map((label, r) => (
                  <Fragment key={label}>
                    <span className="flex items-center justify-end pe-2 text-[0.72rem] text-ink-2">{label}</span>
                    {b.items.map((m) => {
                      const v = m.areas[r]!.value;
                      return <span key={m.month} className="viz-cell" style={{ background: scoreTone(v) }} role="img" aria-label={`${label} in ${m.month}: ${v} out of 100`} title={`${m.month} · ${label}: ${v}`} />;
                    })}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-caption text-ink-3">
            <span>
              Strongest month: <span className="font-semibold text-ink">{best.month}</span>. {best.headline}
            </span>
            <span className="flex items-center gap-1.5">
              weaker
              {RAMP.map((c) => (
                <span key={c} className="inline-block size-2.5 rounded-[3px]" style={{ background: c }} aria-hidden />
              ))}
              stronger
            </span>
          </figcaption>
        </figure>
      );
    }
  }
}

/**
 * A chart followed by the facts that read it is one unit: the pair shares a
 * row on a wide screen and stacks everywhere else. Everything else stands
 * alone, so the rest of the stack is unchanged.
 */
function pairs(blocks: Block[]): Block[][] {
  const out: Block[][] = [];
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i]!.t === "chart" && blocks[i + 1]?.t === "facts") {
      out.push([blocks[i]!, blocks[i + 1]!]);
      i++;
    } else out.push([blocks[i]!]);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Ashtakoota ring                                                      */
/* ------------------------------------------------------------------ */

const polar = (cx: number, cy: number, r: number, deg: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};
/** An annular wedge between two radii and two angles. */
function band(cx: number, cy: number, r1: number, r2: number, a0: number, a1: number) {
  const [x0, y0] = polar(cx, cy, r2, a0);
  const [x1, y1] = polar(cx, cy, r2, a1);
  const [x2, y2] = polar(cx, cy, r1, a1);
  const [x3, y3] = polar(cx, cy, r1, a0);
  const big = a1 - a0 > 180 ? 1 : 0;
  return `M ${x0} ${y0} A ${r2} ${r2} 0 ${big} 1 ${x1} ${y1} L ${x2} ${y2} A ${r1} ${r1} 0 ${big} 0 ${x3} ${y3} Z`;
}

/**
 * The eight kootas as one circle. A koota's arc is as wide as the points it
 * can award, so a full circle is 36 and the struck length is the score —
 * the shape shows where the points were lost, which a total cannot.
 */
function KootaRing({ items, total }: { items: Array<{ name: string; score: number; max: number }>; total: number }) {
  const ui = useUi();
  const sum = items.reduce((a, k) => a + k.max, 0) || 36;
  const CX = 210;
  const CY = 148;
  const R2 = 88;
  const R1 = 66;
  const GAP = 1.6;
  let at = 0;
  const segs = items.map((k) => {
    const span = (k.max / sum) * 360;
    const a0 = at + GAP / 2;
    const a1 = at + span - GAP / 2;
    at += span;
    return { k, a0, a1, mid: (a0 + a1) / 2, fill: a0 + (a1 - a0) * (k.max ? k.score / k.max : 0) };
  });
  return (
    <figure className="rd-ring">
      <svg viewBox="0 0 420 296" role="img" aria-label={`${total} / ${sum}`} className="w-full">
        {segs.map(({ k, a0, a1, mid, fill }) => {
          const [lx, ly] = polar(CX, CY, k.max <= 2 ? 122 : 106, mid);
          const anchor = Math.abs(Math.cos(((mid - 90) * Math.PI) / 180)) < 0.25 ? "middle" : mid < 180 ? "start" : "end";
          return (
            <g key={k.name}>
              <path d={band(CX, CY, R1, R2, a0, a1)} fill="var(--line)" />
              {k.score > 0 ? <path d={band(CX, CY, R1, R2, a0, fill)} fill="var(--hingul, currentColor)" /> : null}
              <text x={lx} y={ly} textAnchor={anchor} fontSize={9} letterSpacing="0.06em" fill="var(--text-3)" style={{ textTransform: "uppercase" }}>
                {k.name}
              </text>
              <text x={lx} y={ly + 12} textAnchor={anchor} fontSize={10.5} fontWeight={600} fill="var(--text-2)" style={{ fontVariantNumeric: "tabular-nums" }}>
                {k.score}/{k.max}
              </text>
            </g>
          );
        })}
        <text x={CX} y={CY - 2} textAnchor="middle" fontSize={30} fontWeight={500} fill="var(--text)" style={{ fontVariantNumeric: "tabular-nums" }}>
          {total}
        </text>
        <text x={CX} y={CY + 18} textAnchor="middle" fontSize={11} letterSpacing="0.1em" fill="var(--text-3)">
          / {sum}
        </text>
      </svg>
      <figcaption>{ui.ringNote}</figcaption>
    </figure>
  );
}

function SectionView({ s, n, kind }: { s: Section; n: number; kind: string }) {
  const term = sectionTerm(kind, s.id);
  const patri = usePatri();
  const hi = useHi();
  /* A chart opening a section takes its register with it. */
  const leadLen = s.blocks[0]?.t === "chart" && s.blocks[1]?.t === "facts" ? 2 : 1;
  const lead = s.blocks.slice(0, leadLen);
  const rest = s.blocks.slice(leadLen);
  return (
    <section id={`r-${s.id}`} className="rd-page surface rounded-[28px] p-6 sm:p-9">
      <div className={cx("rd-open", leadLen === 2 && "rd-open--pair")}>
      <header className="rd-head mb-7">
        <p className="rd-kicker">
          {/* Flanked numeral in place of a numbered chip. */}
          <span className="rd-num">{String(n).padStart(2, "0")}</span>
          {s.kicker}
        </p>
        {/* In Hindi the traditional name leads and the English title follows;
            the interpretation itself is still English. */}
        <h2 className="mt-2 text-[1.55rem] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-[1.9rem]" lang={hi && term ? "hi" : undefined}>
          {hi && term ? term.hi : s.title}
        </h2>
        {term ? (
          <p className="rd-sanskrit">
            {hi ? <span className="rd-deva">{s.title}</span> : <span className="rd-deva" lang="sa">{term.hi}</span>}
            {hi ? null : <span className="rd-roman">{term.roman}</span>}
          </p>
        ) : null}
      </header>
        {/* The section in plain words, before any of its figures. */}
        {s.plain ? <p className="rd-plain">{s.plain}</p> : null}
        {lead.map((b, i) => (
          <BlockView key={i} b={b} />
        ))}
      </div>
      {rest.length ? (
        <div className="mt-6 flex flex-col gap-6">
          {pairs(rest).map((group, i) =>
            group.length === 2 ? (
              <div key={i} className="rd-pair flex flex-col gap-6">
                <BlockView b={group[0]!} />
                <BlockView b={group[1]!} />
              </div>
            ) : (
              <BlockView key={i} b={group[0]!} />
            ),
          )}
        </div>
      ) : null}
    </section>
  );
}

/**
 * A locked section. Quiet on purpose: the eye should land on the paywall
 * above, not on a stack of identical teasers. The old diagonal hatch is gone.
 */
function LockedCard({ s, n }: { s: Section; n: number }) {
  const ui = useUi();
  return (
    <section className="rd-locked surface flex items-start gap-4 rounded-[20px] px-5 py-4" aria-label={`${s.title} ${ui.locked}`}>
      <span className="rd-num mt-0.5 shrink-0 text-body-sm font-semibold tabular-nums">{String(n).padStart(2, "0")}</span>
      <div className="min-w-0 flex-1">
        <h2 className="text-body font-semibold">
          {s.title} <span className="sr-only">{ui.locked}</span>
        </h2>
        <p className="mt-0.5 text-body-sm text-ink-2">{s.teaser}</p>
      </div>
      <Lock className="mt-1 size-4 shrink-0 text-ink-3" aria-hidden />
    </section>
  );
}

/**
 * The paywall. This is the one moment the report has to sell itself, so it
 * states what is still behind it, what unlocking gives and what it costs —
 * rather than one sentence and a button.
 */
function Paywall({ report, lockedCount, cta }: { report: Report; lockedCount: number; cta: ReactNode }) {
  const info = reportByKind(report.kind);
  const hi = useHi();
  const perks = hi
    ? ["रिपोर्ट का हर अध्याय", "सभी चक्र, सारणियाँ और दशा-क्रम", "पीडीएफ़ सहेजें और रखें", "इस डिवाइस पर कभी भी खोलें"]
    : ["Every remaining section", "All charts, tables and timelines", "Save it as a PDF and keep it", "Re-open it any time on this device"];
  return (
    <section className="rd-paywall relative overflow-hidden rounded-[28px] p-6 sm:p-8">
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <p className="text-micro font-semibold tracking-[0.14em] uppercase opacity-70">
            {hi ? `${lockedCount} अध्याय अभी बंद हैं` : `${lockedCount} of ${report.sections.length} sections still locked`}
          </p>
          <h2 className="mt-2 text-[1.5rem] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-[1.9rem]">
            {hi ? "पूरी रिपोर्ट खोलें" : "Unlock your full report"}
          </h2>
          <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {perks.map((x) => (
              <li key={x} className="flex items-start gap-2 text-body-sm opacity-95">
                <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.6} aria-hidden />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
          <p className="flex items-baseline gap-1.5">
            <span className="text-[2.1rem] leading-none font-semibold tracking-[-0.03em]">₹{info.price}</span>
            <span className="text-body-sm opacity-75">{hi ? "एक बार" : "one-time"}</span>
          </p>
          {cta}
          <p className="flex items-center gap-1.5 text-caption opacity-70">
            <Lock className="size-3" aria-hidden /> {hi ? "आपका विवरण इसी डिवाइस पर रहता है" : "Your details stay on this device"}
          </p>
        </div>
      </div>
    </section>
  );
}

export function ReportDoc({ report, unlocked, cta, sample = false, variant = "app", locale }: { report: Report; unlocked: boolean; cta?: ReactNode; sample?: boolean; variant?: DocVariant; locale?: "en" | "hi" }) {
  const info = reportByKind(report.kind);
  const patri = variant === "patri";
  /* A /hi route fixes the language; elsewhere the report follows the site's
     own EN/हिं switch. */
  const { locale: appLocale } = useT();
  const loc = locale ?? (appLocale === "hi" ? "hi" : "en");
  const ui = reportUi(loc);
  const title = loc === "hi" ? info.titleHi : report.title;
  // Any print — the button, Ctrl/Cmd+P or the browser menu — prints the report alone.
  useEffect(() => {
    const root = document.documentElement;
    const on = () => root.classList.add("print-report");
    const off = () => root.classList.remove("print-report");
    window.addEventListener("beforeprint", on);
    window.addEventListener("afterprint", off);
    return () => {
      window.removeEventListener("beforeprint", on);
      window.removeEventListener("afterprint", off);
      off();
    };
  }, []);
  const firstLocked = report.sections.find((s) => !unlocked && !s.free)?.id ?? null;
  const lockedCount = unlocked ? 0 : report.sections.filter((s) => !s.free).length;
  const print = () => window.print();
  return (
    <Variant.Provider value={variant}>
    <Lang.Provider value={loc}>
    <article className="report-doc mx-auto flex max-w-[860px] flex-col gap-5" data-variant={variant} style={{ ["--rt" as string]: patri ? "var(--hingul)" : info.tone }}>
      <header className="rd-cover relative overflow-hidden rounded-[32px] px-7 py-10 text-white sm:px-12 sm:py-14">
        <div aria-hidden className="rd-cover-glow" />
        <WorldIcon name={info.icon} size={300} className="rd-cover-mark" aria-hidden />
        <div className="relative">
          <p className="text-micro font-semibold tracking-[0.22em] uppercase opacity-75">{ui.eyebrow}</p>
          <h1 className="mt-5 max-w-[16ch] text-[2.4rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-[3.4rem]">{title}</h1>
          <span className="mt-7 block h-px w-24 bg-white/35" aria-hidden />
          <p className="mt-7 text-[1.35rem] leading-tight font-medium sm:text-[1.6rem]">{report.subject.name}</p>
          <dl className="mt-5 grid max-w-[34rem] gap-x-10 gap-y-3 sm:grid-cols-2">
            {report.subject.lines.map((line, i) => (
              <div key={line}>
                <dt className="text-[0.62rem] font-semibold tracking-[0.14em] uppercase opacity-60">{[ui.born, ui.time, ui.place][i] ?? ui.detail}</dt>
                <dd className="mt-0.5 text-body-sm opacity-95">{line}</dd>
              </div>
            ))}
            <div>
              <dt className="text-[0.62rem] font-semibold tracking-[0.14em] uppercase opacity-60">{ui.prepared}</dt>
              <dd className="mt-0.5 text-body-sm opacity-95">{fmtIn(loc, report.generated, { day: "numeric", month: "long", year: "numeric" })}</dd>
            </div>
          </dl>
          {sample ? <p className="mt-7 inline-block rounded-full bg-white/15 px-3.5 py-1.5 text-caption font-semibold">{ui.sample}</p> : null}
        </div>
      </header>

      <section className="rd-page surface rounded-[28px] p-6 sm:p-9">
        <p className="rd-kicker">{patri ? <Danda /> : <Sparkles className="size-3.5 text-violet" aria-hidden />} {ui.inShort}</p>
        <p className="mt-3 max-w-[46ch] text-[1.35rem] leading-[1.3] font-medium tracking-[-0.015em] text-ink sm:text-[1.6rem]">{report.summary.headline}</p>
        <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {report.summary.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5 border-t border-line pt-3 text-body-sm text-ink-2">
              {patri ? <Danda /> : <Check className="mt-0.5 size-4 shrink-0 text-violet" strokeWidth={2.6} aria-hidden />}
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <nav aria-label={ui.contents} className="mt-8 border-t border-line pt-6">
          <div className="flex items-center justify-between gap-4">
            <p className="rd-kicker">{ui.contents}</p>
            {unlocked ? (
              <button type="button" onClick={print} className="no-print pressable inline-flex h-9 shrink-0 items-center gap-2 rounded-full border border-line px-4 text-caption font-semibold text-ink-2 hover:text-ink">
                <Download className="size-3.5" aria-hidden /> {ui.download}
              </button>
            ) : null}
          </div>
          <ol className="rd-toc-list mt-3" style={{ "--toc-rows": Math.ceil(report.sections.length / 2) } as CSSProperties}>
            {report.sections.map((s, i) => (
              <li key={s.id} className="rd-toc">
                <span className="rd-toc-n">{String(i + 1).padStart(2, "0")}</span>
                {unlocked || s.free ? (
                  <a href={`#r-${s.id}`} className="rd-toc-t hover:text-ink">
                    {s.title}
                  </a>
                ) : (
                  <span className="rd-toc-t flex items-center gap-1.5">
                    {s.title} <Lock className="size-3 shrink-0 text-ink-3" aria-hidden />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {report.sections.map((s, i) =>
        unlocked || s.free ? (
          <SectionView key={s.id} s={s} n={i + 1} kind={report.kind} />
        ) : (
          <Fragment key={s.id}>
            {s.id === firstLocked ? <Paywall report={report} lockedCount={lockedCount} cta={cta} /> : null}
            <LockedCard s={s} n={i + 1} />
          </Fragment>
        ),
      )}

      {/* Repeats on every printed sheet (a fixed box paginates in Chrome).
          A page number is not possible: @page margin boxes are unsupported. */}
      <p className="rd-folio" aria-hidden>
        {title} · {report.subject.name} · kundlinaksha.com
      </p>
      <footer className="rd-foot px-2 pb-4 text-center text-caption text-ink-3">
        {/* Colophon. Vikrama Samvat runs 57 years ahead of CE. */}
        {patri ? (
          <>
            <p className="rd-colophon-mark" lang="sa">
              ॥ इति समाप्तम् ॥
            </p>
            <p className="rd-colophon">
              {title} · {ui.method} · संवत् {new Date(report.generated).getUTCFullYear() + 57} / {fmtIn(loc, report.generated)} {ui.era}
            </p>
          </>
        ) : null}
        {ui.foot}
      </footer>
    </article>
    </Lang.Provider>
    </Variant.Provider>
  );
}
