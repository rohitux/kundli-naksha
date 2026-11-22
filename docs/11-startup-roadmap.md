# Startup roadmap and open to-dos

Written 12 Nov 2026. Start here to pick up where we left off. Related docs:
- the feature plan is in [07-feature-roadmap.md](07-feature-roadmap.md);
- the SEO and blog program is in [10-seo-program.md](10-seo-program.md);
- the 240-article plan is in [seo/calendar-240.csv](seo/calendar-240.csv).

**Goal:** grow Kundli Naksha from a free-tools site into a full astrology startup, on the scale of AstroSage, while keeping our principles:
- no fear language;
- no gemstone or remedy selling;
- no fake authors, reviews or numbers.

---

## 1. Where we stand (12 Nov 2026)

**Done and live on kundlinaksha.com**
- Accurate engine (Lahiri, whole-sign houses, Vimshottari), modern design, English and Hindi (`/hi`).
- About 20 free Vedic tools: Kundli, matching, dasha, Sade Sati, Moon sign, gochar, Panchang with city pages, Rashifal 2027 and others.
- **20 world tools (added 12 Nov 2026, English only):** tarot, yes/no tarot, angel numbers, dream meanings, palm reading, daily horoscope, birth chart, Big Three, zodiac compatibility, synastry, Venus/Mars/Lilith, moon phase, Mercury retrograde, Saturn return, solar return, Human Design, life path, name numerology, Lo Shu grid, Chinese zodiac. Plus 235 detail pages (tarot cards, sign pairs, angel numbers, dreams, animals, horoscope signs) and a gamified "cosmic passport". See decision log T41.
- **Blog (`/blog`):**
  - 12 categories;
  - articles are scheduled and go live at midnight IST on their date;
  - covers are made in ChatGPT;
  - FAQ and article schema, sitemap, `llms.txt`, robots groups, editorial policy page.
- **64 articles written** (Days 1–8, 11–18 Nov). 176 of the 240 planned are still to write.

**Missing compared with AstroSage**

| AstroSage has | We have |
|---|---|
| Paid reports, talk-to-astrologer, app subscriptions | No payments yet (Kundli Pro shows "coming soon") |
| Accounts and saved charts | No accounts |
| Daily, weekly, monthly and yearly horoscopes | Yearly only (Rashifal 2027) |
| 13 languages | English and Hindi (no Hindi blog yet) |
| 100+ tools | About 40 |
| Big mobile apps | Apps exist in the repo but are not launched |
| 20 years of brand trust | New brand, no named reviewer yet |

---

## 2. Roadmap

> Competitor work: `docs/14-melooha-teardown.md` tears down Melooha (AI Vedic astrology, Razorpay, ₹9,499 flagship, India plus diaspora) and sets out a phased plan — pricing ceiling, credit packs, intent-named reports, funnelling the free tools into the AI, and USD for the diaspora. Phase 0 there is the same Razorpay blocker listed in section 3 below.
> Interaction and retention: `docs/15-engagement-features.md` benchmarks Co–Star, CHANI, The Pattern, Sanctuary, AstroSage and align27 on shipped features and store data, lists what we already have (interactive chart, passport stamps, streaks, profiles, PWA manifest) and what we do not. The two to build first are a personal verdict on today and push notifications — we compute the panchang and dasha data for it already and have no way to deliver it.

### Phase 1: start earning and growing (next 2–3 weeks)

| # | Task | Why | Status |
|---|---|---|---|
| 1 | **Kundli Pro goes live:** Razorpay, sign-in, saved charts, PDF report (₹251) | First revenue; nothing else matters if the site cannot earn | Not started; needs the user's Razorpay account |
| 1b | **Report store — BUILT 13 Nov 2026** at `/reports`: marriage ₹399, career ₹399, Year Ahead 2027 ₹299, baby name ₹199, wedding muhurat ₹499. Free preview, instant generation in the browser, print to PDF, an SEO landing page and a public sample for each | Reports are the second-biggest revenue line for Indian astrology sites and need no astrologer roster | Built; waiting on Razorpay payment pages |
| 2 | **Weekly and monthly rashifal** for 12 signs, English and Hindi | Among AstroSage's biggest traffic pages; our engine already has the transits | Not started |
| 3 | **Hindi blog (`/hi/blog`)** | Hindi search demand is about the size of English, with weaker competition | Not started |
| 4 | **Deepen guide pages:** 27 nakshatras, 12 rashis, 9 planets (about 230 words now; target 1,200+) | Quick win: the pages are already indexed | Not started |
| 5 | **Keep publishing:** Days 9–30 of the calendar | Steady topical authority | Days 9–15 next (see section 4) |

### Phase 2: bring people back daily (1–2 months)

| # | Task | Why |
|---|---|---|
| 6 | **AI "Ask your Kundli" chat**, free tier then paid (an `/ask` route already exists) | Matches our promise: astrology you can actually understand |
| 7 | **Daily personal horoscope** by email or WhatsApp, from the user's Moon sign and dasha | Daily habit; better than generic sign readings |
| 8 | **Mobile app launch** (Expo apps in the repo; a session card was proposed earlier) | Where Indian users spend their time |
| 9 | **More tools:** planets today, Navamsa viewer, Varshphal, Ashtakavarga, shareable match report. Next for the world tools: crafted glass icons instead of emoji, Hindi versions of tarot/numerology/angel numbers, more dream symbols and angel numbers | Each tool is a new search entry point |

### Phase 3: scale (3–6 months)

| # | Task | Why |
|---|---|---|
| 10 | **Talk to a verified astrologer:** vetted experts, clear pricing, no fear selling, no gemstone upsells | Main revenue model for AstroSage and Astrotalk |
| 11 | **More languages:** Marathi, Gujarati, Bengali, then Tamil and Telugu | AstroSage's biggest moat |
| 12 | **Trust:** named Jyotish reviewer panel, team page, press | Google weighs this heavily for astrology content |

