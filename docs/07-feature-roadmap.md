# Feature roadmap: from accurate Kundli app to daily companion

Written 11 Nov 2026 from six seats at once: CEO, CTO, product manager, market researcher, Jyotish expert and researcher. It builds on `01-product-strategy.md` (verified market findings) and `feature-checklist.md` (what exists today). Prices, targets and demand estimates are **hypotheses to test**, not facts.

---

## 0. The short version

**Where we are.** The calculation engine matches Swiss Ephemeris to under a quarter of an arc-minute. The web, iOS and Android apps cover Kundli, Today, Ask, Match, Panchang, Learn and profiles, all on-device.

**What is missing for daily use.** We have no reason to open the app at a set time (no notifications or widgets). There is no memory of the user's life (journal), no way to bring other people in (invites, sharing, family), and no account to keep data safe across phones.

**What is missing for "most accurate".** Several techniques are absent: the strength systems (Shadbala, Ashtakavarga), the other dasha systems, Jaimini, KP and Tajik. The Panchang lacks a full festival and muhurta layer. And the interpretation rules have not yet been reviewed by astrologers from different schools.

### The 12 features to build next, ranked

| # | Feature | Why it matters | Effort |
|---|---|---|---|
| 1 | Accounts with encrypted cloud sync | Unblocks notifications, family, subscriptions; protects user data across phones | L |
| 2 | Sunrise brief notification (user picks time) + dasha and transit alerts | The daily trigger; turns Today into a habit | M |
| 3 | Home and lock screen widgets (rings, moon phase, Rahu Kaal countdown) | Daily value without opening the app; strongest retention lever on mobile | M |
| 4 | Complete Panchang: Yamaganda, Gulika, Durmuhurta, Varjyam, Amrit Kaal, Choghadiya, Hora, month names, Samvat | Matches what Indian users already check every day in Drik Panchang | M |
| 5 | Festival and vrat calendar with reminders and regional rules | Highest-frequency reason to open a Hindu calendar app | M–L |
| 6 | One-tap journal (mood, event, note), tagged with that day's sky | Gives the app memory; feeds rectification and future insights | S–M |
| 7 | Invite your partner to match + share cards | The main growth loop: every match brings a second person | M |
| 8 | Claude answers live in the apps, with citations to classical texts | Makes Ask genuinely smart while keeping "shows its working" | M |
| 9 | Ashtakavarga and Shadbala | The two strength systems serious users expect; they also improve transit and daily scoring | M |
| 10 | Muhurta finder (marriage, griha pravesh, vehicle, business, naming) | High-intent, high-trust use; strong word of mouth in families | L |
| 11 | Nakshatra-based baby names (Namakshar) | Constant demand in Indian families; brings new parents in | S |
| 12 | Astrologer review council + verified case library | Accuracy you can stand behind publicly; protects the brand | Process |

---

## 1. CEO: the north star and the daily habit

**North star metric:** *weekly engaged charts*. These are people who open a personalised insight about their own chart on three or more days in a week. It rewards real daily value, not notification spam.

**The daily loop** (trigger → action → reward → investment):

1. **Trigger:** a sunrise notification at a time the user picks, a home screen widget, a vrat reminder, a dasha-change alert.
2. **Action:** open Today; a 30-second read with three rings, one insight and the sun path.
3. **Reward:** something true about *their* chart today, with "why", plus tonight's real moon and the day's good and caution windows.
4. **Investment:** one-tap journal, a question in Ask, adding a family member, finishing a lesson. Each makes tomorrow's visit more personal.

**Positioning stays:** accurate, shows its working, private, never fear-selling. That is our moat against consultation marketplaces whose revenue grows with user anxiety (see verified AstroTalk findings in `01-product-strategy.md`).

---

## 2. Jyotish expert and CTO: becoming the most accurate app

"Accurate" has two meanings, and we must be honest about both:

- **Astronomical accuracy** (where the planets are) is measurable. We already match Swiss Ephemeris, and we will keep proving it publicly.
- **Interpretive accuracy** (what a placement means) depends on the school and the text. We will support the major traditions faithfully, cite sources, label disagreements and never claim scientific prediction.

### 2.1 Calculation depth to add

