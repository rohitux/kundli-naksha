"use client";

import {
  type Chart, computeChart, currentDasha, DEFAULT_CONFIG, findMuhurtas, kaalSarp, mangalDosha, matchCharts, moonFacts, MUHURTA_ACTIVITIES, type MuhurtaActivity,
  type MuhurtaDay, NAKSHATRAS, papasamya, porutham, saturnPhases, SIGNS, vimshottari,
} from "@naksha/engine";
import { namaksharFor, rashiFromName } from "@naksha/core/names";
import { NUMBER_INFO, numerology } from "@naksha/core/numerology";
import { Baby, Briefcase, Building2, Car, GraduationCap, Heart, Home, Plane, Scissors, Sparkles } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useId, useMemo, useRef, useState } from "react";
import { type ChosenPlace, PlaceCombobox } from "@/components/birth-form";
import { NorthChart, PlanetOrb } from "@/components/charts/charts";
import { DateField, TimeField } from "@/components/ui/date-time";
import { Button, cx, Field, GlassIcon, type GlassIconName, Input, Ring, Tag, ZodiacIcon } from "@/components/ui/primitives";
import { dms, formatDate, formatTime, nakshatraName, planetName } from "@/lib/format";
import { CITIES, DEFAULT_CITY } from "@/lib/site/cities";
import { NAK_SLUGS as NAK_SLUG } from "@/lib/site/guides";
import { DEITY_HI, GANA_HI, KOOTA_HI, mangalCancelHi, mangalMatchNoteHi, muhuratReasonHi, nakshatraHiByName, NUMBER_HI, ordHi, papaNoteHi, PORUTHAM_HI, SYMBOL_HI, tithiWordsHi, YONI_HI } from "@/lib/site/hi-data";
import type { Lang } from "@/lib/site/lang";
import { birthTeasers, matchTeasers, muhuratTeasers, nameTeasers, numerologyTeasers } from "@/lib/site/pro-teasers";
import { CityPicker } from "./city-picker";
import { ProInsights } from "./promo";

/** English or Hindi. Local so no client function crosses into server code. */
const t = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);
const intl = (lang: Lang) => (lang === "hi" ? "hi-IN" : "en-IN");
const signName = (i: number, lang: Lang) => (lang === "hi" ? SIGNS[i]!.hi : `${SIGNS[i]!.sa} (${SIGNS[i]!.en})`);
const signPair = (i: number, lang: Lang) => (lang === "hi" ? SIGNS[i]!.hi : `${SIGNS[i]!.sa} · ${SIGNS[i]!.en}`);
const nakName = (i: number, lang: Lang) => (lang === "hi" ? NAKSHATRAS[i]!.hi : NAKSHATRAS[i]!.sa);
const monthOnly = (iso: string, lang: Lang) => formatDate(iso, lang, undefined, { day: undefined });

/* ------------------------------------------------------------------ */
/* Birth details                                                       */
/* ------------------------------------------------------------------ */

export interface BirthValue {
  name: string;
  date: string;
  time: string;
  timeKnown: boolean;
  place: ChosenPlace | null;
}

const EMPTY: BirthValue = { name: "", date: "", time: "", timeKnown: true, place: null };

function BirthFields({ value, onChange, title, withName = false, lang }: { value: BirthValue; onChange: (v: BirthValue) => void; title?: string; withName?: boolean; lang: Lang }) {
  const id = useId();
  const dob = t(lang, "Date of birth", "जन्म तिथि");
  const tob = t(lang, "Time of birth", "जन्म समय");
  return (
    <fieldset className="flex flex-col gap-4">
      {title ? <legend className="mb-1 text-title-3">{title}</legend> : null}
      {withName ? (
        <Field label={t(lang, "Name (optional)", "नाम (वैकल्पिक)")} htmlFor={`${id}-n`}>
          <Input id={`${id}-n`} value={value.name} onChange={(e) => onChange({ ...value, name: e.target.value })} placeholder={t(lang, "e.g. Ananya", "जैसे अनन्या")} autoComplete="off" />
        </Field>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={dob} htmlFor={`${id}-d`}>
          <DateField id={`${id}-d`} value={value.date} min="1800-01-01" max="2100-12-31" onChange={(date) => onChange({ ...value, date })} label={dob} locale={lang} />
        </Field>
        <Field label={tob} htmlFor={`${id}-t`} hint={value.timeKnown ? t(lang, "From the birth certificate if you have it.", "जन्म प्रमाणपत्र में लिखा समय सबसे सही रहता है।") : t(lang, "Without a time, houses are counted from the Moon.", "समय के बिना भाव चंद्रमा से गिने जाते हैं।")}>
          <TimeField id={`${id}-t`} value={value.timeKnown ? value.time : ""} disabled={!value.timeKnown} onChange={(time) => onChange({ ...value, time })} label={tob} locale={lang} />
        </Field>
      </div>
      <label className="-mt-2 flex items-center gap-2 ps-1 text-body-sm text-ink-2">
        <input type="checkbox" checked={!value.timeKnown} onChange={(e) => onChange({ ...value, timeKnown: !e.target.checked })} className="size-4 accent-[var(--violet)]" />
        {t(lang, "I don't know the birth time", "मुझे जन्म समय नहीं पता")}
      </label>
      <Field label={t(lang, "Place of birth", "जन्म स्थान")}>
        <PlaceCombobox value={value.place} onChange={(p) => onChange({ ...value, place: p })} locale={lang} />
      </Field>
    </fieldset>
  );
}

const ready = (v: BirthValue) => !!v.date && !!v.place && (!v.timeKnown || !!v.time);

function toChart(v: BirthValue): Chart {
  return computeChart(
    { date: v.date, time: v.timeKnown ? v.time : null, timeAccuracy: v.timeKnown ? "exact" : "unknown", latitude: v.place!.latitude, longitude: v.place!.longitude, timeZone: v.place!.timeZone, placeName: v.place!.name },
    DEFAULT_CONFIG,
  );
}

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("surface rounded-[28px] p-5 sm:p-6", className)}>{children}</div>;
}

function Stat({ label, value, sub, icon, hint }: { label: string; value: ReactNode; sub?: ReactNode; icon?: ReactNode; hint?: string }) {
  return (
    <div className="flex items-start gap-3.5 rounded-[20px] bg-fill p-4 transition-colors hover:bg-fill-2">
      {icon ? <span className="mt-0.5 shrink-0">{icon}</span> : null}
      <div className="min-w-0">
        <p className="text-body-sm font-medium text-ink-2">{label}</p>
        <p className="mt-0.5 text-title-3">{value}</p>
        {sub ? <p className="mt-1 text-body-sm text-ink-2">{sub}</p> : null}
        {hint ? <p className="mt-2 border-t border-line pt-2 text-caption text-ink-3">{hint}</p> : null}
      </div>
    </div>
  );
}

