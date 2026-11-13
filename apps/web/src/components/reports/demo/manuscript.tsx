"use client";

/**
 * Manuscript renderer — the same generated report, set as a janam patri
 * instead of a SaaS document. Three variants share one type system, one
 * palette and one divider; they differ only in how much page furniture they
 * carry, which is the decision to be made before any of this ships.
 *
 *   patri    the full roll: ochre margin bands, head panel, lozenges, colophon
 *   pothi    the Murty book page: no bands, two inks, maximum restraint
 *   panchang the almanac register: tables lead, dense two-colour grids
 *
 * Illustrations (kalasha, Ganesha, Gajalakshmi, the cover seal) are NOT drawn
 * here. House rule: every custom illustration is generated in ChatGPT in the
 * /icons/ui style. Their places are held open and labelled.
 */
import { useState } from "react";
import type { Block, Report, Section } from "@/lib/reports/build";
import { SECTION_TERMS, REPORT_TERMS, INVOCATION } from "@/lib/reports/tradition";
import "./manuscript.css";

export type Variant = "patri" | "pothi" | "panchang";

const SETUP: Record<Variant, { bands: boolean; rules: boolean; panel: boolean; lozenge: boolean; wash: boolean; measure: string }> = {
  patri: { bands: true, rules: true, panel: true, lozenge: true, wash: true, measure: "40rem" },
  pothi: { bands: false, rules: true, panel: false, lozenge: true, wash: false, measure: "36rem" },
  panchang: { bands: false, rules: false, panel: false, lozenge: false, wash: false, measure: "44rem" },
};

/* The ochre margin vine: one sine stem and a five-petal rosette on a 48px
   tile, repeated down the band. Geometry, not clipart. */
const VINE = `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='48' viewBox='0 0 36 48'>
<path d='M 18,0 C 4,12 32,24 18,48' fill='none' stroke='#8a6a33' stroke-width='1.5'/>
${[0, 72, 144, 216, 288].map((a) => `<ellipse cx='18' cy='24' rx='4' ry='7' fill='#b07a2a' fill-opacity='0.55' transform='rotate(${a} 18 24) translate(0 -9)'/>`).join("")}
<circle cx='18' cy='24' r='3' fill='#b3291e'/></svg>`;
const VINE_URL = `url("data:image/svg+xml,${encodeURIComponent(VINE)}")`;

const fmt = (iso: string, o: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) =>
  new Intl.DateTimeFormat("en-IN", { ...o, timeZone: "Asia/Kolkata" }).format(new Date(iso));

/* ------------------------------------------------------------------ */
/* Page furniture (geometry only — no illustration is drawn here)        */
/* ------------------------------------------------------------------ */

/**
 * The vestigial string hole. Palm-leaf manuscripts were pierced and threaded;
 * paper ones kept the lozenge as pure page furniture. It stays empty — putting
 * an om or a brand mark inside turns furniture into a badge.
 */
function Lozenge() {
  return (
    <svg className="ms-lozenge" width="40" height="40" viewBox="0 0 56 56" aria-hidden>
      <g fill="none" stroke="var(--ink)" strokeWidth="0.75" strokeLinejoin="miter">
        <polygon points="28,0 56,28 28,56 0,28" />
        <polygon points="28,5 51,28 28,51 5,28" />
      </g>
      <circle cx="28" cy="28" r="7" fill="var(--hingul)" />
    </svg>
  );
}

const Rule = ({ short }: { short?: boolean }) => <hr className={short ? "ms-rule ms-rule--short" : "ms-rule"} />;

/** ॥ 7 ॥ — the flanked numeral, which no template has and one span buys. */
const VNum = ({ n }: { n: number }) => (
  <span className="ms-vnum">
    <b>॥</b> {n} <b>॥</b>
  </span>
);

/* ------------------------------------------------------------------ */
/* The chart                                                             */
/* ------------------------------------------------------------------ */

const DEVA: Record<string, string> = { sun: "सू", moon: "चं", mars: "मं", mercury: "बु", jupiter: "गु", venus: "शु", saturn: "श", rahu: "रा", ketu: "के" };
/*
 * Square + both diagonals + the midpoint rhombus makes exactly twelve
 * compartments, house 1 always top-centre. The planet and sign-numeral
 * anchors are the ones the site's own chart already uses, in a 400 box, so
 * the two charts agree to the pixel.
 */
