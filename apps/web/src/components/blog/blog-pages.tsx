import { ArrowRight, BookOpen, CalendarDays, Clock, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InlineMd, Markdown } from "@/components/blog/markdown";
import { BlogSearch } from "@/components/blog/blog-search";
import { Faq, RelatedTools, SitePage } from "@/components/site/site-chrome";
import { type Article, articlesForTool, CATEGORIES, categoryById, fmtDate, liveArticle, liveArticles, relatedTo, tocOf } from "@/lib/blog";
import { breadcrumbLd, faqLd, pageMeta, SITE_NAME, SITE_URL } from "@/lib/site/seo";

export const ORG_ID = `${SITE_URL}/#organization`;
const EDITORIAL = "/editorial-policy";

const articleLd = (a: Article) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${SITE_URL}/blog/${a.slug}#article`,
  headline: a.title,
  description: a.description,
  datePublished: a.published,
  dateModified: a.updated,
  inLanguage: "en-IN",
  articleSection: categoryById(a.category)?.name,
  keywords: [a.primaryKeyword, ...a.secondaryKeywords].join(", "),
  wordCount: a.words,
  mainEntityOfPage: `${SITE_URL}/blog/${a.slug}`,
  image: a.cover ? { "@type": "ImageObject", url: `${SITE_URL}${a.cover}`, width: 1536, height: 1024, caption: a.coverAlt } : `${SITE_URL}/opengraph-image`,
  author: { "@type": "Organization", name: `${SITE_NAME} Editorial Team`, url: `${SITE_URL}${EDITORIAL}` },
  publisher: { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.svg` } },
  ...(a.references.length ? { citation: a.references.map((r) => r.url) } : {}),
});

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

export function ArticleCard({ a, featured = false }: { a: Article; featured?: boolean }) {
  const cat = categoryById(a.category);
  return (
    <Link href={`/blog/${a.slug}`} className={`surface pressable group flex flex-col overflow-hidden rounded-[28px] p-6 ${featured ? "sm:p-8" : ""}`}>
      {a.cover ? (
        <span className={`relative -mx-6 -mt-6 mb-5 block aspect-[3/2] overflow-hidden ${featured ? "sm:-mx-8 sm:-mt-8" : ""}`}>
          <Image src={a.cover} alt={a.coverAlt} fill sizes={featured ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </span>
      ) : null}
      <span className="text-caption font-semibold tracking-wide text-violet uppercase">{cat?.name}</span>
      <span className={`mt-2 font-semibold tracking-[-0.02em] ${featured ? "text-[1.7rem] leading-[1.12] sm:text-[2.1rem]" : "text-title-3"}`}>{a.title}</span>
      <span className={`mt-2 text-ink-2 ${featured ? "text-body-lg" : "line-clamp-3 text-body-sm"}`}>{a.description}</span>
      <span className="mt-auto flex items-center gap-3 pt-5 text-caption text-ink-3">
        <span>{fmtDate(a.updated)}</span>
        <span aria-hidden>·</span>
        <span>{a.minutes} min read</span>
        <ArrowRight className="ms-auto size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

function CategoryChips({ active }: { active?: string }) {
  return (
    <nav aria-label="Blog topics" className="mt-8 flex flex-wrap gap-2">
      <Link href="/blog" className={`rounded-full px-3.5 py-2 text-body-sm font-semibold ${!active ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2 hover:text-ink"}`}>
        All topics
      </Link>
      {CATEGORIES.map((c) => (
        <Link key={c.id} href={`/blog/category/${c.id}`} className={`rounded-full px-3.5 py-2 text-body-sm font-semibold ${active === c.id ? "bg-primary text-on-primary" : "bg-fill-2 text-ink-2 hover:text-ink"}`}>
          {c.name}
        </Link>
      ))}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Blog home                                                           */
/* ------------------------------------------------------------------ */

export const blogIndexMeta: Metadata = pageMeta({
  title: "Vedic Astrology Blog: Kundli, Nakshatra & Dasha Guides",
  description: "Clear, carefully researched guides to reading your Kundli, Kundli matching, nakshatras, dashas, yogas and Panchang, written for people new to Vedic astrology.",
  path: "/blog",
});

export async function BlogIndex() {
  const live = await liveArticles();
  const featured = live.find((a) => a.featured) ?? live[0];
  const rest = live.filter((a) => a !== featured);
  const byCat = CATEGORIES.map((c) => ({ c, items: live.filter((a) => a.category === c.id) })).filter((x) => x.items.length);
  return (
    <SitePage
      crumbs={[{ name: "Blog", href: "/blog" }]}
      jsonLd={[
        breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]),
        { "@context": "https://schema.org", "@type": "Blog", name: `${SITE_NAME} Blog`, url: `${SITE_URL}/blog`, inLanguage: "en-IN", publisher: { "@id": ORG_ID }, blogPost: live.slice(0, 20).map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${SITE_URL}/blog/${a.slug}`, datePublished: a.published })) },
      ]}
    >
      <header className="mt-8 max-w-3xl">
        <p className="text-caption font-semibold tracking-wide text-violet uppercase">The Kundli Naksha journal</p>
        <h1 className="mt-2 text-[2.4rem] leading-[1.04] font-semibold tracking-[-0.04em] sm:text-[3.4rem]">Vedic astrology, explained clearly</h1>
        <p className="mt-4 max-w-[60ch] text-body-lg text-ink-2">Guides to reading your own Kundli: what each house, planet, nakshatra and dasha means, how Kundli matching is scored, and where traditions differ. No jargon left unexplained, and no fear.</p>
        <BlogSearch items={live.map((a) => ({ slug: a.slug, title: a.title, description: a.description, category: categoryById(a.category)?.name ?? "", keywords: [a.primaryKeyword, ...a.secondaryKeywords].join(" ") }))} />
      </header>
      <CategoryChips />
      {featured ? (
        <section className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_1fr]" aria-label="Featured and latest">
          <ArticleCard a={featured} featured />
          <div className="grid gap-4">
            {rest.slice(0, 2).map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        </section>
      ) : (
        <p className="mt-10 text-body text-ink-2">The first articles are on their way.</p>
      )}
      {rest.length > 2 ? (
        <section className="mt-14">
          <h2 className="text-title-2">Latest articles</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.slice(2, 26).map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        </section>
      ) : null}
      <section className="mt-14">
        <h2 className="text-title-2">Browse by topic</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {byCat.map(({ c, items }) => (
            <div key={c.id} className="surface flex flex-col rounded-[28px] p-6">
              <Link href={`/blog/category/${c.id}`} className="text-title-3 hover:underline">
                {c.name}
              </Link>
              <p className="mt-1.5 text-body-sm text-ink-2">{c.blurb}</p>
              <ul className="mt-4 flex flex-col gap-2 text-body-sm">
                {items.slice(0, 4).map((a) => (
                  <li key={a.slug}>
                    <Link href={`/blog/${a.slug}`} className="font-semibold text-ink hover:text-violet">
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={`/blog/category/${c.id}`} className="mt-auto inline-flex items-center gap-1.5 pt-4 text-body-sm font-semibold text-violet">
                All {c.name.toLowerCase()} articles <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          ))}
        </div>
      </section>
      <EditorialNote />
      <RelatedTools hrefs={["/free-kundli", "/kundli-matching", "/nakshatra-calculator", "/dasha-calculator", "/moon-sign-calculator", "/panchang"]} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Category hub                                                        */
/* ------------------------------------------------------------------ */

export async function categoryMeta(id: string): Promise<Metadata> {
  const c = categoryById(id);
  if (!c) return {};
  const empty = !(await liveArticles()).some((a) => a.category === c.id);
  return {
    // An empty hub stays out of the index until its first article goes live.
    ...(empty ? { robots: { index: false, follow: true } } : {}),
    ...pageMeta({ title: `${c.name}: Vedic Astrology Guides`, description: `${c.blurb} Clear explanations from the Kundli Naksha editorial team, with free tools to check your own chart.`, path: `/blog/category/${c.id}` }),
  };
}

export async function CategoryPage({ id }: { id: string }) {
  const c = categoryById(id);
  if (!c) notFound();
  const items = (await liveArticles()).filter((a) => a.category === c.id);
  const path = `/blog/category/${c.id}`;
  return (
    <SitePage
      crumbs={[
        { name: "Blog", href: "/blog" },
        { name: c.name, href: path },
      ]}
      jsonLd={[
        breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: c.name, path }]),
        { "@context": "https://schema.org", "@type": "CollectionPage", name: c.name, url: `${SITE_URL}${path}`, description: c.blurb, isPartOf: { "@type": "Blog", url: `${SITE_URL}/blog` }, hasPart: items.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${SITE_URL}/blog/${a.slug}` })) },
      ]}
    >
      <header className="mt-8 max-w-3xl">
        <p className="text-caption font-semibold tracking-wide text-violet uppercase">Topic</p>
        <h1 className="mt-2 text-[2.2rem] leading-[1.06] font-semibold tracking-[-0.035em] sm:text-[3rem]">{c.name}</h1>
        <p className="mt-4 max-w-[60ch] text-body-lg text-ink-2">{c.blurb}</p>
      </header>
      <CategoryChips active={c.id} />
      {items.length ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-body text-ink-2">Articles on this topic are being written. Meanwhile, the free tools below cover it.</p>
      )}
      <RelatedTools hrefs={[c.tool, "/free-kundli", "/kundli-matching", "/tools"].filter((v, i, s) => s.indexOf(v) === i)} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Article                                                             */
