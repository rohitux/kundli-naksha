"use client";

import { useT } from "@/lib/i18n";
import { Aurora, ButtonLink, EmptyState, GlassIcon, Skeleton } from "../ui/primitives";
import { ProfileSwitcher } from "./app-shell";

export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8" aria-busy>
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="h-4 w-40" />
          <Skeleton className="mt-3 h-9 w-72 max-w-full" />
        </div>
        <Skeleton className="size-11 rounded-full" />
      </div>
      <div className="mt-8 flex gap-2.5">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-[68px] w-[54px] rounded-[22px]" />
        ))}
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <Skeleton className="h-[440px] rounded-[32px]" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-48 rounded-[26px]" />
          <Skeleton className="h-48 rounded-[26px]" />
        </div>
      </div>
    </div>
  );
}

export function NoProfile() {
  const { t } = useT();
  return (
    <div className="relative">
      <Aurora tone="violet" />
      <div className="relative">
        <EmptyState
          art={<GlassIcon name="kundli" size={96} />}
          title={t("kundli.noProfile")}
          body={t("kundli.noProfileBody")}
          actions={
            <>
              <ButtonLink href="/start">{t("kundli.createKundli")}</ButtonLink>
              <ButtonLink href="/upload" variant="secondary">
                {t("kundli.uploadKundli")}
              </ButtonLink>
            </>
          }
        />
      </div>
    </div>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: React.ReactNode; subtitle?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <header className="flex items-start justify-between gap-4 pt-[max(16px,env(safe-area-inset-top))]">
      <div className="min-w-0">
        <h1 className="text-title-1 sm:text-display">{title}</h1>
        {subtitle ? <div className="mt-2 max-w-[62ch] text-body text-ink-2">{subtitle}</div> : null}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {actions}
        <ProfileSwitcher />
      </div>
    </header>
  );
}
