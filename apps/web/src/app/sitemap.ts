import type { MetadataRoute } from "next";
import { TOOLS, SIGN_SLUGS } from "@/components/site/site-chrome";
import { CITIES } from "@/lib/site/cities";
import { FESTIVAL_YEARS, majorFestivalIds } from "@/lib/site/festivals";
import { NAK_SLUGS, PLANET_SLUGS } from "@/lib/site/guides";
import { SITE_URL } from "@/lib/site/seo";
import { CATEGORIES, liveArticles } from "@/lib/blog";
import { hiHref } from "@/lib/site/tools-data";
import { WORLD_SLUGS } from "@/lib/world/slugs";
import { REPORTS } from "@/lib/reports/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await liveArticles();
  const u = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]) => ({ url: `${SITE_URL}${path}`, priority, changeFrequency });
  const all = [
    u("/", 1, "daily"),
    u("/tools", 0.9, "weekly"),
    u("/kundli-pro", 0.9, "weekly"),
    u("/hi", 0.8, "weekly"),
    u("/about", 0.5, "monthly"),
    u("/editorial-policy", 0.4, "yearly"),
    u("/blog", 0.9, "daily"),
    // Topic hubs enter the sitemap once they have a live article.
    ...CATEGORIES.filter((c) => articles.some((a) => a.category === c.id)).map((c) => u(`/blog/category/${c.id}`, 0.7, "weekly")),
    ...articles.map((a) => ({ ...u(`/blog/${a.slug}`, 0.8, "monthly"), lastModified: a.updated })),
    ...["/contact", "/privacy", "/terms", "/disclaimer"].map((x) => u(x, 0.3, "yearly")),
    ...TOOLS.filter((t) => !t.href.includes("/delhi") && !t.href.startsWith("/festivals")).map((t) => u(t.href, 0.9, "weekly")),
    // Paid reports.
    u("/reports", 0.95, "weekly"),
    ...REPORTS.flatMap((r) => [u(`/reports/${r.slug}`, 0.9, "weekly"), u(`/reports/${r.slug}/sample`, 0.7, "monthly")]),
    // World tools and their detail pages (English only).
    u("/horoscope", 0.9, "daily"),
    ...WORLD_SLUGS.horoscope.map((s) => u(`/horoscope/${s}`, 0.8, "daily")),
    u("/mars-sign-calculator", 0.8, "monthly"),
    u("/lilith-sign-calculator", 0.7, "monthly"),
    u("/tarot-card-meanings", 0.8, "monthly"),
    ...WORLD_SLUGS.tarot.map((s) => u(`/tarot-card-meanings/${s}`, 0.6, "monthly")),
    ...WORLD_SLUGS.pair.map((s) => u(`/zodiac-compatibility/${s}`, 0.6, "monthly")),
    ...WORLD_SLUGS.angel.map((s) => u(`/angel-numbers/${s}`, 0.6, "monthly")),
    ...WORLD_SLUGS.dream.map((s) => u(`/dream-meaning/${s}`, 0.6, "monthly")),
    ...WORLD_SLUGS.animal.map((s) => u(`/chinese-zodiac/${s}`, 0.6, "monthly")),
    u("/panchang", 0.9, "daily"),
    ...CITIES.flatMap((c) => [u(`/panchang/${c.slug}`, 0.8, "daily"), u(`/rahu-kaal/${c.slug}`, 0.7, "daily"), u(`/choghadiya/${c.slug}`, 0.7, "daily")]),
    u("/rashifal", 0.9, "daily"),
    ...SIGN_SLUGS.flatMap((s) => [u(`/rashifal/${s}`, 0.8, "daily"), u(`/rashi/${s}`, 0.6, "monthly")]),
    u("/gochar", 0.8, "weekly"),
    u("/rashifal-2027", 0.9, "monthly"),
    u("/hi/rashifal-2027", 0.9, "monthly"),
    ...SIGN_SLUGS.flatMap((s) => [u(`/rashifal-2027/${s}`, 0.8, "monthly"), u(`/hi/rashifal-2027/${s}`, 0.8, "monthly")]),
    ...FESTIVAL_YEARS.flatMap((y) => [u(`/festivals/${y}`, 0.8, "monthly"), u(`/ekadashi/${y}`, 0.7, "monthly"), ...majorFestivalIds(y).map((f) => u(`/festivals/${y}/${f}`, 0.7, "monthly"))]),
    ...NAK_SLUGS.flatMap((n) => [u(`/nakshatra/${n}`, 0.6, "monthly"), u(`/baby-names/${n}`, 0.6, "monthly")]),
    ...PLANET_SLUGS.map((p) => u(`/grahas/${p}`, 0.5, "monthly")),
    // Hindi versions of the daily and festival pages.
    u("/hi/panchang", 0.9, "daily"),
    u("/hi/rashifal", 0.9, "daily"),
    u("/hi/gochar", 0.7, "weekly"),
    ...FESTIVAL_YEARS.map((y) => u(`/hi/ekadashi/${y}`, 0.7, "monthly")),
    ...CITIES.flatMap((c) => [u(`/hi/panchang/${c.slug}`, 0.8, "daily"), u(`/hi/rahu-kaal/${c.slug}`, 0.6, "daily"), u(`/hi/choghadiya/${c.slug}`, 0.6, "daily")]),
    ...SIGN_SLUGS.map((s) => u(`/hi/rashifal/${s}`, 0.8, "daily")),
    ...FESTIVAL_YEARS.flatMap((y) => [u(`/hi/festivals/${y}`, 0.8, "monthly"), ...majorFestivalIds(y).map((f) => u(`/hi/festivals/${y}/${f}`, 0.7, "monthly"))]),
    // Hindi calculators, guides and Kundli Pro.
    u("/hi/kundli-pro", 0.8, "weekly"),
    ...TOOLS.filter((t) => hiHref(t.href) !== t.href && !t.href.includes("/delhi") && !t.href.startsWith("/festivals") && !["/panchang", "/rashifal", "/rashifal-2027", "/gochar"].includes(t.href)).map((t) => u(`/hi${t.href}`, 0.8, "weekly")),
    ...SIGN_SLUGS.map((s) => u(`/hi/rashi/${s}`, 0.5, "monthly")),
    ...NAK_SLUGS.flatMap((n) => [u(`/hi/nakshatra/${n}`, 0.5, "monthly"), u(`/hi/baby-names/${n}`, 0.5, "monthly")]),
    ...PLANET_SLUGS.map((p) => u(`/hi/grahas/${p}`, 0.4, "monthly")),
  ];
  // Some tools are also listed above with their own priority: keep the first entry for each URL.
  const seen = new Set<string>();
  return all.filter((e) => !seen.has(e.url) && seen.add(e.url));
}
