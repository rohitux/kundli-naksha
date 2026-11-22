# Interaction features: what the world ships, and what we should build

Researched 22 November 2026. The evidence here is the apps' own shipped feature
lists and App Store rating counts per storefront, which are hard data. Retention
percentages found in blog posts were vendor marketing and are deliberately not
used.

---

## 1. The real landscape

App Store ratings as a proxy for installed base. The US column is the global
market, the India column ours.

| App | Seller | Since | US ratings | IN ratings |
|---|---|---|---|---|
| **Co–Star** | Co-Star Astrology Society | 2017 | **205,827** (4.78) | 1,418 |
| **AstroSage Kundli** | Ojas Softech | 2014 | 6,859 | **65,235** (4.33) |
| **CHANI** | Chani Nicholas Inc | 2020 | 60,741 (**4.92**) | 167 |
| TimePassages | AstroGraph | 2012 | 44,202 | 116 |
| Sanctuary | Sanctuary Ventures | 2018 | 44,134 | 169 |
| Astrology & Daily Horoscope | Appsella | 2019 | 42,612 | 11,045 |
| Astrology Zone | Susan Miller | 2012 | 35,409 | 1,992 |
| InstaAstro | Mank Technology | 2021 | 1,095 | 20,726 |
| The Pattern | Pattern Home | 2017 | 16,020 (4.05) | 222 |
| Cosmic Insights | GMAN Labs | 2016 | 6,564 | 2,334 |
| Melooha | Astroverse | 2024 | 764 | 6,473 |
| align27 | GMAN Labs | 2018 | 2,905 (4.66) | 1,082 |

Two separate markets. The West is won by **Co–Star** on social and **CHANI** on
writing and audio. India is won by **AstroSage** on depth and by the
talk-to-an-astrologer apps on marketplace. Nobody is winning on both.

---

## 2. The four interaction patterns that recur

### A. A social graph around charts

The single strongest pattern, and the reason Co–Star is five times the size of
anything else in the US.

- Co–Star: add friends, compare natal charts, and — the viral hook —
  *"see the full natal chart of somebody who doesn't have the app"*
- The Pattern: **Bonds** with friends and romantic interests, **Friendship
  Patterns**, **Custom Friends** (a profile for anyone), and **Public Figures**
- CHANI: save up to **100** friends' charts

Charts are more interesting about other people than about yourself, and every
comparison is an invitation to someone who is not a user yet.

### B. A verdict on today, not a reference table

**align27** is the one to study, because it is Vedic and it sells exactly the
data we already compute:

- **Colour-coded days — Green, Amber, Red** — the whole product in one glance
- **Golden, Productive and Silence moments** — muhurta reframed as time management
- a **180-day astro-planner** calendar
- **device calendar sync**, **home and lock screen widgets**, **Apple Watch**
- Hora and Panchapakshi

It is rated 4.66 on a Vedic product in the US market. The insight is not the data,
it is the verdict.

### C. Content that comes back on a schedule

- CHANI: weekly personalised audio readings, an Astrology of the Week Ahead
  podcast, guided meditations tied to the day's transits, and **courses** — a
  7-part Saturn Return course and a 28-day Breakthrough course
- Co–Star: daily push notifications, written in a voice people screenshot

A course is a reason to open the app on day 19.

### D. Conversation and depth

- Sanctuary: an interactive birth chart plus live readings, per minute
- AstroSage: **"Talk to Kundli"** AI alongside human astrologers
- Melooha: Vaani and Astropedia

---

## 3. What we already have

Checked in the codebase, so none of this needs rebuilding:

| Already built | Where |
|---|---|
| Interactive birth chart — tappable planets *and* houses | `components/charts/charts.tsx` (`onPlanet`, `onHouse`) |
| Daily dashboard: summary, dasha insight, timeline, sun path, transits | `app/(app)/today` |
| Per-moment tone on the timeline (good / pause) | `components/today/today-parts.tsx` |
| Gamification: passport stamps across tools, daily tarot streak | `useStamp`, `Passport` |
| Saved profiles with relations | `app/(app)/profiles` |
| Kundli Milan, 36-guna | `/kundli-milan` |
| Grounded AI chat on chart facts | `/api/chat` |
| AI tarot reading | `/api/tarot` |
| Share buttons | `ShareButton`, `navigator.share` |
| PWA manifest, standalone, starting at `/today` | `app/manifest.ts` |
| Panchang, choghadiya, hora, rahu kaal, muhurat, ashtakavarga | engine |

