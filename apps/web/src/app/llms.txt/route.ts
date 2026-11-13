import { CATEGORIES, liveArticles } from "@/lib/blog";
import { TOOLS } from "@/lib/site/tools-data";
import { REPORTS } from "@/lib/reports/catalog";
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
    "## Paid reports (one-time, no subscription)",
    "- Each report is generated from the visitor's own birth chart in their browser, shown as a free preview, then unlocked with a single payment and saved as a PDF. No gemstones or remedies are sold.",
    ...REPORTS.map((r) => `- [${r.title}](${u(`/reports/${r.slug}`)}): ${r.tagline} ₹${r.price} one-time. Sample: ${u(`/reports/${r.slug}/sample`)}`),
    "",
    "## Free Vedic tools",
    ...TOOLS.filter((t) => !t.art).map((t) => `- [${t.title}](${u(t.href)}): ${t.body}`),
    "",
    "## World astrology, tarot and numerology tools",
    "- Western tools use the tropical zodiac with Placidus houses, the true node and mean Black Moon Lilith; Chinese zodiac signs use the exact Chinese New Year date; Human Design uses the standard 64-gate wheel starting at 2° Aquarius.",
    ...TOOLS.filter((t) => t.art).map((t) => `- [${t.title}](${u(t.href)}): ${t.body}`),
    `- [Tarot card meanings](${u("/tarot-card-meanings")}): all 78 cards, upright and reversed`,
    `- [Zodiac compatibility pairs](${u("/zodiac-compatibility/aries-and-leo")}): all 78 Sun-sign pairs`,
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
