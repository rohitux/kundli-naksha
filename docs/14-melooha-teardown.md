# Melooha teardown, and what to take from it

Researched 18 November 2026 against the live site, the iOS and Play listings and
the public API surface. Everything in the first section is measured, not inferred;
where something is behind their login it says so.

---

## 1. What Melooha is

**Astroverse Technologies Private Limited.** Next.js on Vercel (Mumbai), live since
1 February 2024, iOS app at v3.5.0 (20 October 2026). An AI Vedic astrology product
whose homepage *is* the chat box: no hero marketing, just "What do you want to know?"
over prompts like "Should I open a YouTube channel according to my D10 chart?".

Two AI modes: **Vaani** (answers from your chart) and **Astropedia** (general
astrology knowledge).

### Their stack, from the CSP header and JS bundle

| Layer | What they use |
|---|---|
| Hosting | Vercel, `bom1` (Mumbai) |
| Auth | **OTPless** — phone / WhatsApp OTP, no passwords |
| Payments | **Razorpay**, hosted checkout |
| Product analytics | Amplitude |
| Marketing | GA4 + GTM, Google Ads, **LinkedIn retargeting** |

The payment architecture is worth noting: their CSP contains **no payment domain at
all** and sets `permissions-policy: payment=()`. Nothing payment-related runs in the
browser. The buy button posts to their own API, which creates the order server-side
and redirects to Razorpay's hosted page. "Razorpay secured" is the checkout badge.

### Monetisation, three layers

1. **Subscriptions** — `/api/subscription/plans|subscribe|usage`, metered. Prices are
   behind login (401) and were not retrieved.
2. **Report credit packs** — 18 reports, buy a pack, unlock any of them.
   "No report credits left → Buy More Reports."
3. **Artha Sutram, ₹9,499** — anchored against ₹19,999 with a live countdown.
   23 sections, PDF plus web, delivered **over WhatsApp**, and "Ask Vaani any time
   after". The purchase creates the account; there is no signup before paying.

### The free tier is one

`GET /api/free-use` returns `{"remaining":{"astropedia":1,"calculator":1},"enforced":true}`.
One AI question and one calculator run, enforced server-side. Then sign in and pay.

### Their 18 reports are named by intent, not by topic

Love and Marriage: Marriage · Love or Arrange · Spouse · In-Laws · Love Style · Ideal Partner
Money: Billionaire · Wealth
Work: Career · Govt Job · First Job · Job Search · Business · Job or Business
Self: Personality · Intelligence · Education

"Govt Job", "Billionaire", "In-Laws" are search queries, not report categories.

### Their 12 calculators feed the AI

The calculators index says it outright: *"Compute here, then hand the result to Vaani."*
Free Kundli, Sade Sati, Kundli Milan, Mangal Dosha, Vimshottari, Ascendant, Nakshatra,
Moon Sign, Kaal Sarp, Numerology, Ashtakavarga, Gemstone Advisor.

### Where their users are

App Store ratings per storefront, as a proxy for installed base:

| Market | Ratings | Market | Ratings |
|---|---|---|---|
| India | 6,338 | Singapore | 34 |
| USA | 756 | New Zealand | 34 |
| Canada | 653 | Nepal | 24 |
| Australia | 93 | Germany | 15 |
| UK | 77 | Malaysia | 5 |
| UAE | 73 | Sri Lanka, South Africa | 4 each |

India is 79% of users, but US and Canada together are 1,409 at Western prices, so
they are very likely the larger share of revenue. Their terms allow payment "in
Indian Rupees / United States Dollar". **The app is English-only.**

---

## 2. Where we stand against them

| | Kundli Naksha | Melooha |
|---|---|---|
| Indexed URLs | **1,215** | 133 |
| Articles | 120 written, 240 planned | 53 |
| Languages | **Hindi + English** | English only |
| Reports | 5, ₹199–₹499, bundle ₹899 | 18, credit packs |
| Top price point | **₹899** | **₹9,499** |
| Subscription | none | yes, metered |
| Grounded AI chat | yes (`/api/chat`) | yes (Vaani) |
| AI tarot | yes (`/api/tarot`) | no |
| Saved profiles | yes, with relations | yes |
| Free-tier limit | none | 1 question, 1 calculator |
| Payments live | **no** | yes, Razorpay |
| WhatsApp delivery | no | yes |