We are further along than the feature lists above suggest. What we lack is
narrower and more specific than "we need engagement features".

---

## 4. What to build

### Tier 1 — we already compute the data, we just don't ship the product

| # | Feature | Why it is cheap for us |
|---|---|---|
| 1.1 | **A verdict on today.** One score or colour for the day, personal to the chart, on `/today` and as the push payload | align27's entire proposition. We already compute panchang limbs, choghadiya, hora, rahu kaal, transits and the running dasha; the timeline even carries good/pause tones. What is missing is the single line that says *today is good for you, and here is the hour that matters* |
| 1.2 | **Push notifications.** No service worker exists today | Every competitor's retention backbone and our largest single gap. The manifest and `/today` already exist; this is a service worker plus a subscription store |
| 1.3 | **Best and worst hours as a strip** | Choghadiya, hora and rahu kaal are computed and currently presented as separate reference tables. One horizontal strip of the day, green through red, is a different product from the same numbers |
| 1.4 | **Calendar sync (.ics)** | align27 charges for this. Our muhurat and festival data is already dated and structured |

### Tier 2 — social, which is where the growth is

| # | Feature | Notes |
|---|---|---|
| 2.1 | **Friend bonds** — a light compatibility read between two saved profiles, separate from the formal 36-guna matching | Profiles with relations already exist. Kundli Milan is a marriage instrument; this is the casual version people actually share |
| 2.2 | **A shareable chart link for someone who is not a user** | Co–Star's viral hook. Needs care: birth details are personal, so this should be an opt-in link the owner generates, never an export of someone else's data |
| 2.3 | **Public figure charts** | The Pattern ships this and it is pure SEO plus virality. We have 1,215 indexed URLs and a content engine; "Narendra Modi kundli", "Virat Kohli kundli" are enormous Indian search terms. Use only published birth data and say where it came from |
| 2.4 | **Share cards as images** | We have share buttons; a rendered card travels much further than a URL |

### Tier 3 — reasons to come back next week

| # | Feature | Notes |
|---|---|---|
| 3.1 | **A multi-day programme** — e.g. a 28-day Sade Sati course, or 40 days of a mantra | CHANI's courses are the clearest "open it on day 19" mechanic in the category. We have the blog engine, the report engine and the dasha maths |
| 3.2 | **Weekly personalised reading** | Generated from the running dasha and the week's transits, delivered by push or email |
| 3.3 | **Birthday and solar return moment** | Sanctuary ships a birthday special. We already compute solar returns |

### Tier 4 — only with a native app

Home-screen and lock-screen widgets, and Apple Watch, are align27's stickiest
surfaces and cannot be done from a PWA on iOS. Park until there is a native shell.

---

## 5. What we are not building

- **Live per-minute human readings.** Sanctuary, AstroSage, InstaAstro, Astroyogi
  and Bodhi all run this marketplace. It needs a roster, KYC, payouts, queueing
  and moderation, and T42 already decided against it for the same reasons.
- **Meditations, affirmations and sleep stories.** CHANI does this well and it is
  a different company from the one we are building.
- **Paid remedies and gemstones.** Unchanged from T42 and `docs/14`.
- **Notification voice as a gimmick.** Co–Star's tone is widely screenshotted and
  widely resented. Ours should be useful, and never frightening — the same rule
  that governs the reports.

---

## 6. Where to start

If only one thing gets built: **1.1 and 1.2 together.** A daily verdict is
worthless without a way to deliver it, and a notification is worthless without
something specific to say. Together they are the loop every app in section 1 is
built on, and we are the only one in the list that already computes real panchang
and dasha data to put inside it.
