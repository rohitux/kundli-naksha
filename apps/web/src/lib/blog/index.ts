import { cacheLife } from "next/cache";
import { ARTICLES } from "./data.generated";
import type { Article } from "./types";

export type { Article } from "./types";
export { CATEGORIES, categoryById } from "./categories";

/** Today's date in India: articles go live at midnight IST on their publish date. */
export const todayIST = (now = new Date()) => new Date(now.getTime() + 5.5 * 3600000).toISOString().slice(0, 10);

export const isLive = (a: Article, today = todayIST()) => a.status === "published" && a.published <= today;

/** Every article with its live state, for the proxy, sitemap and llms.txt (which run per request). */
export const ALL_ARTICLES = ARTICLES;

/** Live articles, newest first. Cached for an hour so scheduled articles appear without a deploy. */
export async function liveArticles(): Promise<Article[]> {
  "use cache";
  cacheLife("hours");
  const today = todayIST();
  return ARTICLES.filter((a) => isLive(a, today));
}

export async function liveArticle(slug: string) {
  return (await liveArticles()).find((a) => a.slug === slug);
}

/** Related reading: the article's own list first, then the same category, then the newest. */
export function relatedTo(a: Article, live: Article[], n = 3) {
  const pick = [...a.related.map((s) => live.find((x) => x.slug === s)), ...live.filter((x) => x.category === a.category), ...live].filter((x): x is Article => !!x && x.slug !== a.slug);
  return [...new Map(pick.map((x) => [x.slug, x])).values()].slice(0, n);
}

/** Articles that name a tool page, for "Guides" links on that tool. */
export function articlesForTool(href: string, live: Article[], n = 3) {
  return live.filter((a) => a.tools.includes(href) || a.cta.href === href).slice(0, n);
}

export const headingId = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

/** H2 headings for the table of contents. */
export const tocOf = (body: string) => [...body.matchAll(/^## (.+)$/gm)].map((m) => ({ id: headingId(m[1]!.replace(/[*`]/g, "")), text: m[1]!.replace(/[*`]/g, "") }));

export const fmtDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
