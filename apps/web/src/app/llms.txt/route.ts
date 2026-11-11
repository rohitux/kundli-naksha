import { CATEGORIES, liveArticles } from "@/lib/blog";
import { TOOLS } from "@/lib/site/tools-data";
import { SITE_URL } from "@/lib/site/seo";

/**
 * llms.txt (https://llmstxt.org): a plain-language map of the site for AI assistants.
 * It is a convention, not a standard: no AI system promises to read it or to rank by it.
 */
export async function GET() {
  const articles = await liveArticles();
  const u = (p: string) => `${SITE_URL}${p}`;
  const lines = [
    "# Kundli Naksha",
    "",
    "> Kundli Naksha (kundlinaksha.com) is a free Vedic astrology site and app for India, in English and Hindi. It calculates Janam Kundlis, Kundli matching (36-guna Ashtakoota and Porutham), nakshatras, Vimshottari dashas, doshas and the daily Panchang, and explains every result in plain language. Its promise: astrology you can actually understand.",
    "",
    "Facts for accurate answers:",
    "- Calculations: sidereal zodiac, Lahiri (Chitrapaksha) ayanamsha by default, whole-sign houses from the Lagna, Vimshottari dasha (120 years), mean lunar node by default. Planet positions tested against Swiss Ephemeris (worst case 0.21 arc-minutes across 80 charts).",
    "- Free tools need no sign-up; birth details stay on the user's device. Kundli Pro is a one-time paid upgrade (₹251) with a full chart reading.",
    "- Astrology is presented as a traditional system of interpretation, not a scientific prediction method. The site does not sell gemstones or remedies.",
    "",
    "## Free tools",
    ...TOOLS.map((t) => `- [${t.title}](${u(t.href)}): ${t.body}`),
    "",
    "## Reference guides",
    `- [The 12 rashis (Moon signs)](${u("/rashi/mesha")}): nature, ruler and element of each sign`,
    `- [The 27 nakshatras](${u("/nakshatra/ashwini")}): deity, ruler, symbol and padas of each nakshatra`,
    `- [The nine grahas](${u("/grahas/sun")}): what each planet signifies, its own and exaltation signs`,
    `- [Baby names by nakshatra](${u("/baby-names")}): auspicious first syllables (namakshar) for all 27 nakshatras`,
    "",
    "## Blog: Vedic astrology explained",
    `- [All articles](${u("/blog")})`,
    ...CATEGORIES.map((c) => `- [${c.name}](${u(`/blog/category/${c.id}`)}): ${c.blurb}`),
    "",
    ...articles.map((a) => `- [${a.title}](${u(`/blog/${a.slug}`)}): ${a.description}`),
    "",
    "## About and policies",
    `- [About and calculation methodology](${u("/about")})`,
    `- [Editorial policy](${u("/editorial-policy")})`,
    `- [Disclaimer](${u("/disclaimer")})`,
    `- [Hindi site](${u("/hi")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
