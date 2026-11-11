"use client";

import type { Ayanamsha, NodeType } from "@naksha/engine";
import { ChevronRight, Download, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useState } from "react";
import { PlaceCombobox } from "@/components/birth-form";
import { PageHeader, PageSkeleton } from "@/components/shell/page-states";
import { Aurora, Button, cx, GlassIcon, type GlassIconName, Segmented, Select, Switch } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/sheet";
import { LOCALES, useT } from "@/lib/i18n";
import { store, useAppState } from "@/lib/store";
import type { Locale } from "@/lib/types";

function Group({ title, note, children, delay = 0 }: { title: string; note?: ReactNode; children: ReactNode; delay?: number }) {
  return (
    <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", duration: 0.55, bounce: 0.1, delay }}>
      <h2 className="px-1 text-caption font-semibold text-ink-3">{title}</h2>
      <div className="surface mt-2 divide-y divide-line overflow-hidden rounded-[26px]">{children}</div>
      {note ? <p className="mt-2 px-1 text-caption text-ink-3">{note}</p> : null}
    </motion.section>
  );
}

function Row({ icon, label, hint, children, id, stack }: { icon: GlassIconName; label: string; hint?: string; children: ReactNode; id?: string; stack?: boolean }) {
  return (
    <div id={id} className={cx("flex gap-3.5 px-4 py-3.5 sm:px-5", stack ? "flex-col sm:flex-row sm:items-center" : "items-center")}>
      <span className="flex min-w-0 flex-1 items-center gap-3.5">
        <GlassIcon name={icon} size={36} />
        <span className="min-w-0">
          <span className="block text-body font-semibold">{label}</span>
          {hint ? <span className="block text-caption text-ink-3">{hint}</span> : null}
        </span>
      </span>
      <div className={cx("shrink-0", stack && "w-full sm:w-auto")}>{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const { t, locale } = useT();
  const ready = useAppState((s) => s.ready);
  const s = useAppState((st) => st.settings);
  const [confirm, setConfirm] = useState(false);
  const router = useRouter();
  if (!ready) return <PageSkeleton />;

  const exportData = () => {
    const state = store.get();
    const data = JSON.stringify(
      { exportedAt: new Date().toISOString(), app: "Kundli Naksha", profiles: state.profiles, settings: state.settings, conversations: state.conversations, matches: state.matches, learn: state.learn, uploads: state.uploads.map((u) => ({ id: u.id, fileName: u.fileName, mimeType: u.mimeType, size: u.size, createdAt: u.createdAt, profileId: u.profileId })) },
      null,
      2,
    );
    const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `kundlinaksha-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="relative">
      <Aurora tone="ocean" />
      <div className="relative mx-auto max-w-2xl px-5 pb-16 sm:px-8">
        <PageHeader title={t("settings.title")} />

        <div className="mt-8 flex flex-col gap-7">
          <Group title={t("settings.appearance")}>
            <Row icon="learn" label={t("settings.language")} stack>
              <Select value={s.locale} onChange={(e) => store.setSettings({ locale: e.target.value as Locale })} className="w-full sm:w-56" aria-label={t("settings.language")}>
                {LOCALES.map((l) => (
                  <option key={l.code} value={l.code} disabled={!l.ready}>
                    {l.native}
                    {l.code !== "en" ? ` (${l.english})` : ""}
                    {!l.ready ? `, ${t("onboarding.inPreparation")}` : ""}
                  </option>
                ))}
              </Select>
            </Row>
            <Row icon="settings" label={t("settings.theme")} stack>
              <Segmented label={t("settings.theme")} value={s.theme} onChange={(v) => store.setSettings({ theme: v })} options={[{ value: "system", label: t("settings.system") }, { value: "light", label: t("settings.light") }, { value: "dark", label: t("settings.dark") }]} />
            </Row>
            <Row icon="insight" label={t("common.explanationLevel")} stack>
              <Segmented label={t("common.explanationLevel")} value={s.mode} onChange={(m) => store.setSettings({ mode: m })} options={[{ value: "simple", label: t("common.simple") }, { value: "advanced", label: t("common.advanced") }]} />
            </Row>
            <Row icon="kundli" label={t("kundli.chartStyle")} stack>
              <Segmented label={t("kundli.chartStyle")} value={s.chartStyle} onChange={(v) => store.setSettings({ chartStyle: v })} options={[{ value: "north", label: t("kundli.north") }, { value: "south", label: t("kundli.south") }]} />
            </Row>
          </Group>

          <Group title={t("settings.calculation")} delay={0.05}>
            <Row icon="transit" label={t("settings.ayanamsha")} hint={locale === "hi" ? "लाहिड़ी भारत में मानक है।" : "Lahiri is the Indian standard."} stack>
              <Select value={s.ayanamsha} onChange={(e) => store.setSettings({ ayanamsha: e.target.value as Ayanamsha })} className="w-full sm:w-56" aria-label={t("settings.ayanamsha")}>
                <option value="lahiri">Lahiri (Chitrapaksha)</option>
                <option value="raman">B. V. Raman</option>
                <option value="krishnamurti">Krishnamurti (KP)</option>
              </Select>
            </Row>
            <Row icon="dasha" label={t("settings.node")} hint={locale === "hi" ? "मध्यम राहु अधिकांश पंचांगों में प्रयुक्त है।" : "Most almanacs use the mean node."} stack>
              <Segmented label={t("settings.node")} value={s.node} onChange={(v: NodeType) => store.setSettings({ node: v })} options={[{ value: "mean", label: t("settings.meanNode") }, { value: "true", label: t("settings.trueNode") }]} />
            </Row>
            <div id="daily-place" className="flex flex-col gap-3 px-4 py-3.5 sm:px-5">
              <span className="flex items-center gap-3.5">
                <GlassIcon name="panchang" size={36} />
                <span>
                  <span className="block text-body font-semibold">{t("settings.dailyPlace")}</span>
                  {s.dailyPlace ? null : <span className="block text-caption text-ink-3">{t("settings.useBirthplace")}</span>}
                </span>
              </span>
              <PlaceCombobox
                value={s.dailyPlace ? { name: s.dailyPlace.name, detail: "", latitude: s.dailyPlace.latitude, longitude: s.dailyPlace.longitude, timeZone: s.dailyPlace.timeZone } : null}
                onChange={(p) => store.setSettings({ dailyPlace: p ? { name: p.name, latitude: p.latitude, longitude: p.longitude, timeZone: p.timeZone } : null })}
              />
            </div>
          </Group>

          <Group
            title={t("settings.privacy")}
            delay={0.1}
            note={
              locale === "hi"
                ? "आपकी प्रोफ़ाइल, कुंडलियाँ और बातचीत इसी डिवाइस पर रहती हैं। AI से प्रश्न पूछने पर केवल गणना किए गए ग्रह-तथ्य भेजे जाते हैं, आपका नाम, जन्म तिथि या स्थान नहीं।"
                : "Your profiles, charts and conversations stay on this device. When you ask the AI a question, only calculated chart facts are sent: never your name, birth date, time or place."
            }
          >
            <Row icon="ask" label={t("settings.aiMemory")}>
              <Switch checked={s.aiMemory} onChange={(v) => store.setSettings({ aiMemory: v })} label={t("settings.aiMemory")} />
            </Row>
            <Row icon="upload" label={t("settings.exportData")} hint={locale === "hi" ? "JSON फ़ाइल, जिसे आप रख सकते हैं।" : "A JSON file you can keep."}>
              <Button variant="secondary" size="sm" onClick={exportData}>
                <Download className="size-4" strokeWidth={2} aria-hidden />
                <span className="hidden sm:inline">{locale === "hi" ? "निर्यात" : "Export"}</span>
              </Button>
            </Row>
            <button onClick={() => setConfirm(true)} className="flex w-full items-center gap-3.5 px-4 py-3.5 text-start hover:bg-rose/5 sm:px-5">
              <span className="grid size-9 place-items-center rounded-full bg-rose/15 text-rose">
                <Trash2 className="size-[18px]" strokeWidth={2} />
              </span>
              <span className="flex-1 text-body font-semibold text-rose">{t("settings.deleteAll")}</span>
            </button>
          </Group>

          <Group title={locale === "hi" ? "कुंडली नक्शा के बारे में" : "About Kundli Naksha"} delay={0.15}>
            {(
              [
                ["/about", t("settings.about"), "shield"],
                ["/about#methodology", t("settings.methodology"), "yoga"],
              ] as const
            ).map(([href, label, icon]) => (
              <Link key={href} href={href} className="flex items-center gap-3.5 px-4 py-3.5 hover:bg-hover sm:px-5">
                <GlassIcon name={icon} size={36} />
                <span className="flex-1 text-body font-semibold">{label}</span>
                <ChevronRight className="size-5 text-ink-3" strokeWidth={2} />
              </Link>
            ))}
          </Group>
        </div>
      </div>

      <Sheet
        open={confirm}
        onOpenChange={setConfirm}
        title={t("settings.deleteAll")}
        art={<GlassIcon name="shield" size={48} />}
        footer={
          <div className="flex gap-2">
            <Button variant="secondary" className="flex-1" onClick={() => setConfirm(false)}>
              {t("common.cancel")}
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              onClick={async () => {
                await store.clearAll();
                setConfirm(false);
                router.push("/start");
              }}
            >
              {t("common.delete")}
            </Button>
          </div>
        }
      >
        <p className="text-body">{t("settings.deleteAllConfirm")}</p>
      </Sheet>
    </div>
  );
}