**The summary: we are roughly nine times their size on content and they are more
than ten times ahead of us on price.** We have built the harder half. They have
built the half that takes money.

---

## 3. The plan

Ordered by value per unit of work. Everything in Phase 1 is blocked on the same
thing, so that comes first.

### Phase 0 — unblock (nothing else ships without this)

| # | Work | Notes |
|---|---|---|
| 0.1 | Razorpay account + business KYC | Confirmed as the right choice: it is what Melooha uses, and it covers UPI, cards and international cards in one integration |
| 0.2 | Wire `NEXT_PUBLIC_REPORT_CHECKOUT_*` and `NEXT_PUBLIC_PRO_CHECKOUT_URL` in Amplify | The five report pages and Kundli Pro are built and browsable today and cannot take a rupee |
| 0.3 | `www` → apex 301 in Amplify domain management | Unrelated to revenue but still open, and cheap |

### Phase 1 — raise the ceiling

| # | Work | Why |
|---|---|---|
| 1.1 | **A flagship report at ₹2,000–₹4,000** | Our engine already produces 47-section documents with per-locale interpretation. ₹899 is the whole catalogue's ceiling; theirs is a single product at ₹9,499. Do not copy their price, but ₹899 is leaving most of the value unclaimed |
| 1.2 | **Credit packs instead of per-report checkout** | One purchase unlocks any report. Raises order value and lets people explore rather than pick once |
| 1.3 | **Split the 5 reports into intent-named ones** | "Govt Job", "Job or Business", "Spouse", "In-Laws", "Education" are search queries. We already generate most of this content inside the Career and Marriage reports; splitting it gives both higher-converting products *and* new SEO landing pages, which is our strength and not theirs |

### Phase 2 — close the funnel

| # | Work | Why |
|---|---|---|
| 2.1 | **"Ask about this result" on every tool** | Our 20+ tools are dead ends. Melooha's calculators exist to hand you to the paid AI. We already have `/api/chat` grounded on chart facts — this is wiring, not new capability |
| 2.2 | **Free-tier metering** | We give everything away unlimited. Theirs is one. Somewhere between the two is a business; start generous (say 3/day) and measure |
| 2.3 | **Purchase creates the account** | No signup before payment. Removes the biggest drop-off in the funnel |
| 2.4 | **WhatsApp delivery of reports** | India-native, and it turns a one-off purchase into a message thread you own |

### Phase 3 — the diaspora

| # | Work | Why |
|---|---|---|
| 3.1 | **USD pricing and an international checkout path** | US + Canada are ~18% of their users and probably most of their revenue. We have an advantage they do not: Hindi *and* English |
| 3.2 | **Geo-aware price display** | Razorpay supports international cards; show USD to non-IN traffic |
| 3.3 | Reconsider `hreflang` coverage for diaspora queries | Our hreflang is already reciprocal and clean, so this is tuning rather than building |

### Phase 4 — nice to have

- Phone/WhatsApp OTP sign-in (OTPless or equivalent) instead of whatever we land on
- A numeric hook per report, the way their "Wealth Score 86" works
- Amplitude or equivalent product analytics; we have GA4 only
- LinkedIn retargeting for the professional/diaspora segment

---

## 4. What we are deliberately not copying

- **Countdown timers and 53%-off anchors.** Their Artha Sutram page runs a live
  "offer ends in 14:44" clock against a ₹19,999 anchor. That is the kind of false
  urgency India's CCPA dark-pattern guidelines name directly, and it contradicts our
  own rule against pressure selling.
- **Gemstone Advisor and paid remedies.** They sell both. We decided in T42 not to,
  and the reasoning has not changed: it is the part of this industry that preys on
  people.
- **English-only.** Half our traffic and all of our Hindi report work argues the
  other way.

---

## 5. Open questions

- Their subscription tiers are behind login and were not retrieved. Worth knowing
  before we design ours.
- We do not know their conversion rate or revenue split between the three layers,
  only that all three exist.
- Whether the ₹9,499 price holds outside the permanent "53% off", or whether
  ₹19,999 is a phantom anchor that never charges.
