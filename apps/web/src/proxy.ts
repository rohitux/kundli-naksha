import { type NextRequest, NextResponse } from "next/server";
import { CITIES } from "@/lib/site/cities";
import { BLOG_SLUGS } from "@/lib/blog/slugs.generated";
import { CATEGORIES } from "@/lib/blog/categories";
import { WORLD_SLUGS } from "@/lib/world/slugs";
import { REPORTS } from "@/lib/reports/catalog";
import { FESTIVAL_SLUG_LIST, NAK_SLUG_LIST, PLANET_SLUG_LIST, SIGN_SLUG_LIST, YEAR_LIST } from "@/lib/site/slugs";

const CITY = new Set(CITIES.map((c) => c.slug));
const CATEGORY = new Set<string>(CATEGORIES.map((c) => c.id));
/** An article is live from midnight IST on its publish date. */
const liveArticle = (slug: string) => {
  const a = BLOG_SLUGS[slug];
  return !!a && a[1] === "published" && a[0] <= new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
};
const VALID: Record<string, (parts: string[]) => boolean> = {
  panchang: ([c]) => CITY.has(c!),
  "rahu-kaal": ([c]) => CITY.has(c!),
  choghadiya: ([c]) => CITY.has(c!),
  rashifal: ([s]) => SIGN_SLUG_LIST.includes(s!),
  rashi: ([s]) => SIGN_SLUG_LIST.includes(s!),
  "rashifal-2027": ([s]) => SIGN_SLUG_LIST.includes(s!),
  nakshatra: ([n]) => NAK_SLUG_LIST.includes(n!),
  "baby-names": ([n]) => NAK_SLUG_LIST.includes(n!),
  grahas: ([p]) => PLANET_SLUG_LIST.includes(p!),
  ekadashi: ([y]) => YEAR_LIST.includes(y!),
  blog: ([a, b]) => (a === "category" ? b !== undefined && CATEGORY.has(b) : b === undefined && liveArticle(a!)),
  // design-demo is the noindex route where report design directions are compared; it takes one free segment.
  reports: ([s, x]) => (s === "design-demo" ? true : (x === undefined || x === "sample") && (s === "thank-you" ? x === undefined : REPORTS.some((r) => r.slug === s))),
  horoscope: ([s, x]) => x === undefined && WORLD_SLUGS.horoscope.includes(s!),
  "zodiac-compatibility": ([s, x]) => x === undefined && WORLD_SLUGS.pair.includes(s!),
  "tarot-card-meanings": ([s, x]) => x === undefined && WORLD_SLUGS.tarot.includes(s!),
  "angel-numbers": ([s, x]) => x === undefined && WORLD_SLUGS.angel.includes(s!),
  "dream-meaning": ([s, x]) => x === undefined && WORLD_SLUGS.dream.includes(s!),
  "chinese-zodiac": ([s, x]) => x === undefined && WORLD_SLUGS.animal.includes(s!),
  festivals: ([y, f]) => YEAR_LIST.includes(y!) && (f === undefined || FESTIVAL_SLUG_LIST.includes(f)),
};

/**
 * Unknown cities, signs, years or festivals get a real 404 before rendering.
 * (With Cache Components, a page would otherwise stream its shell with a 200.)
 */
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  // Never touch static files (images, icons, fonts) that share a folder name with a page.
  if (/\.[a-z0-9]+$/i.test(path)) return NextResponse.next();
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "hi") parts.shift();
  const [section, ...rest] = parts;
  const check = section ? VALID[section] : undefined;
  if (check && rest.length > 0 && rest.length <= 2 && !check(rest)) {
    return NextResponse.rewrite(new URL("/not-found-page", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/hi/:path+","/panchang/:path+", "/rahu-kaal/:path+", "/choghadiya/:path+", "/rashifal/:path+", "/rashifal-2027/:path+", "/rashi/:path+", "/nakshatra/:path+", "/baby-names/:path+", "/grahas/:path+", "/ekadashi/:path+", "/festivals/:path+", "/blog/:path+", "/horoscope/:path+", "/zodiac-compatibility/:path+", "/tarot-card-meanings/:path+", "/angel-numbers/:path+", "/dream-meaning/:path+", "/chinese-zodiac/:path+", "/reports/:path+"],
};
