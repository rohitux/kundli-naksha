# SEO, AEO and GEO program: findings, plan and implementation

Started 11 Nov 2026. Companion workbook: [`docs/seo/kundli-naksha-seo-tracker.xlsx`](seo/kundli-naksha-seo-tracker.xlsx) (tabs: Project tracker, Top 20 actions, URL audit, Keyword DB, Keyword map, Competitors, Gap analysis, Calendar 240, AI citation log, Change log). CSV copies sit next to it.

Nothing here promises rankings, traffic or AI citations. It builds the foundation and measures results.

## 1. What was available, and what was not

| Source | Status |
|---|---|
| Site code (Next.js 16, Amplify + CloudFront, GA4 `G-6W588SEJDT`) | Full access; all changes made locally, **not deployed** |
| Live site crawl (888 sitemap URLs) | Done, all 200 |
| Competitor sitemaps and pages | Done (public data only) |
| Google and YouTube autocomplete, India | Done: 17,685 real queries, 5,000 kept after filtering |
| Lighthouse (local, mobile, lab data) | Done for 5 key pages |
| Google Search Console, Bing Webmaster Tools | **Not connected**: owner must verify the domain |
| Keyword Planner, Ahrefs, Semrush | **Not connected**: no search volumes, difficulty or backlink data. The workbook marks these "Not available" instead of guessing |
| PageSpeed Insights API | Daily quota hit; Lighthouse used instead |
| ChatGPT (owner's account, via Chrome) | Used to generate article cover images |

## 2. Baseline (11–12 Nov 2026)

- **Index footprint:** 888 URLs in the sitemap (≈45% Hindi). All return 200 with self-referencing canonicals, a single H1, unique titles and descriptions.
- **Thin pages:** 267 pages under 300 words: 113 Hindi pages, 76 festival pages, all 27 nakshatra guides (~250 words), 25 baby-name pages, 12 rashi and 9 graha guides (~220 words). Competitors' equivalent pages run 1,400–2,600 words.
- **Titles:** 22 over 65 characters.
- **No blog, no articles, no authorship page, no llms.txt, no AI-crawler policy.**
- **Duplicate host:** `www.kundlinaksha.com` returns 200 instead of redirecting. Canonicals point to the apex, which limits the damage; the redirect belongs in Amplify domain settings.
- **Lighthouse mobile (lab):**

| Page | Perf | LCP | CLS | SEO | A11y |
|---|---|---|---|---|---|
| / | 75 | 5.6 s | 0.003 | 100 | 100 |
| /free-kundli | 94 | 3.0 s | 0 | 100 | 96 |
| /kundli-matching | 95 | 2.9 s | 0 | 100 | 96 |
| /panchang/delhi | 88 | 3.8 s | 0 | 100 | 96 |
| /nakshatra/ashwini | 93 | 2.9 s | 0 | 100 | 100 |

  The homepage carried 3.8 MB, about 2.5 MB of it in unoptimised PNG/JPG art.

## 3. Competitor intelligence (summary; detail in the workbook)

| | AstroSage | Vedic Rishi | AstroYogi | Nakshtra Tak |
|---|---|---|---|---|
| Sitemap URLs | none published | 450 | 6,190 | 22,668 |
| Main engine | breadth of tools, 13 languages | Lal Kitab + shop | 2,300-post blog, astrologer pages | 7 languages, vrat pages, per-country city pages, "gyan" articles |
| Sampled article depth | ~2,000+ words | 300–800 | 1,300–2,000, weak headings | ~1,500, strong structure |
| Schema | Organization | none seen | AggregateRating site-wide, Article | Article, FAQPage, Breadcrumb, EducationalOrganization |
| Blocks AI/SEO bots | no | no | no | yes (Ahrefs, Semrush, Bytespider and others) |

**Strongest topical authority:** Nakshtra Tak (structure and schema) and AstroSage (breadth and brand).

**Gaps nobody covers well (our openings):**
- planet-in-house (108 combinations): AstroYogi has 3 posts, the others none;
- planet-in-sign;
- yogas;
- divisional charts (D9, D10);
- career, government-job and foreign-settlement questions, which are top of autocomplete;
- evergreen festival **stories**, **puja vidhi**, **mantra meanings** and **deity stories**. Competitors are strong on festival *dates*, weaker on meaning.

**How we win:** the same intents with more depth, better structure, honest schema, explicit methodology, no fear language and no remedy selling, all linked to free tools that show the calculation.

## 4. Architecture (implemented)

Existing URLs are preserved (no redirects needed). New sections:

```
/blog                         editorial home: search, topics, featured, latest
/blog/category/<topic>        12 topic hubs (crawlable, CollectionPage schema)
/blog/<slug>                  articles: flat URLs, so re-categorising never breaks links
/editorial-policy             authorship, AI use, sourcing and correction policy
/llms.txt                     plain-language site map for AI assistants
```

Topics:
- kundli basics
- kundli matching
- planets and houses
- nakshatras
- dasha and timing
- yogas and doshas
- career, marriage and life
- Vedic astrology basics
- Panchang and muhurat
- **festivals and puja**
- **mantras**
- **deities and stories**

Pillars:
- How to read a Kundli
- 36 Guna Milan
- The 12 houses
- Vimshottari dasha
- What is a nakshatra
- What is Vedic astrology
- Raj yoga
- Career astrology
- Ekadashi vrat rules
- How to chant a mantra
- Dashavatara

Internal-link rules:
- Every article links to its pillar, two or more siblings and one tool.
- Every tool page lists the guides that point to it ("Guides to go deeper").
- Nav has "Learn"; the footer links the blog and the editorial policy.

## 5. How articles are written and published (the "CMS")

- Articles are Markdown files in `apps/web/content/blog/<slug>.md` with a small front-matter block: SEO title, description, primary keyword, quick answer, tools, related articles, CTA and cover image.
- `scripts/gen-blog.mjs` runs before `dev`, `build` and `typecheck`. It compiles the files into the server bundle and **fails the build** on any of these:
  - missing fields;
  - a title over 62 characters;
  - a description outside 110–160 characters;
  - an unknown category;
  - a missing cover file or cover alt text;
  - a broken internal article link;
  - two articles sharing a primary keyword (cannibalisation guard).
- **Scheduling:** an article with a future `published:` date stays hidden (404, not in the sitemap or `llms.txt`) and goes live automatically at midnight IST on that date. Listings refresh hourly, so no redeploy is needed. A `status: draft` file never goes live.
- Each article page has:
  - a quick-answer box;
  - a table of contents (sticky on desktop);
  - Markdown tables and callouts;
  - an FAQ (FAQPage schema);
  - sources;
  - an editorial note;
  - related articles and a tool CTA;
  - BlogPosting and BreadcrumbList schema with dates and a cover image.
- **Covers** are generated in ChatGPT with one fixed house style (deep indigo night sky, glass and gold objects, violet and magenta glow, no text). They are saved as 1280×853 WebP (~110 KB) in `public/blog/covers/` and served through `next/image`. Only the first few articles are prerendered at build time (PRERENDER_LIMIT) and source maps are deleted after the build, which keeps the Amplify output under its 220 MiB cap.

## 6. The 240-article calendar

Day 1 (11 Nov) produced 8 published pillar articles, and Day 3 has the first devotional article (Dev Uthani Ekadashi, live 13 Nov). Days 2–30 (12 Nov – 10 Dec) hold 232 planned slots, each with:
- a unique primary keyword;
- real autocomplete secondary queries;
- format, length and URL;
- the pillar and tool to link;
- an event date for seasonal pieces, which are placed at least 5 days before their date.

| Cluster | Slots |
|---|---|
| Kundli and birth charts (incl. 12 Lagna guides) | 35 |
| Deities and stories | 30 |
| Festivals and puja (story + vidhi, evergreen) | 29 |
| Vedic astrology education (incl. yogas, doshas) | 23 |
| Planets and houses | 22 |
| Nakshatra and dasha | 22 |
| Marriage and compatibility | 22 |
| Mantras (Sanskrit + transliteration + meaning) | 21 |
| Transits and dates (engine-verified) | 19 |
| Career and life | 17 |

Rules:
- **Festival articles are evergreen** (story, meaning, vidhi). Each links to the existing dated page (`/festivals/<year>/<festival>`, `/ekadashi/<year>`), so the two never compete.
- **Transit dates come from our engine.** For example:
  - Rahu enters Capricorn and Ketu enters Cancer on 5 Dec 2026 (mean node);
  - Saturn goes direct on 11 Dec 2026;
  - Saturn enters Aries on 3 Jun 2027;
  - Jupiter returns to exalted Cancer on 25 Jan 2027 and moves into Leo on 26 Jun 2027.
- **Quality over quota.** An article that fails research or fact-checking moves to the backlog with a reason; nothing ships just to fill a slot.
- **Sanskrit mantras** (Vedic and classical texts) are public domain. Articles give the original, a transliteration and the meaning, and cite the source text. Hanuman Chalisa (Tulsidas, 16th century) is also public domain.

Status (15 Nov 2026): 120 of 240 are written, each with a ChatGPT cover at 1280×853 WebP; the other 120 are planned. **The cadence is 4 articles per day**, not 8. The first 40 went out at 8 a day on 11–15 November and stay as published; everything from 16 November runs at 4 a day, so the written half now reaches 6 December and the full 240 land on 5 January 2027. Re-spreading kept every article's link targets publishing no later than the article itself, and left every event-tied piece ahead of its event (the tightest unpublished lead is 19 days). At 4 a day the quality bar needs a writing session most days, with a human editor reading each piece before its date.

## 7. Technical changes (implemented locally)

1. Blog system, editorial policy, 12 category hubs, 9 articles.
2. `robots.txt` with explicit groups:
   - search and answer bots allowed: Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, DuckAssistBot, Applebot;
   - AI-training bots allowed for now: GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot.

   Private app routes stay blocked for all.
3. `llms.txt` (brand facts, methodology, tools, guides, every live article).
4. Sitemap: blog, categories and editorial policy, with `lastModified` for articles.
5. Organization and WebSite schema with `@id`, Hindi alternate name, description, slogan, `knowsAbout` and `areaServed`, referenced as publisher from every article.
6. Images: 3.6 MB → 1.0 MB (same paths, formats and dimensions except the orb, now 360 px wide for a 160 px slot). The originals are in git.
7. `poweredByHeader: false`; `X-Content-Type-Options: nosniff`; `Referrer-Policy: strict-origin-when-cross-origin`. HSTS is left to the owner, since it is a domain-level policy.
8. The proxy returns real 404s for unknown or not-yet-live blog slugs.

## 8. Free-tool strategy

The site already covers almost all of the 10 tools on the brief: Kundli, matching, nakshatra, rashi, Lagna, dasha, Panchang and muhurat. Priorities:

1. **Planetary positions table** as its own indexable page; competitors rank for "planetary positions today". The engine has the data.
2. **Birth-chart interpretation** on the free Kundli (house-by-house plain-language notes), with deeper readings in Kundli Pro.
3. **Upload and understand an existing Kundli PDF** landing page (the app route exists but is blocked in robots); add an indexable explainer page that links into it.
4. **Navamsa (D9) viewer**, linked from the upcoming D9 article.

All of them use the documented method: Lahiri ayanamsha, whole-sign houses and 365.25-day dasha years.

## 9. Off-page authority (plan; nothing sent)

- **Link-worthy assets:**
  - "Accuracy of Indian astrology software: our engine vs Swiss Ephemeris" (we have the test data);
  - an open nakshatra and festival dataset;
  - embeddable Panchang and Ekadashi widgets.
- **Expert contributors:** recruit 1–2 qualified Jyotish reviewers and name them on reviewed articles. This is the biggest trust upgrade available.
- **Digital PR:** festival-season data stories (e.g. "how many weddings fall in Kartik and Margashirsha"), offered to Indian lifestyle desks.
- **Never:** bought links, PBNs, mass forum posting or fake reviews. Outreach needs the owner's approval for every message.

## 10. What the owner needs to do

1. **Deploy** (push to the branch Amplify builds). Nothing in this program is live until then.
2. **Google Search Console:**
   - add a Domain property for `kundlinaksha.com` (DNS TXT record);
   - submit `https://kundlinaksha.com/sitemap.xml`;
   - request indexing for `/blog` and the 8 articles.
3. **Bing Webmaster Tools:** import from Search Console, then enable IndexNow. A key file route can be added once you choose to.
4. **Amplify:** domain management → redirect `www` to the apex (301).
5. **GA4:** mark conversions for these events: Kundli generated, matching run, Kundli Pro purchase.
6. **Decide the AI-training policy:** keep it (default: allowed, for brand familiarity) or opt out. It's a one-line change in `robots.ts`.
7. **Reviewer:** name a qualified Jyotish reviewer if you want reviewer credits on articles.

Never paste passwords or API keys into chat or documents; Search Console verification only needs a DNS record.

## 11. Measurement

- **SEO KPIs** (from Search Console once connected): clicks, impressions, CTR, average position, indexed pages, non-branded clicks and organic landing pages.
- **Business KPIs** (GA4): Kundli generations, matches, Pro purchases, and returning organic users by landing page.
- **AEO/GEO KPIs:** run the AI citation log prompts monthly in ChatGPT, Claude, Perplexity, Gemini, Copilot and Google AI Overviews/AI Mode. Record whether we are cited, who is, and the accuracy. The first run makes sense about 4–6 weeks after deploy and indexing.
- **Weekly review:** pages losing impressions, new autocomplete queries (re-run `suggest.py`), and articles to refresh.
