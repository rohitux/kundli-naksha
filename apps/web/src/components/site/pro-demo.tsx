"use client";

import { ArrowUp, Check } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import { NorthChart, PlanetOrb } from "@/components/charts/charts";
import { cx, GlassIcon, type GlassIconName, Ring, ZodiacIcon } from "@/components/ui/primitives";
import { ordHiDir } from "@/lib/site/hi-data";
import type { ProDemoData } from "@/lib/site/pro-demo";
import { LockedField, ProBuyButton } from "./pro-buy";

type Lang = "en" | "hi";
type Tab = "overview" | "chart" | "timeline" | "strength" | "yogas" | "year" | "ask" | "match";
const TABS: Array<{ id: Tab; label: string; hi: string; icon: GlassIconName }> = [
  { id: "overview", label: "Overview", hi: "मुख्य", icon: "kundli" },
  { id: "chart", label: "Chart & planets", hi: "कुंडली और ग्रह", icon: "nakshatra" },
  { id: "timeline", label: "Life timeline", hi: "दशाएँ", icon: "dasha" },
  { id: "strength", label: "House strength", hi: "भाव बल", icon: "insight" },
  { id: "yogas", label: "Yogas & doshas", hi: "योग और दोष", icon: "yoga" },
  { id: "year", label: "Your year", hi: "वर्षफल", icon: "transit" },
  { id: "ask", label: "Ask AI", hi: "AI से पूछें", icon: "ask" },
  { id: "match", label: "Match report", hi: "मिलान रिपोर्ट", icon: "match" },
];
const NAME_EN: Record<string, string> = { sun: "Sun", moon: "Moon", mars: "Mars", mercury: "Mercury", jupiter: "Jupiter", venus: "Venus", saturn: "Saturn", rahu: "Rahu", ketu: "Ketu" };
const NAME_HI: Record<string, string> = { sun: "सूर्य", moon: "चंद्र", mars: "मंगल", mercury: "बुध", jupiter: "गुरु", venus: "शुक्र", saturn: "शनि", rahu: "राहु", ketu: "केतु" };
const nm = (lang: Lang, id: string) => (lang === "hi" ? NAME_HI[id] : NAME_EN[id]);
const ord = (lang: Lang, n: number) => (lang === "hi" ? ordHiDir(n) : `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`);
const t = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("rounded-[22px] bg-fill p-4", className)}>{children}</div>;
}
function Label({ children }: { children: ReactNode }) {
  return <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{children}</p>;
}

