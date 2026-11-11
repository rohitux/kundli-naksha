# Kundli Naksha: product strategy

Kundli Naksha (नक्शा, "map") is the working name. A trademark search is required before launch.

## 1. Vision and positioning

**Vision.** The most understandable and trustworthy way to explore your Kundli: accurate calculation, explained in your language, with honest framing.

**Positioning statement.** For Indians who want to understand their birth chart, not just be told what will happen, Kundli Naksha is the Kundli companion that shows its working. Unlike consultation marketplaces that monetise anxiety by the minute, Kundli Naksha calculates precisely, explains every placement in plain words or full Sanskrit detail, and answers questions grounded in your own chart.

**Three differentiators** (chosen because the research below shows competitors under-serve them):

1. **Shows its working.** Every insight carries "Why am I seeing this?" with the exact placements and rule used. Every yoga shows its rule, evidence and source. Matching shows inputs for all eight kootas.
2. **Verified accuracy, published.** The engine is tested against Swiss Ephemeris; the error budget is shown publicly (worst case 0.21 arc-minutes).
3. **Private by default and anti-fear.** Charts are calculated on device; the AI receives chart facts, never identity. No paid remedies, no fear-based notifications.

## 2. Market research

### 2.1 Verified findings (with sources, searched 10–11 Nov 2026)

| Finding | Source |
|---|---|
| AstroTalk FY25 total income ≈ ₹1,214 crore, up ~85% from ₹656 crore in FY24; ~80% of revenue from India | Outlook Business, Startuppedia (Nov 2025 reporting) |
| AstroTalk monetises through prepaid per-minute chat/call credits; advisors set rates (₹10–₹250/min reported) | Third-party guides (miracuves, techjockey); rates vary by advisor |
| AstroTalk launched an e-commerce store (remedies, spiritual products) reporting ~₹140 crore revenue in its first year | Entrackr, 2025 |
| US App Store reviewer complained of a large India vs US price gap and no membership option | Apple App Store listing, AstroTalk |
| AstroSage Kundli is free with in-app purchases; features include "Talk to Kundli using AI", AI horoscope, Kundli, matching, Panchang, PDF downloads | Apple App Store listing, AstroSage |
| AstroSage: ~58M installs and ~954K ratings on Google Play (third-party aggregator figure) | appgoblin.info |
| Some AstroSage App Store reviews complain about incorrect predictions and interpretation | Apple App Store listing |
| No mainstream app was found that analyses an uploaded Kundli PDF; most generate charts from birth details only | Web search across app listings; absence of evidence, not proof |
| Swiss Ephemeris is AGPL or paid commercial licence (price on request); Astronomy Engine is MIT, accurate to about ±1′ by design | astro.com/swisseph, swisseph wrappers, Astronomy Engine docs |
| India's DPDP Rules 2025 were notified in Nov 2025 with a phased 18-month rollout; core obligations (notice, consent, security, retention, children's consent) apply from about May 2027; consent-manager provisions on a 12-month track | YourStory, Mondaq, JSA Prism (Nov 2025) |

### 2.2 Design research (Pinterest, 10 Nov 2026)

Pinterest searches for "astrology app UI" return predominantly purple gradients, 3D mascots and tarot imagery, which the brief explicitly rules out. Searches for Jantar Mantar architecture and Jyotish manuscripts surfaced the visual language we adopted: radial graduated scales, red-ochre sandstone, limewash plaster, night-indigo skies with gold, and twelve-panel rashi grids. Minimal editorial apps with high-contrast serifs informed the typography mood. See `05-design-system.md`.

### 2.3 Hypotheses (to validate with research)

- H1. A large share of Kundli users have an old PDF or photo of a family-made Kundli and would value "explain the Kundli I already have".
- H2. Users distrust predictions that sound certain; transparent reasoning increases trust and return visits.
- H3. Per-minute pricing creates anxiety; a clear subscription with an on-device free tier converts better among younger urban users.
- H4. Hindi-first users want Sanskrit terms preserved with a plain gloss, not fully translated.
- H5. Matching users (often parents) want to understand why a score is low before consulting an astrologer.

### 2.4 Assumptions (not verified)

- English and Hindi cover enough of the early audience to validate the core loop.
- Users accept local-only storage at first if export and delete are clear.
- Lahiri ayanamsha with mean node is the expected default for most Indian users.

### 2.5 Competitor comparison

| | AstroTalk | AstroSage | Drik Panchang | Kundli Naksha (target) |
|---|---|---|---|---|
| Core model | Paid consultations | Free charts + AI + consultations | Almanac reference | Free chart + explanation + AI |
| Explains its reasoning | Depends on astrologer | Partial | Data only | Every insight and yoga |
| Upload existing Kundli | Not found | Not found | No | Yes, with verification |
| Accuracy published | No | No | No | Yes |
| Fear / remedy upsell | E-commerce store | Some | No | Never |
| Languages | Many | Many | Many | EN + HI now, 10 planned |