/* ------------------------------------------------------------------ */

export async function articleMeta(slug: string): Promise<Metadata> {
  const a = await liveArticle(slug);
  if (!a) return {};
  const base = pageMeta({ title: a.seoTitle, description: a.description, path: `/blog/${a.slug}`, absolute: a.seoTitle.includes("Kundli Naksha") });
  return {
    ...base,
    keywords: [a.primaryKeyword, ...a.secondaryKeywords],
    authors: [{ name: `${SITE_NAME} Editorial Team`, url: EDITORIAL }],
    openGraph: { ...base.openGraph, type: "article", publishedTime: a.published, modifiedTime: a.updated, section: categoryById(a.category)?.name, ...(a.cover ? { images: [{ url: a.cover, width: 1536, height: 1024, alt: a.coverAlt }] } : {}) },
    ...(a.cover ? { twitter: { ...base.twitter, images: [a.cover] } } : {}),
  };
}

function EditorialNote() {
  return (
    <aside className="surface mt-14 flex gap-4 rounded-[28px] p-6">
      <ShieldCheck className="mt-0.5 size-6 shrink-0 text-violet" aria-hidden />
      <div className="text-body-sm text-ink-2">
        <p className="font-semibold text-ink">How we write these guides</p>
        <p className="mt-1">
          Every article explains traditional Vedic astrology as a system of interpretation, not a scientific prediction method. We describe where classical texts and schools differ, name our sources, and never use fear to sell remedies. Read our <Link href={EDITORIAL} className="font-semibold text-ink underline underline-offset-2">editorial policy</Link> and{" "}
          <Link href="/about#methodology" className="font-semibold text-ink underline underline-offset-2">calculation methodology</Link>.
        </p>
      </div>
    </aside>
  );
}

