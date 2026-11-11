"use client";

import { computeChart, DEFAULT_CONFIG, type PlanetId, PLANETS, SIGNS } from "@naksha/engine";
import { set as idbSet } from "idb-keyval";
import { Camera, Check, Trash2, TriangleAlert, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { PlaceResult } from "@/app/api/places/route";
import { BirthForm } from "@/components/birth-form";
import { PlanetOrb } from "@/components/charts/charts";
import { PageHeader, PageSkeleton } from "@/components/shell/page-states";
import { Aurora, Button, ButtonLink, cx, GlassIcon, type GlassIconName, Ring, Spinner, Switch, Tag } from "@/components/ui/primitives";
import { configFromSettings } from "@/lib/chart-hooks";
import { dms, formatDate, planetName, signName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { type ExtractedKundli, parseKundliText } from "@/lib/kundli-parser";
import { blobStore, store, uid, useAppState } from "@/lib/store";
import type { Profile } from "@/lib/types";

type Stage = { kind: "idle" } | { kind: "reading"; file: File } | { kind: "review"; file: File; ex: ExtractedKundli; initial: Profile | null } | { kind: "compare"; file: File; ex: ExtractedKundli; profile: Profile } | { kind: "error"; message: string; file?: File };

async function readPdfText(file: File): Promise<string> {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const pages: string[] = [];
  for (let i = 1; i <= Math.min(doc.numPages, 30); i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    // Rebuild lines from y positions so table rows stay together
    const rows = new Map<number, Array<{ x: number; s: string }>>();
    for (const item of content.items as Array<{ str: string; transform: number[] }>) {
      if (!item.str?.trim()) continue;
      const y = Math.round(item.transform[5]! / 3) * 3;
      const row = rows.get(y) ?? [];
      row.push({ x: item.transform[4]!, s: item.str });
      rows.set(y, row);
    }
    const lines = [...rows.entries()].sort((a, b) => b[0] - a[0]).map(([, r]) => r.sort((a, b) => a.x - b.x).map((c) => c.s).join("  "));
    pages.push(lines.join("\n"));
  }
  return pages.join("\n");
}

function fromAI(x: Record<string, unknown>): ExtractedKundli {
  const e = x as {
    documentLanguage: string; chartStyle: string; name: string | null; date: string | null; time: string | null; place: string | null;
    latitude: number | null; longitude: number | null; lagnaSign: string | null; uncertainFields: string[]; notes: string;
    planets: Array<{ planet: PlanetId; sign: string | null; degree: number | null }>;
  };
  const unsure = new Set(e.uncertainFields.map((f) => f.toLowerCase()));
  const conf = (k: string) => (unsure.has(k) ? "low" : "medium") as "low" | "medium";
  const sign = (s: string | null) => (s ? SIGNS.findIndex((x) => x.en.toLowerCase() === s.toLowerCase()) : -1);
  const out: ExtractedKundli = { source: "ai", planets: {}, warnings: e.notes ? [e.notes] : [], language: e.documentLanguage, chartStyle: e.chartStyle };
  if (e.name) out.name = { value: e.name, confidence: conf("name"), raw: e.name };
  if (e.date && /^\d{4}-\d{2}-\d{2}$/.test(e.date)) out.date = { value: e.date, confidence: conf("date"), raw: e.date };
  if (e.time && /^\d{2}:\d{2}$/.test(e.time)) out.time = { value: e.time, confidence: conf("time"), raw: e.time };
  if (e.place) out.place = { value: e.place, confidence: conf("place"), raw: e.place };
  if (e.latitude !== null) out.latitude = { value: e.latitude, confidence: conf("latitude"), raw: String(e.latitude) };
  if (e.longitude !== null) out.longitude = { value: e.longitude, confidence: conf("longitude"), raw: String(e.longitude) };
  if (sign(e.lagnaSign) >= 0) out.lagnaSign = { value: sign(e.lagnaSign), confidence: conf("lagnasign"), raw: e.lagnaSign! };
  for (const p of e.planets) {
    const s = sign(p.sign);
    if (s >= 0) out.planets[p.planet] = { sign: s, degree: p.degree ?? undefined, confidence: unsure.has(p.planet) ? "low" : "medium", raw: `${p.sign}${p.degree !== null ? ` ${p.degree}` : ""}` };
  }
  return out;
}

async function buildInitial(ex: ExtractedKundli): Promise<Profile | null> {
  if (!ex.date) return null;
  let lat = ex.latitude?.value;
  let lon = ex.longitude?.value;
  let tz = "Asia/Kolkata";
  let placeName = ex.place?.value;
  if (ex.place) {
    try {
      const res = await fetch(`/api/places?q=${encodeURIComponent(ex.place.value.split(",")[0]!)}`);
      const { results } = (await res.json()) as { results: PlaceResult[] };
      const r = results[0];
      if (r) {
        lat = lat ?? r.latitude;
        lon = lon ?? r.longitude;
        tz = r.timeZone;
        placeName = [r.name, r.admin1].filter(Boolean).join(", ");
      }
    } catch {}
  }
  if (lat === undefined || lon === undefined) return null;
  const now = new Date().toISOString();
  return {
    id: uid(),
    name: ex.name?.value ?? "",
    relation: "self",
    gender: null,
    birth: { date: ex.date.value, time: ex.time ? `${ex.time.value}:00` : null, timeAccuracy: ex.time ? "exact" : "unknown", latitude: lat, longitude: lon, timeZone: tz, placeName },
    consentConfirmed: false,
    source: "uploaded",
    createdAt: now,
    updatedAt: now,
  };
}

const ACCEPT = "application/pdf,image/png,image/jpeg";

function fileSize(bytes: number) {
  return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function FileTile({ type, size = 44 }: { type: string; size?: number }) {
  const ext = type === "application/pdf" ? "PDF" : type === "image/png" ? "PNG" : "JPG";
  return (
    <span className="relative grid shrink-0 place-items-center overflow-hidden rounded-[14px] bg-gradient-to-br from-sky/30 via-blue/20 to-violet/30 text-micro font-bold tracking-wider text-ink" style={{ width: size, height: size }} aria-hidden>
      <span className="absolute end-0 top-0 size-3 rounded-bl-[6px] bg-card/70" />
      {ext}
    </span>
  );
}

/** Upload icon floating in a small orrery. Rings stop when the user prefers reduced motion. */
function Orbit({ active }: { active: boolean }) {
  return (
    <div className="relative grid size-[216px] place-items-center" aria-hidden>
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--sky) 26%, transparent), transparent)" }}
        animate={{ scale: active ? 1.25 : 1, opacity: active ? 1 : 0.7 }}
      />
      <motion.div className="absolute inset-[14px] rounded-full border border-line-2" animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }}>
        <PlanetOrb id="moon" size={26} className="absolute -top-[13px] left-1/2 -translate-x-1/2" />
        <PlanetOrb id="mars" size={16} className="absolute bottom-[18%] -left-[2px]" />
      </motion.div>
      <motion.div className="absolute inset-[48px] rounded-full border border-dashed border-line-2" animate={{ rotate: -360 }} transition={{ duration: 14, repeat: Infinity, ease: "linear" }}>
        <PlanetOrb id="venus" size={18} className="absolute top-1/2 -right-[9px] -translate-y-1/2" />
      </motion.div>
      <motion.div animate={active ? { y: -10, scale: 1.1 } : { y: [0, -7, 0], scale: 1 }} transition={active ? { type: "spring", duration: 0.5, bounce: 0.4 } : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
        <GlassIcon name="upload" size={108} />
      </motion.div>
    </div>
  );
}

