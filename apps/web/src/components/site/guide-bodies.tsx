/**
 * Guide pages (rashi, nakshatra, graha, baby names) in English and Hindi.
 * English routes live at /rashi/..., Hindi at /hi/rashi/...; both render these.
 */
import { EXALTATION, NAKSHATRAS, OWN_SIGNS, type PlanetId, SIGNS } from "@naksha/engine";
import { PLANET_KB, SIGN_KB } from "@naksha/core/kb";
import { closeSoundNames, NAMAKSHAR, namesFor, rashiOfPada } from "@naksha/core/names";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlanetOrb } from "@/components/charts/charts";
import { GlassIcon, ZodiacIcon } from "@/components/ui/primitives";
import { planetName } from "@/lib/format";
import { NAK_SLUGS, PLANET_HI, PLANET_SA, PLANET_SLUGS } from "@/lib/site/guides";
import { DEITY_HI, GANA_HI, SYMBOL_HI, YONI_HI } from "@/lib/site/hi-data";
import { type Lang, tr } from "@/lib/site/lang";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/site/seo";
import { Faq, PageIntro, RelatedTools, Section, SIGN_SLUGS, SIGN_WESTERN, SitePage } from "./site-chrome";

const pre = (lang: Lang) => (lang === "hi" ? "/hi" : "");
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const alt = (lang: Lang, path: string) => (lang === "hi" ? { href: path, label: "English" } : { href: `/hi${path}`, label: "हिन्दी" });
const langs = (path: string) => ({ en: path, hi: `/hi${path}` });
const home = (lang: Lang) => ({ name: tr(lang, "Home", "होम"), path: lang === "hi" ? "/hi" : "/" });

/* ------------------------------------------------------------------ */
/* Rashi                                                                */
/* ------------------------------------------------------------------ */

const ELEMENT_HI: Record<string, string> = { fire: "अग्नि", earth: "पृथ्वी", air: "वायु", water: "जल" };

export function rashiMeta(sign: string, lang: Lang): Metadata {
  const i = SIGN_SLUGS.indexOf(sign);
  if (i < 0) return {};
  const s = SIGNS[i]!;
  const path = `/rashi/${sign}`;
  return lang === "hi"
    ? pageMeta({ title: `${s.hi} राशि: स्वभाव, स्वामी ग्रह और नक्षत्र`, description: `वैदिक ज्योतिष में ${s.hi} राशि का स्वभाव, स्वामी ग्रह ${planetName(s.lord, "hi")}, तत्व, इसमें आने वाले नक्षत्र और ${s.hi} राशि के नामाक्षर।`, path: `/hi${path}`, absolute: true, languages: langs(path), locale: "hi_IN" })
    : pageMeta({ title: `${s.sa} Rashi (${s.hi}, ${SIGN_WESTERN[i]}): Nature, Lord and Nakshatras`, description: `${s.sa} rashi in Vedic astrology: ruling planet ${planetName(s.lord, "en")}, element, nature, the nakshatras it contains and the name syllables for ${s.sa}.`, path, absolute: true, languages: langs(path) });
}

