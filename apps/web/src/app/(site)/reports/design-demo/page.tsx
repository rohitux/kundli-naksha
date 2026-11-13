/**
 * Index for the design demo: three authentic-manuscript directions for the
 * paid reports, rendering the same generated content, so one can be chosen
 * before the site is redesigned around it. Noindex; delete once decided.
 */
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Report design directions", robots: { index: false, follow: false } };

const DIRECTIONS = [
  {
    id: "patri",
    name: "Janam Patri",
    deva: "जन्म पत्रिका",
    line: "The full roll. Two ochre margin bands run unbroken down the whole document, a head panel opens it, every section carries the lozenge, and it closes with a vermilion colophon dated in Samvat and CE.",
    after: "Penn Ms. Indic 3 (1770): 30 sheets joined, 11.3 m long, black and red Devanagari, yellow floral margins down both sides.",
    best: "Most ceremonial. The one a family would keep.",
  },
  {
    id: "pothi",
    name: "Pothi",
    deva: "पोथी",
    line: "The scholar's page. No bands and no ornament: paper, one black ink for every word, and red kept for the verse numerals and the rules. Headings are black; hierarchy comes from size and rule alone.",
    after: "The Murty Classical Library of India, set in the same two faces by the people who drew them.",
    best: "Quietest and most credible. Reads as a book, not a product.",
  },
  {
    id: "panchang",
    name: "Panchang",
    deva: "पंचांग",
    line: "The printed almanac. Heads are small capitals between two rules, the leading tightens, and hairline-ruled tables carry the page, with red marking only the genuinely auspicious rows.",
    after: "Kalnirnay and the wall panchang every Indian household already reads.",
    best: "Strongest for the date-heavy reports: muhurat, the year ahead.",
  },
];

export default function Page() {
  return (
    <main style={{ background: "#f6eedf", color: "#1c1a16", minHeight: "100vh", fontFamily: "Georgia, serif", lineHeight: 1.8 }}>
      <div style={{ maxWidth: "46rem", marginInline: "auto", padding: "4rem 1.25rem 6rem" }}>
        <p style={{ color: "#b3291e", fontSize: "0.78rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>Before the redesign</p>
        <h1 style={{ fontSize: "clamp(1.8rem, 5vw, 2.6rem)", fontWeight: 400, lineHeight: 1.25, margin: "0.5rem 0 0" }}>Three directions for the paid report</h1>
        <p style={{ color: "#4a443a", marginTop: "1rem" }}>
          The same generated report, set three ways. All three use one palette (kagazi paper, warm carbon black, vermilion for structure only, ochre for the margins) and one pair of
          faces: Tiro Devanagari Sanskrit, drawn from the Nirnaya Sagar Press metal types for the Murty Classical Library, with Castoro, its own Latin companion. What differs is how
          much page furniture each one carries.
        </p>
        <div style={{ marginTop: "3rem", display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {DIRECTIONS.map((d) => (
            <article key={d.id}>
              <hr style={{ height: 3, border: 0, background: "linear-gradient(180deg, #1c1a16 0 0.5px, transparent 0.5px 1px, #b3291e 1px 2px, transparent 2px 2.5px, #1c1a16 2.5px 3px)" }} />
              <h2 style={{ fontSize: "1.5rem", fontWeight: 400, color: "#b3291e", marginTop: "1rem" }}>
                {d.name} <span lang="sa" style={{ fontFamily: '"Tiro Devanagari Sanskrit", serif', fontSize: "1rem", color: "#1c1a16" }}>{d.deva}</span>
              </h2>
              <p style={{ color: "#4a443a", marginTop: "0.5rem" }}>{d.line}</p>
              <p style={{ color: "#7a7265", fontSize: "0.9rem", marginTop: "0.5rem" }}>After: {d.after}</p>
              <p style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>{d.best}</p>
              <p style={{ marginTop: "1rem", display: "flex", flexWrap: "wrap", gap: "1.25rem", fontSize: "0.95rem" }}>
                <Link href={`/reports/design-demo/${d.id}?r=marriage`} style={{ color: "#b3291e" }}>
                  Marriage report
                </Link>
                <Link href={`/reports/design-demo/${d.id}?r=wedding-muhurat`} style={{ color: "#b3291e" }}>
                  Wedding muhurat
                </Link>
                <Link href={`/reports/design-demo/${d.id}?r=year-2027`} style={{ color: "#b3291e" }}>
                  Year ahead 2027
                </Link>
                <Link href={`/reports/design-demo/${d.id}?r=baby-name`} style={{ color: "#b3291e" }}>
                  Baby name
                </Link>
              </p>
            </article>
          ))}
        </div>
        <hr style={{ height: 3, border: 0, marginTop: "3rem", background: "linear-gradient(180deg, #1c1a16 0 0.5px, transparent 0.5px 1px, #b3291e 1px 2px, transparent 2px 2.5px, #1c1a16 2.5px 3px)" }} />
        <p style={{ color: "#4a443a", fontSize: "0.9rem", marginTop: "1rem" }}>
          Each page has a Paper / Lamp black switch at the top right. The three illustrations at the head of the Janam Patri (kalasha, Ganesha, Gajalakshmi) and the cover seal are
          left as empty frames: those are ChatGPT assets, not something to draw in code.
        </p>
      </div>
    </main>
  );
}