| Area | Feature | Classical basis | Priority |
|---|---|---|---|
| Strength | **Shadbala** (six-fold strength) and **Bhava bala** | BPHS, Shadbala chapters | Next |
| Strength | **Ashtakavarga**: Bhinnashtakavarga per planet, Sarvashtakavarga, Kakshya; transit scoring | BPHS, Ashtakavarga chapters | Next |
| Strength | Vimshopaka bala (strength across vargas), Ishta/Kashta phala | BPHS | Later |
| Dashas | **Yogini** (36-year cycle), **Ashtottari** (108-year, with its applicability rule), Tribhagi | BPHS | Next |
| Dashas | Jaimini **Chara dasha**, Narayana dasha; Kalachakra (expert mode) | Jaimini Sutras, BPHS | Later |
| Jaimini | **Chara karakas** (Atmakaraka to Darakaraka, 7- and 8-karaka schemes), Karakamsha, **Arudha padas** (AL, UL), rashi drishti | Jaimini Sutras | Next |
| Points | Upagrahas: **Gulika and Mandi**, Dhuma and others; special lagnas (Hora, Ghati, Bhava, Indu, Sree) | BPHS | Next |
| Houses | Bhava chalit; Sripati and Placidus cusps as options alongside whole sign | Sripati Paddhati; KP | Next |
| KP system | Placidus cusps, star lord / sub lord (249 subs), significators, ruling planets, KP horary 1–249 | K. S. Krishnamurti's Readers | Later |
| Annual | **Varshaphal (Tajik)**: solar return chart, Muntha, year lord, Sahams, Tajik yogas, Mudda dasha | Tajik Neelakanthi | Next |
| Horary | **Prashna**: Vedic and KP | Prashna Marga; KP | Later |
| Transits | Gochar with **Vedha** (obstruction) points, Murti nirnaya, Ashtakavarga bindus, planetary returns, eclipses falling on natal points | Phaladeepika, BPHS | Next |
| Rectification | Life-event rectification (dasha and transit fit), Tattva shodhana, Pranapada check; uncertainty bands shown everywhere | Classical + modern practice | Next |
| Charts | East Indian (Bengali/Odia) chart style; Bhava chalit view; full varga interpretation for D9 and D10 | Regional practice | Next |
| Matching | **South Indian Porutham** (10 poruthams), Rajju and Vedha doshas, **Papasamya** (dosha balance), Navamsa and 7th-house comparison, regional Mangal dosha rules with cancellations | South Indian practice | Next |
| Muhurta | Engine for Vivah, Griha Pravesh, vehicle, business, Namakaran, Annaprashan, Mundan: Panchanga shuddhi, Tarabala, Chandrabala, Lagna shuddhi, avoiding Vishti, Rahu Kaal, Yamaganda, Gulika | Muhurta Chintamani | Next |
| Names | **Namakshar**: starting syllables for each nakshatra pada, name suggestions in Hindi and English | Traditional syllable table | Now |
| Other traditions | Lal Kitab and Western (tropical/sidereal) as clearly labelled separate modes | Their own sources | Later |

### 2.2 Panchang completeness

These are added to what exists today (tithi, nakshatra, yoga, karana, vara, Rahu Kaal, Abhijit, sunrise and sunset, moonrise):

- **Daily windows:** Yamaganda, Gulika Kaal, Durmuhurta, Varjyam, Amrit Kaal, Brahma muhurta, Choghadiya (day and night), planetary Hora, Gowri Panchangam (South India).
- **Calendar frame:** Amanta and Purnimanta month names, Vikram and Shaka Samvat, Ritu, Ayana, Paksha.
- **Regional solar calendars:** Tamil, Bengali, Malayalam (Kollam) and Odia.
- **Festival and vrat engine:** regional rules (Ekadashi Smarta vs Vaishnava, Sankashti Chaturthi by moonrise, Pradosh at sunset, Navratri, Diwali, Chhath, Pongal, Onam, Bihu and others).
- **Fasting:** start and end (parana) times.
- **Grahan (eclipses):** visibility per city and Sutak times.
- **Validation:** a full year against a published almanac for 20 Indian cities, with differences explained in the methodology doc.

### 2.3 Accuracy programme (the trust layer)

1. **Ephemeris parity:** keep the Swiss Ephemeris test suite; add JPL DE440 spot checks; publish the error budget on an Accuracy page.
2. **Near-boundary flags:** when a planet, Lagna or Moon is within 2′ of a sign or nakshatra edge, say so on every affected reading.
3. **Case library:** at least 500 charts with known life timelines, contributed with consent. Cross-check dashas, vargas and Panchang against two established desktop programs, with differences explained.
4. **Reviewer council:** at least five practising astrologers spanning Parashari (North and South), KP and Jaimini. They sign off every rule, table and template, and their reviews are versioned in the repo.
5. **Conventions, not one truth:** ayanamsha, node, house system, Mangal dosha variant, Ekadashi tradition and Vashya/Yoni table version are all user-selectable with sensible defaults, and every report states which were used.
6. **Reproducibility:** the engine version and conventions are stamped on every chart, report and AI answer.
7. **Source library:** licensed or public-domain translations of BPHS, Brihat Jataka, Saravali, Phaladeepika, Jataka Parijata, Jaimini Sutras and Muhurta Chintamani. Rules link to chapter and verse.

