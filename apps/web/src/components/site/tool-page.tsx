import { type ReactNode, Suspense } from "react";
import type { Lang } from "@/lib/site/lang";
import { breadcrumbLd, faqLd, toolLd } from "@/lib/site/seo";
import { ToolGuides } from "@/components/blog/blog-pages";
import { Passport } from "@/components/world/kit";
import { WorldIcon } from "@/components/world/world-icon";
import { Faq, hiHref, PageIntro, ProExtras, RelatedTools, Section, SitePage, ToolGlyph, toneOf, TOOLS } from "./site-chrome";

export interface ToolPageProps {
  /** The English path, e.g. "/free-kundli". The Hindi page lives at "/hi" + path. */
  path: string;
  crumb: string;
  eyebrow: string;
  title: string;
  intro: ReactNode;
  description: string;
  tool: ReactNode;
  explain?: Array<{ title: string; body: ReactNode }>;
  faqs: Array<{ q: string; a: string }>;
  related: string[];
  proExtras?: Array<{ title: string; body: string }>;
  lang?: Lang;
  /** Extra content after the explainer sections (e.g. a server-rendered table). */
  after?: ReactNode;
  /** Icon for pages that share a tool entry (e.g. Mars and Lilith use the Venus tool's). */
  art?: string;
}

export function ToolPage(p: ToolPageProps) {
  const hi = p.lang === "hi";
  const lang: Lang = hi ? "hi" : "en";
  const tool = TOOLS.find((t) => t.href === p.path);
  const self = hi ? `/hi${p.path}` : p.path;
  const root = hi ? { name: "मुफ़्त टूल", href: "/hi" } : { name: "Free tools", href: "/tools" };
  return (
    <SitePage
      lang={lang}
      alternate={hi ? { href: p.path, label: "English" } : hiHref(p.path) !== p.path ? { href: `/hi${p.path}`, label: "हिन्दी" } : undefined}
      crumbs={[root, { name: p.crumb, href: self }]}
      jsonLd={[toolLd(p.title, self, p.description), faqLd(p.faqs), breadcrumbLd([{ name: hi ? "होम" : "Home", path: hi ? "/hi" : "/" }, { name: root.name, path: root.href }, { name: p.crumb, path: self }])]}
    >
      <PageIntro eyebrow={p.eyebrow} title={p.title} art={tool ? <ToolGlyph t={tool} size={84} /> : p.art ? <WorldIcon name={p.art} size={84} /> : undefined} tone={tool ? toneOf(tool.icon) : undefined}>
        {p.intro}
      </PageIntro>
      {p.tool}
      {p.after}
      {p.explain?.map((e) => (
        <Section key={e.title} title={e.title}>
          <div className="prose-read">{e.body}</div>
        </Section>
      ))}
      {p.proExtras ? <ProExtras items={p.proExtras} lang={lang} /> : null}
      {hi ? null : (
        <Suspense fallback={null}>
          <ToolGuides href={p.path} />
        </Suspense>
      )}
      <Faq items={p.faqs} lang={lang} />
      <RelatedTools hrefs={p.related} lang={lang} />
      {tool?.art || p.art ? <Passport current={p.path} compact /> : null}
    </SitePage>
  );
}
