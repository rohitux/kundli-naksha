import { ashtakavarga, type BirthDetails, type Chart, computeChart, currentDasha, SIGNS, vimshottari } from "@naksha/engine";
import { Check, Minus, Sparkles } from "lucide-react";
import { NorthChart, PlanetOrb } from "@/components/charts/charts";
import { GlassIcon, type GlassIconName } from "@/components/ui/primitives";
import { ordHi } from "@/lib/site/hi-data";

type Lang = "en" | "hi";
const t = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);
const PLANET_HI: Record<string, string> = { sun: "सूर्य", moon: "चंद्र", mars: "मंगल", mercury: "बुध", jupiter: "गुरु", venus: "शुक्र", saturn: "शनि", rahu: "राहु", ketu: "केतु" };

/** Example chart used for previews (no real person). Fixed "now" keeps the page static. */
export const PRO_EXAMPLE: BirthDetails = { date: "1990-08-15", time: "06:30:00", timeAccuracy: "exact", latitude: 28.6139, longitude: 77.209, timeZone: "Asia/Kolkata" };
export const PRO_NOW = new Date("2026-11-01T00:00:00Z");

export const PRO_FEATURES: Array<{ icon: GlassIconName; title: string; body: string; titleHi: string; bodyHi: string }> = [
  { icon: "kundli", title: "The full Kundli dashboard", body: "Thirteen sections: chart, planets, houses, nakshatras, dashas, strength, yogas, doshas, Jaimini, divisional charts, yearly chart and live transits.", titleHi: "पूरा कुंडली डैशबोर्ड", bodyHi: "तेरह हिस्सों में पूरी कुंडली: लग्न कुंडली, ग्रह, भाव, नक्षत्र, दशा, ग्रह बल, योग, दोष, जैमिनी, वर्ग कुंडलियाँ, वर्षफल और अभी का गोचर।" },
  { icon: "ask", title: "AI that reads your own chart", body: "Ask about career, marriage, money or health in English or Hindi. Answers come from your calculated placements and show their working.", titleHi: "आपकी कुंडली समझने वाला AI", bodyHi: "करियर, विवाह, धन या सेहत, कुछ भी हिंदी या अंग्रेज़ी में पूछिए। जवाब आपकी कुंडली की ग्रह-स्थितियों से आते हैं और साथ में उनका आधार भी दिखता है।" },
  { icon: "dasha", title: "Your life timeline", body: "Vimshottari to antardasha level and Yogini dasha, with what each period activates in your chart and when it starts.", titleHi: "जीवन भर की दशाएँ", bodyHi: "विंशोत्तरी (अंतर्दशा तक) और योगिनी दशा, साथ में यह भी कि हर दशा आपकी कुंडली में क्या फल देती है और कब शुरू होती है।" },
  { icon: "transit", title: "Varshaphal and transits", body: "Your yearly solar-return chart, Muntha and year lord, plus how Saturn, Jupiter and Rahu move through your houses.", titleHi: "वर्षफल और गोचर", bodyHi: "हर जन्मदिन की वर्षफल कुंडली, मुंथा और वर्षेश, साथ में यह कि शनि, गुरु और राहु आपके किन भावों से गुज़र रहे हैं।" },
  { icon: "today", title: "Personal daily guidance", body: "Tarabala, Chandrabala and the hours that suit you, from your birth star instead of a generic sign forecast.", titleHi: "आपका अपना दैनिक फल", bodyHi: "ताराबल, चंद्रबल और आपके लिए शुभ होरा, आम राशिफल की जगह आपके अपने जन्म नक्षत्र से।" },
  { icon: "match", title: "The complete match report", body: "Ashtakoota, Porutham, Papasamya and Mangal for both charts, with every point explained and questions answered by AI.", titleHi: "पूरी मिलान रिपोर्ट", bodyHi: "दोनों कुंडलियों का अष्टकूट, पोरुथम, पापसाम्य और मंगल दोष, हर बिंदु की व्याख्या और AI से सवाल-जवाब के साथ।" },
  { icon: "upload", title: "Read a paper Kundli", body: "Photograph an old handwritten Kundli and we read the placements for you.", titleHi: "पुरानी जन्मपत्री पढ़वाएँ", bodyHi: "हाथ से बनी पुरानी जन्मपत्री की फ़ोटो लीजिए, हम उसमें लिखी ग्रह-स्थितियाँ पढ़ लेंगे।" },
  { icon: "profile", title: "A full printable report", body: "Print or save your complete Kundli as a PDF to keep, or to show your family or your astrologer.", titleHi: "प्रिंट करने लायक पूरी रिपोर्ट", bodyHi: "अपनी पूरी कुंडली PDF में सहेजें या प्रिंट करें, अपने पास रखने या परिवार और अपने ज्योतिषी को दिखाने के लिए।" },
];