---

## 3. Product manager: features for daily use

| Feature | What the user gets | Platform | Priority |
|---|---|---|---|
| **Sunrise brief** | A personal notification at a chosen time: today's tone, one insight, good and caution windows | iOS, Android, WhatsApp | Now |
| **Widgets** | Today's rings, moon phase, Rahu Kaal countdown, next good muhurta | iOS home/lock, Android | Now |
| **Live Activity** | Rahu Kaal or Abhijit countdown on the lock screen and Dynamic Island | iOS | Next |
| **Apple Watch complication** | Moon phase, tithi, current Hora | watchOS | Later |
| **One-tap journal** | Mood plus optional note or life event, auto-tagged with that day's transits; after 30 days, gentle "patterns you noted" with clear caveats | All | Now |
| **Dasha and transit alerts** | "Your antardasha changes in 14 days", Saturn or Jupiter sign changes, retrogrades, eclipses on your natal points | All | Now |
| **Festival and vrat reminders** | Day-before and morning reminders with fast and parana times | All | Now |
| **Today for my family** | One feed showing each family member's day | All | Next |
| **Weekly and monthly outlook** | A calm summary of the coming period, traceable to transits | All | Next |
| **Birthday and Varshaphal** | A year-ahead reading on each birthday, based on the solar return | All | Next |
| **Daily mantra and Hora timer** | The day lord's mantra with audio and a short meditation timer | All | Next |
| **Gentle streaks** | Visits and lessons, with freezes; never guilt-based | All | Next |
| **Learning paths** | Beginner to advanced tracks, weekly quiz, certificates | All | Next |
| **Elder mode** | Large text, simplified Today, voice read-aloud | All | Later |
| **Siri and Shortcuts** | "What's my Rahu Kaal today?" | iOS | Later |

---

## 4. Market researcher and CEO: connecting more users

| Feature | Growth mechanism | Priority |
|---|---|---|
| **Invite partner to match** | A link that lets the other person enter their details on *their* phone and see the match. Built-in viral loop, consent-first | Now |
| **Share cards** | Story-sized cards: today's rings, your nakshatra, the match score (never birth details) | Now |
| **Family space** | Shared family profiles with each adult's permission; parents can manage children's charts | Next |
| **WhatsApp channel and bot** | Opt-in daily Panchang and personal brief where Indian families already are | Next |
| **Regional languages** | Bengali, Marathi, Gujarati, Tamil, Telugu, Kannada, Malayalam, Punjabi, Odia, each with a native reviewer | Next (4) / Later (5) |
| **Voice-first** | Ask questions and hear answers in Hindi and regional languages | Next |
| **Programmatic SEO** | Pages for every city's daily Panchang, festival dates, nakshatra guides, "free kundli" and "kundli matching" in each language | Next |
| **Community** | Moderated Q&A, study circles, expert AMAs; strict rules against fear and remedy selling | Later |
| **Referral** | Give a friend a month of Plus, get a month | Next |
| **Creator programme** | Astrologers and educators publish verified lessons; revenue share | Later |
| **Diaspora** | Local time zones, overseas festival dates, correct historical offsets (already strong) | Next |

**Research to run before building the big bets:**

1. Interview 20 users per persona (`01-product-strategy.md`).
2. Survey the waitlist on willingness to pay for Plus.
3. Measure demand for WhatsApp vs app notifications.
4. Test whether "invite partner" converts better than "enter their details yourself".

---

## 5. CTO: AI people can trust

| Feature | Detail | Priority |
|---|---|---|
| **Claude in the apps** | Server route with auth and rate limits; on-device interpreter stays as the offline fallback | Now |
| **Citations** | Retrieval over the licensed source library; answers quote chapter and verse beside the placement chips | Next |
| **Two-chart questions** | "How do my chart and my partner's interact?" grounded in both charts' facts | Next |
| **Reports** | Career, marriage, year-ahead and health-free wellbeing reports as designed PDFs, every claim traceable | Next |
| **Voice** | Speech in and out, Hindi first | Next |
| **Handwritten Kundli reading** | Photo of a hand-drawn chart → positions, with a review step | Next |
| **Clarifying questions** | The AI asks for missing context instead of guessing | Next |
| **Evaluation harness** | A question set reviewed by the astrologer council; scores for grounding, safety and tone on every model or prompt change | Now |
| **Memory with control** | Remembers past questions per profile; one tap to view or erase | Next |
| **Safety** | Keep the existing screen (crisis, death, health, finance, pregnancy, guarantees); add self-harm escalation resources per country | Now |