function CtaCard({ a, compact = false }: { a: Article; compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,color-mix(in_oklab,var(--violet)_88%,black),color-mix(in_oklab,var(--rose)_70%,var(--violet)))] text-white ${compact ? "p-5" : "p-6 sm:p-8"}`} data-theme="dark">
      <p className="text-caption font-semibold tracking-wide uppercase opacity-80">Free tool · no sign-up</p>
      <p className={`mt-2 font-semibold tracking-[-0.02em] ${compact ? "text-title-3" : "text-title-2"}`}>{a.cta.text || a.cta.label}</p>
      <Link href={a.cta.href} className="pressable mt-4 inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-body font-semibold text-[#0d0e16]">
        {a.cta.label} <ArrowRight className="size-4" aria-hidden />
      </Link>
    </div>
  );
}

export async function ArticlePage({ slug }: { slug: string }) {
  const live = await liveArticles();
  const a = live.find((x) => x.slug === slug);
  if (!a) notFound();
  const cat = categoryById(a.category);
  const toc = tocOf(a.body);
  const related = relatedTo(a, live);
  const path = `/blog/${a.slug}`;
  const crumbs = [
    { name: "Blog", href: "/blog" },
    ...(cat ? [{ name: cat.name, href: `/blog/category/${cat.id}` }] : []),
    { name: a.title, href: path },
  ];
  return (
    <SitePage
      crumbs={crumbs}
      jsonLd={[articleLd(a), breadcrumbLd([{ name: "Home", path: "/" }, ...crumbs.map((c) => ({ name: c.name, path: c.href }))]), ...(a.faqs.length ? [faqLd(a.faqs)] : [])]}
    >
      <article>
        <header className="mt-8 max-w-3xl">
          {cat ? (
            <Link href={`/blog/category/${cat.id}`} className="text-caption font-semibold tracking-wide text-violet uppercase hover:underline">
              {cat.name}
            </Link>
          ) : null}
          <h1 className="mt-2 text-[2.2rem] leading-[1.06] font-semibold tracking-[-0.035em] sm:text-[3.1rem]">{a.title}</h1>
          <p className="mt-4 max-w-[62ch] text-body-lg text-ink-2">{a.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-body-sm text-ink-3">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="size-4" aria-hidden />
              By{" "}
              <Link href={EDITORIAL} rel="author" className="font-semibold text-ink-2 hover:text-ink">
                Kundli Naksha Editorial Team
              </Link>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-4" aria-hidden />
              {a.updated !== a.published ? (
                <>
                  Updated <time dateTime={a.updated}>{fmtDate(a.updated)}</time>
                </>
              ) : (
                <>
                  Published <time dateTime={a.published}>{fmtDate(a.published)}</time>
                </>
              )}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden />
              {a.minutes} min read
            </span>
          </div>
        </header>

        {a.cover ? (
          <figure className="relative mt-8 aspect-[3/2] max-h-[560px] w-full overflow-hidden rounded-[32px] sm:aspect-[2/1]">
            <Image src={a.cover} alt={a.coverAlt} fill priority sizes="(min-width: 1152px) 1088px, 100vw" className="object-cover" />
          </figure>
        ) : null}

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <section aria-label="Quick answer" className="surface rounded-[24px] border-s-4 border-violet p-5 sm:p-6">
              <p className="text-caption font-semibold tracking-wide text-violet uppercase">Quick answer</p>
              <p className="mt-2 text-body-lg text-ink">
                <InlineMd text={a.answer} />
              </p>
            </section>

            {toc.length > 3 ? (
              <details className="surface mt-6 rounded-[24px] p-5 lg:hidden">
                <summary className="cursor-pointer text-body font-semibold">In this article</summary>
                <ol className="mt-3 flex list-decimal flex-col gap-1.5 ps-5 text-body-sm text-ink-2">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="hover:text-ink">
                        {t.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            ) : null}

            <div className="article-body mt-8">
              <Markdown source={a.body} />
            </div>

            <div className="mt-12 max-w-[70ch]">
              <CtaCard a={a} />
            </div>

            {a.faqs.length ? (
              <div className="max-w-[70ch]">
                <Faq items={a.faqs} />
              </div>
            ) : null}

            {a.references.length ? (
              <section className="mt-12 max-w-[70ch]">
                <h2 className="text-title-2">Sources and further reading</h2>
                <ol className="mt-4 flex list-decimal flex-col gap-2 ps-5 text-body-sm text-ink-2">
                  {a.references.map((r) => (
                    <li key={r.url}>
                      <a href={r.url} rel="noopener" target="_blank" className="font-semibold text-ink underline underline-offset-2">
                        {r.title}
                      </a>
                      {r.note ? <span> — {r.note}</span> : null}
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            <div className="max-w-[70ch]">
              <EditorialNote />
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 flex flex-col gap-5">
              {toc.length > 1 ? (
                <nav aria-label="In this article" className="surface rounded-[24px] p-5">
                  <p className="text-caption font-semibold tracking-wide text-ink-3 uppercase">In this article</p>
                  <ol className="mt-3 flex flex-col gap-2 text-body-sm text-ink-2">
                    {toc.map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="hover:text-ink">
                          {t.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}
              <CtaCard a={a} compact />
            </div>
          </aside>
        </div>
      </article>

      {related.length ? (
        <section className="mt-16">
          <h2 className="text-title-2">Keep reading</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ArticleCard key={r.slug} a={r} />
            ))}
          </div>
        </section>
      ) : null}
      {a.tools.length ? <RelatedTools hrefs={a.tools} /> : null}
    </SitePage>
  );
}

/** "Guides" strip for tool pages: the live articles that point at this tool. */
export async function ToolGuides({ href }: { href: string }) {
  const items = articlesForTool(href, await liveArticles());
  if (!items.length) return null;
  return (
    <section className="mt-12">
      <h2 className="text-title-2">Guides to go deeper</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <ArticleCard key={a.slug} a={a} />
        ))}
      </div>
    </section>
  );
}