export const FREE_VS_PRO: Array<{ feature: string; hi: string; free: boolean | [string, string]; pro: boolean | [string, string] }> = [
  { feature: "Panchang, Rahu Kaal, Choghadiya for 81 cities", hi: "81 शहरों के लिए पंचांग, राहु काल, चौघड़िया", free: true, pro: true },
  { feature: "Daily and yearly rashifal, festivals, muhurat", hi: "दैनिक और वार्षिक राशिफल, त्योहार, मुहूर्त", free: true, pro: true },
  { feature: "Moon sign, Lagna, nakshatra, dosha and dasha calculators", hi: "चंद्र राशि, लग्न, नक्षत्र, दोष और दशा कैलकुलेटर", free: true, pro: true },
  { feature: "Kundli matching score with all 36 gunas", hi: "36 गुणों के साथ कुंडली मिलान", free: true, pro: true },
  { feature: "Full Kundli dashboard (13 sections, divisional charts, Shadbala, Ashtakavarga, Jaimini)", hi: "पूरा कुंडली डैशबोर्ड (13 हिस्से, वर्ग कुंडलियाँ, षड्बल, अष्टकवर्ग, जैमिनी)", free: false, pro: true },
  { feature: "AI answers from your own chart, in English or Hindi", hi: "आपकी कुंडली पर AI के जवाब, हिंदी या अंग्रेज़ी में", free: false, pro: true },
  { feature: "Life timeline readings for every dasha period", hi: "हर महादशा और अंतर्दशा का फल", free: false, pro: true },
  { feature: "Varshaphal (yearly chart) and personal transit readings", hi: "वर्षफल और आपकी कुंडली पर गोचर का फल", free: false, pro: true },
  { feature: "Complete match report with AI explanations", hi: "AI व्याख्या के साथ पूरी मिलान रिपोर्ट", free: ["Score only", "केवल अंक"], pro: true },
  { feature: "Printable full report", hi: "प्रिंट करने लायक पूरी रिपोर्ट", free: false, pro: true },
  { feature: "Price", hi: "क़ीमत", free: ["₹0", "₹0"], pro: ["₹251 once", "₹251, एकमुश्त"] },
];

function Cell({ v, lang }: { v: boolean | [string, string]; lang: Lang }) {
  if (Array.isArray(v)) return <span className="text-caption font-semibold text-ink-2">{t(lang, v[0], v[1])}</span>;
  return v ? (
    <span className="mx-auto grid size-7 place-items-center rounded-full bg-mint/15 text-mint">
      <Check className="size-4" strokeWidth={2.6} aria-label={t(lang, "Included", "शामिल")} />
    </span>
  ) : (
    <span className="mx-auto grid size-7 place-items-center rounded-full bg-fill text-ink-3">
      <Minus className="size-4" strokeWidth={2.4} aria-label={t(lang, "Not included", "शामिल नहीं")} />
    </span>
  );
}