function FilePreview({ file }: { file: File }) {
  const url = useMemo(() => (file.type.startsWith("image/") ? URL.createObjectURL(file) : null), [file]);
  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url]);
  if (url) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt="" className="size-full object-cover" />;
  }
  return (
    <div className="flex size-full flex-col gap-2.5 p-5" aria-hidden>
      <div className="h-3 w-2/3 rounded-full bg-card-3" />
      <div className="h-2.5 w-1/2 rounded-full bg-card-3" />
      <svg viewBox="0 0 100 100" className="my-2 w-full text-line-2">
        <rect x="2" y="2" width="96" height="96" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M2 2 98 98M98 2 2 98M50 2 98 50 50 98 2 50Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      {[90, 70, 82, 60].map((w) => (
        <div key={w} className="h-2 rounded-full bg-card-3" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

function Reading({ file }: { file: File }) {
  const { t } = useT();
  return (
    <div className="mx-auto mt-10 flex max-w-sm flex-col items-center text-center" aria-live="polite">
      <div className="relative">
        <div className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--sky)_30%,transparent),transparent)] blur-xl" aria-hidden />
        <motion.div initial={{ rotate: -6, y: 20, opacity: 0 }} animate={{ rotate: -3, y: 0, opacity: 1 }} transition={{ type: "spring", duration: 0.7, bounce: 0.3 }} className="surface relative h-[300px] w-[224px] overflow-hidden rounded-[26px]">
          <FilePreview file={file} />
          <motion.div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-sky/30 to-transparent" animate={{ y: [-96, 300] }} transition={{ duration: 1.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>
            <span className="absolute inset-x-0 bottom-1/2 h-0.5 bg-sky shadow-[0_0_18px_4px_var(--sky)]" />
          </motion.div>
        </motion.div>
      </div>
      <p className="mt-10 text-title-2">{t("upload.reading")}</p>
      <div className="surface mt-5 flex w-full items-center gap-3 rounded-[22px] p-3 text-start">
        <FileTile type={file.type} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-body-sm font-semibold">{file.name}</span>
          <span className="block text-caption text-ink-3">{fileSize(file.size)}</span>
        </span>
        <Spinner className="me-1 size-5 text-sky" />
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-card-3" aria-hidden>
        <motion.div className="h-full w-1/3 rounded-full bg-gradient-to-r from-sky to-violet" animate={{ x: ["-100%", "300%"] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} />
      </div>
    </div>
  );
}

const STEPS: Array<{ icon: GlassIconName; en: [string, string]; hi: [string, string] }> = [
  { icon: "upload", en: ["Read", "Text is read on your device first"], hi: ["पढ़ना", "पहले आपके डिवाइस पर ही पढ़ा जाता है"] },
  { icon: "insight", en: ["Review", "You check every value we found"], hi: ["जाँचना", "आप हर मिला हुआ मान जाँचते हैं"] },
  { icon: "shield", en: ["Compare", "Matched against our own calculation"], hi: ["मिलान", "हमारी अपनी गणना से मिलान"] },
];

export default function UploadPage() {
  const { t, locale } = useT();
  const ready = useAppState((s) => s.ready);
  const settings = useAppState((s) => s.settings);
  const [stage, setStage] = useState<Stage>({ kind: "idle" });
  const [drag, setDrag] = useState(false);
  const [relationOther, setRelationOther] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const camera = useRef<HTMLInputElement>(null);
  const router = useRouter();

  async function handle(file: File) {
    if (file.size > 15 * 1024 * 1024) return setStage({ kind: "error", message: t("upload.tooBig") });
    if (!["application/pdf", "image/png", "image/jpeg"].includes(file.type)) return setStage({ kind: "error", message: t("upload.badType") });
    setStage({ kind: "reading", file });
    try {
      let ex: ExtractedKundli | null = null;
      if (file.type === "application/pdf") {
        const text = await readPdfText(file);
        if (text.replace(/\s/g, "").length > 80) {
          ex = parseKundliText(text);
          const found = Object.keys(ex.planets).length + (ex.date ? 1 : 0);
          if (found < 2) ex = null; // too little text: probably a scan
        }
      }
      if (!ex) {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/extract", { method: "POST", body: fd });
        if (res.status === 503) return setStage({ kind: "error", message: t("upload.aiNeeded"), file });
        const j = (await res.json()) as { extraction?: Record<string, unknown>; error?: string };
        if (!res.ok || !j.extraction) return setStage({ kind: "error", message: j.error ?? t("upload.aiNeeded"), file });
        ex = fromAI(j.extraction);
      }
      setStage({ kind: "review", file, ex, initial: await buildInitial(ex) });
    } catch {
      setStage({ kind: "error", message: t("upload.aiNeeded"), file });
    }
  }

  async function saveProfile(file: File, profile: Profile) {
    const uploadId = uid();
    try {
      await idbSet(uploadId, file, blobStore());
    } catch {}
    const cur = store.get();
    store.update({
      uploads: [...cur.uploads, { id: uploadId, fileName: file.name, mimeType: file.type, size: file.size, createdAt: new Date().toISOString(), blobKey: uploadId, profileId: profile.id }],
      profiles: [...cur.profiles.filter((p) => p.id !== profile.id), { ...profile, source: "uploaded", uploadId }],
      activeProfileId: profile.id,
    });
    router.push("/kundli");
  }

  if (!ready) return <PageSkeleton />;

  const pick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (f) void handle(f);
  };

  return (
    <div className="relative">
      <Aurora tone="ocean" />
      <div className="relative mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <PageHeader title={t("upload.title")} subtitle={t("upload.body")} />

        <AnimatePresence mode="wait" initial={false}>
          {stage.kind === "idle" || stage.kind === "error" ? (
            <motion.div key="drop" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} className="mt-8">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDrag(true);
                }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDrag(false);
                  const f = e.dataTransfer.files[0];
                  if (f) void handle(f);
                }}
                className={cx("surface relative isolate flex flex-col items-center overflow-hidden rounded-[32px] px-6 pt-12 pb-10 text-center transition-shadow duration-200", drag && "shadow-[0_0_0_3px_var(--sky)]")}
              >
                <div aria-hidden className={cx("pointer-events-none absolute inset-3 rounded-[24px] border-2 border-dashed transition-colors duration-200", drag ? "border-sky" : "border-line-2")} />
                <Orbit active={drag} />
                <h2 className="mt-6 text-title-2">{drag ? (locale === "hi" ? "यहाँ छोड़ें" : "Release to upload") : t("upload.drop")}</h2>
                <p className="mt-2 text-body-sm text-ink-2">{locale === "hi" ? "PDF, JPG या PNG, 15 MB तक" : "PDF, JPG or PNG, up to 15 MB"}</p>
                <div className="relative mt-7 flex flex-wrap justify-center gap-2.5">
                  <Button size="lg" onClick={() => input.current?.click()}>
                    {t("upload.choose")}
                  </Button>
                  <Button size="lg" variant="secondary" onClick={() => camera.current?.click()} className="sm:hidden">
                    <Camera className="size-[18px]" strokeWidth={2} aria-hidden />
                    {locale === "hi" ? "फ़ोटो लें" : "Take a photo"}
                  </Button>
                </div>
                <input ref={input} type="file" accept={ACCEPT} className="sr-only" tabIndex={-1} aria-hidden onChange={pick} />
                <input ref={camera} type="file" accept="image/*" capture="environment" className="sr-only" tabIndex={-1} aria-hidden onChange={pick} />
              </div>

              <AnimatePresence>
                {stage.kind === "error" ? (
                  <motion.div role="alert" initial={{ opacity: 0, y: -8, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <div className="mt-4 flex flex-col gap-4 rounded-[24px] bg-rose/10 p-4 sm:flex-row sm:items-center">
                      <span className="flex flex-1 items-start gap-3 text-body-sm">
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-rose/20 text-rose">
                          <TriangleAlert className="size-[18px]" strokeWidth={2} aria-hidden />
                        </span>
                        <span className="pt-1.5">{stage.message}</span>
                      </span>
                      <ButtonLink href="/profiles?new=1" variant="secondary" size="sm" className="self-start sm:self-auto">
                        {t("upload.enterManually")}
                      </ButtonLink>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <ol className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {STEPS.map((s, i) => {
                  const [title, body] = locale === "hi" ? s.hi : s.en;
                  return (
                    <motion.li key={s.icon} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }} className="surface flex items-center gap-3.5 rounded-[24px] p-4">
                      <GlassIcon name={s.icon} size={44} />
                      <span>
                        <span className="block text-body font-semibold">
                          <span className="me-1.5 text-ink-3 tnum">{i + 1}</span>
                          {title}
                        </span>
                        <span className="block text-caption text-ink-2">{body}</span>
                      </span>
                    </motion.li>
                  );
                })}
              </ol>
              <p className="mt-4 flex items-center gap-2 text-caption text-ink-3">
                <GlassIcon name="shield" size={20} />
                {t("upload.original")}
              </p>
            </motion.div>
          ) : null}

          {stage.kind === "reading" ? (
            <motion.div key="reading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
              <Reading file={stage.file} />
            </motion.div>
          ) : null}

          {stage.kind === "review" ? (
            <motion.div key="review" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-8 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <Found file={stage.file} ex={stage.ex} onCancel={() => setStage({ kind: "idle" })} />
              <section className="surface rounded-[28px] p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <GlassIcon name="profile" size={44} />
                  <div>
                    <h2 className="text-title-3">{t("upload.confirm")}</h2>
                    <p className="text-body-sm text-ink-2">{locale === "hi" ? "हमने जो पढ़ा उससे फ़ॉर्म भर दिया है। कृपया हर मान जाँचें।" : "We've filled the form from what we read. Please check every value."}</p>
                  </div>
                </div>
                <div className="my-5 flex items-center justify-between gap-3 rounded-[18px] bg-card-2 px-4 py-3">
                  <span className="text-body-sm font-medium">{locale === "hi" ? "यह कुंडली किसी और की है" : "This Kundli belongs to someone else"}</span>
                  <Switch checked={relationOther} onChange={setRelationOther} label={locale === "hi" ? "यह कुंडली किसी और की है" : "This Kundli belongs to someone else"} />
                </div>
                <BirthForm
                  key={String(relationOther)}
                  mode={relationOther ? "other" : "self"}
                  initial={stage.initial ? { ...stage.initial, relation: relationOther ? "family" : "self" } : null}
                  submitLabel={t("common.continue")}
                  onSubmit={(p) => setStage({ kind: "compare", file: stage.file, ex: stage.ex, profile: { ...p, source: "uploaded" } })}
                />
              </section>
            </motion.div>
          ) : null}

          {stage.kind === "compare" ? (
            <motion.div key="compare" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <Compare ex={stage.ex} profile={stage.profile} settings={settings} onBack={() => setStage({ kind: "review", file: stage.file, ex: stage.ex, initial: stage.profile })} onSave={() => saveProfile(stage.file, stage.profile)} />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <UploadsList />
      </div>
    </div>
  );
}

