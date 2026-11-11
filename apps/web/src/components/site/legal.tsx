import type { ReactNode } from "react";
import { PageIntro, SitePage } from "./site-chrome";

export const LEGAL_UPDATED = "11 November 2026";
export const CONTACT_EMAIL = "hello@kundlinaksha.com";

export function LegalPage({ title, path, intro, sections }: { title: string; path: string; intro: ReactNode; sections: Array<{ h: string; body: ReactNode }> }) {
  return (
    <SitePage crumbs={[{ name: title, href: path }]}>
      <PageIntro title={title}>{intro}</PageIntro>
      <p className="mt-3 text-caption text-ink-3">Last updated {LEGAL_UPDATED}</p>
      <div className="mt-8 flex max-w-3xl flex-col gap-8">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-title-3">{s.h}</h2>
            <div className="mt-2 text-body text-ink-2 [&_li]:mt-1.5 [&_p+p]:mt-3 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:ps-5">{s.body}</div>
          </section>
        ))}
      </div>
    </SitePage>
  );
}