/** The result in one plain sentence, before any detail. */
function Takeaway({ icon, tone = "var(--violet)", children, action, lang }: { icon: ReactNode; tone?: string; children: ReactNode; action?: ReactNode; lang: Lang }) {
  return (
    <div className="flex flex-col gap-3 rounded-[24px] p-4 sm:flex-row sm:items-center sm:p-5" style={{ background: `color-mix(in oklab, ${tone} 13%, transparent)` }}>
      <span className="shrink-0">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{t(lang, "In short", "संक्षेप में")}</p>
        <p className="mt-1 text-body-lg leading-snug text-ink [&_strong]:font-semibold">{children}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

const longDob = (v: BirthValue, lang: Lang) => (v.date ? new Intl.DateTimeFormat(intl(lang), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${v.date}T00:00:00Z`)) : "");
const time12 = (time: string, lang: Lang) => {
  const [h, m] = time.split(":").map(Number);
  return `${h! % 12 || 12}:${String(m).padStart(2, "0")} ${h! < 12 ? t(lang, "AM", "पूर्वाह्न") : t(lang, "PM", "अपराह्न")}`;
};

/** Once there is a result, the form folds into one line so the result can use the full width. */
function DetailsBar({ value, onEdit, lang }: { value: BirthValue; onEdit: () => void; lang: Lang }) {
  return (
    <div className="surface flex flex-wrap items-center gap-3 rounded-[22px] px-4 py-3 sm:px-5">
      <GlassIcon name="profile" size={32} className="shrink-0" />
      <p className="min-w-0 flex-1 text-body-sm">
        <span className="font-semibold">
          {t(lang, "Born", "जन्म")} {longDob(value, lang)}
        </span>
        <span className="text-ink-2">
          {" · "}
          {value.timeKnown && value.time ? time12(value.time, lang) : t(lang, "time not known", "जन्म समय अज्ञात")}
          {value.place ? ` · ${value.place.name}` : ""}
        </span>
      </p>
      <Button variant="secondary" size="sm" onClick={onEdit}>
        {t(lang, "Change details", "विवरण बदलें")}
      </Button>
    </div>
  );
}

/** Waiting state that feels alive: the tool's icon with planets slowly orbiting it. */
function Orbit({ icon, title, body }: { icon: GlassIconName; title: string; body: string }) {
  const planets = ["moon", "mars", "jupiter", "venus", "saturn", "mercury"] as const;
  return (
    <Panel className="flex min-h-[320px] flex-col items-center justify-center text-center">
      <div className="relative grid size-44 place-items-center" aria-hidden>
        <span className="halo halo-pulse absolute inset-6 rounded-full" />
        <span className="absolute inset-0 rounded-full border border-dashed border-line-2" />
        <span className="absolute inset-7 rounded-full border border-line" />
        <span className="orbit-spin absolute inset-0">
          {planets.slice(0, 3).map((p, i) => (
            <span key={p} className="absolute" style={{ left: `${(50 + 50 * Math.cos((i * 2 * Math.PI) / 3)).toFixed(2)}%`, top: `${(50 + 50 * Math.sin((i * 2 * Math.PI) / 3)).toFixed(2)}%`, transform: "translate(-50%, -50%)" }}>
              <PlanetOrb id={p} size={26} />
            </span>
          ))}
        </span>
        <span className="orbit-spin-rev absolute inset-7">
          {planets.slice(3).map((p, i) => (
            <span key={p} className="absolute" style={{ left: `${(50 + 50 * Math.cos((i * 2 * Math.PI) / 3 + 1)).toFixed(2)}%`, top: `${(50 + 50 * Math.sin((i * 2 * Math.PI) / 3 + 1)).toFixed(2)}%`, transform: "translate(-50%, -50%)" }}>
              <PlanetOrb id={p} size={20} />
            </span>
          ))}
        </span>
        <GlassIcon name={icon} size={64} className="relative" />
      </div>
      <p className="mt-5 text-title-3">{title}</p>
      <p className="mt-2 max-w-[38ch] text-body-sm text-ink-2">{body}</p>
    </Panel>
  );
}

/** The full dashboard is Kundli Pro: point there instead of opening it directly. */
function OpenInApp({ lang }: { lang: Lang }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3 rounded-[20px] bg-fill p-4">
      <p className="min-w-0 flex-1 text-body-sm text-ink-2">
        {t(
          lang,
          "The full Kundli dashboard, with every planet, house, dasha and yoga explained and AI answers about your chart, is Kundli Pro: ₹251 for one Kundli, paid once.",
          "हर ग्रह, भाव, दशा और योग की व्याख्या वाला पूरा कुंडली डैशबोर्ड और आपकी कुंडली पर AI के जवाब कुंडली प्रो में मिलते हैं। एक कुंडली के लिए केवल ₹251, एक ही बार।",
        )}
      </p>
      <Link href={lang === "hi" ? "/hi/kundli-pro#demo" : "/kundli-pro#demo"} className="pressable inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-5 text-body-sm font-semibold text-on-primary">
        {t(lang, "See the live demo", "डेमो देखें")}
      </Link>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Single-chart tools                                                   */
/* ------------------------------------------------------------------ */

export type BirthToolKind = "moon-sign" | "nakshatra" | "ascendant" | "mangal" | "kaal-sarp" | "sade-sati" | "dasha" | "kundli";

const CTA: Record<BirthToolKind, [string, string]> = {
  "moon-sign": ["Find my Moon sign", "मेरी राशि जानें"],
  nakshatra: ["Find my nakshatra", "मेरा नक्षत्र जानें"],
  ascendant: ["Find my Lagna", "मेरा लग्न जानें"],
  mangal: ["Check Mangal dosha", "मंगल दोष जाँचें"],
  "kaal-sarp": ["Check Kaal Sarp", "काल सर्प दोष जाँचें"],
  "sade-sati": ["Show my Sade Sati", "मेरी साढ़ेसाती देखें"],
  dasha: ["Show my dashas", "मेरी महादशा देखें"],
  kundli: ["Make my Kundli", "मेरी कुंडली बनाएँ"],
};

export function BirthTool({ kind, lang = "en" }: { kind: BirthToolKind; lang?: Lang }) {
  const [v, setV] = useState<BirthValue>(EMPTY);
  const [chart, setChart] = useState<Chart | null>(null);
  const [error, setError] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const toTop = () => requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  if (chart) {
    return (
      <div ref={top} className="mt-8 flex scroll-mt-24 flex-col gap-5">
        <DetailsBar
          value={v}
          lang={lang}
          onEdit={() => {
            setChart(null);
            toTop();
          }}
        />
        <div key={chart.utc} aria-live="polite" className="rise-in flex flex-col gap-5">
          <BirthResult kind={kind} chart={chart} lang={lang} />
          <BirthPro kind={kind} chart={chart} lang={lang} />
        </div>
      </div>
    );
  }
  return (
    <div ref={top} className="mt-8 grid scroll-mt-24 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <Panel>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!ready(v)) {
              setError(t(lang, "Please add the date, place and (if you know it) the time of birth.", "कृपया जन्म तिथि और स्थान भरें, और जन्म का समय पता हो तो वह भी।"));
              return;
            }
            try {
              setChart(toChart(v));
              setError(null);
              toTop();
            } catch (err) {
              setError(lang === "hi" ? "यह कुंडली नहीं बन सकी। कृपया विवरण जाँचें।" : err instanceof Error ? err.message : "This chart could not be calculated.");
            }
          }}
          className="flex flex-col gap-5"
        >
          <BirthFields value={v} onChange={setV} lang={lang} />
          {error ? <p role="alert" className="text-body-sm text-rose">{error}</p> : null}
          <Button type="submit" size="lg">
            {t(lang, ...CTA[kind])}
          </Button>
          <p className="text-caption text-ink-3">{t(lang, "Calculated in your browser. Nothing is sent to a server.", "पूरी गणना आपके ब्राउज़र में ही होती है, आपका विवरण कहीं भेजा नहीं जाता।")}</p>
        </form>
      </Panel>
      <Placeholder kind={kind} lang={lang} />
    </div>
  );
}

function BirthPro({ kind, chart, lang }: { kind: BirthToolKind; chart: Chart; lang: Lang }) {
  const now = useMemo(() => new Date(), []);
  const items = useMemo(() => birthTeasers(kind, chart, now, lang), [kind, chart, now, lang]);
  return <ProInsights items={items} lang={lang} />;
}

const KIND_ICON: Record<BirthToolKind, GlassIconName> = { "moon-sign": "nakshatra", nakshatra: "nakshatra", ascendant: "kundli", mangal: "shield", "kaal-sarp": "shield", "sade-sati": "transit", dasha: "dasha", kundli: "kundli" };

function Placeholder({ kind, lang }: { kind: BirthToolKind; lang: Lang }) {
  const life = kind === "sade-sati" || kind === "dasha";
  return (
    <Orbit
      icon={KIND_ICON[kind]}
      title={t(lang, "Your result appears here", "आपका परिणाम यहाँ दिखेगा")}
      body={life ? t(lang, "Dates for your whole life, with the period running now highlighted.", "जीवन भर की तारीख़ें, और अभी चल रहा समय अलग से।") : t(lang, "With the reason behind it, so you can check it yourself.", "परिणाम के साथ उसका कारण भी, ताकि आप ख़ुद परख सकें।")}
    />
  );
}

function BirthResult({ kind, chart, lang }: { kind: BirthToolKind; chart: Chart; lang: Lang }) {
  const hi = lang === "hi";
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const nak = NAKSHATRAS[moon.nakshatra]!;
  const sign = SIGNS[moon.sign]!;
  const syl = namaksharFor(moon.nakshatra, moon.pada);
  const now = useMemo(() => new Date(), []);
  const pn = (id: Parameters<typeof planetName>[0]) => planetName(id, lang);
  const base = hi ? "/hi" : "";

  if (kind === "moon-sign" || kind === "nakshatra" || kind === "kundli") {
    const lagna = chart.lagna ? SIGNS[chart.lagna.sign]! : null;
    const sunSign = chart.planets.find((p) => p.id === "sun")!.sign;
    const md = currentDasha(vimshottari(moon.longitude, new Date(chart.utc), 365.25, 2), now)?.mahadasha;
    const linkCls = "text-body-sm font-semibold text-violet hover:underline";
    return (
      <Panel className="flex flex-col gap-5">
        {kind === "moon-sign" ? (
          <Takeaway lang={lang} icon={<ZodiacIcon sign={moon.sign} size={48} />} action={<Link href={`${base}/rashifal/${SIGN_SLUG[moon.sign]}`} className={linkCls}>{hi ? `आज का ${sign.hi} राशिफल →` : `Today's ${sign.sa} rashifal →`}</Link>}>
            {hi ? (
              <>
                आपकी चंद्र राशि <strong>{signName(moon.sign, lang)}</strong> है। दैनिक राशिफल इसी राशि का देखें।
              </>
            ) : (
              <>
                Your Moon sign (Rashi) is <strong>{signName(moon.sign, lang)}</strong>. This is the sign to read for your daily rashifal.
              </>
            )}
          </Takeaway>
        ) : kind === "nakshatra" ? (
          <Takeaway lang={lang} icon={<PlanetOrb id="moon" size={48} />} action={<Link href={`${base}/baby-names/${NAK_SLUG[moon.nakshatra]}`} className={linkCls}>{hi ? `${nak.hi} के लिए नाम →` : `Names for ${nak.sa} →`}</Link>}>
            {hi ? (
              <>
                आपका जन्म <strong>{nak.hi} नक्षत्र के {moon.pada} चरण</strong> में हुआ, जिसका स्वामी {pn(nak.lord)} है। परंपरा के अनुसार आपका नाम <strong>{syl.hi}</strong> अक्षर से शुरू होना चाहिए।
              </>
            ) : (
              <>
                You were born in <strong>{nak.sa} nakshatra, pada {moon.pada}</strong>, ruled by {pn(nak.lord)}. Traditional names start with <strong>{syl.hi} ({syl.en})</strong>.
              </>
            )}
          </Takeaway>
        ) : (
          <Takeaway lang={lang} icon={lagna ? <ZodiacIcon sign={chart.lagna!.sign} size={48} /> : <ZodiacIcon sign={moon.sign} size={48} />}>
            {lagna ? (
              hi ? (
                <>
                  <strong>{lagna.hi} लग्न</strong>, और चंद्रमा {sign.hi} राशि में {nak.hi} नक्षत्र में।
                </>
              ) : (
                <>
                  <strong>{lagna.sa} ({lagna.en}) rising</strong>, with the Moon in {sign.sa} in {nak.sa} nakshatra.
                </>
              )
            ) : hi ? (
              <>
                चंद्रमा <strong>{sign.hi}</strong> राशि और {nak.hi} नक्षत्र में है। जन्म समय न होने से भाव चंद्रमा से गिने गए हैं।
              </>
            ) : (
              <>
                Moon in <strong>{signName(moon.sign, lang)}</strong> in {nak.sa} nakshatra. Without a birth time, houses are counted from the Moon.
              </>
            )}
            {md ? (
              hi ? (
                <>
                  {" "}
                  आपकी <strong>{pn(md.lord)} महादशा</strong> {monthOnly(md.end, lang)} तक चल रही है।
                </>
              ) : (
                <>
                  {" "}
                  You are in <strong>{pn(md.lord)} Mahadasha</strong> until {monthOnly(md.end, lang)}.
                </>
              )
            ) : null}
          </Takeaway>
        )}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Stat
            icon={<ZodiacIcon sign={moon.sign} size={40} />}
            label={t(lang, "Moon sign (Rashi)", "चंद्र राशि")}
            value={signPair(moon.sign, lang)}
            sub={hi ? `स्वामी ${pn(sign.lord)}` : `${sign.hi} · lord ${pn(sign.lord)}`}
            hint={t(lang, "Your mind and emotions. Used for daily rashifal and Sade Sati.", "मन और भावनाओं की राशि। दैनिक राशिफल और साढ़ेसाती इसी से देखे जाते हैं।")}
          />
          <Stat
            icon={<PlanetOrb id="moon" size={40} />}
            label={t(lang, "Birth nakshatra", "जन्म नक्षत्र")}
            value={hi ? `${nak.hi}, ${moon.pada} चरण` : `${nak.sa}, pada ${moon.pada}`}
            sub={hi ? `स्वामी ${pn(nak.lord)} · देवता ${DEITY_HI[nak.index]}` : `Lord ${pn(nak.lord)} · deity ${nak.deity}`}
            hint={t(lang, "Your birth star. It sets the order of your dashas.", "इसी नक्षत्र से आपकी दशाओं का क्रम तय होता है।")}
          />
          <Stat
            icon={chart.lagna ? <ZodiacIcon sign={chart.lagna.sign} size={40} /> : <GlassIcon name="kundli" size={40} />}
            label={t(lang, "Lagna (Ascendant)", "लग्न")}
            value={chart.lagna ? signPair(chart.lagna.sign, lang) : t(lang, "Needs birth time", "जन्म समय चाहिए")}
            hint={t(lang, "The sign rising at birth. It sets your 12 houses.", "जन्म के समय पूर्व में उदित राशि, जिससे कुंडली के बारह भाव तय होते हैं।")}
          />
          <Stat
            icon={<GlassIcon name="profile" size={40} />}
            label={t(lang, "Lucky first syllable", "नाम का शुभ अक्षर")}
            value={hi ? syl.hi : `${syl.hi} (${syl.en})`}
            sub={t(lang, "Namakshar for this pada", "इस चरण का नामाक्षर")}
            hint={t(lang, "The traditional first sound for a name.", "परंपरा में नाम इसी अक्षर से शुरू किया जाता है।")}
          />
          <Stat
            icon={<GlassIcon name="yoga" size={40} />}
            label={t(lang, "Gana · Yoni", "गण · योनि")}
            value={hi ? `${GANA_HI[nak.gana]} · ${YONI_HI[nak.yoni]}` : `${cap(nak.gana)} · ${cap(nak.yoni)}`}
            sub={hi ? `प्रतीक: ${SYMBOL_HI[nak.index]}` : `Symbol: ${nak.symbol}`}
            hint={t(lang, "Temperament and nature. Both are compared in Kundli matching.", "स्वभाव और प्रकृति। कुंडली मिलान में गण और योनि दोनों मिलाए जाते हैं।")}
          />
          <Stat
            icon={<PlanetOrb id="sun" size={40} />}
            label={t(lang, "Sun sign (sidereal)", "सूर्य राशि (निरयन)")}
            value={signPair(sunSign, lang)}
            hint={t(lang, "Vedic Sun sign. It differs from the Western, date-based one.", "वैदिक पद्धति से सूर्य की राशि, जो पश्चिमी सूर्य राशि से अक्सर अलग होती है।")}
          />
        </div>
        <p className="text-caption text-ink-3">{hi ? `जन्म के समय चंद्रमा ${sign.hi} में ${dms(moon.degreeInSign)} पर था (लाहिड़ी अयनांश)।` : `The Moon was at ${dms(moon.degreeInSign)} in ${sign.en} (Lahiri ayanamsha).`}</p>
        {kind === "kundli" ? <ChartAndPlanets chart={chart} now={now} lang={lang} /> : null}
        <OpenInApp lang={lang} />
      </Panel>
    );
  }

  if (kind === "ascendant") {
    if (!chart.lagna) return <Panel>{t(lang, "The Lagna changes about every two hours, so it needs the birth time.", "लग्न लगभग हर दो घंटे में बदल जाता है, इसलिए लग्न जानने के लिए जन्म का सही समय चाहिए।")}</Panel>;
    const l = SIGNS[chart.lagna.sign]!;
    return (
      <Panel className="flex flex-col gap-5">
        <Takeaway lang={lang} icon={<ZodiacIcon sign={chart.lagna.sign} size={48} />}>
          {hi ? (
            <>
              आपका जन्म लग्न <strong>{signName(chart.lagna.sign, lang)}</strong> है और लग्नेश {pn(l.lord)} है। लग्न ही कुंडली का प्रथम भाव है, बाकी ग्यारह भाव इसी से तय होते हैं।
            </>
          ) : (
            <>
              Your Lagna (rising sign) is <strong>{signName(chart.lagna.sign, lang)}</strong>, ruled by {pn(l.lord)}. It is your 1st house and sets the other eleven.
            </>
          )}
        </Takeaway>
        <Stat
          icon={<ZodiacIcon sign={chart.lagna.sign} size={56} />}
          label={t(lang, "Your Lagna (Ascendant)", "आपका लग्न")}
          value={signPair(chart.lagna.sign, lang)}
          sub={hi ? `${dms(chart.lagna.degreeInSign)} · स्वामी ${pn(l.lord)} · ${nakshatraName(chart.lagna.nakshatra, "hi")} नक्षत्र` : `${dms(chart.lagna.degreeInSign)} · lord ${pn(l.lord)} · ${nakshatraName(chart.lagna.nakshatra, "en")} nakshatra`}
        />
        {chart.quality.lagnaSignStable === false ? <p className="mt-3 text-body-sm text-sun">{t(lang, "Your Lagna is close to a sign boundary; a few minutes' error in birth time could change it.", "आपका लग्न राशि की सीमा के बहुत पास है, जन्म समय में कुछ मिनट का अंतर भी लग्न बदल सकता है।")}</p> : null}
        <p className="mt-4 text-body-sm text-ink-2">
          {t(
            lang,
            "The Lagna is the sign rising in the east at your birth. It becomes your 1st house, and every other house follows from it, so it shapes how the whole chart is read.",
            "लग्न वह राशि है जो आपके जन्म के क्षण पूर्व दिशा में उदित हो रही थी। यही कुंडली का प्रथम भाव बनती है और बाकी सभी भाव इसके बाद क्रम से आते हैं, इसलिए पूरी कुंडली का फल लग्न से ही देखा जाता है।",
          )}
        </p>
        <OpenInApp lang={lang} />
      </Panel>
    );
  }

  if (kind === "mangal") {
    const m = mangalDosha(chart);
    const fromName = (f: string) => (f === "lagna" ? t(lang, "Lagna", "लग्न") : f === "moon" ? t(lang, "Moon", "चंद्रमा") : t(lang, "Venus", "शुक्र"));
    return (
      <Panel className="flex flex-col gap-4">
        <Takeaway lang={lang} icon={<PlanetOrb id="mars" size={48} />} tone={m.effective ? "var(--rose)" : m.present ? "var(--sun)" : "var(--mint)"}>
          {m.effective ? (
            hi ? (
              <>
                <strong>आपकी कुंडली में मंगल दोष है।</strong> परंपरा में इसे विवाह मिलान के समय देखा जाता है; यह किसी अनिष्ट की भविष्यवाणी नहीं है।
              </>
            ) : (
              <>
                <strong>Mangal dosha is present</strong> in your chart. Tradition treats it as a matching consideration, not a prediction of harm.
              </>
            )
          ) : m.present ? (
            hi ? (
              <>
                <strong>मंगल दोष बनता है, पर शास्त्रीय परिहार से शांत हो जाता है</strong>, इसलिए मिलान में इसे आम तौर पर नहीं गिना जाता।
              </>
            ) : (
              <>
                <strong>Mangal dosha is present but cancelled</strong> by a traditional rule, so it is usually not counted in matching.
              </>
            )
          ) : hi ? (
            <>
              <strong>आप मांगलिक नहीं हैं।</strong> लग्न, चंद्र या शुक्र, किसी से भी मंगल दोषकारक भाव में नहीं है।
            </>
          ) : (
            <>
              <strong>You are not Manglik.</strong> Mars is not in a dosha house from your Lagna, Moon or Venus.
            </>
          )}
        </Takeaway>
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-3 text-title-3">
            <PlanetOrb id="mars" size={40} />
            {t(lang, "Mangal dosha", "मंगल दोष")}
          </p>
          <Tag tone={m.effective ? "rose" : m.present ? "sun" : "mint"}>{m.effective ? t(lang, "Present", "है") : m.present ? t(lang, "Present, with cancellation", "है, पर परिहार लागू") : t(lang, "Not present", "नहीं है")}</Tag>
        </div>
        <ul className="mt-4 flex flex-col gap-2 text-body-sm">
          {m.checks.map((c) => (
            <li key={c.from} className="flex items-center justify-between gap-3 rounded-[14px] bg-fill p-3">
              <span>{hi ? `${fromName(c.from)} से: मंगल ${ordHi(c.house)} भाव में` : `From the ${fromName(c.from)}: Mars in house ${c.house}`}</span>
              <Tag tone={c.present ? "rose" : "mint"}>{c.present ? t(lang, "Counts", "दोष बनता है") : t(lang, "Does not count", "दोष नहीं")}</Tag>
            </li>
          ))}
        </ul>
        {m.cancellations.length ? (
          <p className="mt-3 text-body-sm text-ink-2">
            {t(lang, "Cancellations:", "परिहार:")} {(hi ? m.cancellations.map(mangalCancelHi) : m.cancellations).join(" ")}
          </p>
        ) : null}
        <p className="mt-4 text-caption text-ink-3">
          {t(
            lang,
            "Mars in the 1st, 2nd, 4th, 7th, 8th or 12th from the Lagna, Moon or Venus. Many families also consider both partners together: when both have it, it is traditionally treated as balanced. It is a matching consideration, not a prediction of harm.",
            "लग्न, चंद्रमा या शुक्र से प्रथम, द्वितीय, चतुर्थ, सप्तम, अष्टम या द्वादश भाव में मंगल हो, तो मंगल दोष माना जाता है। कई परिवार वर-वधू दोनों की कुंडली साथ देखते हैं; दोनों मांगलिक हों तो दोष आपस में कट जाता है। यह मिलान की एक कसौटी है, किसी अनिष्ट की भविष्यवाणी नहीं।",
          )}
        </p>
        <OpenInApp lang={lang} />
      </Panel>
    );
  }

  if (kind === "kaal-sarp") {
    const k = kaalSarp(chart);
    return (
      <Panel className="flex flex-col gap-4">
        <Takeaway lang={lang} icon={<PlanetOrb id="rahu" size={48} />} tone={k.present ? "var(--sun)" : "var(--mint)"}>
          {k.present ? (
            hi ? (
              <>
                <strong>काल सर्प योग बनता है:</strong> सातों ग्रह राहु और केतु के एक ही ओर हैं। ध्यान रहे, यह योग प्राचीन शास्त्रों में नहीं, बाद की मान्यता में मिलता है।
              </>
            ) : (
              <>
                <strong>Kaal Sarp is present:</strong> all seven planets fall on one side of Rahu and Ketu. It is a later, popular idea, not found in the classical texts.
              </>
            )
          ) : hi ? (
            <>
              <strong>आपकी कुंडली में काल सर्प योग नहीं है।</strong> ग्रह राहु और केतु के दोनों ओर फैले हैं।
            </>
          ) : (
            <>
              <strong>No Kaal Sarp in your chart.</strong> The planets fall on both sides of Rahu and Ketu.
            </>
          )}
        </Takeaway>
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-title-3">
            <PlanetOrb id="rahu" size={36} />
            <PlanetOrb id="ketu" size={36} />
            {t(lang, "Kaal Sarp", "काल सर्प")}
          </p>
          <Tag tone={k.present ? "sun" : "mint"}>{k.present ? t(lang, "Present", "है") : t(lang, "Not present", "नहीं है")}</Tag>
        </div>
        <p className="mt-3 text-body-sm text-ink-2">
          {k.present
            ? hi
              ? `सातों ग्रह राहु–केतु अक्ष के एक ओर हैं (${k.direction === "rahu-to-ketu" ? "राहु से केतु की ओर" : "केतु से राहु की ओर"})।`
              : `All seven planets lie on one side of the Rahu–Ketu axis (${k.direction === "rahu-to-ketu" ? "from Rahu to Ketu" : "from Ketu to Rahu"}).`
            : t(lang, "The planets are spread on both sides of the Rahu–Ketu axis.", "ग्रह राहु–केतु अक्ष के दोनों ओर फैले हैं।")}
        </p>
        <p className="mt-4 text-caption text-ink-3">
          {t(
            lang,
            "Kaal Sarp is not described in classical texts such as Brihat Parashara Hora Shastra; it is a later, popular idea. Treat claims that it requires costly remedies with caution.",
            "काल सर्प योग का वर्णन बृहत् पाराशर होरा शास्त्र जैसे प्राचीन ग्रंथों में नहीं मिलता; यह बाद में प्रचलित हुई मान्यता है। महँगे उपायों की ज़रूरत बताने वाले दावों से सावधान रहें।",
          )}
        </p>
        <OpenInApp lang={lang} />
      </Panel>
    );
  }

  if (kind === "sade-sati") {
    const phases = saturnPhases(moon.sign, new Date(chart.utc), new Date(new Date(chart.utc).getTime() + 100 * 365.25 * 86400000), "lahiri").filter((p) => p.kind === "sade-sati");
    const now0 = now.getTime();
    const running = phases.find((p) => Date.parse(p.start) <= now0 && now0 < Date.parse(p.end));
    const next = phases.find((p) => Date.parse(p.start) > now0);
    const phaseNow = running?.phases?.find((ph) => Date.parse(ph.start) <= now0 && now0 < Date.parse(ph.end));
    const fmt = (iso: string) => monthOnly(iso, lang);
    const phaseWord = (house: number) => (house === 12 ? t(lang, "rising", "पहला") : house === 1 ? t(lang, "peak", "दूसरा") : t(lang, "setting", "तीसरा"));
    const phaseLong = (house: number) => (house === 12 ? t(lang, "Rising (12th)", "पहला चरण (बारहवीं राशि)") : house === 1 ? t(lang, "Peak (over the Moon)", "दूसरा चरण (चंद्र राशि पर)") : t(lang, "Setting (2nd)", "तीसरा चरण (दूसरी राशि)"));
    return (
      <Panel className="flex flex-col gap-4">
        <Takeaway lang={lang} icon={<PlanetOrb id="saturn" size={48} />} tone={running ? "var(--sun)" : "var(--mint)"}>
          {running ? (
            hi ? (
              <>
                <strong>अभी साढ़ेसाती चल रही है</strong>
                {phaseNow ? ` (${phaseWord(phaseNow.house)} चरण)` : ""}, <strong>{fmt(running.end)}</strong> तक।
              </>
            ) : (
              <>
                <strong>Sade Sati is running now</strong>
                {phaseNow ? ` (${phaseWord(phaseNow.house)} phase)` : ""} until <strong>{fmt(running.end)}</strong>.
              </>
            )
          ) : next ? (
            hi ? (
              <>
                <strong>अभी साढ़ेसाती नहीं चल रही।</strong> अगली साढ़ेसाती <strong>{fmt(next.start)}</strong> से शुरू होगी।
              </>
            ) : (
              <>
                <strong>Sade Sati is not running now.</strong> Your next one begins in <strong>{fmt(next.start)}</strong>.
              </>
            )
          ) : hi ? (
            <>
              <strong>अभी साढ़ेसाती नहीं चल रही</strong>, और दी गई अवधि में आगे भी नहीं आती।
            </>
          ) : (
            <>
              <strong>Sade Sati is not running now</strong>, and no other falls in the period shown.
            </>
          )}
        </Takeaway>
        <p className="flex items-center gap-3 text-title-3">
          <PlanetOrb id="saturn" size={44} />
          {hi ? `${sign.hi} राशि पर साढ़ेसाती` : `Sade Sati for ${sign.sa} Moon`}
        </p>
        <ul className="mt-4 flex flex-col gap-2">
          {phases.map((p) => {
            const on = Date.parse(p.start) <= now0 && now0 < Date.parse(p.end);
            return (
              <li key={p.start} className={cx("rounded-[16px] p-3", on ? "bg-violet/15 ring-1 ring-violet" : "bg-fill")}>
                <div className="flex justify-between gap-3 text-body-sm font-semibold">
                  <span>
                    {fmt(p.start)} – {fmt(p.end)}
                  </span>
                  {on ? <Tag tone="now">{t(lang, "Now", "अभी")}</Tag> : Date.parse(p.end) < now0 ? <span className="text-ink-3">{t(lang, "Past", "बीत चुकी")}</span> : null}
                </div>
                {p.phases ? <p className="mt-1 text-caption text-ink-2">{p.phases.map((ph) => `${phaseLong(ph.house)} ${fmt(ph.start)}`).join(" · ")}</p> : null}
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-caption text-ink-3">
          {t(
            lang,
            "Sade Sati is the roughly 7½ years Saturn spends in the 12th, 1st and 2nd signs from your Moon. Tradition reads it as a period of responsibility and maturing, not only hardship.",
            "शनि जब चंद्र राशि से बारहवीं, पहली और दूसरी राशि में गोचर करता है, तो लगभग साढ़े सात साल का यह समय साढ़ेसाती कहलाता है। परंपरा इसे केवल कठिनाई का नहीं, बल्कि ज़िम्मेदारी और परिपक्वता का समय मानती है।",
          )}
        </p>
        <OpenInApp lang={lang} />
      </Panel>
    );
  }

  // dasha
  const v = vimshottari(moon.longitude, new Date(chart.utc), 365.25, 2);
  const cur = currentDasha(v, now);
  const total = Date.parse(v.mahadashas.at(-1)!.end) - Date.parse(v.mahadashas[0]!.start);
  return (
    <Panel className="flex flex-col gap-4">
      {cur ? (
        <Takeaway lang={lang} icon={<PlanetOrb id={cur.mahadasha.lord} size={48} />}>
          {hi ? (
            <>
              आपकी <strong>{pn(cur.mahadasha.lord)} महादशा</strong> <strong>{monthOnly(cur.mahadasha.end, lang)}</strong> तक चल रही है
              {cur.antardasha ? `, साथ में ${pn(cur.antardasha.lord)} की अंतर्दशा ${formatDate(cur.antardasha.end, lang)} तक` : ""}।
            </>
          ) : (
            <>
              You are in <strong>{pn(cur.mahadasha.lord)} Mahadasha</strong> until <strong>{monthOnly(cur.mahadasha.end, lang)}</strong>
              {cur.antardasha ? `, with ${pn(cur.antardasha.lord)} antardasha until ${formatDate(cur.antardasha.end, lang)}` : ""}.
            </>
          )}
        </Takeaway>
      ) : null}
      <div aria-hidden className="flex h-11 overflow-hidden rounded-[12px]">
        {v.mahadashas.map((m, i) => (
          <div key={m.start} title={`${pn(m.lord)} ${new Date(m.start).getUTCFullYear()}–${new Date(m.end).getUTCFullYear()}`} className={cx("flex min-w-0 items-center justify-center border-e border-bg text-[10px] font-semibold", cur?.mahadasha.start === m.start ? "bg-gradient-to-b from-violet to-rose text-white" : i % 2 ? "bg-card-3 text-ink-2" : "bg-card-2 text-ink-2")} style={{ width: `${(((Date.parse(m.end) - Date.parse(m.start)) / total) * 100).toFixed(3)}%` }}>
            <span className="truncate px-1">{pn(m.lord)}</span>
          </div>
        ))}
      </div>
      <p className="text-title-3">{t(lang, "Vimshottari dasha", "विंशोत्तरी दशा")}</p>
      {cur ? <p className="mt-1 text-body-sm text-ink-2">{t(lang, "Each planet rules a period of your life. The highlighted row is running now.", "जीवन का हर दौर किसी एक ग्रह की दशा है। रंगी हुई पंक्ति अभी चल रही महादशा है।")}</p> : null}
      <ul className="mt-4 flex flex-col gap-1.5">
        {v.mahadashas.map((md) => {
          const on = cur?.mahadasha.start === md.start;
          return (
            <li key={md.start} className={cx("flex items-center justify-between gap-3 rounded-[14px] p-3 text-body-sm transition-colors", on ? "bg-violet/15 font-semibold ring-1 ring-violet" : "bg-fill hover:bg-fill-2")}>
              <span className="flex items-center gap-2.5">
                <PlanetOrb id={md.lord} size={26} />
                {pn(md.lord)}
              </span>
              <span className="text-ink-2 tnum">
                {monthOnly(md.start, lang)} – {monthOnly(md.end, lang)}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-caption text-ink-3">
        {hi ? `दशा ${nak.hi} नक्षत्र के स्वामी ${pn(nak.lord)} से शुरू होती है; जन्म के समय इसकी ${v.balanceYears.toFixed(1)} वर्ष की अवधि शेष थी।` : `Starting from ${nak.sa} nakshatra (lord ${pn(nak.lord)}); ${v.balanceYears.toFixed(1)} years of it remained at birth.`}
      </p>
      <OpenInApp lang={lang} />
    </Panel>
  );
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const SIGN_SLUG = ["mesha", "vrishabha", "mithuna", "karka", "simha", "kanya", "tula", "vrishchika", "dhanu", "makara", "kumbha", "meena"];
const ordinal = (n: number) => `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`;

/** The free Kundli's chart, planet table and running dasha. */
function ChartAndPlanets({ chart, now, lang }: { chart: Chart; now: Date; lang: Lang }) {
  const hi = lang === "hi";
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const cur = currentDasha(vimshottari(moon.longitude, new Date(chart.utc), 365.25, 2), now);
  const pn = (id: Parameters<typeof planetName>[0]) => planetName(id, lang);
  const retro = t(lang, "R", "व");
  return (
    <div className="mt-5 flex flex-col gap-4">
      {cur ? (
        <div className="flex items-center gap-3 rounded-[20px] bg-violet/10 p-4">
          <PlanetOrb id={cur.mahadasha.lord} size={36} />
          <p className="text-body-sm">
            <span className="block text-micro font-semibold tracking-wide text-ink-3 uppercase">{t(lang, "Running now", "अभी चल रही")}</span>
            <span className="block font-semibold">{hi ? `${pn(cur.mahadasha.lord)} महादशा, ${monthOnly(cur.mahadasha.end, lang)} तक` : `${pn(cur.mahadasha.lord)} Mahadasha until ${monthOnly(cur.mahadasha.end, lang)}`}</span>
            {cur.antardasha ? <span className="text-ink-2">{hi ? `${pn(cur.antardasha.lord)} अंतर्दशा, ${formatDate(cur.antardasha.end, lang)} तक` : `${pn(cur.antardasha.lord)} antardasha until ${formatDate(cur.antardasha.end, lang)}`}</span> : null}
          </p>
        </div>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="rounded-[20px] bg-fill p-2.5">
          <p className="px-2 pt-1 pb-2 text-body font-semibold">{t(lang, "Your birth chart", "आपकी जन्म कुंडली")}</p>
          <NorthChart lagnaSign={chart.lagna?.sign ?? null} fallbackSign={moon.sign} placements={chart.planets} locale={lang} mode="simple" className="w-full" title={t(lang, "Your birth chart (D1)", "आपकी जन्म कुंडली (D1)")} />
          {!chart.lagna ? <p className="px-2 pb-1 text-caption text-ink-3">{t(lang, "Without a birth time, houses are counted from the Moon.", "जन्म समय के बिना भाव चंद्रमा से गिने जाते हैं।")}</p> : null}
        </div>
        <div className="overflow-hidden rounded-[20px] bg-fill">
          <p className="px-4 pt-3.5 pb-1 text-body font-semibold">{t(lang, "Where each planet was", "हर ग्रह कहाँ था")}</p>
          <p className="px-4 pb-2 text-caption text-ink-3">{t(lang, "Sign and house at the moment you were born. R means retrograde.", "जन्म के समय हर ग्रह किस राशि और भाव में था। ‘व’ यानी वक्री।")}</p>
          <table className="w-full text-body-sm">
            <caption className="sr-only">{t(lang, "Planet positions", "ग्रहों की स्थिति")}</caption>
            <thead>
              <tr className="text-caption text-ink-3">
                <th className="p-2.5 text-start font-semibold">{t(lang, "Planet", "ग्रह")}</th>
                <th className="p-2.5 text-start font-semibold">{t(lang, "Sign", "राशि")}</th>
                <th className="p-2.5 text-start font-semibold">{t(lang, "House", "भाव")}</th>
              </tr>
            </thead>
            <tbody>
              {chart.planets.map((p) => (
                <tr key={p.id} className="border-t border-line">
                  <td className="p-2.5">
                    <span className="flex items-center gap-2 font-semibold">
                      <PlanetOrb id={p.id} size={20} />
                      {pn(p.id)}
                      {p.retrograde && p.id !== "rahu" && p.id !== "ketu" ? <span className="text-micro text-violet">{retro}</span> : null}
                    </span>
                  </td>
                  <td className="p-2.5">
                    {hi ? SIGNS[p.sign]!.hi : SIGNS[p.sign]!.en} <span className="text-caption text-ink-3 tnum">{dms(p.degreeInSign)}</span>
                  </td>
                  <td className="p-2.5 tnum">{hi ? p.house : ordinal(p.house)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Matching                                                            */
/* ------------------------------------------------------------------ */

export function MatchTool({ lang = "en" }: { lang?: Lang }) {
  const hi = lang === "hi";
  const [a, setA] = useState<BirthValue>(EMPTY);
  const [b, setB] = useState<BirthValue>(EMPTY);
  const [res, setRes] = useState<{ m: ReturnType<typeof matchCharts>; p: ReturnType<typeof porutham>; papa: ReturnType<typeof papasamya> } | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const present = (on: boolean) => (on ? t(lang, "present", "है") : t(lang, "not present", "नहीं"));
  return (
    <div className="mt-8 flex flex-col gap-5">
      <Panel>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!ready(a) || !ready(b)) {
              setError(t(lang, "Please add the date and place of birth for both people.", "कृपया वर और वधू दोनों की जन्म तिथि और स्थान भरें।"));
              return;
            }
            try {
              const ca = toChart(a);
              const cb = toChart(b);
              setRes({ m: matchCharts(ca, cb), p: porutham(moonFacts(ca), moonFacts(cb)), papa: papasamya(ca, cb) });
              setError(null);
              requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
            } catch (err) {
              setError(hi ? "ये कुंडलियाँ नहीं बन सकीं। कृपया विवरण जाँचें।" : err instanceof Error ? err.message : "These charts could not be calculated.");
            }
          }}
          className="flex flex-col gap-6"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <BirthFields title={t(lang, "Bride (girl)", "कन्या (वधू)")} value={a} onChange={setA} lang={lang} />
            <BirthFields title={t(lang, "Groom (boy)", "वर")} value={b} onChange={setB} lang={lang} />
          </div>
          {error ? <p role="alert" className="text-body-sm text-rose">{error}</p> : null}
          <Button type="submit" size="lg">
            {t(lang, "Match Kundlis", "कुंडली मिलाएँ")}
          </Button>
        </form>
      </Panel>
      {res ? (
        <div ref={resultsRef} aria-live="polite" className="rise-in grid scroll-mt-24 gap-5 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <Takeaway
              lang={lang}
              icon={<GlassIcon name="match" size={48} />}
              tone={res.m.total >= 24 ? "var(--mint)" : res.m.total >= 18 ? "var(--sky)" : "var(--rose)"}
              action={
                <span className="text-end">
                  <span className="block text-[2rem] leading-none font-semibold tnum">
                    {res.m.total}
                    <span className="text-body text-ink-3">/36</span>
                  </span>
                  <span className="text-caption text-ink-2">{t(lang, "Guna Milan", "गुण मिलान")}</span>
                </span>
              }
            >
              {hi ? (
                <>
                  36 गुणों की पद्धति से <strong>{res.m.total >= 28 ? "उत्तम मिलान" : res.m.total >= 24 ? "बहुत अच्छा मिलान" : res.m.total >= 18 ? "मध्यम, पर स्वीकार्य मिलान" : "न्यूनतम 18 गुणों से कम"}</strong>
                  {res.m.total >= 18 ? " (18 या अधिक गुण शुभ माने जाते हैं)" : ""}।{" "}
                  {res.m.nadiDosha.present || res.m.bhakootDosha.present ? "नाड़ी या भकूट दोष है, नीचे उसका विवरण और संभावित परिहार देखें।" : "नाड़ी या भकूट दोष नहीं है।"} पोरुथम: 10 में से {res.p.matched}।
                </>
              ) : (
                <>
                  <strong>{res.m.total >= 28 ? "An excellent match" : res.m.total >= 24 ? "A very good match" : res.m.total >= 18 ? "An acceptable match" : "Below the traditional minimum"}</strong> by the 36-guna system
                  {res.m.total >= 18 ? " (18 or more is traditionally accepted)" : " of 18"}.{" "}
                  {res.m.nadiDosha.present || res.m.bhakootDosha.present ? "Check the Nadi and Bhakoot notes below; exceptions may apply." : "No Nadi or Bhakoot dosha."} Porutham: {res.p.matched} of 10.
                </>
              )}
            </Takeaway>
          </div>
          <Panel>
            <div className="flex items-center justify-between gap-4">
              <p className="flex items-center gap-3 text-title-3">
                <GlassIcon name="match" size={40} />
                {t(lang, "Guna Milan (Ashtakoota)", "गुण मिलान (अष्टकूट)")}
              </p>
              <Ring value={res.m.total / 36} size={84} stroke={8} color={res.m.total >= 24 ? "var(--mint)" : res.m.total >= 18 ? "var(--sky)" : "var(--rose)"} label={hi ? `36 में से ${res.m.total}` : `${res.m.total} of 36`}>
                <span className="text-title-3 tnum">{res.m.total}</span>
              </Ring>
            </div>
            <ul className="mt-4 flex flex-col gap-2">
              {res.m.kootas.map((k) => (
                <li key={k.id} className="rounded-[14px] bg-fill p-3">
                  <div className="flex justify-between text-body-sm font-semibold">
                    <span>{hi ? (KOOTA_HI[k.id]?.name ?? k.name) : k.name}</span>
                    <span className="tnum">
                      {k.score} / {k.max}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-card-3">
                    <div className="h-full rounded-full bg-violet transition-[width] duration-700" style={{ width: `${Math.max(4, (k.score / k.max) * 100).toFixed(2)}%` }} />
                  </div>
                  <p className="mt-1 text-body-sm text-ink-2">{hi ? (KOOTA_HI[k.id]?.compares ?? k.compares) : k.compares}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-caption text-ink-3">
              {t(lang, "Nadi dosha", "नाड़ी दोष")}: {present(res.m.nadiDosha.present)} · {t(lang, "Bhakoot dosha", "भकूट दोष")}: {present(res.m.bhakootDosha.present)} · {hi ? mangalMatchNoteHi(res.m.mangal.bride.effective, res.m.mangal.groom.effective) : res.m.mangal.note}
            </p>
          </Panel>
          <Panel>
            <div className="flex items-center justify-between gap-4">
              <p className="flex items-center gap-3 text-title-3">
                <GlassIcon name="nakshatra" size={40} />
                {t(lang, "Porutham (South Indian)", "पोरुथम (दक्षिण भारतीय)")}
              </p>
              <Ring value={res.p.matched / 10} size={84} stroke={8} color={res.p.essentialsOk ? "var(--mint)" : "var(--rose)"} label={hi ? `10 में से ${res.p.matched}` : `${res.p.matched} of 10`}>
                <span className="text-title-3 tnum">{res.p.matched}</span>
              </Ring>
            </div>
            <ul className="mt-4 flex flex-col gap-2">
              {res.p.items.map((it) => (
                <li key={it.id} className="flex items-center justify-between gap-3 rounded-[14px] bg-fill p-3 text-body-sm">
                  <span className="font-semibold">
                    {hi ? (PORUTHAM_HI[it.id] ?? it.name) : it.name}
                    {it.essential ? <span className="ms-1.5 text-micro text-now">{t(lang, "essential", "अनिवार्य")}</span> : null}
                  </span>
                  <Tag tone={it.grade === "good" ? "mint" : it.grade === "average" ? "sun" : "rose"}>{it.grade === "good" ? t(lang, "Good", "अच्छा") : it.grade === "average" ? t(lang, "Average", "औसत") : t(lang, "Poor", "कमज़ोर")}</Tag>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-caption text-ink-3">{hi ? papaNoteHi(res.papa.bride.total, res.papa.groom.total) : res.papa.note}</p>
          </Panel>
          <ProInsights items={matchTeasers(res.m.total, res.p.matched, lang)} lang={lang} className="lg:col-span-2" />
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Numerology and name tools                                            */
/* ------------------------------------------------------------------ */

export function NumerologyTool({ lang = "en" }: { lang?: Lang }) {
  const hi = lang === "hi";
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const r = date ? numerology(date, name) : null;
  const pn = (n: number) => planetName(NUMBER_INFO[n]!.planet, lang);
  const dob = t(lang, "Date of birth", "जन्म तिथि");
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-2">
      <Panel>
        <div className="flex flex-col gap-4">
          <Field label={dob} htmlFor="num-d">
            <DateField id="num-d" value={date} min="1800-01-01" max="2100-12-31" onChange={setDate} label={dob} locale={lang} />
          </Field>
          <Field label={t(lang, "Full name (as you use it)", "पूरा नाम (जैसा आप लिखते हैं)")} htmlFor="num-n" hint={t(lang, "English letters; used for the name number.", "अंग्रेज़ी अक्षरों में लिखें; इससे नामांक निकलता है।")}>
            <Input id="num-n" value={name} onChange={(e) => setName(e.target.value)} placeholder={t(lang, "e.g. Ananya Sharma", "जैसे Ananya Sharma")} />
          </Field>
        </div>
      </Panel>
      <div aria-live="polite">
        {r ? (
          <Panel className="rise-in flex flex-col gap-4">
            <Takeaway lang={lang} icon={<PlanetOrb id={NUMBER_INFO[r.moolank]!.planet} size={48} />}>
              {hi ? (
                <>
                  आपका मूलांक <strong>{r.moolank}</strong> ({pn(r.moolank)}) और भाग्यांक <strong>{r.bhagyank}</strong> ({pn(r.bhagyank)}) है
                  {r.nameNumber ? (
                    <>
                      ; आपका नामांक <strong>{r.nameNumber}</strong> है
                    </>
                  ) : null}
                  ।
                </>
              ) : (
                <>
                  Your Moolank is <strong>{r.moolank}</strong> ({pn(r.moolank)}) and your Bhagyank is <strong>{r.bhagyank}</strong> ({pn(r.bhagyank)})
                  {r.nameNumber ? (
                    <>
                      ; your name number is <strong>{r.nameNumber}</strong>
                    </>
                  ) : null}
                  .
                </>
              )}
            </Takeaway>
            <div className="grid gap-3 sm:grid-cols-3">
              <Stat icon={<PlanetOrb id={NUMBER_INFO[r.moolank]!.planet} size={34} />} label={t(lang, "Moolank", "मूलांक")} value={r.moolank} sub={pn(r.moolank)} />
              <Stat icon={<PlanetOrb id={NUMBER_INFO[r.bhagyank]!.planet} size={34} />} label={t(lang, "Bhagyank", "भाग्यांक")} value={r.bhagyank} sub={pn(r.bhagyank)} />
              <Stat
                icon={r.nameNumber ? <PlanetOrb id={NUMBER_INFO[r.nameNumber]!.planet} size={34} /> : <GlassIcon name="profile" size={34} />}
                label={t(lang, "Name number", "नामांक")}
                value={r.nameNumber ?? "—"}
                sub={r.nameNumber ? `${pn(r.nameNumber)} · ${t(lang, "total", "योग")} ${r.nameCompound}` : t(lang, "Add a name", "नाम जोड़ें")}
              />
            </div>
            <p className="prose-read">
              <span className="font-semibold text-ink">
                {t(lang, "Moolank", "मूलांक")} {r.moolank}:{" "}
              </span>
              {hi ? NUMBER_INFO[r.moolank]!.traits.hi : NUMBER_INFO[r.moolank]!.traits.en}
            </p>
            <p className="prose-read">
              <span className="font-semibold text-ink">
                {t(lang, "Bhagyank", "भाग्यांक")} {r.bhagyank}:{" "}
              </span>
              {hi
                ? `${NUMBER_INFO[r.bhagyank]!.traits.hi} शुभ दिन: ${NUMBER_HI[r.bhagyank]!.days}। शुभ रंग: ${NUMBER_HI[r.bhagyank]!.colours}।`
                : `${NUMBER_INFO[r.bhagyank]!.traits.en} Favourable days: ${NUMBER_INFO[r.bhagyank]!.days}. Colours: ${NUMBER_INFO[r.bhagyank]!.colours}.`}
            </p>
            {r.compatible !== null ? (
              <p className="mt-3 text-body-sm">
                <Tag tone={r.compatible ? "mint" : "sun"}>{r.compatible ? t(lang, "Name number is in harmony", "नामांक अनुकूल है") : t(lang, "Name number differs", "नामांक मित्र अंक नहीं है")}</Tag>
              </p>
            ) : null}
            <p className="mt-4 text-caption text-ink-3">
              {t(lang, "Chaldean letter values; numbers mapped to grahas as taught in Indian numerology. A traditional system, not a science.", "नामांक कैल्डियन पद्धति से निकाला गया है, और अंक-ग्रह संबंध भारतीय अंक ज्योतिष के अनुसार हैं। यह एक पारंपरिक पद्धति है, विज्ञान नहीं।")}
            </p>
          </Panel>
        ) : null}
        {r ? <NumerologyPro date={date} moolank={r.moolank} lang={lang} /> : null}
        {r ? null : <Orbit icon="insight" title={t(lang, "Your numbers appear here", "आपके अंक यहाँ दिखेंगे")} body={t(lang, "Enter your date of birth; add your name for the name number.", "अपनी जन्म तिथि डालें; नामांक के लिए नाम भी जोड़ें।")} />}
      </div>
    </div>
  );
}

function NumerologyPro({ date, moolank, lang }: { date: string; moolank: number; lang: Lang }) {
  const now = useMemo(() => new Date(), []);
  return <ProInsights items={numerologyTeasers(date, moolank, now, lang)} lang={lang} className="mt-5" />;
}

export function RashiByNameTool({ lang = "en" }: { lang?: Lang }) {
  const hi = lang === "hi";
  const [name, setName] = useState("");
  const hits = rashiFromName(name);
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-2">
      <Panel>
        <Field label={t(lang, "Name (English or Hindi)", "नाम (हिंदी या अंग्रेज़ी)")} htmlFor="rn" hint={t(lang, "Only the first syllable is used, as in traditional naming.", "नामकरण की परंपरा की तरह केवल पहला अक्षर देखा जाता है।")}>
          <Input id="rn" value={name} onChange={(e) => setName(e.target.value)} placeholder={t(lang, "e.g. Rohit or रोहित", "जैसे रोहित या Rohit")} />
        </Field>
      </Panel>
      <div aria-live="polite">
        {hits.length ? (
          <Panel>
            <ul className="flex flex-col gap-3">
              {hits.map((h) => {
                const s = SIGNS[h.rashi]!;
                return (
                  <li key={`${h.nakshatra}-${h.pada}`} className="rise-in flex items-center gap-4 rounded-[18px] bg-fill p-4">
                    <ZodiacIcon sign={h.rashi} size={56} />
                    <div>
                      <p className="text-title-3">{hi ? `${s.hi} (${s.sa})` : `${s.sa} (${s.en}) · ${s.hi}`}</p>
                      <p className="mt-1 text-body-sm text-ink-2">
                        {hi
                          ? `अक्षर “${h.syllable}” · ${nakName(h.nakshatra, lang)} नक्षत्र, ${h.pada} चरण · स्वामी ${planetName(s.lord, lang)}`
                          : `Syllable “${h.syllable}” · ${nakName(h.nakshatra, lang)} nakshatra, pada ${h.pada} · lord ${planetName(s.lord, lang)}`}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-caption text-ink-3">
              {t(lang, "A name-based rashi is used for daily rashifal when the birth details are unknown. Your real Moon sign comes from your birth chart.", "जन्म विवरण न पता हो तो दैनिक राशिफल नाम राशि से देखा जाता है। आपकी असली राशि वही है जो जन्म कुंडली में चंद्रमा की राशि है।")}
            </p>
          </Panel>
        ) : null}
        {hits.length ? (
          <ProInsights items={nameTeasers(lang)} lang={lang} className="mt-5" />
        ) : (
          <Orbit
            icon="profile"
            title={name ? t(lang, "No syllable match yet", "इस अक्षर से कोई नक्षत्र नहीं मिला") : t(lang, "Type a name", "कोई नाम लिखें")}
            body={name ? t(lang, "Try the Hindi spelling, for example राधा.", "नाम हिंदी में लिखकर देखें, जैसे राधा।") : t(lang, "Its first syllable points to a nakshatra and a rashi.", "नाम का पहला अक्षर बताएगा कि वह किस नक्षत्र और राशि का है।")}
          />
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Muhurat finder                                                       */
/* ------------------------------------------------------------------ */

const ACTIVITY_ICON: Record<MuhurtaActivity, typeof Heart> = { marriage: Heart, "griha-pravesh": Home, vehicle: Car, property: Building2, business: Briefcase, travel: Plane, naming: Baby, mundan: Scissors, education: GraduationCap, general: Sparkles };
const WEEK_LETTERS = { en: ["S", "M", "T", "W", "T", "F", "S"], hi: ["र", "सो", "मं", "बु", "गु", "शु", "श"] };

/** The next 90 days at a glance: excellent and good days lit up, tap to jump to the day. */
function MuhuratOverview({ days, lang }: { days: MuhurtaDay[]; lang: Lang }) {
  const grade = new Map(days.map((d) => [d.date, d.grade]));
  const first = days[0]!.date.slice(0, 7);
  const months = Array.from({ length: 4 }, (_, i) => {
    const d = new Date(`${first}-01T00:00:00Z`);
    d.setUTCMonth(d.getUTCMonth() + i);
    return d.toISOString().slice(0, 7);
  }).filter((m) => days.some((d) => d.date.startsWith(m)));
  const exc = t(lang, "Excellent", "उत्तम");
  const good = t(lang, "Good", "शुभ");
  return (
    <div className="surface rounded-[26px] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-body font-semibold">{t(lang, "The next 90 days at a glance", "अगले 90 दिन एक नज़र में")}</p>
        <p className="flex gap-3 text-caption text-ink-2">
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-[4px] bg-mint" aria-hidden /> {exc}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-[4px] bg-mint/35" aria-hidden /> {good}
          </span>
        </p>
      </div>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {months.map((m) => {
          const d0 = new Date(`${m}-01T00:00:00Z`);
          const n = new Date(Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth() + 1, 0)).getUTCDate();
          return (
            <div key={m}>
              <p className="mb-2 text-caption font-semibold text-ink-2">{new Intl.DateTimeFormat(intl(lang), { month: "long", year: "numeric", timeZone: "UTC" }).format(d0)}</p>
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-ink-3">
                {WEEK_LETTERS[lang].map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
                {Array.from({ length: d0.getUTCDay() }, (_, i) => (
                  <span key={`b${i}`} />
                ))}
                {Array.from({ length: n }, (_, i) => {
                  const iso = `${m}-${String(i + 1).padStart(2, "0")}`;
                  const g = grade.get(iso);
                  return g ? (
                    <a key={iso} href={`#md-${iso}`} title={`${g === "excellent" ? exc : good}: ${iso}`} className={cx("grid h-7 place-items-center rounded-[7px] text-[11px] font-semibold tnum", g === "excellent" ? "bg-mint text-white" : "bg-mint/30 text-ink")}>
                      {i + 1}
                    </a>
                  ) : (
                    <span key={iso} className="grid h-7 place-items-center rounded-[7px] bg-fill text-[11px] tnum">
                      {i + 1}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MuhuratTool({ lang = "en" }: { lang?: Lang }) {
  const hi = lang === "hi";
  const [activity, setActivity] = useState<MuhurtaActivity>("marriage");
  const [citySlug, setCitySlug] = useState(DEFAULT_CITY.slug);
  const [result, setResult] = useState<{ days: MuhurtaDay[]; activity: MuhurtaActivity; city: (typeof CITIES)[number] } | null>(null);
  const [onlyBest, setOnlyBest] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const city = CITIES.find((c) => c.slug === citySlug) ?? DEFAULT_CITY;
  const run = () => {
    const today = new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
    const days = findMuhurtas(activity, today, 90, city.lat, city.lon, city.tz).filter((d) => d.grade === "excellent" || d.grade === "good");
    setResult({ days, activity, city });
    setOnlyBest(false);
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const shown = result ? (onlyBest ? result.days.filter((d) => d.grade === "excellent") : result.days) : [];
  const byMonth = new Map<string, MuhurtaDay[]>();
  for (const d of shown) {
    const key = d.date.slice(0, 7);
    byMonth.set(key, [...(byMonth.get(key) ?? []), d]);
  }
  const best = result?.days.filter((d) => d.grade === "excellent").length ?? 0;
  const tz = result?.city.tz ?? city.tz;
  const actName = (a: MuhurtaActivity) => (hi ? MUHURTA_ACTIVITIES[a].hi : MUHURTA_ACTIVITIES[a].en.toLowerCase());
  const cityName = result ? (hi ? result.city.hi : result.city.name) : "";
  return (
    <div className="mt-8 flex flex-col gap-5">
      <Panel className="flex flex-col gap-5">
        <div>
          <p className="text-body font-semibold">{t(lang, "1. What are you planning?", "1. कौन-सा शुभ कार्य करना है?")}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5" role="group" aria-label={t(lang, "Activity", "कार्य")}>
            {(Object.keys(MUHURTA_ACTIVITIES) as MuhurtaActivity[]).map((a) => {
              const Icon = ACTIVITY_ICON[a];
              const on = a === activity;
              return (
                <button key={a} type="button" aria-pressed={on} onClick={() => setActivity(a)} className={cx("flex flex-col items-start gap-2 rounded-[18px] p-3 text-start transition-colors", on ? "bg-violet/15 ring-1 ring-violet" : "bg-fill hover:bg-fill-2")}>
                  <span className={cx("grid size-9 place-items-center rounded-[12px]", on ? "bg-violet text-white" : "bg-card-2 text-ink-2")}>
                    <Icon className="size-[18px]" aria-hidden />
                  </span>
                  <span className="text-body-sm leading-tight font-semibold">{hi ? MUHURTA_ACTIVITIES[a].hi : MUHURTA_ACTIVITIES[a].en}</span>
                  {hi ? null : <span className="text-caption text-ink-3">{MUHURTA_ACTIVITIES[a].hi}</span>}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-2">
            <span className="ps-1 text-body-sm font-semibold text-ink-2">{t(lang, "2. Your city", "2. आपका शहर")}</span>
            <CityPicker current={citySlug} onSelect={setCitySlug} variant="field" lang={lang} />
          </div>
          <Button onClick={run}>{t(lang, "Find good dates", "शुभ मुहूर्त देखें")}</Button>
        </div>
        <p className="text-caption text-ink-3">
          {t(
            lang,
            "We check the next 90 days against the classical rules for this activity and list only clean windows, away from Rahu Kaal, Yamaganda, Gulika and Varjyam.",
            "अगले 90 दिनों को इस कार्य के शास्त्रीय नियमों पर परखकर केवल वही समय बताए जाते हैं जो राहु काल, यमगंड, गुलिक काल और वर्ज्यम से मुक्त हों।",
          )}
        </p>
      </Panel>
      {result ? (
        <div ref={resultsRef} aria-live="polite" className="rise-in flex scroll-mt-24 flex-col gap-5">
          <Takeaway lang={lang} icon={<GlassIcon name="insight" size={48} />} tone={result.days.length ? "var(--mint)" : "var(--sun)"}>
            {result.days.length ? (
              hi ? (
                <>
                  अगले 90 दिनों में {cityName} में {actName(result.activity)} के लिए <strong>{result.days.length} शुभ दिन</strong>
                  {best ? (
                    <>
                      , जिनमें <strong>{best} उत्तम</strong> हैं
                    </>
                  ) : null}
                  ।
                </>
              ) : (
                <>
                  <strong>
                    {result.days.length} good day{result.days.length === 1 ? "" : "s"}
                  </strong>{" "}
                  for {actName(result.activity)} in {cityName} in the next 90 days
                  {best ? (
                    <>
                      , <strong>{best} rated excellent</strong>
                    </>
                  ) : null}
                  .
                </>
              )
            ) : hi ? (
              <>
                <strong>अगले 90 दिनों में {actName(result.activity)} का कोई अच्छा मुहूर्त नहीं है।</strong> जैसे, चातुर्मास और खरमास में विवाह नहीं किए जाते।
              </>
            ) : (
              <>
                <strong>No strong days in the next 90 days</strong> for {actName(result.activity)}. Weddings, for example, pause during Chaturmas and Kharmas.
              </>
            )}
          </Takeaway>
          {best && best < result.days.length ? (
            <div role="radiogroup" aria-label={t(lang, "Which days to show", "कौन-से दिन दिखाएँ")} className="grid w-fit grid-cols-2 gap-1 rounded-full bg-fill-2 p-1 text-body-sm font-semibold">
              {(
                [
                  [false, t(lang, "All good days", "सभी शुभ दिन")],
                  [true, t(lang, "Excellent only", "केवल उत्तम")],
                ] as const
              ).map(([v, l]) => (
                <button key={String(v)} type="button" role="radio" aria-checked={onlyBest === v} onClick={() => setOnlyBest(v)} className={cx("h-9 rounded-full px-4 transition-colors", onlyBest === v ? "bg-card text-ink shadow-[0_2px_8px_-3px_rgb(0_0_0/0.3)]" : "text-ink-2")}>
                  {l}
                </button>
              ))}
            </div>
          ) : null}
          {result.days.length ? <MuhuratOverview days={result.days} lang={lang} /> : null}
          {[...byMonth.entries()].map(([month, list]) => {
            const monthLabel = new Intl.DateTimeFormat(intl(lang), { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${month}-01T00:00:00Z`));
            return (
              <section key={month} aria-label={monthLabel}>
                <h3 className="mb-3 text-title-3">{monthLabel}</h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {list.map((d) => {
                    const day = new Date(`${d.date}T00:00:00Z`);
                    const windows = [...d.windows].sort((x, y) => x.start.localeCompare(y.start));
                    return (
                      <article key={d.date} id={`md-${d.date}`} className="surface flex scroll-mt-28 gap-4 rounded-[24px] p-4 sm:p-5">
                        <div className="flex w-16 shrink-0 flex-col items-center rounded-[18px] bg-fill py-2.5 text-center">
                          <span className="text-micro font-semibold text-ink-3 uppercase">{new Intl.DateTimeFormat(intl(lang), { weekday: "short", timeZone: "UTC" }).format(day)}</span>
                          <span className="text-[1.6rem] leading-tight font-semibold tnum">{day.getUTCDate()}</span>
                          <span className="text-caption text-ink-2">{new Intl.DateTimeFormat(intl(lang), { month: "short", timeZone: "UTC" }).format(day)}</span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <Tag tone={d.grade === "excellent" ? "mint" : "sky"}>{d.grade === "excellent" ? t(lang, "Excellent", "उत्तम") : t(lang, "Good", "शुभ")}</Tag>
                            <span className="text-caption text-ink-3">{hi ? `${tithiWordsHi(d.tithi)} · ${nakshatraHiByName(d.nakshatra)}` : `${d.tithi} · ${d.nakshatra}`}</span>
                          </div>
                          {windows.length ? (
                            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={t(lang, "Good times", "शुभ समय")}>
                              {windows.map((w) => (
                                <li key={w.start} className="rounded-full bg-mint/12 px-3 py-1 text-body-sm font-semibold tnum">
                                  {formatTime(w.start, lang, tz)} – {formatTime(w.end, lang, tz)}
                                  {w.abhijit ? <span className="ms-1.5 text-caption font-medium text-ink-2">{t(lang, "Abhijit", "अभिजित")}</span> : null}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          {d.good.length ? (
                            <ul className="mt-3 flex flex-col gap-1 text-body-sm text-ink-2" aria-label={t(lang, "Why this day", "यह दिन शुभ क्यों")}>
                              {d.good.slice(0, 3).map((g) => (
                                <li key={g} className="flex gap-2">
                                  <span className="text-mint" aria-hidden>
                                    ✓
                                  </span>
                                  {hi ? muhuratReasonHi(g) : g}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
          <ProInsights items={muhuratTeasers(cityName, lang)} lang={lang} />
        </div>
      ) : null}
    </div>
  );
}