export function RashiBody({ sign, lang }: { sign: string; lang: Lang }) {
  const i = SIGN_SLUGS.indexOf(sign);
  if (i < 0) notFound();
  const hi = lang === "hi";
  const s = SIGNS[i]!;
  const p = pre(lang);
  const path = `/rashi/${sign}`;
  const name = hi ? s.hi : s.sa;
  // Nakshatras overlapping this sign (each sign spans 2¼ nakshatras).
  const naks = NAKSHATRAS.filter((n) => Math.floor((n.index * 13.333) / 30) === i || Math.floor(((n.index + 1) * 13.333 - 0.01) / 30) === i);
  const quality = s.modality === "movable" ? tr(lang, "Chara (movable)", "चर") : s.modality === "fixed" ? tr(lang, "Sthira (fixed)", "स्थिर") : tr(lang, "Dvisvabhava (dual)", "द्विस्वभाव");
  const stats: Array<[string, string]> = [
    [tr(lang, "Ruling planet", "स्वामी ग्रह"), planetName(s.lord, lang)],
    [tr(lang, "Element", "तत्व"), hi ? ELEMENT_HI[s.element]! : capital(s.element)],
    [tr(lang, "Quality", "गुण"), quality],
    [tr(lang, "Zodiac span", "राशिचक्र में स्थान"), `${i * 30}° – ${i * 30 + 30}° ${tr(lang, "sidereal", "निरयन")}`],
  ];
  return (
    <SitePage
      lang={lang}
      alternate={alt(lang, path)}
      crumbs={[
        { name: tr(lang, "Rashis", "राशियाँ"), href: `${p}/rashi/mesha` },
        { name, href: `${p}${path}` },
      ]}
      jsonLd={[breadcrumbLd([home(lang), { name, path: `${p}${path}` }])]}
    >
      <PageIntro eyebrow={hi ? `राशि ${i + 1} / 12` : `${s.hi} राशि`} title={hi ? `${s.hi} राशि` : `${s.sa} Rashi (${SIGN_WESTERN[i]})`} art={<ZodiacIcon sign={i} size={96} />} tone="var(--violet)">
        {hi ? SIGN_KB[i]!.hi : SIGN_KB[i]!.en}
      </PageIntro>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([k, v]) => (
          <div key={k} className="surface rounded-[20px] p-4">
            <p className="text-caption font-semibold text-ink-3">{k}</p>
            <p className="mt-1 text-title-3">{v}</p>
          </div>
        ))}
      </div>
      {hi ? null : (
        <p className="mt-4 text-body text-ink-2" lang="hi">
          {SIGN_KB[i]!.hi}
        </p>
      )}
      <Section title={hi ? `${s.hi} राशि के नक्षत्र` : `Nakshatras in ${s.sa}`}>
        <ul className="flex flex-wrap gap-2">
          {naks.map((n) => (
            <li key={n.index}>
              <Link href={`${p}/nakshatra/${NAK_SLUGS[n.index]}`} className="rounded-full bg-fill-2 px-3.5 py-2 text-body-sm font-semibold hover:bg-card-3">
                {hi ? n.hi : n.sa}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={tr(lang, "Read more", "और पढ़ें")}>
        <div className="flex flex-wrap gap-2">
          <Link href={`${p}/rashifal/${sign}`} className="rounded-full bg-primary px-4 py-2 text-body-sm font-semibold text-on-primary">
            {hi ? `आज का ${s.hi} राशिफल` : `Today's ${s.sa} rashifal`}
          </Link>
          {SIGN_SLUGS.filter((x) => x !== sign).map((x) => {
            const o = SIGNS[SIGN_SLUGS.indexOf(x)]!;
            return (
              <Link key={x} href={`${p}/rashi/${x}`} className="rounded-full bg-fill-2 px-3.5 py-2 text-body-sm text-ink-2 hover:text-ink">
                {hi ? o.hi : o.sa}
              </Link>
            );
          })}
        </div>
      </Section>
      <RelatedTools hrefs={["/moon-sign-calculator", "/rashifal", "/rashi-by-name", "/free-kundli", "/kundli-matching", "/sade-sati-calculator"]} lang={lang} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Nakshatra                                                            */
/* ------------------------------------------------------------------ */

export function nakshatraMeta(slug: string, lang: Lang): Metadata {
  const i = NAK_SLUGS.indexOf(slug);
  if (i < 0) return {};
  const n = NAKSHATRAS[i]!;
  const path = `/nakshatra/${slug}`;
  return lang === "hi"
    ? pageMeta({ title: `${n.hi} नक्षत्र: स्वामी, देवता और चरण`, description: `${n.hi} नक्षत्र: स्वामी ${planetName(n.lord, "hi")}, देवता ${DEITY_HI[i]}, ${GANA_HI[n.gana]} गण, ${YONI_HI[n.yoni]} योनि। इसके चार चरण, राशियाँ, नाम के शुभ अक्षर और बच्चों के नाम।`, path: `/hi${path}`, absolute: true, languages: langs(path), locale: "hi_IN" })
    : pageMeta({ title: `${n.sa} Nakshatra (${n.hi}): Lord, Deity and Padas`, description: `${n.sa} nakshatra: ruled by ${planetName(n.lord, "en")}, deity ${n.deity}, ${n.gana} gana, ${n.yoni} yoni. Its four padas, rashis, lucky name syllables and baby names.`, path, absolute: true, languages: langs(path) });
}

export function NakshatraBody({ slug, lang }: { slug: string; lang: Lang }) {
  const i = NAK_SLUGS.indexOf(slug);
  if (i < 0) notFound();
  const hi = lang === "hi";
  const n = NAKSHATRAS[i]!;
  const p = pre(lang);
  const path = `/nakshatra/${slug}`;
  const name = hi ? n.hi : n.sa;
  const nk = (k: number) => (hi ? NAKSHATRAS[k]!.hi : NAKSHATRAS[k]!.sa);
  const start = i * (40 / 3);
  const dms = (deg: number) => `${Math.floor(deg % 30)}°${String(Math.round((deg % 1) * 60)).padStart(2, "0")}′ ${hi ? SIGNS[Math.floor(deg / 30) % 12]!.hi : SIGNS[Math.floor(deg / 30) % 12]!.sa}`;
  const names = namesFor(i).slice(0, 12);
  const lord = planetName(n.lord, lang);
  const stats: Array<[string, string]> = [
    [tr(lang, "Lord (dasha)", "नक्षत्र स्वामी"), lord],
    [tr(lang, "Deity", "देवता"), hi ? DEITY_HI[i]! : n.deity],
    [tr(lang, "Gana", "गण"), hi ? GANA_HI[n.gana]! : capital(n.gana)],
    [tr(lang, "Yoni (animal)", "योनि (पशु)"), hi ? YONI_HI[n.yoni]! : capital(n.yoni)],
  ];
  return (
    <SitePage
      lang={lang}
      alternate={alt(lang, path)}
      crumbs={[
        { name: tr(lang, "Nakshatras", "नक्षत्र"), href: `${p}/nakshatra/ashwini` },
        { name, href: `${p}${path}` },
      ]}
      jsonLd={[breadcrumbLd([home(lang), { name, path: `${p}${path}` }])]}
    >
      <PageIntro eyebrow={hi ? `नक्षत्र ${i + 1} / 27` : `${n.hi} नक्षत्र · #${i + 1} of 27`} title={hi ? `${n.hi} नक्षत्र` : `${n.sa} Nakshatra`} art={<PlanetOrb id={n.lord} size={92} />} tone="var(--blue)">
        {hi
          ? `${n.hi} नक्षत्र राशिचक्र में ${dms(start)} से ${dms(start + 40 / 3)} तक फैला है। इसका प्रतीक ${SYMBOL_HI[i]} है और अधिष्ठाता देवता ${DEITY_HI[i]} हैं। नक्षत्र का स्वामी ${lord} है, इसलिए जिनका जन्म इस नक्षत्र में होता है, उनकी विंशोत्तरी दशा ${lord} की महादशा से शुरू होती है।`
          : `${n.sa} spans ${dms(start)} to ${dms(start + 40 / 3)}. Its symbol is the ${n.symbol.charAt(0).toLowerCase() + n.symbol.slice(1)} and it is presided over by ${n.deity}. It is ruled by ${lord}, which also begins the Vimshottari dasha for anyone born with the Moon here.`}
      </PageIntro>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([k, v]) => (
          <div key={k} className="surface rounded-[20px] p-4">
            <p className="text-caption font-semibold text-ink-3">{k}</p>
            <p className="mt-1 text-title-3">{v}</p>
          </div>
        ))}
      </div>
      <Section title={tr(lang, "Padas, rashis and name syllables", "चरण, राशियाँ और नामाक्षर")}>
        <div className="grid gap-3 sm:grid-cols-4">
          {NAMAKSHAR[i]!.map(([sh, en], k) => {
            const r = rashiOfPada(i, k + 1);
            return (
              <div key={sh} className="surface rounded-[20px] p-4 text-center">
                <p className="text-caption text-ink-3">{hi ? `चरण ${k + 1}` : `Pada ${k + 1}`}</p>
                <p className="mt-1 text-[2rem] leading-none font-semibold text-violet">{sh}</p>
                {hi ? null : <p className="mt-1 text-body-sm font-semibold">{en}</p>}
                <Link href={`${p}/rashi/${SIGN_SLUGS[r]}`} className="mt-1 block text-caption text-ink-2 hover:underline">
                  {hi ? `${SIGNS[r]!.hi} राशि` : `${SIGNS[r]!.sa} rashi`}
                </Link>
              </div>
            );
          })}
        </div>
      </Section>
      {names.length ? (
        <Section title={hi ? `${n.hi} नक्षत्र के लिए बच्चों के नाम` : `Baby names for ${n.sa}`}>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {names.map((x) => (
              <li key={x.hi} className="surface rounded-[16px] p-3 text-body-sm">
                {hi ? (
                  <span className="font-semibold">{x.hi}</span>
                ) : (
                  <>
                    <span className="font-semibold">{x.en}</span> <span className="text-ink-3">· {x.hi}</span>
                  </>
                )}
                <span className="block text-caption text-ink-2">{hi ? x.meaningHi : x.meaning}</span>
              </li>
            ))}
          </ul>
          <Link href={`${p}/baby-names/${slug}`} className="mt-3 inline-block text-body-sm font-semibold text-violet hover:underline">
            {hi ? `${n.hi} नक्षत्र के सभी नाम →` : `All ${n.sa} names →`}
          </Link>
        </Section>
      ) : null}
      <nav className="mt-10 flex justify-between text-body-sm font-semibold">
        <Link href={`${p}/nakshatra/${NAK_SLUGS[(i + 26) % 27]}`} className="text-ink-2 hover:text-ink">
          ← {nk((i + 26) % 27)}
        </Link>
        <Link href={`${p}/nakshatra/${NAK_SLUGS[(i + 1) % 27]}`} className="text-ink-2 hover:text-ink">
          {nk((i + 1) % 27)} →
        </Link>
      </nav>
      <RelatedTools hrefs={["/nakshatra-calculator", "/baby-names", "/dasha-calculator", "/kundli-matching", "/free-kundli", "/moon-sign-calculator"]} lang={lang} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Grahas                                                               */
/* ------------------------------------------------------------------ */

const PLANET_EN: Record<string, string> = { sun: "Sun", moon: "Moon", mars: "Mars", mercury: "Mercury", jupiter: "Jupiter", venus: "Venus", saturn: "Saturn", rahu: "Rahu", ketu: "Ketu" };

export function grahaMeta(planet: string, lang: Lang): Metadata {
  if (!(PLANET_SLUGS as readonly string[]).includes(planet)) return {};
  const path = `/grahas/${planet}`;
  return lang === "hi"
    ? pageMeta({ title: `${PLANET_HI[planet]} ग्रह: वैदिक ज्योतिष में अर्थ और दशा`, description: `ज्योतिष में ${PLANET_HI[planet]}${planet === "jupiter" ? " (बृहस्पति)" : ""}: यह किन बातों का कारक है, इसकी स्वराशि और उच्च राशि, और यह आपकी कुंडली व दशा को कैसे आकार देता है।`, path: `/hi${path}`, absolute: true, languages: langs(path), locale: "hi_IN" })
    : pageMeta({ title: `${PLANET_SA[planet]} (${PLANET_SA[planet] === PLANET_EN[planet] ? "" : `${PLANET_EN[planet]}, `}${PLANET_HI[planet]}) in Vedic Astrology: Meaning and Dasha`, description: `${PLANET_SA[planet]}${planet === "jupiter" ? " (Brihaspati)" : ""} in Jyotish: what it signifies, its own and exaltation signs, and how it shapes your Kundli and its dasha.`, path, absolute: true, languages: langs(path) });
}

export function GrahaBody({ planet, lang }: { planet: string; lang: Lang }) {
  if (!(PLANET_SLUGS as readonly string[]).includes(planet)) notFound();
  const hi = lang === "hi";
  const id = planet as PlanetId;
  const kb = PLANET_KB[id];
  const ex = EXALTATION[id];
  const p = pre(lang);
  const path = `/grahas/${planet}`;
  const name = hi ? PLANET_HI[planet]! : PLANET_SA[planet]!;
  const sn = (k: number) => (hi ? SIGNS[k]!.hi : SIGNS[k]!.sa);
  const title = hi
    ? `वैदिक ज्योतिष में ${PLANET_HI[planet]}${planet === "jupiter" ? " (बृहस्पति)" : ""}`
    : PLANET_SA[planet] === PLANET_EN[planet]
      ? `${PLANET_EN[planet]} in Vedic astrology`
      : `${PLANET_SA[planet]}${planet === "jupiter" ? " (Brihaspati)" : ""}, ${PLANET_EN[planet]}, in Vedic astrology`;
  return (
    <SitePage
      lang={lang}
      alternate={alt(lang, path)}
      crumbs={[
        { name: tr(lang, "Grahas", "ग्रह"), href: `${p}/grahas/sun` },
        { name, href: `${p}${path}` },
      ]}
      jsonLd={[breadcrumbLd([home(lang), { name, path: `${p}${path}` }])]}
    >
      <PageIntro eyebrow={hi ? "नवग्रह" : `${PLANET_HI[planet]} ग्रह`} title={title} art={<PlanetOrb id={id} size={110} />} tone="var(--sun)">
        {hi ? kb.simple.hi : kb.simple.en}
      </PageIntro>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <div className="surface rounded-[20px] p-4">
          <p className="text-caption font-semibold text-ink-3">{tr(lang, "Signifies", "कारक")}</p>
          <p className="mt-1 text-body font-semibold">{hi ? kb.signifies.hi : kb.signifies.en}</p>
        </div>
        <div className="surface rounded-[20px] p-4">
          <p className="text-caption font-semibold text-ink-3">{tr(lang, "Own signs", "स्वराशि")}</p>
          <p className="mt-1 text-body font-semibold">{OWN_SIGNS[id].length ? OWN_SIGNS[id].map(sn).join(", ") : tr(lang, "None (a shadow planet)", "कोई नहीं (छाया ग्रह)")}</p>
        </div>
        <div className="surface rounded-[20px] p-4">
          <p className="text-caption font-semibold text-ink-3">{tr(lang, "Exalted · debilitated", "उच्च · नीच")}</p>
          <p className="mt-1 text-body font-semibold">{ex ? `${sn(ex.sign)} ${ex.degree}° · ${sn((ex.sign + 6) % 12)} ${ex.degree}°` : tr(lang, "Schools differ", "मत अलग-अलग हैं")}</p>
        </div>
      </div>
      <Section title={tr(lang, "For advanced readers", "ज्योतिषीय विवेचन")}>
        <p className="max-w-3xl text-body text-ink-2">{hi ? kb.advanced.hi : kb.advanced.en}</p>
      </Section>
      {hi ? null : (
        <Section title="हिन्दी में">
          <p className="max-w-3xl text-body text-ink-2" lang="hi">
            {kb.simple.hi}
          </p>
        </Section>
      )}
      <nav className="mt-10 flex flex-wrap gap-2">
        {PLANET_SLUGS.map((x) => (
          <Link key={x} href={`${p}/grahas/${x}`} className={`rounded-full px-3.5 py-2 text-body-sm font-semibold ${x === planet ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2 hover:text-ink"}`}>
            {hi ? PLANET_HI[x] : PLANET_SA[x]}
          </Link>
        ))}
      </nav>
      <RelatedTools hrefs={["/free-kundli", "/gochar", "/dasha-calculator", "/sade-sati-calculator", "/rashifal", "/numerology-calculator"]} lang={lang} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Baby names                                                           */
/* ------------------------------------------------------------------ */

export function babyNamesIndexMeta(lang: Lang): Metadata {
  return lang === "hi"
    ? pageMeta({ title: "नक्षत्र और राशि से बच्चों के नाम: नामाक्षर (शुभ पहला अक्षर)", description: "जन्म नक्षत्र और चरण से बच्चे के नाम का शुभ पहला अक्षर (नामाक्षर) जानें, सभी 27 नक्षत्रों के हिंदू नामों और उनके अर्थों के साथ।", path: "/hi/baby-names", absolute: true, languages: langs("/baby-names"), locale: "hi_IN" })
    : pageMeta({ title: "Baby Names by Nakshatra and Rashi: Namakshar (Lucky First Letters)", description: "Find the lucky first letter (Namakshar) for a baby's name from the birth nakshatra and pada, with Hindu baby names and meanings for all 27 nakshatras.", path: "/baby-names", absolute: true, languages: langs("/baby-names") });
}

export function BabyNamesIndexBody({ lang }: { lang: Lang }) {
  const hi = lang === "hi";
  const p = pre(lang);
  const faqs = hi
    ? [
        { q: "बच्चे के नाम का अक्षर कैसे पता करें?", a: "बच्चे की कुंडली से उसका जन्म नक्षत्र और चरण देखें, यानी जन्म के समय चंद्रमा किस नक्षत्र के किस चरण में था। हर चरण का एक अक्षर तय है, और परंपरा में नाम उसी अक्षर से रखा जाता है।" },
        { q: "क्या नाम नक्षत्र के किसी भी अक्षर से शुरू हो सकता है?", a: "शास्त्रीय नियम से जन्म के चरण वाला अक्षर ही लिया जाता है, पर बहुत-से परिवार नक्षत्र के चारों अक्षरों में से किसी से भी नाम रख लेते हैं।" },
      ]
    : [
        { q: "How do I find my baby's name letter?", a: "Find the baby's birth nakshatra and pada from the Kundli (the Moon's position at birth). Each pada has a syllable; names traditionally begin with it." },
        { q: "Can a name start with any letter of the nakshatra?", a: "Strictly, the syllable of the birth pada is used; many families accept any of the nakshatra's four syllables." },
      ];
  return (
    <SitePage lang={lang} alternate={alt(lang, "/baby-names")} crumbs={[{ name: tr(lang, "Baby names", "बच्चों के नाम"), href: `${p}/baby-names` }]} jsonLd={[faqLd(faqs)]}>
      <PageIntro eyebrow="नामाक्षर" title={tr(lang, "Baby names by nakshatra", "नक्षत्र से बच्चों के नाम")} art={<GlassIcon name="nakshatra" size={84} />} tone="var(--blue)">
        {hi ? (
          <>
            नामकरण संस्कार में नाम बच्चे के जन्म नक्षत्र के चरण वाले अक्षर से शुरू होता है। नक्षत्र चुनें और उसके अक्षर व नाम देखें। नक्षत्र नहीं पता?{" "}
            <Link href="/hi/nakshatra-calculator" className="font-semibold text-violet hover:underline">
              नक्षत्र कैलकुलेटर
            </Link>{" "}
            से जानें।
          </>
        ) : (
          <>
            In a Namkaran ceremony the name begins with the syllable of the baby&apos;s birth nakshatra pada. Choose the nakshatra to see its syllables and names. Don&apos;t know it? Use the{" "}
            <Link href="/nakshatra-calculator" className="font-semibold text-violet hover:underline">
              nakshatra calculator
            </Link>
            .
          </>
        )}
      </PageIntro>
      <Section title={tr(lang, "Choose the birth nakshatra", "जन्म नक्षत्र चुनें")}>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {NAKSHATRAS.map((n, i) => (
            <li key={n.sa}>
              <Link href={`${p}/baby-names/${NAK_SLUGS[i]}`} className="surface flex items-center justify-between gap-3 rounded-[16px] p-3 hover:bg-card-2">
                <span className="text-body-sm font-semibold">
                  {hi ? (
                    n.hi
                  ) : (
                    <>
                      {n.sa} <span className="text-ink-3">· {n.hi}</span>
                    </>
                  )}
                </span>
                <span className="text-body-sm text-violet">{NAMAKSHAR[i]!.map(([s]) => s).join(" ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Faq items={faqs} lang={lang} />
      <RelatedTools hrefs={["/nakshatra-calculator", "/rashi-by-name", "/numerology-calculator", "/free-kundli", "/moon-sign-calculator", "/muhurat"]} lang={lang} />
    </SitePage>
  );
}

export function babyNamesMeta(slug: string, lang: Lang): Metadata {
  const i = NAK_SLUGS.indexOf(slug);
  if (i < 0) return {};
  const n = NAKSHATRAS[i]!;
  const path = `/baby-names/${slug}`;
  if (lang === "hi") {
    const syl = [...new Set(NAMAKSHAR[i]!.map(([s]) => s))].join(", ");
    return pageMeta({ title: `${n.hi} नक्षत्र के बच्चों के नाम (${syl})`, description: `${n.hi} नक्षत्र के लिए ${syl} से शुरू होने वाले बच्चों के नाम, अर्थ के साथ, लड़कों और लड़कियों के लिए, चरण और राशि के अनुसार।`, path: `/hi${path}`, absolute: true, languages: langs(path), locale: "hi_IN" });
  }
  const syl = [...new Set(NAMAKSHAR[i]!.map(([, en]) => en))].join(", ");
  return pageMeta({ title: `${n.sa} Baby Names (${syl}): Boy and Girl Names`, description: `Baby names for ${n.sa} nakshatra (${n.hi}) starting with ${syl}, with meanings, for boys and girls, by pada and rashi.`, path, absolute: true, languages: langs(path) });
}

export function BabyNamesBody({ slug, lang }: { slug: string; lang: Lang }) {
  const i = NAK_SLUGS.indexOf(slug);
  if (i < 0) notFound();
  const hi = lang === "hi";
  const n = NAKSHATRAS[i]!;
  const p = pre(lang);
  const path = `/baby-names/${slug}`;
  const name = hi ? n.hi : n.sa;
  const nk = (k: number) => (hi ? NAKSHATRAS[k]!.hi : NAKSHATRAS[k]!.sa);
  const names = namesFor(i);
  const close = names.length < 4 ? closeSoundNames(i) : [];
  const sylHi = (en: string) => NAMAKSHAR[i]!.find(([, e]) => e === en)?.[0] ?? en;
  const gender = (g: "m" | "f") => (g === "f" ? tr(lang, "girl", "लड़की") : tr(lang, "boy", "लड़का"));
  const syllables = NAMAKSHAR[i]!.map(([s]) => s).join(", ");
  const nearest = NAMAKSHAR[i]!.map(([s]) => s.replace("ड", "द").replace("ढ", "ध").replace("ट", "त").replace("ठ", "थ")).join(", ");
  return (
    <SitePage
      lang={lang}
      alternate={alt(lang, path)}
      crumbs={[
        { name: tr(lang, "Baby names", "बच्चों के नाम"), href: `${p}/baby-names` },
        { name, href: `${p}${path}` },
      ]}
    >
      <PageIntro eyebrow={`${n.hi} नक्षत्र के नाम`} title={hi ? `${n.hi} नक्षत्र के लिए बच्चों के नाम` : `Baby names for ${n.sa} nakshatra`} art={<GlassIcon name="profile" size={84} />} tone="var(--blue)">
        {hi ? `${n.hi} नक्षत्र में जन्मे बच्चों के नाम ${syllables} अक्षरों से रखे जाते हैं, नक्षत्र के हर चरण का एक अक्षर।` : `Names for ${n.sa} begin with ${NAMAKSHAR[i]!.map(([s, en]) => `${s} (${en})`).join(", ")}, one syllable for each pada.`}
      </PageIntro>
      <div className="mt-8 grid gap-3 sm:grid-cols-4">
        {NAMAKSHAR[i]!.map(([s, en], k) => (
          <div key={s} className="surface rounded-[20px] p-4 text-center">
            <p className="text-caption text-ink-3">{hi ? `चरण ${k + 1} · ${SIGNS[rashiOfPada(i, k + 1)]!.hi}` : `Pada ${k + 1} · ${SIGNS[rashiOfPada(i, k + 1)]!.sa}`}</p>
            <p className="mt-1 text-[2rem] leading-none font-semibold text-violet">{s}</p>
            {hi ? null : <p className="mt-1 text-body-sm font-semibold">{en}</p>}
          </div>
        ))}
      </div>
      <Section title={tr(lang, "Names", "नाम")}>
        {names.length ? (
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {names.map((x) => (
              <li key={x.hi} className="surface rounded-[16px] p-3 text-body-sm">
                {hi ? (
                  <>
                    <span className="font-semibold">{x.hi}</span>{" "}
                    <span className="text-ink-3">
                      · {gender(x.gender)} · {sylHi(x.syllable)}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-semibold">{x.en}</span>{" "}
                    <span className="text-ink-3">
                      · {x.hi} · {gender(x.gender)} · {x.syllable}
                    </span>
                  </>
                )}
                <span className="block text-caption text-ink-2">{hi ? x.meaningHi : x.meaning}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-body-sm text-ink-2">{tr(lang, "Few names begin with these exact syllables. Any name that does is traditionally suitable.", "इन अक्षरों से शुरू होने वाले नाम बहुत कम हैं। इनमें से किसी भी अक्षर से शुरू होने वाला नाम परंपरा में शुभ माना जाता है।")}</p>
        )}
      </Section>
      {close.length ? (
        <Section title={tr(lang, "Names with the nearest sound", "सबसे मिलती ध्वनि वाले नाम")}>
          <p className="mb-3 max-w-3xl text-body-sm text-ink-2">
            {hi
              ? `${syllables} से शुरू होने वाले हिंदी नाम बहुत कम हैं, इसलिए कई परिवार इनसे मिलती-जुलती ध्वनि (${nearest}) वाले नाम चुन लेते हैं। नीचे ऐसे ही नाम हैं; ये पूरी तरह नामाक्षर के अनुसार नहीं, ध्वनि के आधार पर हैं।`
              : `Very few Hindi names start with ${syllables}. Many families choose the nearest everyday sound instead (${nearest}). These are close-sound names, not exact matches.`}
          </p>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {close.map((x) => (
              <li key={x.hi} className="surface rounded-[16px] p-3 text-body-sm">
                {hi ? (
                  <>
                    <span className="font-semibold">{x.hi}</span> <span className="text-ink-3">· {gender(x.gender)}</span>
                  </>
                ) : (
                  <>
                    <span className="font-semibold">{x.en}</span>{" "}
                    <span className="text-ink-3">
                      · {x.hi} · {gender(x.gender)}
                    </span>
                  </>
                )}
                <span className="block text-caption text-ink-2">{hi ? x.meaningHi : x.meaning}</span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
      <nav className="mt-10 flex justify-between gap-3 text-body-sm font-semibold">
        <Link href={`${p}/baby-names/${NAK_SLUGS[(i + 26) % 27]}`} className="text-ink-2 hover:text-ink">
          ← {nk((i + 26) % 27)}
        </Link>
        <Link href={`${p}/nakshatra/${slug}`} className="text-violet hover:underline">
          {hi ? `${n.hi} नक्षत्र के बारे में` : `About ${n.sa}`}
        </Link>
        <Link href={`${p}/baby-names/${NAK_SLUGS[(i + 1) % 27]}`} className="text-ink-2 hover:text-ink">
          {nk((i + 1) % 27)} →
        </Link>
      </nav>
      <RelatedTools hrefs={["/nakshatra-calculator", "/rashi-by-name", "/numerology-calculator", "/free-kundli", "/muhurat", "/baby-names"]} lang={lang} />
    </SitePage>
  );
}