---

## 6. Researcher mode

For people who want to *test* astrology rather than just read it.

- **Opt-in research dataset:** anonymised charts plus self-reported life events. It follows DPDP consent rules and k-anonymity thresholds, and users can withdraw at any time.
- **Query builder:** for example "charts with Saturn in the 7th house" against "reported late marriage", with matched control groups.
- **Honest statistics:** permutation tests, multiple-comparison correction and effect sizes, with plain-language warnings about chance findings.
- **Batch tools:** upload a CSV of births to get charts, dashas, vargas and yogas back, and export to CSV, JSON or a notebook.
- **Convention comparison:** run the same chart under different ayanamshas, nodes and house systems, side by side.
- **Reproducible runs:** every result pins the engine version and conventions.
- **API and academic partnerships:** for universities and serious researchers.

---

## 7. Pro tools for astrologers (B2B)

- **Client records:** client list, notes, consultation history and follow-ups.
- **Rectification workbench:** life events, dasha and transit fit, uncertainty bands.
- **Branded reports:** print-quality, carrying the astrologer's name.
- **Sharing:** send a chart link to a client, who sees it in their own app.
- **Consultations:** scheduling and flat, transparent pricing (no per-minute meter), with an in-app code of ethics (no fear selling, no gemstone upsell).
- **Verified profiles:** credentials and reviews, with the review council as a quality signal.
- **Engine API:** license the calculation engine to other apps and websites.

---

## 8. CTO: platform and scale

| Area | Plan |
|---|---|
| **Accounts and sync** | Postgres schema already designed (`03-technical-architecture.md`). Encrypted at rest; birth details end-to-end encrypted, with the key held on the device and in a recovery phrase |
| **Offline-first** | Keep on-device calculation; sync as a background merge |
| **Notifications** | APNs and FCM through Expo; scheduling on the device where possible (sunrise brief, vrat), server only for alerts that need it |
| **Releases** | EAS Build and Submit to TestFlight, App Store and Play; EAS Update for over-the-air fixes; GitHub Actions running tests on every change |
| **Observability** | Crash and performance monitoring; privacy-first product analytics (self-hostable); feature flags and remote config for safe rollouts and experiments |
| **Engine** | Keep the pure TypeScript engine shared across web, iOS, Android and server; consider WASM for batch research jobs |
| **Public web** | Static generation and CDN for SEO pages; the web app stays a PWA with offline caching |
| **API** | Versioned REST API with keys and quotas for B2B and research |
| **Admin console** | Content, translations, reviewer sign-off, festival rule tables, feature flags |
| **Compliance** | DPDP: consent manager, data-principal rights (access, correction, erasure), breach process, children's consent. GDPR for diaspora users. Annual security review |
| **Accessibility** | WCAG AA on web; Dynamic Type, VoiceOver and TalkBack on mobile |
| **Performance budgets** | Cold start under 2 s on mid-range Android; chart calculation under 50 ms |

---

## 9. CEO: business model

**Free forever** (the trust base): Kundli, Today, Panchang, basic matching, on-device answers, learning, one family profile set.

| Revenue line | What it includes | Price (hypothesis to test) |
|---|---|---|
| **Kundli Naksha Plus** subscription | Claude answers with citations, advanced techniques (Ashtakavarga, Shadbala, Varshaphal, KP, Jaimini), unlimited family profiles, PDF reports, widgets themes, research exports | India ₹149/month or ₹999/year; diaspora ~US$4.99/month |
| **One-time reports** | Marriage, career, year-ahead, baby names | ₹199–₹499 each |
| **Pro for astrologers** | Section 7 tools | ₹999/month |
| **Consultations** | Verified astrologers, flat fee per session, platform commission | Commission 15–25% |
| **Engine API** | B2B licensing | Usage-based |

**We will never sell:** gemstones or "remedy" products, fear-based notifications, death or illness predictions, guaranteed outcomes, or per-minute anxiety billing.

---

## 10. Roadmap

Effort: S = days, M = 1–3 weeks, L = 4+ weeks for a small team.

### Now (next 6 weeks)

Status as of 11 Nov 2026: ✅ built and tested · 🔒 needs an account, key or service only the owner can set up · ⏳ not started.

