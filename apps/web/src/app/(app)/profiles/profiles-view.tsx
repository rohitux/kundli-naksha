"use client";

import { Check, Pencil, Plus, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { BirthForm } from "@/components/birth-form";
import { Avatar } from "@/components/shell/app-shell";
import { PageHeader, PageSkeleton } from "@/components/shell/page-states";
import { Aurora, Button, cx, GlassIcon, Tag, ZodiacIcon } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/sheet";
import { getChart } from "@/lib/chart-hooks";
import { formatBirthDate, formatBirthTime, signName } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { store, useAppState } from "@/lib/store";
import type { Profile } from "@/lib/types";

export function ProfilesView() {
  const { t, locale } = useT();
  const ready = useAppState((s) => s.ready);
  const profiles = useAppState((s) => s.profiles);
  const activeId = useAppState((s) => s.activeProfileId);
  const settings = useAppState((s) => s.settings);
  const params = useSearchParams();
  const router = useRouter();
  const [editing, setEditing] = useState<Profile | "new" | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Profile | null>(null);

  const wantsNew = params.get("new") === "1";
  const target = editing ?? (wantsNew ? "new" : null);
  const closeEditor = () => {
    setEditing(null);
    if (wantsNew) router.replace("/profiles", { scroll: false });
  };

  if (!ready) return <PageSkeleton />;

  return (
    <div className="relative">
      <Aurora tone="gold" />
      <div className="relative mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <PageHeader title={t("profiles.title")} subtitle={t("profiles.subtitle")} />

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          <AnimatePresence initial={false}>
            {profiles.map((p, i) => {
              const active = p.id === activeId;
              let lagna: number | null = null;
              let moon: number | null = null;
              try {
                const c = getChart(p, settings);
                lagna = c.lagna?.sign ?? null;
                moon = c.planets.find((x) => x.id === "moon")!.sign;
              } catch {}
              return (
                <motion.li
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ type: "spring", duration: 0.5, bounce: 0.15, delay: i * 0.04 }}
                  className={cx("surface relative flex flex-col overflow-hidden rounded-[28px] p-5", active && "shadow-[0_0_0_2px_var(--violet),var(--shadow-lg)]")}
                >
                  {active ? <div className="pointer-events-none absolute -top-20 -end-20 size-56 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--violet)_30%,transparent),transparent)]" aria-hidden /> : null}
                  <div className="relative flex items-start gap-4">
                    <span className="relative">
                      <Avatar profile={p} size={60} />
                      {active ? (
                        <span className="absolute -end-0.5 -bottom-0.5 grid size-6 place-items-center rounded-full border-[3px] border-card bg-violet text-white">
                          <Check className="size-3" strokeWidth={3.2} />
                        </span>
                      ) : null}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-title-3">{p.name}</p>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        <Tag>{t(`relation.${p.relation}`)}</Tag>
                        {active ? <Tag tone="violet">{t("profiles.active")}</Tag> : null}
                        {p.source === "uploaded" ? <Tag tone="sky">{locale === "hi" ? "अपलोड" : "Uploaded"}</Tag> : null}
                      </div>
                    </div>
                    <div className="-me-2 -mt-1 flex">
                      <button onClick={() => setEditing(p)} aria-label={`${t("common.edit")} ${p.name}`} className="pressable grid size-10 place-items-center rounded-full text-ink-3 hover:bg-hover hover:text-ink">
                        <Pencil className="size-[17px]" strokeWidth={2} />
                      </button>
                      <button onClick={() => setConfirmDelete(p)} aria-label={`${t("common.delete")} ${p.name}`} className="pressable grid size-10 place-items-center rounded-full text-ink-3 hover:bg-rose/10 hover:text-rose">
                        <Trash2 className="size-[17px]" strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                  <p className="relative mt-4 text-body-sm text-ink-2 tnum">
                    {formatBirthDate(p.birth.date, locale)}
                    {p.birth.time ? ` · ${formatBirthTime(p.birth.time, locale)}` : ` · ${t("kundli.timeUnknown").toLowerCase()}`}
                    {p.birth.placeName ? ` · ${p.birth.placeName.split(",")[0]}` : ""}
                  </p>
                  <div className="relative mt-3 grid grid-cols-2 gap-2">
                    {(
                      [
                        [t("kundli.lagna"), lagna],
                        [t("kundli.moonSign"), moon],
                      ] as const
                    ).map(([k, sign]) => (
                      <div key={k} className="flex items-center gap-2.5 rounded-[18px] bg-card-2 p-2.5">
                        {sign !== null ? <ZodiacIcon sign={sign} size={34} /> : <span className="grid size-[34px] place-items-center rounded-full bg-card-3 text-ink-3">?</span>}
                        <span className="min-w-0">
                          <span className="block text-micro font-semibold text-ink-3">{k}</span>
                          <span className="block truncate text-body-sm font-semibold">{sign !== null ? signName(sign, locale) : "—"}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                  {!active ? (
                    <Button variant="secondary" size="sm" className="relative mt-4 self-start" onClick={() => store.update({ activeProfileId: p.id })}>
                      {t("profiles.setActive")}
                    </Button>
                  ) : null}
                </motion.li>
              );
            })}
          </AnimatePresence>
          <motion.li layout>
            <button onClick={() => setEditing("new")} className="pressable group flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-3 rounded-[28px] border-2 border-dashed border-line-2 p-5 text-center transition-colors hover:border-violet hover:bg-hover">
              <span className="relative">
                <GlassIcon name="profile" size={64} />
                <span className="absolute -end-1 -bottom-1 grid size-7 place-items-center rounded-full bg-primary text-on-primary transition-transform group-hover:rotate-90">
                  <Plus className="size-4" strokeWidth={2.6} />
                </span>
              </span>
              <span className="text-title-3">{t("nav.addProfile")}</span>
              <span className="max-w-[28ch] text-body-sm text-ink-2">{locale === "hi" ? "परिवार और मित्रों की कुंडलियाँ एक जगह रखें।" : "Keep charts for family and friends in one place."}</span>
            </button>
          </motion.li>
        </ul>
      </div>

      <Sheet open={target !== null} onOpenChange={(o) => !o && closeEditor()} title={target === "new" ? t("nav.addProfile") : t("common.edit")} art={<GlassIcon name="profile" size={48} />}>
        {target ? (
          <BirthForm
            mode={target !== "new" && target.relation === "self" ? "self" : "other"}
            initial={target === "new" ? null : target}
            submitLabel={target === "new" ? t("birth.create") : t("birth.saveChanges")}
            onSubmit={(p) => {
              store.upsertProfile(p);
              closeEditor();
            }}
          />
        ) : null}
      </Sheet>

      <Sheet
        open={confirmDelete !== null}
        onOpenChange={(o) => !o && setConfirmDelete(null)}
        title={t("common.delete")}
        art={confirmDelete ? <Avatar profile={confirmDelete} size={48} /> : null}
        footer={
          <div className="flex gap-2">
            <Button variant="secondary" className="flex-1" onClick={() => setConfirmDelete(null)}>
              {t("common.cancel")}
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              onClick={() => {
                if (confirmDelete) store.removeProfile(confirmDelete.id);
                setConfirmDelete(null);
              }}
            >
              <Trash2 className="size-4" strokeWidth={2} aria-hidden />
              {t("common.delete")}
            </Button>
          </div>
        }
      >
        <p className="text-body">{confirmDelete ? t("profiles.deleteConfirm", { name: confirmDelete.name }) : null}</p>
      </Sheet>
    </div>
  );
}
