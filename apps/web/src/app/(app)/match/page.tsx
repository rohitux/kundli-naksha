"use client";

import { type Chart, type KootaResult, matchCharts, type MatchResult, moonFacts, NAKSHATRAS, papasamya, porutham } from "@naksha/engine";
import { ArrowLeftRight, Check, ChevronDown, Plus, Printer, UserRound } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { BirthForm } from "@/components/birth-form";
import { GunaGauge, PlanetOrb } from "@/components/charts/charts";
import { Avatar } from "@/components/shell/app-shell";
import { PageHeader, PageSkeleton } from "@/components/shell/page-states";
import { Aurora, Button, cx, Disclosure, GlassIcon, type GlassIconName, Switch, Tag } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/sheet";
import { getChart } from "@/lib/chart-hooks";
import { formatBirthDate, nakshatraName, planetName, signName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { store, useAppState } from "@/lib/store";
import type { Profile } from "@/lib/types";

type Role = "bride" | "groom";

const KOOTA_ICON: Record<KootaResult["id"], GlassIconName> = {
  varna: "profile",
  vashya: "match",
  tara: "nakshatra",
  yoni: "insight",
  "graha-maitri": "transit",
  gana: "yoga",
  bhakoot: "kundli",
  nadi: "dasha",
};

function tone(score: number, max: number) {
  const r = score / max;
  return r >= 0.75 ? "var(--mint)" : r >= 0.4 ? "var(--sun)" : "var(--rose)";
}

export default function MatchPage() {
  const { t, locale } = useT();
  const ready = useAppState((s) => s.ready);
  const profiles = useAppState((s) => s.profiles);
  const settings = useAppState((s) => s.settings);
  const [brideId, setBrideId] = useState<string | null>(null);
  const [groomId, setGroomId] = useState<string | null>(null);
  const [picking, setPicking] = useState<null | Role>(null);
  const [adding, setAdding] = useState<null | Role>(null);
  const [showBirth, setShowBirth] = useState(false);
  const [swaps, setSwaps] = useState(0);
  const router = useRouter();

  // Sensible defaults from the optional gender hint
  const defaults = useMemo(() => {
    const f = profiles.find((p) => p.gender === "female");
    const m = profiles.find((p) => p.gender === "male");
    const b = f ?? profiles[0];
    const g = m && m.id !== b?.id ? m : profiles.find((p) => p.id !== b?.id);
    return { bride: b?.id ?? null, groom: g?.id ?? null };
  }, [profiles]);
  const bId = brideId ?? defaults.bride;
  const gId = groomId ?? defaults.groom;
  const bride = profiles.find((p) => p.id === bId) ?? null;
  const groom = profiles.find((p) => p.id === gId) ?? null;

  const result = useMemo(() => {
    if (!bride || !groom || bride.id === groom.id) return null;
    try {
      const bc = getChart(bride, settings);
      const gc = getChart(groom, settings);
      return { bc, gc, m: matchCharts(bc, gc) };
    } catch {
      return null;
    }
  }, [bride, groom, settings]);

  if (!ready) return <PageSkeleton />;

  const swap = () => {
    setBrideId(gId);
    setGroomId(bId);
    setSwaps((n) => n + 1);
  };
  const choose = (role: Role, id: string) => (role === "bride" ? setBrideId(id) : setGroomId(id));

  return (
    <div className="relative">
      <Aurora tone="rose" />
      <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <PageHeader title={t("match.title")} subtitle={t("match.subtitle")} />

        <section className="no-print glass-strong mt-8 rounded-[32px] p-5 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <PersonSlot role="bride" profile={bride} onClick={() => setPicking("bride")} />
            <div className="relative flex min-w-0 flex-1 items-center self-start pt-[42px]">
              <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-gradient-to-r from-rose/50 via-violet/50 to-sky/50" aria-hidden>
                <motion.div className="absolute inset-y-0 start-0 w-full" animate={{ x: ["-6%", "100%"] }} transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}>
                  <span className="absolute top-1/2 start-0 size-2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_3px_var(--violet)]" />
                </motion.div>
              </div>
              <motion.button
                onClick={swap}
                aria-label={t("match.swap")}
                animate={{ rotate: swaps * 180 }}
                transition={{ type: "spring", duration: 0.55, bounce: 0.3 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-[42px] left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-on-primary shadow-lg"
              >
                <ArrowLeftRight className="size-5" strokeWidth={2.2} />
              </motion.button>
            </div>
            <PersonSlot role="groom" profile={groom} onClick={() => setPicking("groom")} />
          </div>
          <Disclosure summary={t("match.roles")} className="mt-5">
            {t("match.rolesWhy")}
          </Disclosure>
          {profiles.length < 2 ? <p className="mt-4 rounded-[16px] bg-sun/10 px-4 py-3 text-body-sm">{t("match.needTwo")}</p> : null}
          {bride && groom && bride.id === groom.id ? <p className="mt-4 rounded-[16px] bg-sun/10 px-4 py-3 text-body-sm">{t("match.sameProfile")}</p> : null}
        </section>

        <AnimatePresence mode="wait">
          {result && bride && groom ? (
            <motion.div key={`${bride.id}-${groom.id}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}>
              <MatchReport
                result={result.m}
                bc={result.bc}
                gc={result.gc}
                bride={bride}
                groom={groom}
                showBirth={showBirth}
                setShowBirth={setShowBirth}
                onAsk={() => {
                  const q =
                    locale === "hi"
                      ? `${bride.name} और ${groom.name} के मिलान में ${result.m.total} गुण हैं। इसका पारंपरिक अर्थ समझाइए।`
                      : `My Kundli match with ${groom.id === store.get().activeProfileId ? bride.name : groom.name} scores ${result.m.total} of 36. Explain what this means traditionally.`;
                  router.push(`/ask?q=${encodeURIComponent(q)}`);
                }}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <Sheet open={picking !== null} onOpenChange={(o) => !o && setPicking(null)} title={picking === "groom" ? t("match.groom") : t("match.bride")} description={t("match.choose")} art={<GlassIcon name="match" size={48} />}>
          <ul className="flex flex-col gap-1.5">
            {profiles.map((p) => {
              const selected = (picking === "bride" ? bId : gId) === p.id;
              return (
                <li key={p.id}>
                  <button
                    onClick={() => {
                      choose(picking!, p.id);
                      setPicking(null);
                    }}
                    className={cx("pressable flex w-full items-center gap-3 rounded-[18px] p-2.5 text-start", selected ? "bg-card-2" : "hover:bg-hover")}
                  >
                    <Avatar profile={p} size={44} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-body font-semibold">{p.name}</span>
                      <span className="block text-caption text-ink-3 tnum">{formatBirthDate(p.birth.date, locale)}</span>
                    </span>
                    {selected ? (
                      <span className="grid size-7 place-items-center rounded-full bg-primary text-on-primary">
                        <Check className="size-4" strokeWidth={2.6} />
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
          <Button
            variant="secondary"
            className="mt-3 w-full"
            onClick={() => {
              setAdding(picking);
              setPicking(null);
            }}
          >
            <Plus className="size-4" strokeWidth={2.2} aria-hidden />
            {t("match.addPerson")}
          </Button>
        </Sheet>

        <Sheet open={adding !== null} onOpenChange={(o) => !o && setAdding(null)} title={t("match.addPerson")} art={<GlassIcon name="profile" size={48} />}>
          <BirthForm
            mode="other"
            onSubmit={(p: Profile) => {
              const cur = store.get();
              store.update({ profiles: [...cur.profiles, p], activeProfileId: cur.activeProfileId ?? p.id });
              if (adding) choose(adding, p.id);
              setAdding(null);
            }}
          />
        </Sheet>
      </div>
    </div>
  );
}

function PersonSlot({ role, profile, onClick }: { role: Role; profile: Profile | null; onClick: () => void }) {
  const { t } = useT();
  return (
    <button onClick={onClick} className="pressable group flex w-[38%] max-w-[200px] shrink-0 flex-col items-center gap-2.5 rounded-[24px] p-2 text-center">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={profile?.id ?? "empty"} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ type: "spring", duration: 0.45, bounce: 0.35 }} className="relative">
          {profile ? (
            <Avatar profile={profile} size={84} />
          ) : (
            <span className="grid size-[84px] place-items-center rounded-full border-2 border-dashed border-line-2 text-ink-3">
              <UserRound className="size-8" strokeWidth={1.6} />
            </span>
          )}
          <span className={cx("absolute -bottom-1 grid size-7 place-items-center rounded-full border-[3px] border-card text-white", role === "bride" ? "-start-1 bg-rose" : "-end-1 bg-sky")}>
            <ChevronDown className="size-3.5" strokeWidth={3} />
          </span>
        </motion.span>
      </AnimatePresence>
      <span className="min-w-0">
        <span className="block text-caption font-semibold text-ink-3">{role === "bride" ? t("match.bride") : t("match.groom")}</span>
        <span className="block truncate text-title-3 group-hover:underline">{profile?.name ?? t("match.choose")}</span>
      </span>
    </button>
  );
}

function KootaRow({ k, bride, groom, i }: { k: KootaResult; bride: Profile; groom: Profile; i: number }) {
  const [open, setOpen] = useState(false);
  const color = tone(k.score, k.max);
  return (
    <li>
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center gap-3.5 px-4 py-3.5 text-start hover:bg-hover sm:px-5">
        <GlassIcon name={KOOTA_ICON[k.id]} size={38} />
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className="text-body font-semibold">{k.name}</span>
            <span className="text-body-sm tnum">
              <span className="font-semibold">{k.score}</span>
              <span className="text-ink-3">/{k.max}</span>
            </span>
          </span>
          <span className="mt-2 block h-2 overflow-hidden rounded-full bg-card-3" aria-hidden>
            <motion.span
              className="block h-full rounded-full"
              style={{ background: color, boxShadow: `0 0 12px color-mix(in oklab, ${color} 60%, transparent)` }}
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(3, (k.score / k.max) * 100)}%` }}
              transition={{ duration: 1, delay: 0.25 + i * 0.07, ease: [0.23, 1, 0.32, 1] }}
            />
          </span>
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-ink-3">
          <ChevronDown className="size-4" strokeWidth={2.2} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ type: "spring", duration: 0.4, bounce: 0 }} className="overflow-hidden">
            <div className="px-4 pb-4 sm:ps-[74px] sm:pe-5">
              <p className="text-body-sm text-ink-2">{k.compares}</p>
              <dl className="mt-3 grid grid-cols-2 gap-2">
                {[
                  [bride.name, k.bride],
                  [groom.name, k.groom],
                ].map(([n, v]) => (
                  <div key={n} className="rounded-[16px] bg-card-2 px-3.5 py-2.5">
                    <dt className="truncate text-caption text-ink-3">{n}</dt>
                    <dd className="text-body-sm font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-body-sm">{k.explanation}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

function MatchReport({
  result,
  bc,
  gc,
  bride,
  groom,
  showBirth,
  setShowBirth,
  onAsk,
}: {
  result: MatchResult;
  bc: Chart;
  gc: Chart;
  bride: Profile;
  groom: Profile;
  showBirth: boolean;
  setShowBirth: (v: boolean) => void;
  onAsk: () => void;
}) {
  const { t, locale } = useT();
  const hi = locale === "hi";
  const [talked, setTalked] = useState<Set<number>>(new Set());
  const facts = (c: Chart) => {
    const h7 = c.houses[6]!;
    const lord = c.planets.find((p) => p.id === h7.lord)!;
    const ven = c.planets.find((p) => p.id === "venus")!;
    const jup = c.planets.find((p) => p.id === "jupiter")!;
    return [
      [hi ? "सप्तम भाव" : "7th house", `${signName(h7.sign, locale)}${h7.occupants.length ? `, ${h7.occupants.map((o) => planetName(o, locale)).join(", ")}` : ""}`],
      [hi ? "सप्तमेश" : "7th lord", `${planetName(h7.lord, locale)}, ${hi ? `भाव ${lord.house}` : `house ${lord.house}`}`],
      [hi ? "शुक्र" : "Venus", `${signName(ven.sign, locale)}, ${hi ? `भाव ${ven.house}` : `house ${ven.house}`}`],
      [hi ? "गुरु" : "Jupiter", `${signName(jup.sign, locale)}, ${hi ? `भाव ${jup.house}` : `house ${jup.house}`}`],
    ] as Array<[string, string]>;
  };
  const discuss = hi
    ? ["परिवार और रहने की जगह को लेकर अपेक्षाएँ", "पैसे और बचत के बारे में आपकी आदतें", "करियर की योजनाएँ और स्थानांतरण", "संतान के बारे में विचार", "मतभेद होने पर आप कैसे बात करते हैं", "आस्था और परंपराएँ जिन्हें आप निभाना चाहते हैं"]
    : ["What each of you expects from family life and where you'll live", "How you each handle money and savings", "Career plans, and whether either might relocate", "Hopes and timelines around children", "How you talk things through when you disagree", "Which traditions and beliefs matter to each of you"];
  const mangalLabel = (m: MatchResult["mangal"]["bride"]) => (m.effective ? (hi ? "उपस्थित" : "Present") : m.present ? (hi ? "भंग सहित" : "Cancelled") : hi ? "नहीं" : "Not present");
  const mangalTone = (m: MatchResult["mangal"]["bride"]) => (m.effective ? "rose" : m.present ? "sun" : "mint") as "rose" | "sun" | "mint";

  return (
    <article className="mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <section className="relative isolate overflow-hidden rounded-[32px] bg-card p-6 shadow-lg sm:p-8 lg:sticky lg:top-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/sky-dark.jpg" alt="" aria-hidden className="only-dark absolute inset-0 -z-10 size-full object-cover opacity-80" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/sky-light.jpg" alt="" aria-hidden className="only-light absolute inset-0 -z-10 size-full object-cover opacity-90" />
        <div className="flex items-center justify-center gap-3">
          <span className="flex -space-x-3">
            <span className="rounded-full ring-[3px] ring-card">
              <Avatar profile={bride} size={40} />
            </span>
            <span className="rounded-full ring-[3px] ring-card">
              <Avatar profile={groom} size={40} />
            </span>
          </span>
          <p className="min-w-0 truncate text-title-3">
            {bride.name.split(" ")[0]} <span className="text-ink-3">&amp;</span> {groom.name.split(" ")[0]}
          </p>
        </div>
        {showBirth ? (
          <p className="mt-1 text-center text-caption text-ink-2 tnum">
            {formatBirthDate(bride.birth.date, locale)} · {formatBirthDate(groom.birth.date, locale)}
          </p>
        ) : null}
        <div className="mt-4 flex justify-center">
          <GunaGauge score={result.total} locale={locale} label={t("match.score")} />
        </div>
        <p className="mx-auto mt-3 max-w-[44ch] text-center text-body-sm text-ink-2">{t("match.reading")}</p>
        <div className="no-print mt-6 flex flex-wrap justify-center gap-2">
          <Button onClick={onAsk}>
            <GlassIcon name="ask" size={24} />
            {t("match.askAI")}
          </Button>
          <Button variant="glass" onClick={() => window.print()}>
            <Printer className="size-4" strokeWidth={2} aria-hidden />
            {t("common.print")}
          </Button>
        </div>
        <div className="no-print mx-auto mt-5 flex max-w-xs items-center justify-between gap-3 rounded-full bg-card-2/70 py-1.5 ps-4 pe-1.5 backdrop-blur">
          <span className="text-caption font-semibold text-ink-2">{hi ? "जन्म तिथि दिखाएँ" : "Show birth dates"}</span>
          <Switch checked={showBirth} onChange={setShowBirth} label={hi ? "रिपोर्ट में जन्म तिथि दिखाएँ" : "Show birth dates in the report"} />
        </div>
      </section>

      <div className="flex flex-col gap-4">
        <section className="surface overflow-hidden rounded-[28px]">
          <div className="flex items-end justify-between px-5 pt-5 pb-2">
            <h2 className="text-title-3">{t("match.kootas")}</h2>
            <span className="text-body-sm tnum">
              <span className="font-semibold">{result.total}</span>
              <span className="text-ink-3"> / 36</span>
            </span>
          </div>
          <ol className="divide-y divide-line">
            {result.kootas.map((k, i) => (
              <KootaRow key={k.id} k={k} bride={bride} groom={groom} i={i} />
            ))}
          </ol>
          <p className="px-5 py-3 text-caption text-ink-3">{hi ? "किसी कूट को खोलकर उसकी गणना देखें।" : "Tap any koota to see how it was calculated."}</p>
        </section>

        <section>
          <h2 className="mb-3 text-title-3">{t("match.doshas")}</h2>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              { title: t("match.nadiDosha"), present: result.nadiDosha.present, exceptions: result.nadiDosha.exceptions, sub: null as string | null, icon: "dasha" as GlassIconName },
              { title: t("match.bhakootDosha"), present: result.bhakootDosha.present, exceptions: result.bhakootDosha.exceptions, sub: result.bhakootDosha.kind, icon: "kundli" as GlassIconName },
            ].map((d) => (
              <div key={d.title} className="surface rounded-[24px] p-4">
                <div className="flex items-center gap-3">
                  <GlassIcon name={d.icon} size={38} />
                  <h3 className="flex-1 text-body font-semibold">{d.title}</h3>
                  {d.present ? <Tag tone="rose">{hi ? "उपस्थित" : "Present"}</Tag> : <Tag tone="mint">{hi ? "नहीं" : "Not present"}</Tag>}
                </div>
                {d.sub ? <p className="mt-2 text-body-sm text-ink-2">{d.sub}</p> : null}
                {d.present ? (
                  <div className="mt-3 rounded-[16px] bg-card-2 p-3 text-body-sm">
                    <p className="text-caption font-semibold text-ink-3">{t("match.exceptions")}</p>
                    {d.exceptions.length ? (
                      <ul className="mt-1.5 flex flex-col gap-1">
                        {d.exceptions.map((e) => (
                          <li key={e} className="flex gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-mint" strokeWidth={2.4} aria-hidden />
                            {e}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1">{t("match.noExceptions")}</p>
                    )}
                  </div>
                ) : null}
              </div>
            ))}
            <div className="surface rounded-[24px] p-4 sm:col-span-2">
              <div className="flex items-center gap-3">
                <PlanetOrb id="mars" size={38} />
                <h3 className="text-body font-semibold">{t("match.mangalDosha")}</h3>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {(
                  [
                    [bride, result.mangal.bride],
                    [groom, result.mangal.groom],
                  ] as const
                ).map(([p, m]) => (
                  <div key={p.id} className="flex items-center gap-2.5 rounded-[18px] bg-card-2 p-2.5">
                    <Avatar profile={p} size={32} />
                    <span className="min-w-0 flex-1 truncate text-body-sm font-semibold">{p.name.split(" ")[0]}</span>
                    <Tag tone={mangalTone(m)}>{mangalLabel(m)}</Tag>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-body-sm text-ink-2">{result.mangal.note}</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-title-3">{t("match.considerations")}</h2>
          <p className="mt-1.5 max-w-[62ch] text-body-sm text-ink-2">
            {hi
              ? "अनुभवी ज्योतिषी गुण मिलान के साथ दोनों कुंडलियों के सप्तम भाव, सप्तमेश, शुक्र, गुरु और नवांश को भी देखते हैं। यहाँ तथ्य दिए गए हैं; व्याख्या के लिए “इस मिलान के बारे में पूछें” का उपयोग करें।"
              : "Experienced astrologers look beyond the score at each chart's 7th house, its lord, Venus, Jupiter and the Navamsha. Here are the facts; use “Ask about this match” for an explanation."}
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {(
              [
                [bride, bc],
                [groom, gc],
              ] as const
            ).map(([p, c]) => {
              const moon = c.planets.find((x) => x.id === "moon")!;
              return (
                <div key={p.id} className="surface rounded-[24px] p-4">
                  <div className="flex items-center gap-3">
                    <Avatar profile={p} size={40} />
                    <div className="min-w-0">
                      <h3 className="truncate text-body font-semibold">{p.name}</h3>
                      <p className="truncate text-caption text-ink-3">
                        {nakshatraName(moon.nakshatra, locale)}, {signName(moon.sign, locale)} {c.lagna ? "" : hi ? "(जन्म समय अज्ञात)" : "(birth time unknown)"}
                      </p>
                    </div>
                  </div>
                  <dl className="mt-3 grid grid-cols-2 gap-1.5">
                    {facts(c).map(([k, v]) => (
                      <div key={k} className="rounded-[14px] bg-card-2 px-3 py-2">
                        <dt className="text-micro font-semibold text-ink-3">{k}</dt>
                        <dd className="text-caption font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>
        </section>

        <section className="surface rounded-[28px] p-5">
          <div className="flex items-center gap-3">
            <GlassIcon name="ask" size={40} />
            <div>
              <h2 className="text-title-3">{t("match.discuss")}</h2>
              <p className="text-caption text-ink-3 tnum">
                {talked.size} / {discuss.length} {hi ? "पर बात हुई" : "talked about"}
              </p>
            </div>
          </div>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {discuss.map((d, i) => {
              const done = talked.has(i);
              return (
                <li key={d}>
                  <button
                    onClick={() => {
                      const next = new Set(talked);
                      if (done) next.delete(i);
                      else next.add(i);
                      setTalked(next);
                    }}
                    aria-pressed={done}
                    className={cx("pressable flex w-full items-start gap-3 rounded-[18px] p-3 text-start transition-colors", done ? "bg-mint/12" : "bg-card-2 hover:bg-card-3")}
                  >
                    <span className={cx("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 transition-colors", done ? "border-mint bg-mint text-white" : "border-line-2")}>
                      <AnimatePresence>{done ? <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check className="size-3" strokeWidth={3.2} /></motion.span> : null}</AnimatePresence>
                    </span>
                    <span className={cx("text-body-sm", done && "text-ink-2")}>{d}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <SouthMatch bc={bc} gc={gc} bride={bride} groom={groom} />

        <section className="rounded-[24px] bg-card-2/70 p-4 text-caption text-ink-2">
          <p className="font-semibold text-ink">{t("match.method")}</p>
          <p className="mt-1">{result.method}</p>
          <p className="mt-1">
            {hi
              ? `गणना चंद्र राशि और नक्षत्र से: ${bride.name} ${NAKSHATRAS[bc.planets.find((x) => x.id === "moon")!.nakshatra]!.sa}, ${groom.name} ${NAKSHATRAS[gc.planets.find((x) => x.id === "moon")!.nakshatra]!.sa}।`
              : `Calculated from each person's Moon sign and nakshatra. Tables follow the North Indian convention; the South Indian Porutham and Papasamya are shown above.`}
          </p>
          <p className="mt-1">{t("common.traditionalNote")}</p>
        </section>
      </div>
    </article>
  );
}

function SouthMatch({ bc, gc, bride, groom }: { bc: Chart; gc: Chart; bride: Profile; groom: Profile }) {
  const { locale } = useT();
  const hi = locale === "hi";
  const r = useMemo(() => porutham(moonFacts(bc), moonFacts(gc)), [bc, gc]);
  const papa = useMemo(() => papasamya(bc, gc), [bc, gc]);
  const gradeTone = (g: string) => (g === "good" ? "mint" : g === "average" ? "sun" : "rose") as "mint" | "sun" | "rose";
  return (
    <section className="surface rounded-[28px] p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-title-3">{hi ? "दक्षिण भारतीय पोरुथम" : "South Indian Porutham"}</h3>
        <p className="text-title-2 tnum">
          {r.matched} <span className="text-body text-ink-3">/ 10</span>
        </p>
      </div>
      <div className="mt-2">
        <Tag tone={r.essentialsOk ? "mint" : "rose"}>{r.essentialsOk ? (hi ? "रज्जु और वेध ठीक" : "Rajju and Vedha clear") : hi ? "रज्जु या वेध दोष" : "Rajju or Vedha fails"}</Tag>
      </div>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {r.items.map((it) => (
          <li key={it.id} className="rounded-[18px] bg-fill p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-body-sm font-semibold">
                {it.name}
                {it.essential ? <span className="ms-1.5 text-micro text-now">{hi ? "आवश्यक" : "essential"}</span> : null}
              </span>
              <Tag tone={gradeTone(it.grade)}>{it.grade === "good" ? (hi ? "उत्तम" : "Good") : it.grade === "average" ? (hi ? "मध्यम" : "Average") : hi ? "नहीं" : "Poor"}</Tag>
            </div>
            <p className="mt-1 text-caption text-ink-2">{it.explanation}</p>
          </li>
        ))}
      </ul>
      <h4 className="mt-5 text-body font-semibold">{hi ? "पापसाम्य" : "Papasamya"}</h4>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {(
          [
            [bride, papa.bride],
            [groom, papa.groom],
          ] as const
        ).map(([p, pts]) => (
          <div key={p.id} className="flex items-center justify-between rounded-[18px] bg-fill p-3">
            <span className="text-body-sm font-semibold">{p.name.split(" ")[0]}</span>
            <span className="text-caption text-ink-2 tnum">
              {hi ? `लग्न ${pts.fromLagna} · चंद्र ${pts.fromMoon} · शुक्र ${pts.fromVenus}` : `Lagna ${pts.fromLagna} · Moon ${pts.fromMoon} · Venus ${pts.fromVenus}`}
            </span>
            <span className="text-body font-bold tnum">{pts.total}</span>
          </div>
        ))}
      </div>
      <p className={cx("mt-2 text-caption", papa.balanced ? "text-mint" : "text-rose")}>{papa.note}</p>
      <p className="mt-2 text-micro text-ink-3">{r.method}</p>
    </section>
  );
}
