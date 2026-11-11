import type { ReactNode } from "react";
import { GlassIcon } from "@/components/ui/primitives";
import type { Lang } from "@/lib/site/lang";
import { breadcrumbLd, faqLd, toolLd } from "@/lib/site/seo";
import { ToolGuides } from "@/components/blog/blog-pages";
import { Faq, PageIntro, ProExtras, RelatedTools, Section, SitePage, toneOf, TOOLS } from "./site-chrome";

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
      alternate={hi ? { href: p.path, label: "English" } : { href: `/hi${p.path}`, label: "हिन्दी" }}
      crumbs={[root, { name: p.crumb, href: self }]}
      jsonLd={[toolLd(p.title, self, p.description), faqLd(p.faqs), breadcrumbLd([{ name: hi ? "होम" : "Home", path: hi ? "/hi" : "/" }, { name: root.name, path: root.href }, { name: p.crumb, path: self }])]}
    >
      <PageIntro eyebrow={p.eyebrow} title={p.title} art={tool ? <GlassIcon name={tool.icon} size={84} /> : undefined} tone={tool ? toneOf(tool.icon) : undefined}>
        {p.intro}
      </PageIntro>
      {p.tool}
      {p.explain?.map((e) => (
        <Section key={e.title} title={e.title}>
          <div className="prose-read">{e.body}</div>
        </Section>
      ))}
      {p.proExtras ? <ProExtras items={p.proExtras} lang={lang} /> : null}
      {hi ? null : <ToolGuides href={p.path} />}
      <Faq items={p.faqs} lang={lang} />
      <RelatedTools hrefs={p.related} lang={lang} />
    </SitePage>
  );
}