function Found({ file, ex, onCancel }: { file: File; ex: ExtractedKundli; onCancel: () => void }) {
  const { t, locale } = useT();
  const fields = [
    [t("birth.name"), ex.name?.value, ex.name?.confidence],
    [t("birth.date"), ex.date ? formatDate(ex.date.value + "T12:00:00Z", locale) : undefined, ex.date?.confidence],
    [t("birth.time"), ex.time?.value, ex.time?.confidence],
    [t("birth.place"), ex.place?.value, ex.place?.confidence],
    [t("kundli.lagna"), ex.lagnaSign ? signName(ex.lagnaSign.value, locale) : undefined, ex.lagnaSign?.confidence],
  ] as Array<[string, string | undefined, string | undefined]>;
  return (
    <section className="surface rounded-[28px] p-5 sm:p-6">
      <div className="flex items-center gap-3 rounded-[20px] bg-card-2 p-2.5 pe-2">
        <FileTile type={file.type} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-body-sm font-semibold">{file.name}</span>
          <span className="block text-caption text-ink-3">
            {fileSize(file.size)}
            {ex.language ? ` · ${ex.language}` : ""}
          </span>
        </span>
        <button onClick={onCancel} aria-label={locale === "hi" ? "दूसरी फ़ाइल चुनें" : "Choose another file"} className="pressable grid size-9 place-items-center rounded-full text-ink-3 hover:bg-hover hover:text-ink">
          <X className="size-4" strokeWidth={2.2} />
        </button>
      </div>
      <h2 className="mt-6 text-title-3">{t("upload.found")}</h2>
      <dl className="mt-3 divide-y divide-line">
        {fields.map(([k, v, c], i) => (
          <motion.div key={k} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }} className="flex items-center justify-between gap-3 py-3">
            <dt className="text-body-sm text-ink-2">{k}</dt>
            <dd className="flex min-w-0 items-center gap-2 text-end">
              {v ? <span className="truncate text-body-sm font-semibold">{v}</span> : <span className="text-body-sm text-ink-3">{t("upload.notFound")}</span>}
              {v && c !== "high" ? <Tag tone="sun">{locale === "hi" ? "जाँचें" : "Check"}</Tag> : null}
            </dd>
          </motion.div>
        ))}
      </dl>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {PLANETS.map((id, i) => {
          const p = ex.planets[id];
          return (
            <motion.div key={id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 + i * 0.03, type: "spring", bounce: 0.3 }} className={cx("relative flex flex-col items-center rounded-[18px] px-2 py-3 text-center", p ? "bg-card-2" : "bg-card-2/50", p?.confidence === "low" && "shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--sun)_60%,transparent)]")}>
              <PlanetOrb id={id} size={32} className={p ? undefined : "opacity-40 grayscale"} />
              <span className="mt-1.5 text-caption font-semibold">{planetName(id, locale)}</span>
              <span className={cx("text-micro tnum", p ? "text-ink-2" : "text-ink-3")}>{p ? `${signName(p.sign, locale)}${p.degree !== undefined ? ` ${dms(p.degree)}` : ""}` : "—"}</span>
              {p?.confidence === "low" ? <span className="absolute end-2 top-2 size-2 rounded-full bg-sun" aria-label={t("upload.unsure")} /> : null}
            </motion.div>
          );
        })}
      </div>
      {ex.warnings.length ? (
        <ul className="mt-4 flex flex-col gap-2">
          {ex.warnings.map((w) => (
            <li key={w} className="flex gap-2.5 rounded-[16px] bg-sun/10 px-3.5 py-3 text-body-sm">
              <TriangleAlert className="mt-0.5 size-4 shrink-0 text-sun" strokeWidth={2} aria-hidden />
              {w}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function Compare({ ex, profile, settings, onBack, onSave }: { ex: ExtractedKundli; profile: Profile; settings: { ayanamsha: "lahiri" | "raman" | "krishnamurti"; node: "mean" | "true" }; onBack: () => void; onSave: () => void }) {
  const { t, locale } = useT();
  let chart;
  try {
    chart = computeChart(profile.birth, { ...DEFAULT_CONFIG, ...configFromSettings(settings) });
  } catch (e) {
    return (
      <p role="alert" className="mt-10 text-rose">
        {e instanceof Error ? e.message : "Error"}
      </p>
    );
  }
  const rows = PLANETS.filter((id) => ex.planets[id]).map((id) => {
    const e = ex.planets[id]!;
    const c = chart.planets.find((p) => p.id === id)!;
    const signMatch = e.sign === c.sign;
    const degDiff = e.degree !== undefined ? Math.abs(e.degree - c.degreeInSign) : null;
    return { id, e, c, signMatch, degDiff };
  });
  const lag = ex.lagnaSign && chart.lagna ? { e: ex.lagnaSign.value, c: chart.lagna.sign } : null;
  const total = rows.length + (lag ? 1 : 0);
  const mismatches = rows.filter((r) => !r.signMatch).length + (lag && lag.e !== lag.c ? 1 : 0);
  const matched = total - mismatches;
  const ayan = chart.config.ayanamsha === "lahiri" ? "Lahiri" : chart.config.ayanamsha;

  return (
    <section className="mt-8">
      <div className="surface relative flex flex-col items-center gap-6 overflow-hidden rounded-[32px] p-6 text-center sm:flex-row sm:p-8 sm:text-start">
        <Ring value={total ? matched / total : 0} size={128} stroke={11} color={mismatches ? "var(--sun)" : "var(--mint)"} label={`${matched} / ${total}`}>
          <span className="text-title-1 tnum">
            {matched}
            <span className="text-body text-ink-3">/{total}</span>
          </span>
        </Ring>
        <div>
          <p className="text-caption font-semibold text-ink-3">{t("upload.compare")}</p>
          <h2 className="mt-1 text-title-1">{mismatches === 0 ? (locale === "hi" ? "सब कुछ मेल खाता है" : "Everything matches") : locale === "hi" ? `${mismatches} स्थिति अलग है` : `${mismatches} placement${mismatches > 1 ? "s differ" : " differs"}`}</h2>
          <p className="mt-2 max-w-[56ch] text-body text-ink-2">
            {mismatches === 0
              ? locale === "hi"
                ? "दस्तावेज़ की हर राशि हमारी गणना से मेल खाती है।"
                : "Every sign in the document matches our calculation."
              : locale === "hi"
                ? "ऐसा आमतौर पर अलग अयनांश, अलग जन्म समय या समय क्षेत्र, या गलत पढ़े गए मान से होता है।"
                : `This usually comes from a different ayanamsha, birth time or time zone, or a misread value. We use ${ayan} ayanamsha.`}
          </p>
        </div>
      </div>

      <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {lag ? <CompareRow orb={null} label={t("kundli.lagna")} doc={signName(lag.e, locale)} ours={`${signName(lag.c, locale)} ${dms(chart.lagna!.degreeInSign)}`} ok={lag.e === lag.c} i={0} /> : null}
        {rows.map((r, i) => (
          <CompareRow
            key={r.id}
            orb={r.id}
            label={planetName(r.id, locale)}
            doc={`${signName(r.e.sign, locale)}${r.e.degree !== undefined ? ` ${dms(r.e.degree)}` : ""}`}
            ours={`${signName(r.c.sign, locale)} ${dms(r.c.degreeInSign)}`}
            ok={r.signMatch}
            note={r.signMatch && r.degDiff !== null && r.degDiff > 0.5 ? `±${r.degDiff.toFixed(1)}°` : undefined}
            i={i + 1}
          />
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Button size="lg" onClick={onSave}>
          {t("upload.saveProfile")}
        </Button>
        <Button size="lg" variant="secondary" onClick={onBack}>
          {t("common.back")}
        </Button>
      </div>
      <p className="mt-4 text-caption text-ink-3">{t("upload.original")}</p>
    </section>
  );
}

function CompareRow({ orb, label, doc, ours, ok, note, i }: { orb: PlanetId | null; label: string; doc: string; ours: string; ok: boolean; note?: string; i: number }) {
  const { t, locale } = useT();
  return (
    <motion.li initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.04 }} className="surface flex items-center gap-3.5 rounded-[22px] p-3.5">
      {orb ? <PlanetOrb id={orb} size={44} /> : <GlassIcon name="kundli" size={44} />}
      <div className="min-w-0 flex-1">
        <p className="text-body font-semibold">{label}</p>
        <p className="truncate text-caption text-ink-2 tnum">
          <span className="text-ink-3">{locale === "hi" ? "दस्तावेज़" : "Doc"}</span> {doc}
          <span className="mx-1.5 text-ink-3">·</span>
          <span className="text-ink-3">Kundli Naksha</span> {ours}
        </p>
      </div>
      {ok ? (
        <Tag tone="mint">
          <Check className="size-3.5" strokeWidth={2.6} aria-hidden />
          {t("upload.match")}
          {note ? ` ${note}` : ""}
        </Tag>
      ) : (
        <Tag tone="rose">{t("upload.differs")}</Tag>
      )}
    </motion.li>
  );
}

function UploadsList() {
  const { t, locale } = useT();
  const uploads = useAppState((s) => s.uploads);
  if (!uploads.length) return null;
  return (
    <section className="mt-12">
      <h2 className="text-title-3">{locale === "hi" ? "आपकी अपलोड की गई फ़ाइलें" : "Your uploaded files"}</h2>
      <ul className="surface mt-3 divide-y divide-line overflow-hidden rounded-[24px]">
        <AnimatePresence initial={false}>
          {uploads.map((u) => (
            <motion.li key={u.id} layout exit={{ opacity: 0, height: 0 }} className="flex items-center gap-3 p-3 ps-3.5">
              <FileTile type={u.mimeType} size={40} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-body-sm font-semibold">{u.fileName}</span>
                <span className="block text-caption text-ink-3">
                  {formatDate(u.createdAt, locale)} · {fileSize(u.size)}
                </span>
              </span>
              <button
                onClick={async () => {
                  const { del } = await import("idb-keyval");
                  await del(u.blobKey, blobStore()).catch(() => {});
                  store.update({ uploads: store.get().uploads.filter((x) => x.id !== u.id) });
                }}
                aria-label={`${t("common.delete")} ${u.fileName}`}
                className="pressable grid size-10 place-items-center rounded-full text-ink-3 hover:bg-rose/10 hover:text-rose"
              >
                <Trash2 className="size-[18px]" strokeWidth={1.9} />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <p className="mt-2 text-caption text-ink-3">
        {t("upload.original")}{" "}
        <Link href="/settings" className="font-semibold text-ink underline decoration-line-2 underline-offset-2">
          {t("nav.settings")}
        </Link>
      </p>
    </section>
  );
}