Competitor feature details are from public listings; verify in-app before using in marketing.

## 3. Personas (hypotheses until interviewed)

1. **Riya, 27, first-time explorer (Bengaluru).** Curious after a family wedding conversation. Wants to know her Moon sign and nakshatra in plain English. Dislikes being sold remedies.
2. **Suresh, 58, parent arranging a marriage (Indore).** Hindi-first, uses WhatsApp. Has the family pandit's printed Kundlis for both families. Wants to understand Guna Milan and Mangal dosha before the meeting.
3. **Aditi, 34, experienced enthusiast (Pune).** Knows dashas and vargas. Wants degrees, D9/D10, pratyantardasha dates and the option to change ayanamsha.
4. **Karan, 41, diaspora (Toronto).** Born in India before 1970; needs correct historical time zones. Wants answers about career timing without fatalism.

## 4. Problems and opportunities

| Problem | Opportunity | Feature |
|---|---|---|
| Charts are dense and unexplained | Two explanation levels, tap-to-explain | Simple/Advanced, detail sheets |
| Old Kundlis sit unused in drawers | Turn them into living charts | Upload + verification |
| AI answers feel generic | Ground answers in calculated facts with visible placements | AI assistant with placement chips |
| Matching scores feel like verdicts | Explain each koota and exception | Match report |
| Daily horoscopes are generic | Insights traceable to transits against the natal chart | Today page |
| Fear-based upsells | Responsible framing as a brand pillar | Safety screen, no remedies |

## 5. Keyword opportunity matrix

Search volumes are **not** included: no keyword tool was available. Priorities are hypotheses to validate with Google Keyword Planner or Search Console.

| Keyword | Intent | User problem | Funnel | Content opportunity | Feature | Priority |
|---|---|---|---|---|---|---|
| free kundli | Transactional | Get my chart quickly | Acquisition | Landing with live chart demo | Onboarding | P0 |
| janam kundli | Transactional | Same, Hindi-first wording | Acquisition | Hindi landing variant | Onboarding (HI) | P0 |
| kundli matching / 36 gun milan | Transactional | Compare two charts | Acquisition | Explainer of 8 kootas | Match | P0 |
| horoscope matching | Transactional | Same, English | Acquisition | Same | Match | P1 |
| kundli analysis | Informational | Understand my chart | Activation | Section-by-section guide | Kundli tabs, AI | P1 |
| career prediction by date of birth | Informational | Career direction | Activation | 10th house explainer | AI, houses | P1 |
| marriage prediction | Informational | Timing worries | Activation | Honest guide on what tradition looks at | AI (with guarantee boundary) | P2 |
| shani mahadasha / sade sati | Informational | Anxiety about Saturn | Retention | Calm explainer with personal timeline | Doshas tab, Today | P1 |
| daily rashifal | Navigational | Daily check | Retention | Moon-sign daily page (traceable) | Today | P2 |
| nakshatra calculator | Transactional | Find my nakshatra | Acquisition | Calculator page | Onboarding | P1 |
| mangal dosha | Informational | Fear of dosha | Activation | Rules, variants, cancellations | Doshas tab, Match | P1 |
| shubh muhurat | Transactional | Pick a date | Retention | Panchang guide | Calendar (Phase 2 muhurta) | P2 |

## 6. MVP prioritisation

Built in this milestone (see `feature-checklist.md` for status): onboarding, EN/HI, birth details with historical time zones, accurate Kundli (North/South/dial), explanations at two levels, upload with verification, AI chat (on-device interpreter + Claude when configured), multiple profiles, matching, daily insights, Panchang, learning centre, privacy controls.

Deliberately not in MVP: accounts and cloud sync (needs Supabase credentials), payments (needs store accounts), push notifications, voice, astrologer marketplace, festival calendar, muhurta search.

## 7. Roadmap

- **Phase 1 (this build, then beta):** core loop on web/PWA; astrologer review of rules; native-speaker review of Hindi; accounts + sync; analytics.
- **Phase 2:** Expo apps for iOS/Android sharing `@naksha/engine`; eight more languages; subscription; notifications with user control; voice questions; festivals and muhurta.
- **Phase 3:** verified astrologer review/consultation (flat, transparent pricing), journal, advanced matching traditions (South Indian Porutham), family management.

## 8. Success metrics

- **Activation:** % of new visitors who generate a Kundli (target to set after baseline); % who open a detail sheet; % who ask a first question.
- **Engagement:** D1/D7/D30 retention; questions per active user; lessons completed.
- **Trust/quality:** OCR correction rate; AI answers with all placements grounded (eval); calculation discrepancy reports; satisfaction per answer.
- **Monetisation (Phase 2):** paywall view → trial → paid; churn. Never optimise for notification clicks alone.