const S = 400;
const C = S / 2;
const HOUSE: Array<{ planet: [number, number]; sign: [number, number]; cols: number }> = [
  { planet: [200, 96], sign: [200, 172], cols: 3 },
  { planet: [100, 38], sign: [100, 84], cols: 3 },
  { planet: [38, 100], sign: [84, 100], cols: 1 },
  { planet: [96, 200], sign: [172, 200], cols: 2 },
  { planet: [38, 300], sign: [84, 300], cols: 1 },
  { planet: [100, 362], sign: [100, 316], cols: 3 },
  { planet: [200, 304], sign: [200, 228], cols: 3 },
  { planet: [300, 362], sign: [300, 316], cols: 3 },
  { planet: [362, 300], sign: [316, 300], cols: 1 },
  { planet: [304, 200], sign: [228, 200], cols: 2 },
  { planet: [362, 100], sign: [316, 100], cols: 1 },
  { planet: [300, 38], sign: [300, 84], cols: 3 },
];

function PatriChart({ b }: { b: Extract<Block, { t: "chart" }> }) {
  const first = b.lagnaSign ?? b.fallbackSign;
  return (
    <figure className="ms-fig">
      <svg viewBox={`-16 -16 ${S + 32} ${S + 32}`} width="100%" role="img" aria-label={b.title}>
        <g fill="none" stroke="var(--ink)" strokeLinejoin="miter" strokeLinecap="butt">
          <rect x={0} y={0} width={S} height={S} strokeWidth={1.6} />
          <rect x={-5} y={-5} width={S + 10} height={S + 10} strokeWidth={1.4} stroke="var(--hingul)" />
          <path d={`M0,0 L${S},${S} M${S},0 L0,${S}`} strokeWidth={0.9} />
          <polygon points={`${C},0 ${S},${C} ${C},${S} 0,${C}`} strokeWidth={1.6} />
        </g>
        {HOUSE.map((h, i) => {
          const sign = (first + i) % 12;
          const items = b.placements.filter((p) => p.sign === sign);
          const rows: typeof items[] = [];
          for (let k = 0; k < items.length; k += h.cols) rows.push(items.slice(k, k + h.cols));
          return (
            <g key={i}>
              <text x={h.sign[0]} y={h.sign[1] + 5} textAnchor="middle" fontSize={15} fill="var(--indigo)" style={{ fontVariantNumeric: "lining-nums" }}>
                {sign + 1}
              </text>
              {rows.map((row, r) =>
                row.map((p, c) => (
                  <text
                    key={p.id}
                    x={h.planet[0] + (c - (row.length - 1) / 2) * 30}
                    y={h.planet[1] + 7 + (r - (rows.length - 1) / 2) * 26}
                    textAnchor="middle"
                    fontSize={21}
                    fill="var(--ink)"
                    style={{ fontFamily: '"Tiro Devanagari Sanskrit", serif' }}
                  >
                    {DEVA[p.id] ?? p.id}
                    {p.retrograde && p.id !== "rahu" && p.id !== "ketu" ? <tspan fontSize={13} fill="var(--hingul)"> व</tspan> : null}
                  </text>
                )),
              )}
            </g>
          );
        })}
      </svg>
      <figcaption>
        {b.title}
        {b.caption ? ` · ${b.caption}` : ""}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Blocks                                                                */
/* ------------------------------------------------------------------ */

function Table({ head, rows, caption, mark }: { head: string[]; rows: string[][]; caption?: string; mark?: (r: string[]) => boolean }) {
  return (
    <div>
      <div className="ms-scroll">
        <table className="ms-table">
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} data-mark={mark?.(r) ? "red" : undefined}>
                {r.map((c, j) => (
                  <td key={j}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption ? <p className="ms-caption">{caption}</p> : null}
    </div>
  );
}

function MsBlock({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return <p>{b.text}</p>;

    case "facts":
      return (
        <dl className="ms-facts">
          {b.items.map((f) => (
            <div key={f.label} style={{ display: "contents" }}>
              <dt>{f.label}</dt>
              <dd>
                {f.value}
                {f.sub ? <small>{f.sub}</small> : null}
              </dd>
            </div>
          ))}
        </dl>
      );

    case "callout":
      return (
        <div className="ms-note" data-tone={b.tone === "info" ? "info" : undefined}>
          {b.title ? <b>{b.title}</b> : null}
          <p>{b.text}</p>
        </div>
      );

    case "list":
      return (
        <ul className="ms-list">
          {b.items.map((x, i) => (
            <li key={i}>
              <span>{x}</span>
            </li>
          ))}
        </ul>
      );

    case "table":
      return <Table head={b.head} rows={b.rows} caption={b.caption} />;

    /* Strength as a figure and a rule length. No sequential ramp, because the
       tradition carries two inks and a size step, not a colour scale. */
    case "meters": {
      const top = Math.max(...b.items.map((m) => m.value));
      return (
        <dl className="ms-measure">
          {b.items.map((m) => (
            <div key={m.label} style={{ display: "contents" }}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
              <span className="ms-gauge" data-top={m.value === top ? 1 : 0} aria-hidden>
                <span style={{ width: `${Math.max(1.5, m.value)}%` }} />
              </span>
              {m.note ? <span className="ms-note-line">{m.note}</span> : null}
            </div>
          ))}
        </dl>
      );
    }

    /* A dasha sequence is a register in a real patri, not a Gantt. */
    case "timeline":
      return (
        <Table
          head={["Period", "From", "To", "Bala", "Remark"]}
          rows={b.items.map((i) => [i.label, fmt(i.start), fmt(i.end), String(i.score), i.note])}
          caption="Vimshottari periods in order, with the strength figure each carries."
          mark={(r) => Number(r[3]) >= 75}
        />
      );

    case "chart":
      return <PatriChart b={b} />;

    case "names":
      return (
        <Table
          head={["नाम", "Name", "Meaning", "Anka", "Bala"]}
          rows={b.items.map((n) => [n.hi, n.en, n.tag ? `${n.meaning} · ${n.tag}` : n.meaning, String(n.number), "॥".repeat(n.stars)])}
          caption="Names formed on the birth nakshatra's syllables; the final column marks the strength of the fit."
        />
      );

    case "dates":
      return (
        <Table
          head={["तिथि", "Date", "Day", "Tithi", "Nakshatra", "Window", "Guna"]}
          rows={b.items.map((d) => [
            String(new Date(`${d.date}T12:00:00Z`).getUTCDate()),
            fmt(`${d.date}T12:00:00Z`, { day: "numeric", month: "short", year: "numeric" }),
            d.weekday.slice(0, 3),
            d.tithi,
            d.nakshatra,
            d.windows.join(", ") || "—",
            String(d.score),
          ])}
          caption="Days marked in red are the strongest in the window. Times are local to the place of the ceremony."
          mark={(r) => Number(r[6]) >= 75}
        />
      );

    case "months":
      return (
        <Table
          head={["मास", "Month", ...(b.items[0]?.areas.map((a) => a.label) ?? []), "Overall"]}
          rows={b.items.map((m, i) => [String(i + 1), m.month, ...m.areas.map((a) => String(a.value)), String(m.score)])}
          caption="The year month by month. The red rows are the months that carry the year."
          mark={(r) => Number(r[r.length - 1]) >= 70}
        />
      );
  }
}

/* ------------------------------------------------------------------ */
/* Document                                                             */
/* ------------------------------------------------------------------ */

function SectionBlock({ s, n, setup }: { s: Section; n: number; setup: (typeof SETUP)[Variant] }) {
  const term = SECTION_TERMS[s.id];
  return (
    <section className="ms-section" id={`ms-${s.id}`}>
      {setup.lozenge ? <Lozenge /> : null}
      <h2>
        {setup.wash ? <span className="ms-wash" aria-hidden /> : null}
        <span>
          {s.title} <VNum n={n} />
        </span>
      </h2>
      {term ? (
        <span className="ms-deva">
          <span lang="sa">{term.hi}</span> <i>{term.roman}</i>
        </span>
      ) : null}
      <div className="ms-body">
        {s.blocks.map((b, i) => (
          <MsBlock key={i} b={b} />
        ))}
      </div>
    </section>
  );
}

/** Vikrama Samvat runs 57 years ahead of CE; the colophon gives both eras. */
const samvat = (iso: string) => new Date(iso).getUTCFullYear() + 57;
const DEVA_DIGITS = "०१२३४५६७८९";
const toDeva = (n: number) => String(n).replace(/\d/g, (d) => DEVA_DIGITS[Number(d)]!);

export function Manuscript({ report, variant }: { report: Report; variant: Variant }) {
  const [mode, setMode] = useState<"paper" | "lamp">("paper");
  const setup = SETUP[variant];
  const term = REPORT_TERMS[report.kind];
  return (
    <div className="ms" data-v={variant} data-ms={mode} style={{ "--ms-vine": VINE_URL, "--measure": setup.measure } as React.CSSProperties}>
      <div className="ms-no-print" style={{ display: "flex", justifyContent: "flex-end", padding: "0.75rem 1rem 0" }}>
        <button
          type="button"
          onClick={() => setMode(mode === "paper" ? "lamp" : "paper")}
          style={{ font: "inherit", fontSize: "0.8rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)", border: "0.75px solid var(--rule)", padding: "0.35rem 0.9rem", background: "transparent", cursor: "pointer" }}
        >
          {mode === "paper" ? "Lamp black" : "Paper"}
        </button>
      </div>

      <div className="ms-roll" data-bands={setup.bands ? "on" : "off"} data-rules={setup.rules ? "on" : "off"}>
        <div className="ms-column">
          {/* Head. Nothing precedes it — no logo, no wordmark, no strapline. */}
          {setup.panel ? (
            <div className="ms-panel">
              {["Kalasha", "Shri Ganesha", "Gajalakshmi"].map((c) => (
                <figure key={c}>
                  <span style={{ display: "block", width: "100%", height: "3.5rem", border: "0.75px dashed var(--rule)" }} aria-hidden />
                  <figcaption>{c}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}

          <header className="ms-head">
            <p className="ms-invocation" lang="sa">
              {INVOCATION.hi}
              <small>{INVOCATION.roman}</small>
            </p>
            <Rule short />
            <h1 className="ms-title" style={{ marginBlock: "1.75rem 0.5rem" }}>
              {term ? (
                <span className="ms-title-deva" lang="sa">
                  {term.hi}
                </span>
              ) : null}
              {report.title}
            </h1>
            <Rule />
          </header>

          <dl className="ms-native" style={{ marginBlockStart: "1.75rem" }}>
            <dt>जातक</dt>
            <dd>{report.subject.name}</dd>
            {report.subject.lines.map((l, i) => (
              <div key={i} style={{ display: "contents" }}>
                <dt>{["जन्म", "समय", "स्थान", "विवरण"][i] ?? "विवरण"}</dt>
                <dd>{l}</dd>
              </div>
            ))}
          </dl>

          <div style={{ marginBlockStart: "2.5rem" }}>
            <p style={{ color: "var(--ink)", fontSize: "1.15rem", lineHeight: 1.75 }}>{report.summary.headline}</p>
            <ul className="ms-list" style={{ marginBlockStart: "1rem" }}>
              {report.summary.bullets.map((b, i) => (
                <li key={i}>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {report.sections.map((s, i) => (
            <SectionBlock key={s.id} s={s} n={i + 1} setup={setup} />
          ))}

          <Rule />
          <footer className="ms-colophon">
            <p lang="sa">॥ इति {term?.hi ?? report.title} समाप्तम् ॥</p>
            <p>
              {report.title} · Lahiri ayanamsha, whole-sign houses, North Indian chart · संवत् {toDeva(samvat(report.generated))} / {fmt(report.generated)} CE
            </p>
            <p>Kundli Naksha, kundlinaksha.com</p>
            <p className="ms-shelfmark">कुं. {new Date(report.generated).getUTCFullYear()}-{String(Math.abs(hash(report.subject.name)) % 100000).padStart(5, "0")}</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

/** Stable shelfmark digits from the native's name — no randomness, so the
 *  same report always carries the same number. */
function hash(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return h;
}
