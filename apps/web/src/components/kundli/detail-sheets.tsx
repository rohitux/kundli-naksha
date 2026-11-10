"use client";

import { type Chart, HOUSES, NAKSHATRAS, type PlanetId, SPECIAL_ASPECTS } from "@naksha/engine";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { dms, nakshatraName, ordinal, planetName, signName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { DIGNITY_LABEL, DIGNITY_SIMPLE, GLOSSARY, HOUSE_KB, pick, PLANET_KB, SIGN_KB } from "@/lib/kb";
import { useAppState } from "@/lib/store";
import { PlanetOrb } from "../charts/charts";
import { Button, GlassIcon, Tag, ZodiacIcon } from "../ui/primitives";
import { Sheet } from "../ui/sheet";

function AskButton({ question }: { question: string }) {
  const { t } = useT();
  const router = useRouter();
  return (
    <Button className="w-full" size="lg" onClick={() => router.push(`/ask?q=${encodeURIComponent(question)}`)}>
      <GlassIcon name="ask" size={26} />
      {t("common.ask")}
    </Button>
  );
}

function Facts({ rows }: { rows: Array<[string, ReactNode]> }) {
  return (
    <dl className="mt-5 grid grid-cols-2 gap-2">
      {rows.map(([k, v]) => (
        <div key={k} className="rounded-[18px] bg-card-2 px-3.5 py-3">
          <dt className="text-caption font-semibold text-ink-3">{k}</dt>
          <dd className="mt-0.5 text-body-sm font-semibold tnum">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PlanetSheet({ chart, id, onClose }: { chart: Chart; id: PlanetId; onClose: () => void }) {
  const { t, locale } = useT();
  const mode = useAppState((s) => s.settings.mode);
  const p = chart.planets.find((x) => x.id === id)!;
  const nak = NAKSHATRAS[p.nakshatra]!;
  const kb = PLANET_KB[id];
  const ruled = chart.houses.filter((h) => h.lord === id).map((h) => h.number);
  const aspectHouses = id === "rahu" || id === "ketu" ? [] : [7, ...(SPECIAL_ASPECTS[id] ?? [])].map((n) => ((p.house + n - 2) % 12) + 1).sort((a, b) => a - b);
  const houseWord = chart.reference === "moon" ? (locale === "hi" ? "चंद्र से भाव" : "house from the Moon") : t("common.house").toLowerCase();
  const simpleLine =
    locale === "hi"
      ? `${planetName(id, locale)} ${signName(p.sign, locale)} राशि में, आपके ${p.house}वें भाव (${pick(HOUSE_KB[p.house - 1]!.name, locale)}) में है${p.dignity ? `, ${pick(DIGNITY_SIMPLE[p.dignity]!, locale)}` : ""}।`
      : `${planetName(id, locale)} is in ${signName(p.sign, locale)}, your ${ordinal(p.house, locale)} ${houseWord} (${pick(HOUSE_KB[p.house - 1]!.name, locale).toLowerCase()})${p.dignity ? `, ${pick(DIGNITY_SIMPLE[p.dignity]!, locale)}` : ""}.`;

  return (
    <Sheet
      open
      onOpenChange={(o) => !o && onClose()}
      art={<PlanetOrb id={id} size={64} glow />}
      title={planetName(id, locale, "advanced")}
      description={pick(kb.signifies, locale)}
      footer={<AskButton question={locale === "hi" ? `मेरी कुंडली में ${planetName(id, locale)} का क्या अर्थ है?` : `What does ${planetName(id, locale)} mean in my birth chart?`} />}
    >
      <p className="text-body-lg font-medium">{simpleLine}</p>
      <p className="mt-3 text-body text-ink-2">{pick(mode === "advanced" ? kb.advanced : kb.simple, locale)}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.dignity ? <Tag tone={p.dignity === "exalted" || p.dignity === "own" || p.dignity === "moolatrikona" ? "mint" : p.dignity === "debilitated" ? "rose" : "neutral"}>{pick(DIGNITY_LABEL[p.dignity]!, locale)}</Tag> : null}
        {p.retrograde && id !== "rahu" && id !== "ketu" ? <Tag tone="now">{t("common.retrograde")}</Tag> : null}
        {p.combust ? <Tag tone="sun">{t("common.combust")}</Tag> : null}
      </div>
      <Facts
        rows={[
          [t("common.sign"), signName(p.sign, locale, "advanced")],
          [t("common.degree"), dms(p.degreeInSign)],
          [t("common.nakshatra"), `${nakshatraName(p.nakshatra, locale)} ${p.pada}`],
          [locale === "hi" ? "नक्षत्र स्वामी" : "Nakshatra lord", planetName(nak.lord, locale)],
          [t("common.house"), `${p.house}${chart.reference === "moon" ? ` (${t("kundli.houseFromMoon")})` : ""}`],
          ...(ruled.length ? ([[locale === "hi" ? "स्वामित्व" : "Rules houses", ruled.join(", ")]] as Array<[string, string]>) : []),
          ...(mode === "advanced" && aspectHouses.length ? ([[locale === "hi" ? "दृष्टि" : "Aspects", aspectHouses.join(", ")]] as Array<[string, string]>) : []),
          ...(mode === "advanced" ? ([[locale === "hi" ? "दैनिक गति" : "Daily motion", `${p.speed.toFixed(3)}°`]] as Array<[string, string]>) : []),
        ]}
      />
      <p className="mt-5 text-caption text-ink-3">{t("common.traditionalNote")}</p>
    </Sheet>
  );
}

export function HouseSheet({ chart, house, onClose }: { chart: Chart; house: number; onClose: () => void }) {
  const { t, locale } = useT();
  const mode = useAppState((s) => s.settings.mode);
  const h = chart.houses[house - 1]!;
  const info = HOUSES[house - 1]!;
  const lord = chart.planets.find((p) => p.id === h.lord)!;
  return (
    <Sheet
      open
      onOpenChange={(o) => !o && onClose()}
      art={<ZodiacIcon sign={h.sign} size={60} />}
      title={locale === "hi" ? `${house}वाँ भाव` : `${ordinal(house, locale)} house`}
      description={`${pick(HOUSE_KB[house - 1]!.name, locale)}, ${info.sa}`}
      footer={<AskButton question={locale === "hi" ? `मेरा ${house}वाँ भाव क्या दर्शाता है?` : `What does my ${ordinal(house, locale)} house indicate?`} />}
    >
      <p className="text-body-lg font-medium">{pick(HOUSE_KB[house - 1]!.simple, locale)}</p>
      {mode === "advanced" ? <p className="mt-2 text-body-sm text-ink-2">{info.themes.join(", ")}</p> : null}
      <Facts
        rows={[
          [t("common.sign"), signName(h.sign, locale, mode)],
          [t("common.lord"), planetName(h.lord, locale, mode)],
          [locale === "hi" ? "स्वामी की स्थिति" : "Lord sits in", locale === "hi" ? `भाव ${lord.house}` : `House ${lord.house}, ${signName(lord.sign, locale)}`],
          [t("kundli.occupants"), h.occupants.length ? h.occupants.map((o) => planetName(o, locale)).join(", ") : t("kundli.empty")],
        ]}
      />
      {h.occupants.length ? (
        <div className="mt-4 flex gap-2">
          {h.occupants.map((o) => (
            <PlanetOrb key={o} id={o} size={40} />
          ))}
        </div>
      ) : null}
      <p className="mt-4 text-body-sm text-ink-2">{pick(SIGN_KB[h.sign]!, locale)}</p>
      {chart.reference === "moon" ? <p className="mt-3 text-caption text-now">{t("kundli.noLagna")}</p> : null}
    </Sheet>
  );
}

export function NakshatraSheet({ index, onClose, who }: { index: number; onClose: () => void; who?: string }) {
  const { t, locale } = useT();
  const n = NAKSHATRAS[index]!;
  const start = index * (40 / 3);
  const startSign = Math.floor(start / 30);
  const endSign = Math.floor((start + 40 / 3 - 0.0001) / 30);
  return (
    <Sheet
      open
      onOpenChange={(o) => !o && onClose()}
      art={<GlassIcon name="nakshatra" size={60} />}
      title={nakshatraName(index, locale)}
      description={who}
      footer={<AskButton question={locale === "hi" ? `मेरा नक्षत्र ${nakshatraName(index, locale)} क्या दर्शाता है?` : `What is my Nakshatra ${n.sa} and what does it mean?`} />}
    >
      <p className="text-body text-ink-2">{pick(GLOSSARY.nakshatra!.meaning, locale)}</p>
      <Facts
        rows={[
          [locale === "hi" ? "विस्तार" : "Span", `${signName(startSign, locale)} ${dms(start % 30)} – ${signName(endSign, locale)} ${dms((start + 40 / 3) % 30 || 30)}`],
          [locale === "hi" ? "स्वामी" : "Lord", planetName(n.lord, locale)],
          [locale === "hi" ? "देवता" : "Deity", n.deity],
          [locale === "hi" ? "प्रतीक" : "Symbol", n.symbol],
          [locale === "hi" ? "गण" : "Gana", n.gana.charAt(0).toUpperCase() + n.gana.slice(1)],
          [locale === "hi" ? "नाड़ी" : "Nadi", n.nadi.charAt(0).toUpperCase() + n.nadi.slice(1)],
        ]}
      />
      <p className="mt-4 text-caption text-ink-3">{t("common.traditionalNote")}</p>
    </Sheet>
  );
}

export function TermSheet({ termKey, onClose }: { termKey: keyof typeof GLOSSARY; onClose: () => void }) {
  const { locale } = useT();
  const g = GLOSSARY[termKey]!;
  return (
    <Sheet open onOpenChange={(o) => !o && onClose()} art={<GlassIcon name="learn" size={56} />} title={pick(g.term, locale)}>
      <p className="text-body-lg">{pick(g.meaning, locale)}</p>
    </Sheet>
  );
}