export function FreeVsProTable({ lang = "en" }: { lang?: Lang }) {
  return (
    <div className="surface overflow-hidden rounded-[28px]">
      <table className="w-full text-start text-body-sm">
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="p-4 text-start font-semibold text-ink-3">
              {t(lang, "Feature", "सुविधा")}
            </th>
            <th scope="col" className="w-24 p-4 text-center font-semibold sm:w-32">
              {t(lang, "Free", "मुफ़्त")}
            </th>
            <th scope="col" className="w-24 p-4 text-center sm:w-32">
              <span className="pro-chip">PRO</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {FREE_VS_PRO.map((r) => (
            <tr key={r.feature} className="border-b border-line last:border-0">
              <th scope="row" className="p-4 text-start font-medium">
                {lang === "hi" ? r.hi : r.feature}
              </th>
              <td className="p-4 text-center">
                <Cell v={r.free} lang={lang} />
              </td>
              <td className="p-4 text-center">
                <Cell v={r.pro} lang={lang} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ordinal = (n: number) => `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`;

const TAB_NAMES = { en: ["Overview", "Chart", "Dashas", "Strength", "Yogas", "Jaimini", "Vargas", "Varshaphal", "Transits"], hi: ["मुख्य", "कुंडली", "दशा", "बल", "योग", "जैमिनी", "वर्ग", "वर्षफल", "गोचर"] };

/** A static picture of the Pro dashboard, drawn from the example chart. */
export function ProDashboard({ chart: given, lang = "en" }: { chart?: Chart; lang?: Lang }) {
  const hi = lang === "hi";
  const chart = given ?? computeChart(PRO_EXAMPLE, undefined, PRO_NOW);
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const v = vimshottari(moon.longitude, new Date(chart.utc));
  const cur = currentDasha(v, PRO_NOW);
  const i = v.mahadashas.findIndex((m) => m.start === cur?.mahadasha.start);
  const periods = v.mahadashas.slice(Math.max(0, i - 1), Math.max(0, i - 1) + 4);
  const sav = ashtakavarga(chart).savByHouse;
  const max = Math.max(...sav);
  const cap = (s: string) => (hi ? (PLANET_HI[s] ?? s) : s.charAt(0).toUpperCase() + s.slice(1));
  const tenth = chart.houses[9]!;
  const tenthLord = chart.planets.find((p) => p.id === tenth.lord)!;
  return (
    <figure aria-label={t(lang, "Preview of the Kundli Pro dashboard with an example chart", "उदाहरण कुंडली के साथ कुंडली प्रो डैशबोर्ड की झलक")} className="glass-strong relative min-w-0 overflow-hidden rounded-[32px] p-3 sm:p-4">
      <div className="flex items-center gap-2 pb-3">
      <div className="no-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto" aria-hidden>
        {TAB_NAMES[lang].map((x, k) => (
          <span key={x} className={`shrink-0 rounded-full px-3 py-1.5 text-caption font-semibold ${k === 0 ? "bg-primary text-on-primary" : "bg-fill text-ink-2"}`}>
            {x}
          </span>
        ))}
      </div>
        <span className="pro-glow inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-micro font-semibold">
          <Sparkles className="size-3" strokeWidth={2.6} aria-hidden /> PRO
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="rounded-[24px] bg-card-2 p-2.5">
          <NorthChart lagnaSign={chart.lagna!.sign} fallbackSign={0} placements={chart.planets} locale={lang} mode="simple" className="w-full" title={t(lang, "Example chart", "उदाहरण कुंडली")} />
        </div>
        <div className="flex flex-col gap-3">
          <div className="rounded-[22px] bg-card-2 p-3.5">
            <p className="text-micro font-semibold text-ink-3">{t(lang, "Life timeline", "दशाएँ")}</p>
            <ul className="mt-2 flex flex-col gap-1.5">
              {periods.map((m) => {
                const on = m.start === cur?.mahadasha.start;
                return (
                  <li key={m.start} className={`flex items-center gap-2 rounded-[12px] px-2 py-1.5 text-caption ${on ? "bg-violet/15 font-semibold ring-1 ring-violet" : ""}`}>
                    <PlanetOrb id={m.lord} size={18} />
                    <span className="flex-1">{cap(m.lord)}</span>
                    <span className="text-ink-3 tnum">
                      {new Date(m.start).getUTCFullYear()}–{new Date(m.end).getUTCFullYear()}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="rounded-[22px] bg-card-2 p-3.5">
            <p className="text-micro font-semibold text-ink-3">{t(lang, "House strength (Ashtakavarga)", "भाव बल (अष्टकवर्ग)")}</p>
            <div className="mt-2 flex h-16 items-end gap-1" aria-hidden>
              {sav.map((n, k) => (
                <span key={k} className="flex-1 rounded-t-[4px] bg-gradient-to-t from-violet to-sky" style={{ height: `${Math.max(12, (n / max) * 100)}%`, opacity: 0.55 + (0.45 * n) / max }} />
              ))}
            </div>
            <div className="mt-1 flex justify-between text-[9px] text-ink-3" aria-hidden>
              <span>1</span>
              <span>6</span>
              <span>12</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 rounded-[22px] bg-card-2 p-3.5">
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/art/orb.png" alt="" aria-hidden width={24} height={24} className="size-6" />
          <p className="text-caption font-semibold">{t(lang, "Ask: When is a good time to change jobs?", "पूछें: नौकरी बदलने का अच्छा समय कब है?")}</p>
        </div>
        <p className="mt-2 text-caption text-ink-2">
          {hi
            ? `आपका दशम भाव ${SIGNS[tenth.sign]!.hi} राशि का है; दशमेश ${cap(tenth.lord)} आपके ${ordHi(tenthLord.house)} भाव में है, और अभी ${cur ? cap(cur.mahadasha.lord) : "वर्तमान"} की महादशा चल रही है।`
            : `Your 10th house is ${SIGNS[tenth.sign]!.en}; its lord ${cap(tenth.lord)} sits in your ${ordinal(tenthLord.house)} house, and you are in ${cur ? cap(cur.mahadasha.lord) : "the current"} Mahadasha.`}
        </p>
        <p aria-hidden className="pro-blur mt-1 text-caption text-ink-2">
          {hi
            ? "अगली अंतर्दशा आपके दशम और एकादश भाव को एक साथ सक्रिय करती है, और चंद्र राशि से दशम भाव पर गुरु का गोचर वर्ष के उत्तरार्ध में बदलाव के योग बनाता है, ख़ासकर"
            : "The antardasha that starts next activates your 10th and 11th houses together, and Jupiter's transit over your 10th from the Moon supports a move in the second half of the year, especially around"}
        </p>
      </div>
      <figcaption className="sr-only">{t(lang, "Example chart; your own dashboard uses your birth details.", "उदाहरण कुंडली; आपका अपना डैशबोर्ड आपके जन्म विवरण से बनता है।")}</figcaption>
    </figure>
  );
}

export function ProFeatureGrid({ lang = "en" }: { lang?: Lang }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {PRO_FEATURES.map((f) => (
        <div key={f.title} className="tool-card surface rounded-[24px] p-5" style={{ ["--tone" as string]: "var(--violet)" }}>
          <span className="tool-tile grid size-14 place-items-center rounded-[18px]">
            <GlassIcon name={f.icon} size={40} className="tool-icon" />
          </span>
          <h3 className="mt-4 text-body font-semibold">{lang === "hi" ? f.titleHi : f.title}</h3>
          <p className="mt-1.5 text-body-sm text-ink-2">{lang === "hi" ? f.bodyHi : f.body}</p>
        </div>
      ))}
    </div>
  );
}
