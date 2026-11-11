"use client";

import { NAKSHATRAS } from "@naksha/engine";
import { NAMAKSHAR, namaksharFor, namesFor } from "@naksha/core/names";
import { useMemo, useState } from "react";
import { PageHeader, PageSkeleton } from "@/components/shell/page-states";
import { Aurora, cx, Segmented, Select } from "@/components/ui/primitives";
import { useChart } from "@/lib/chart-hooks";
import { nakshatraName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { useActiveProfile, useAppState } from "@/lib/store";

export default function NamesPage() {
  const { locale } = useT();
  const hi = locale === "hi";
  const ready = useAppState((s) => s.ready);
  const settings = useAppState((s) => s.settings);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  const moon = chart?.planets.find((p) => p.id === "moon");
  const [nak, setNak] = useState<number | null>(null);
  const [pada, setPada] = useState<number | null>(null);
  const [gender, setGender] = useState<"all" | "m" | "f">("all");
  const [onlyPada, setOnlyPada] = useState(true);
  const n = nak ?? moon?.nakshatra ?? 0;
  const pd = pada ?? moon?.pada ?? 1;
  const syl = namaksharFor(n, pd);
  const list = useMemo(() => namesFor(n, onlyPada ? pd : undefined, gender === "all" ? undefined : gender), [n, pd, onlyPada, gender]);

  if (!ready) return <PageSkeleton />;
  return (
    <div className="relative">
      <Aurora tone="ocean" />
      <div className="relative mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <PageHeader title={hi ? "नामाक्षर" : "Baby names"} subtitle={hi ? "जन्म नक्षत्र के चरण से शुभ प्रथम अक्षर, और उससे शुरू होने वाले नाम।" : "The lucky first syllable from the birth nakshatra pada, and names that start with it."} />
        <div className="mt-6 grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <section className="surface flex flex-col items-center gap-2 rounded-[32px] p-6 text-center">
            <p className="text-caption font-semibold text-ink-3">{hi ? "शुभ प्रथम अक्षर" : "Lucky first syllable"}</p>
            <p className="text-[72px] leading-[84px] font-semibold text-violet">{syl.hi}</p>
            <p className="text-title-3">{syl.en}</p>
            <p className="text-body-sm text-ink-2">
              {nakshatraName(n, locale)} · {hi ? `चरण ${pd}` : `pada ${pd}`}
            </p>
            <label className="mt-4 w-full text-start text-caption font-semibold text-ink-3">
              {hi ? "जन्म नक्षत्र" : "Birth nakshatra"}
              <Select value={n} onChange={(e) => setNak(Number(e.target.value))} className="mt-1">
                {NAKSHATRAS.map((x, i) => (
                  <option key={x.sa} value={i}>
                    {nakshatraName(i, locale)}
                  </option>
                ))}
              </Select>
            </label>
            <div className="mt-2 grid w-full grid-cols-4 gap-2">
              {NAMAKSHAR[n]!.map(([h, e], i) => (
                <button key={h} onClick={() => setPada(i + 1)} className={cx("flex flex-col items-center rounded-[16px] py-2.5", pd === i + 1 ? "bg-violet/20 ring-1 ring-violet" : "bg-fill-2")}>
                  <span className="text-title-3">{h}</span>
                  <span className="text-micro text-ink-3">
                    {e} · {i + 1}
                  </span>
                </button>
              ))}
            </div>
            {moon ? (
              <button
                onClick={() => {
                  setNak(null);
                  setPada(null);
                }}
                className="mt-2 h-8 rounded-full bg-fill-2 px-3 text-caption font-semibold"
              >
                {hi ? `${profile?.name.split(" ")[0]} का चंद्र` : `Use ${profile?.name.split(" ")[0]}'s Moon`}
              </button>
            ) : null}
          </section>
          <section className="surface rounded-[32px] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Segmented
                size="sm"
                label={hi ? "लिंग" : "Gender"}
                value={gender}
                onChange={setGender}
                options={[
                  { value: "all", label: hi ? "सभी" : "All" },
                  { value: "f", label: hi ? "लड़की" : "Girl" },
                  { value: "m", label: hi ? "लड़का" : "Boy" },
                ]}
              />
              <button onClick={() => setOnlyPada((v) => !v)} className="h-8 rounded-full bg-fill-2 px-3 text-caption font-semibold">
                {onlyPada ? (hi ? "चारों चरण" : "All 4 padas") : hi ? "केवल यह चरण" : "This pada only"}
              </button>
            </div>
            <ul className="mt-3 divide-y divide-line">
              {list.length ? (
                list.map((x) => (
                  <li key={x.hi} className="flex items-center gap-3 py-2.5">
                    <span className="size-2 shrink-0 rounded-full" style={{ background: x.gender === "f" ? "var(--rose)" : "var(--sky)" }} aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block text-body font-semibold">
                        {hi ? x.hi : x.en} <span className="text-body-sm font-normal text-ink-3">{hi ? x.en : x.hi}</span>
                      </span>
                      <span className="block text-caption text-ink-2">{x.meaning}</span>
                    </span>
                    <span className="text-micro text-ink-3">{x.syllable}</span>
                  </li>
                ))
              ) : (
                <li className="py-4 text-body-sm text-ink-2">{hi ? "हमारी सूची में इस अक्षर से कोई नाम नहीं। चारों चरण देखें।" : "No names in our list start with this syllable yet. Try all four padas."}</li>
              )}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