function Overview({ d }: { d: ProDemoData }) {
  const L = d.lang;
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
      <div className="flex flex-col gap-3">
        <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1 2xl:grid-cols-3">
          {d.big3.map((b) => (
            <Card key={b.label} className="flex items-center gap-3">
              <ZodiacIcon sign={b.sign} size={42} />
              <span className="min-w-0">
                <span className="block text-caption font-semibold text-ink-3">{b.label}</span>
                <span className="block text-body font-semibold">{b.value}</span>
                <span className="block text-caption text-ink-2">{b.detail}</span>
              </span>
            </Card>
          ))}
        </div>
        <Card>
          <Label>{t(L, "Running now", "अभी चल रही")}</Label>
          <p className="mt-2 flex items-center gap-2.5 text-title-3">
            <PlanetOrb id={d.dasha.md} size={32} />
            {nm(L, d.dasha.md)} {t(L, "Mahadasha", "महादशा")}
          </p>
          <p className="mt-1 text-caption text-ink-2">
            {d.dasha.mdFrom} – {d.dasha.mdTo}
            {d.dasha.ad ? (L === "hi" ? ` · ${nm(L, d.dasha.ad)} अंतर्दशा, ${d.dasha.adTo} तक` : ` · ${nm(L, d.dasha.ad)} antardasha until ${d.dasha.adTo}`) : ""}
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-card-3">
            <div className="h-full rounded-full bg-gradient-to-r from-violet to-rose" style={{ width: `${d.dasha.progress}%` }} />
          </div>
          <p className="mt-1 text-end text-micro text-ink-3 tnum">{L === "hi" ? `${d.dasha.progress}% बीत चुकी` : `${d.dasha.progress}% through`}</p>
        </Card>
        <Card>
          <Label>{t(L, "Highlights", "कुंडली की ख़ास बातें")}</Label>
          <ul className="mt-2 grid gap-2 text-body-sm">
            {d.highlights.map((h) => (
              <li key={h} className="flex gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-mint" strokeWidth={2.6} aria-hidden />
                {h}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Card className="self-start">
        <NorthChart lagnaSign={d.d1.lagnaSign} fallbackSign={0} placements={d.d1.placements} locale={L} mode="simple" className="w-full" title={t(L, "Sample birth chart (D1)", "नमूना जन्म कुंडली (D1)")} />
      </Card>
    </div>
  );
}

function ChartTab({ d }: { d: ProDemoData }) {
  const L = d.lang;
  const [v, setV] = useState<"d1" | "d9">("d1");
  const c = v === "d1" ? d.d1 : d.d9;
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
      <Card className="self-start">
        <div role="radiogroup" aria-label={t(L, "Chart", "कुंडली")} className="mb-3 grid grid-cols-2 gap-1 rounded-full bg-fill-2 p-1 text-body-sm font-semibold">
          {(["d1", "d9"] as const).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={v === k} onClick={() => setV(k)} className={cx("h-9 rounded-full transition-colors", v === k ? "bg-card text-ink shadow-[0_2px_8px_-3px_rgb(0_0_0/0.3)]" : "text-ink-2")}>
              {k === "d1" ? t(L, "Birth chart (D1)", "जन्म कुंडली (D1)") : t(L, "Navamsha (D9)", "नवांश (D9)")}
            </button>
          ))}
        </div>
        <NorthChart key={v} lagnaSign={c.lagnaSign} fallbackSign={0} placements={c.placements} locale={L} mode="simple" className="picker-fade w-full" title={v === "d1" ? t(L, "Sample D1 chart", "नमूना D1 कुंडली") : t(L, "Sample D9 chart", "नमूना D9 कुंडली")} />
        <p className="mt-2 text-caption text-ink-3">{t(L, "Pro includes 16 divisional charts, D1 to D60.", "प्रो में D1 से D60 तक 16 वर्ग कुंडलियाँ हैं।")}</p>
      </Card>
      <div className="overflow-hidden rounded-[22px] bg-fill">
        <table className="w-full text-body-sm">
          <thead>
            <tr className="text-caption text-ink-3">
              <th className="p-3 text-start font-semibold">{t(L, "Planet", "ग्रह")}</th>
              <th className="p-3 text-start font-semibold">{t(L, "Sign", "राशि")}</th>
              <th className="p-3 text-start font-semibold">{t(L, "House", "भाव")}</th>
              <th className="hidden p-3 text-start font-semibold sm:table-cell">{t(L, "Nakshatra", "नक्षत्र")}</th>
            </tr>
          </thead>
          <tbody>
            {d.planets.map((p) => (
              <tr key={p.id} className="border-t border-line">
                <td className="p-3">
                  <span className="flex items-center gap-2 font-semibold">
                    <PlanetOrb id={p.id} size={22} />
                    {nm(L, p.id)}
                  </span>
                </td>
                <td className="p-3">
                  {p.sign} <span className="text-caption text-ink-3 tnum">{p.degree}</span>
                  {p.note ? <span className="block text-caption text-violet">{p.note}</span> : null}
                </td>
                <td className="p-3 tnum">{p.house}</td>
                <td className="hidden p-3 sm:table-cell">{p.nakshatra}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Timeline({ d }: { d: ProDemoData }) {
  const L = d.lang;
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <Label>{t(L, "Vimshottari Mahadashas, birth to 120 years", "विंशोत्तरी महादशाएँ, जन्म से 120 वर्ष तक")}</Label>
        <div className="mt-3 flex h-14 overflow-hidden rounded-[14px]">
          {d.timeline.map((t, i) => (
            <div
              key={t.from}
              title={`${nm(L, t.lord)} ${t.from}–${t.to}`}
              className={cx("relative flex min-w-0 flex-col justify-center border-e border-bg px-1.5 text-[10px] leading-tight font-semibold", t.current ? "bg-gradient-to-b from-violet to-rose text-white" : i % 2 ? "bg-card-3 text-ink-2" : "bg-card-2 text-ink-2")}
              style={{ width: `${t.share * 100}%` }}
            >
              <span className="truncate">{nm(L, t.lord)}</span>
              <span className="truncate opacity-75 tnum">{t.from}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-caption text-ink-3">{t(L, "The highlighted period is running now. Tap any period in Pro to read what it activates.", "रंगी हुई दशा अभी चल रही है। प्रो में किसी भी दशा पर टैप करके पढ़ें कि वह आपकी कुंडली में क्या फल देती है।")}</p>
      </Card>
      <Card>
        <Label>{t(L, "Antardashas in this Mahadasha", "इस महादशा में अंतर्दशाएँ")}</Label>
        <ul className="mt-3 grid gap-2 sm:grid-cols-3">
          {d.antar.map((a) => (
            <li key={a.from} className={cx("flex items-center gap-2.5 rounded-[14px] p-2.5 text-body-sm", a.current ? "bg-violet/15 ring-1 ring-violet" : "bg-card-2")}>
              <PlanetOrb id={a.lord} size={26} />
              <span className="min-w-0 leading-tight">
                <span className="block font-semibold">
                  {nm(L, a.lord)} {a.current ? <span className="ms-1 text-micro text-violet">{t(L, "NOW", "अभी")}</span> : null}
                </span>
                <span className="block text-caption text-ink-3 tnum">
                  {a.from} – {a.to}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function Strength({ d }: { d: ProDemoData }) {
  const L = d.lang;
  const max = Math.max(...d.sav.map((s) => s.points));
  const min = Math.min(...d.sav.map((s) => s.points));
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <Card>
        <Label>{t(L, "Sarvashtakavarga points by house", "भाव के अनुसार सर्वाष्टकवर्ग अंक")}</Label>
        <div className="relative mt-4 flex h-52 items-end gap-1.5 sm:gap-2.5">
          <div aria-hidden className="absolute inset-x-0 border-t border-dashed border-ink-3/50" style={{ bottom: `${((28 - min + 6) / (max - min + 6)) * 100}%` }}>
            <span className="absolute -top-4 end-0 text-[10px] text-ink-3">{t(L, "average 28", "औसत 28")}</span>
          </div>
          {d.sav.map((s) => (
            <div key={s.house} className="group flex h-full flex-1 flex-col items-center justify-end gap-1" title={L === "hi" ? `${ordHiDir(s.house)} भाव: ${s.theme}` : `${ord(L, s.house)} house: ${s.theme}`}>
              <span className="text-[10px] font-semibold text-ink-2 tnum">{s.points}</span>
              <span className={cx("w-full rounded-t-[6px]", d.savBest.includes(s.house) ? "bg-gradient-to-t from-mint to-teal" : d.savLow.includes(s.house) ? "bg-gradient-to-t from-sun to-coral" : "bg-gradient-to-t from-violet to-sky")} style={{ height: `${((s.points - min + 6) / (max - min + 6)) * 100}%` }} />
              <span className="text-[10px] text-ink-3 tnum">{s.house}</span>
            </div>
          ))}
        </div>
      </Card>
      <div className="flex flex-col gap-3">
        <Card>
          <Label>{t(L, "Comes more easily", "जिन भावों में सहज सफलता")}</Label>
          <ul className="mt-2 grid gap-1.5 text-body-sm">
            {d.savBest.map((h) => (
              <li key={h}>
                <span className="font-semibold text-mint">{L === "hi" ? `${ordHiDir(h)} भाव` : `${ord(L, h)} house`}</span> · {d.sav[h - 1]!.theme} ({d.sav[h - 1]!.points})
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <Label>{t(L, "Asks for more effort", "जिन भावों में अधिक प्रयास")}</Label>
          <ul className="mt-2 grid gap-1.5 text-body-sm">
            {d.savLow.map((h) => (
              <li key={h}>
                <span className="font-semibold text-sun">{L === "hi" ? `${ordHiDir(h)} भाव` : `${ord(L, h)} house`}</span> · {d.sav[h - 1]!.theme} ({d.sav[h - 1]!.points})
              </li>
            ))}
          </ul>
        </Card>
        <p className="px-1 text-caption text-ink-3">{t(L, "Pro adds each planet's own Ashtakavarga and reads transits against these points.", "प्रो में हर ग्रह का भिन्नाष्टकवर्ग भी है, और गोचर का फल इन्हीं अंकों से देखा जाता है।")}</p>
      </div>
    </div>
  );
}

function Yogas({ d }: { d: ProDemoData }) {
  const L = d.lang;
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-2.5">
        <Label>{t(L, "Yogas present", "मौजूद योग")}</Label>
        {d.yogas.map((y) => (
          <Card key={y.name}>
            <p className="flex flex-wrap items-center gap-2 text-body font-semibold">
              {y.name}
              <span className="rounded-full bg-violet/12 px-2 py-0.5 text-micro font-semibold text-violet capitalize">{y.category}</span>
            </p>
            <p className="mt-1 text-body-sm text-ink-2">{y.evidence}</p>
          </Card>
        ))}
      </div>
      <div className="flex flex-col gap-2.5">
        <Label>{t(L, "Doshas, with the rules shown", "दोष और उनके नियम")}</Label>
        {d.doshas.map((x) => (
          <Card key={x.name}>
            <p className="flex items-center justify-between gap-2 text-body font-semibold">
              {x.name}
              <span className={cx("rounded-full px-2.5 py-0.5 text-caption font-semibold", x.tone === "mint" ? "bg-mint/15 text-mint" : x.tone === "sun" ? "bg-sun/15 text-sun" : "bg-rose/15 text-rose")}>{x.status}</span>
            </p>
            <p className="mt-1 text-body-sm text-ink-2">{x.note}</p>
          </Card>
        ))}
        <Label>{t(L, "Jaimini karakas", "जैमिनी कारक")}</Label>
        <Card className="grid grid-cols-2 gap-2">
          {d.karakas.map((k) => (
            <span key={k.code} className="flex items-center gap-2 text-body-sm">
              <PlanetOrb id={k.planet} size={24} />
              <span className="leading-tight">
                <span className="block font-semibold">
                  {k.code} · {nm(L, k.planet)}
                </span>
                <span className="block text-caption text-ink-3">{k.meaning}</span>
              </span>
            </span>
          ))}
        </Card>
      </div>
    </div>
  );
}

function Year({ d }: { d: ProDemoData }) {
  const L = d.lang;
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-3">
        <Card className="flex items-center gap-3">
          <PlanetOrb id={d.varsha.yearLord} size={48} />
          <span>
            <Label>{L === "hi" ? `वर्षफल ${d.varsha.year} · आयु ${d.varsha.age}` : `Varshaphal ${d.varsha.year} · age ${d.varsha.age}`}</Label>
            <span className="mt-1 block text-title-3">{t(L, "Year Lagna lord", "वर्ष लग्न स्वामी")}: {nm(L, d.varsha.yearLord)}</span>
          </span>
        </Card>
        <Card className="flex items-center gap-3">
          <GlassIcon name="transit" size={48} />
          <span>
            <Label>{t(L, "Muntha", "मुंथा")}</Label>
            <span className="mt-1 block text-title-3">{L === "hi" ? `${d.varsha.muntha.sign} · आपका ${ordHiDir(d.varsha.muntha.house)} भाव` : `${d.varsha.muntha.sign} · your ${ord(L, d.varsha.muntha.house)} house`}</span>
            <span className="block text-caption text-ink-2">{t(L, "The house the year focuses on.", "इस वर्ष जिस भाव के विषय प्रमुख रहेंगे।")}</span>
          </span>
        </Card>
      </div>
      <Card>
        <Label>{t(L, "Mudda dasha: the year's own periods", "मुद्दा दशा: वर्ष के भीतर की दशाएँ")}</Label>
        <ul className="mt-3 grid gap-2">
          {d.varsha.mudda.map((m, i) => (
            <li key={m.from} className={cx("flex items-center gap-2.5 rounded-[14px] p-2.5 text-body-sm", i === 0 ? "bg-violet/12" : "bg-card-2")}>
              <PlanetOrb id={m.lord} size={24} />
              <span className="flex-1 font-semibold">{nm(L, m.lord)}</span>
              <span className="text-caption text-ink-3 tnum">
                {m.from} – {m.to}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function Ask({ d }: { d: ProDemoData }) {
  const L = d.lang;
  const [active, setActive] = useState<number | null>(null);
  const [thinking, setThinking] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const ask = (i: number) => {
    window.clearTimeout(timer.current);
    setActive(null);
    setThinking(i);
    timer.current = window.setTimeout(() => {
      setThinking(null);
      setActive(i);
    }, 750);
  };
  const shown = active ?? thinking;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {d.ai.map((x, i) => (
          <button key={x.q} type="button" onClick={() => ask(i)} aria-pressed={shown === i} className={cx("rounded-full px-3.5 py-2 text-body-sm font-semibold transition-colors", shown === i ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2 hover:text-ink")}>
            {x.q}
          </button>
        ))}
      </div>
      <div className="min-h-[260px] rounded-[22px] bg-fill p-4" aria-live="polite">
        {shown === null ? (
          <div className="grid h-full min-h-[228px] place-items-center text-center">
            <span>
              <GlassIcon name="ask" size={56} className="mx-auto" />
              <span className="mt-3 block text-body font-semibold">{t(L, "Pick a question above", "ऊपर से कोई सवाल चुनें")}</span>
              <span className="block text-body-sm text-ink-2">{L === "hi" ? `देखें कि कुंडली प्रो ${d.person.name} की कुंडली से कैसे जवाब देता है।` : `See how Kundli Pro answers from ${d.person.name}'s chart.`}</span>
            </span>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="ms-auto max-w-[85%] rounded-[20px] rounded-ee-[6px] bg-primary px-4 py-2.5 text-body-sm text-on-primary">{d.ai[shown]!.q}</p>
            <div className="flex gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/art/orb.png" alt="" aria-hidden width={30} height={30} className="size-[30px] shrink-0" />
              {thinking !== null ? (
                <span className="typing-dots mt-2 flex gap-1" aria-label={t(L, "Thinking", "सोच रहा है")}>
                  <span />
                  <span />
                  <span />
                </span>
              ) : (
                <div className="flex flex-col gap-2 text-body-sm">
                  {d.ai[shown]!.a.map((line, k) => (
                    <p key={k} className="rise-in" style={{ animationDelay: `${k * 260}ms` }}>
                      {line}
                    </p>
                  ))}
                  <p className="rise-in text-caption text-ink-3" style={{ animationDelay: `${d.ai[shown]!.a.length * 260}ms` }}>
                    {t(L, "Example answer for the sample chart. A traditional reading, not a prediction.", "नमूना कुंडली पर उदाहरण जवाब। यह पारंपरिक फलादेश है, भविष्यवाणी नहीं।")}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <ProBuyButton lang={L} bare className="flex h-12 w-full items-center gap-2 rounded-full bg-fill py-1.5 ps-4 pe-1.5 text-start text-body-sm text-ink-3 ring-1 ring-line-2 transition-colors hover:ring-violet/50">
        <span className="min-w-0 flex-1 truncate">{t(L, "Ask your own question about your chart…", "अपनी कुंडली से जुड़ा कोई भी सवाल पूछें…")}</span>
        <span className="pro-chip">₹251</span>
        <span className="grid size-9 place-items-center rounded-full bg-primary text-on-primary">
          <ArrowUp className="size-4" strokeWidth={2.4} aria-hidden />
        </span>
      </ProBuyButton>
    </div>
  );
}

function Match({ d }: { d: ProDemoData }) {
  const L = d.lang;
  const m = d.match;
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <Card className="flex flex-col items-center justify-center gap-3 text-center">
        <p className="text-body-sm text-ink-2">
          {d.person.name} <span aria-hidden>♡</span> {m.partner} <span className="text-ink-3">{t(L, "(sample)", "(नमूना)")}</span>
        </p>
        <Ring value={m.total / 36} size={130} stroke={11} color={m.total >= 24 ? "var(--mint)" : m.total >= 18 ? "var(--sky)" : "var(--rose)"} label={L === "hi" ? `36 में से ${m.total}` : `${m.total} of 36`}>
          <span className="text-title-1 tnum">{m.total}</span>
        </Ring>
        <p className="text-body font-semibold">
          {t(L, "Guna Milan", "गुण मिलान")} {m.total} / 36
        </p>
        <p className="text-caption text-ink-2">
          {L === "hi"
            ? `पोरुथम ${m.porutham} / 10 · नाड़ी ${m.nadi ? "दोष है" : "ठीक"} · भकूट ${m.bhakoot ? "दोष है" : "ठीक"}`
            : `Porutham ${m.porutham} / 10 · Nadi ${m.nadi ? "dosha present" : "fine"} · Bhakoot ${m.bhakoot ? "dosha present" : "fine"}`}
        </p>
      </Card>
      <Card>
        <Label>{t(L, "All eight kootas", "सभी आठ कूट")}</Label>
        <ul className="mt-3 grid gap-2">
          {m.kootas.map((k) => (
            <li key={k.name} className="flex items-center gap-3 text-body-sm">
              <span className="w-24 shrink-0 font-semibold">{k.name}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-card-3">
                <span className="block h-full rounded-full bg-gradient-to-r from-rose via-violet to-sky" style={{ width: `${Math.max(4, (k.score / k.max) * 100)}%` }} />
              </span>
              <span className="w-10 text-end text-ink-2 tnum">
                {k.score}/{k.max}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-caption text-ink-3">{t(L, "Pro reads both full charts together and explains every point, with AI answers about the match.", "प्रो दोनों कुंडलियों को साथ देखकर हर बिंदु समझाता है, और मिलान से जुड़े सवालों के AI जवाब देता है।")}</p>
      </Card>
    </div>
  );
}

/** Kundli Pro, hands-on: every tab of the dashboard with a sample Kundli. Own details unlock with Pro. */
export function ProDemo({ d }: { d: ProDemoData }) {
  const [tab, setTab] = useState<Tab>("overview");
  const L = d.lang;
  return (
    <div className="surface overflow-hidden rounded-[32px]">
      <div className="flex flex-wrap items-center gap-3 border-b border-line bg-fill p-4 sm:px-5">
        <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-[#6b97ff] to-[#9b8cff] text-body font-semibold text-white">{d.person.name[0]}</span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="flex flex-wrap items-center gap-2 text-body font-semibold">
            {L === "hi" ? `${d.person.name} की कुंडली` : `${d.person.name}'s Kundli`}
            <span className="rounded-full bg-sun/15 px-2 py-0.5 text-micro font-semibold tracking-wide text-sun uppercase">{t(L, "Sample data", "नमूना डेटा")}</span>
          </span>
          <span className="block text-caption text-ink-3">
            {d.person.born} · {d.person.place}
          </span>
        </span>
        <LockedField lang={L} label={t(L, "Use my own birth details", "अपना जन्म विवरण डालें")} className="h-11 w-full sm:w-auto sm:min-w-64" />
      </div>
      <div className="grid lg:grid-cols-[230px_minmax(0,1fr)]">
        <div role="tablist" aria-label={t(L, "Kundli Pro sections", "कुंडली प्रो के हिस्से")} className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-line p-3 lg:flex-col lg:border-e lg:border-b-0">
          {TABS.map((x) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`demo-tab-${x.id}`}
              aria-selected={tab === x.id}
              aria-controls="demo-panel"
              onClick={() => setTab(x.id)}
              className={cx("flex shrink-0 items-center gap-2.5 rounded-[16px] px-3 py-2 text-body-sm font-semibold transition-colors", tab === x.id ? "bg-primary text-on-primary" : "text-ink-2 hover:bg-hover hover:text-ink")}
            >
              <GlassIcon name={x.icon} size={26} />
              {L === "hi" ? x.hi : x.label}
            </button>
          ))}
        </div>
        <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${tab}`} key={tab} className="picker-fade min-w-0 p-4 sm:p-5">
          {tab === "overview" ? <Overview d={d} /> : tab === "chart" ? <ChartTab d={d} /> : tab === "timeline" ? <Timeline d={d} /> : tab === "strength" ? <Strength d={d} /> : tab === "yogas" ? <Yogas d={d} /> : tab === "year" ? <Year d={d} /> : tab === "ask" ? <Ask d={d} /> : <Match d={d} />}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-line bg-fill p-4 sm:px-5">
        <p className="min-w-0 flex-1 text-body-sm text-ink-2">
          {L === "hi" ? (
            <>
              यह एक नमूना है। कुंडली प्रो में आप इन सभी हिस्सों में <span className="font-semibold text-ink">अपनी कुंडली</span> देखते हैं।
            </>
          ) : (
            <>
              This is a sample. With Kundli Pro you see <span className="font-semibold text-ink">your own chart</span> in every one of these sections.
            </>
          )}
        </p>
        <ProBuyButton lang={L} className="h-12 px-6 text-body" />
      </div>
    </div>
  );
}