**Recommended first build:** #1, Kundli Pro payments plus accounts.

---

## 3. Things only you (the owner) can do

- [ ] Submit `https://kundlinaksha.com/sitemap.xml` in **Google Search Console**.
- [ ] Set up **Bing Webmaster Tools** (import from Search Console) and IndexNow.
- [ ] Add a **www → apex redirect** in Amplify (Domain management).
- [ ] Mark **GA4 conversions**: kundli generated, match done, Pro click (property `G-6W588SEJDT`).
- [ ] Decide the **AI-training bots policy** in `robots.ts`. They are allowed today; search and answer bots stay allowed either way.
- [ ] Create a **Razorpay** account and complete business KYC. Needed for Kundli Pro *and* for the five report payment pages (each payment page's success redirect must be `https://kundlinaksha.com/reports/thank-you?r=<report-slug>`; then set `NEXT_PUBLIC_REPORT_CHECKOUT_MARRIAGE`, `_CAREER`, `_YEAR`, `_BABY` and `_WEDDING` in Amplify).
- [ ] Optional: name a real **Jyotish reviewer** for the editorial policy page.
- [ ] Later: recruit one or two real astrologers for Phase 3.
- [ ] Optional: set `ANTHROPIC_API_KEY` in Amplify to switch on the AI palm-photo reading **and the AI tarot reading** (without it both are simply absent; the guided palm questions and the per-card tarot meanings still work).

---

## 4. Blog: how to continue

**Next batch: Days 9–15 (live 19–25 Nov), 8 articles a day.** Topics, slugs and keywords are in `docs/seo/calendar-240.csv`; filter on the `day` column. Topics include:
- **Calendar dates:** Masik Shivaratri, Amavasya, Purnima and Sankashti 2027.
- **Upcoming events:** Mars retrograde in January 2027; Jupiter returning to Cancer in January 2027.
- **Dashas:** Ketu, Mars, Sun, Moon and Mercury Mahadasha.
- **Houses:** Rahu in the 10th, 1st and 12th; Ketu in the 7th.
- **Divisional charts:** Navamsa, D10, all the vargas, Bhava Chalit.
- **Muhurat:** marriage, griha pravesh and vehicle muhurat 2027.
- **Festivals and puja:** Lohri, Makar Sankranti, Pongal, Vasant Panchami, Maha Shivaratri, Navratri and Lakshmi puja vidhi.
- **Deities:** Lakshmi, Saraswati, Parvati and Kali.
- **Mantras:** Hare Krishna, Ganesh, Lakshmi, Saraswati Vandana and the Dvadashakshari.
- **Yogas and matching:** Raj Yoga, Dhan Yoga, Gajakesari, Budhaditya, Pancha Mahapurusha; Varna and Vashya koota, Porutham, Rajju dosha, Mangal dosha cancellation.

**Writing rules (the generator checks these on every build)**
- One file per article: `apps/web/content/blog/<slug>.md`. Front matter is plain `key: value` lines, with no quotes.
- `seoTitle` is at most 62 characters. `description` is 110–160 characters.
- `primaryKeyword` must be unique across articles. `category` must be one of the 12.
- `cover` must exist and needs `coverAlt`.
- Every article needs a `## Frequently asked questions` section (each question as `###`) and a `## References` section.
- Percent-encode `(` and `)` in Wikipedia URLs (`%28`, `%29`).
- Never link to an article published later than the current one.
- Take dates from the engine (`gocharEvents`, `festivalsBetween`, `findMuhurtas`) via `./node_modules/.bin/jiti`. Never guess dates.
- Jupiter in 2026–27:
  - enters Leo on 31 Oct 2026;
  - turns retrograde on 13 Dec 2026;
  - returns to Cancer on 25 Jan 2027;
  - enters Leo again on 26 Jun 2027;
  - enters Virgo on 26 Nov 2027.
- Saturn enters Aries on 3 Jun 2027 and returns to Pisces on 20 Oct 2027.
- Rahu is in Capricorn from 5 Dec 2026 to 24 Jun 2028.
- Tone: calm. Remedies are described as devotional choices, never requirements, and we never sell them.

**Covers (ChatGPT)**
- Use the ChatGPT chat "Create Kundli Cover Image" in Chrome.
- House style:
  - deep indigo-violet night sky, glass and gold objects, violet/magenta glow;
  - subject on the right two-thirds;
  - no text.
- Devotional topics are warmer, with diyas. Deities appear as a serene, respectful glowing golden silhouette, never cartoonish.
- Save, resize to **1280×853 WebP at quality 80**, and put it at `apps/web/public/blog/covers/<slug>.webp`.

**Before pushing**
- Run `npm run typecheck` and a production build.
- Update the status line in `docs/10-seo-program.md` and the tracker workbook in `docs/seo/`.

---

## 5. Deploy notes (AWS Amplify)

- Push with `git push origin HEAD:main`; Amplify builds automatically. The app is `d2o1sg27o2s1ov` in ap-southeast-2.
- The build output must stay **under the 220 MiB limit**. On 12 Nov 2026 we went over because of:
  - source maps (now deleted in `amplify.yml`);
  - prerendering every blog page (now capped with `limitParams` and `PRERENDER_LIMIT=3`);
  - large covers (now 1280×853).
- If a build fails on size, check new images first.
- Build commands run from the **repo root**, not `apps/web`. Use `find . -path "*/.next/*"`, not `.next`.
- Future-dated articles return 404 until their date. That is expected, not a bug.

Decision history: `docs/decision-log.md`, entries T37–T40.