1. 🔒 Accounts and encrypted sync (L): needs a hosting provider and database (schema in `03-technical-architecture.md`)
2. 🔒 Analytics, crash reporting, feature flags (S): needs a provider account and keys
3. ✅ Sunrise brief notification, dasha alerts (M): scheduled on the device, 14 days ahead, rebuilt on every app open; festival and vrat reminders from the Festivals list. Transit alerts ⏳
4. ⏳ iOS and Android widgets (M): needs a native widget extension (next native milestone)
5. ✅ Complete Panchang daily windows and calendar frame (M): Yamaganda, Gulika, Durmuhurta, Varjyam, Amrit Kaal, Brahma muhurta, Choghadiya, Hora, Amanta/Purnimanta months with Adhika detection, Samvat, Ritu, Ayana
6. ✅ Festival and vrat calendar with reminders, North India rules first (M–L): 34 festivals, Ekadashis with names and parana, monthly vrats, sankrantis; checked against 17 published dates
7. ✅ One-tap journal (S–M): mood, tags and note, saved with that day's sky and dasha; personal patterns after 7 days (mobile)
8. ✅ Partner match invite and share cards (M): `naksha://invite` link adds the partner in one tap; share cards for today's sky and the chart (no birth details)
9. 🔒 Claude in the apps (M): needs a server and an API key; the on-device interpreter remains the fallback
10. ✅ Namakshar baby names (S): syllable table and 180 curated names
11. 🔒 Reviewer council and case library kickoff (process): needs qualified Jyotish reviewers; methodology tables are ready for sign-off in `04-calculation-methodology.md`
12. 🔒 TestFlight and Play internal testing via EAS (S): needs the owner's Expo account; builds are installed directly for now

### Next (6–16 weeks)

- **Accuracy depth:** ✅ Ashtakavarga (BAV, SAV, transit bindus), ✅ Yogini dasha, ✅ Jaimini karakas, Karakamsha and Arudhas, ✅ Gulika, Mandi and Bhrigu Bindu, ✅ Varshaphal (solar return, Muntha, Mudda dasha). ⏳ Shadbala, Ashtottari, Vedha in transits, rectification v1, East Indian charts.
- **Muhurta and matching:** ✅ muhurta finder (10 activities, personal Tarabala/Chandrabala, clean windows); ✅ Porutham and Papasamya. ⏳ regional festival rules.
- **AI and reports:** ⏳ citations, two-chart questions, designed PDF reports, Hindi voice.
- **Reach:** ⏳ four more languages (need native reviewers), WhatsApp channel (needs a business account), programmatic SEO, Live Activities.
- **Revenue:** 🔒 Plus subscription and one-time reports (need App Store, Play and payment accounts).

### Later (4–12 months)

- **More systems:** KP system and Prashna; Lal Kitab and Western modes.
- **Research and pro:** researcher mode and API; pro tools and consultations with a code of ethics.
- **Community:** community and creator programme.
- **Reach and access:** remaining languages, Apple Watch, elder mode, family space at scale.

---

## 11. Metrics and experiments

| Stage | Metric | First experiment |
|---|---|---|
| Activation | % of installs that create a chart; % that open a detail sheet in session 1 | Shorter onboarding vs current |
| Habit | Weekly engaged charts; D1, D7, D30 retention; notification opt-in rate | Sunrise brief at user-chosen time vs fixed 7 am |
| Depth | Journal entries per week; questions per user; lessons completed | Journal prompt on Today vs in notification |
| Growth | Invites sent per matcher; invite acceptance; share-card taps | Invite-first vs enter-both-yourself |
| Trust | Reports of calculation disagreement; AI grounding score; answer ratings | Citations visible vs collapsed |
| Revenue | Paywall view → trial → paid; churn; refund rate | Annual-first vs monthly-first paywall |

Targets are set after two weeks of baseline data. We never optimise notification taps alone.

---

## 12. Risks and guardrails

- **Interpretive overreach:** every reading carries its rule and source, plus the line "traditional interpretation, not scientific prediction".
- **Data sensitivity:** birth details identify people. End-to-end encrypt them, minimise what goes to servers, and keep the on-device path.
- **School conflicts:** make conventions selectable and say which are in use; never present one school as the only truth.
- **Notification fatigue:** the user controls every alert type; quiet hours; frequency caps.
- **Marketplace incentives:** flat pricing and a public ethics code, and remove astrologers who sell fear or products.
- **Content quality at scale:** nothing interpretive ships without council sign-off; Hindi and regional text are reviewed by native speakers.
