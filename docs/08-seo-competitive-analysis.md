# SEO competitive analysis and organic-search plan

Studied on 11 Nov 2026: AstroSage, Vedic Rishi, Astroyogi and Nakshtra Tak (home pages, navigation, tool lists, footers).

## What the leaders do

| Pattern | AstroSage | Vedic Rishi | Astroyogi | Nakshtra Tak |
|---|---|---|---|---|
| Free Kundli form on the home page | ✓ (name, sex, date, time, place) | ✓ (date only, quick start) | ✓ | ✓ (with time-of-day shortcuts) |
| Kundli matching form on the home page | ✓ | link | ✓ | ✓ |
| Today's Panchang for a default city on the home page | ✓ (Delhi: tithi, month, samvat, nakshatra, yoga, karana) | ✓ (+ Rahu Kaal) | link | ✓ ("Is it a good time now?" from Choghadiya) |
| Daily horoscope for 12 signs | ✓ (daily, weekly, monthly, yearly) | ✓ | ✓ | ✓ (one Hindi article per sign per day) |
| City Panchang, Rahu Kaal, Choghadiya pages | ✓ | ✓ | ✓ | ✓ ("All cities") |
| Festival pages by year ("Diwali 2026: date, muhurat, vidhi") | ✓ | – | ✓ | ✓ (vidhi, katha, samagri) |
| Transit (gochar) calendar with per-sign effects | articles | ✓ (next shifts) | ✓ | ✓ (sign changes, retro/direct, combustion, planetary war) |
| Calculators | numerology, moon sign, ascendant, mangal dosha, kaal sarp, sade sati, dasha, gemstone, Lal Kitab, Chinese, love | numerology, Lal Kitab, dhan yoga, name correction, tithi pravesh | numerology, tarot, vastu | sign from name, nakshatra, baby names by rashi, numerology, tarot, dream dictionary |
| Guides | zodiac, learn astrology, magazine | – | zodiac signs, spirituality | sign, nakshatra and planet natures, sign compatibility, mantra and aarti |
| Languages | 13 | EN, HI | EN, HI | 7 |
| Trust signals | scale, founder | "precise calculations" | years, customers | Swiss Ephemeris + Lahiri, named acharya, methodology page, verified reviews |
| Money | per-minute astrologer chat, PDF reports (₹299+), gemstones, yantras, rudraksha, software | astrologer chat | per-minute chat | per-minute chat, PDF reports (₹100–₹1,500), books, puja, gems |

**How they win search:** one page per search intent (every calculator, every city, every sign, every festival and year), refreshed daily, linked from huge footers, with the free tool as the hook and paid reports or chat as the next step.

## What we adopt (and what we don't)

Adopt: free tools with no sign-up, one crawlable page per intent, daily refreshed city and sign pages, festival and year pages, a transit calendar, guides, big internal-link footer, structured data, a methodology/trust page.

Do differently: every result shows *why* (the rule and the calculation), no fear language, no gemstone or remedy selling (product principle in `07-feature-roadmap.md`). Future paid items are reports and expert reviews, shown now as "coming soon".

## Page plan (built in `apps/web/src/app/(site)`)

| Intent | URL | Rendering |
|---|---|---|
| Hub of all tools | `/tools` | static |
| Free Kundli | `/free-kundli` | static + link into the app |
| Kundli matching (36 gunas + Porutham) | `/kundli-matching` | static shell + on-page calculator |
| Moon sign, nakshatra, ascendant | `/moon-sign-calculator`, `/nakshatra-calculator`, `/ascendant-calculator` | on-page calculator |
| Doshas and Saturn | `/mangal-dosha-calculator`, `/kaal-sarp-dosh-calculator`, `/sade-sati-calculator` | on-page calculator |
| Dasha | `/dasha-calculator` | on-page calculator |
| Numerology | `/numerology-calculator` | on-page calculator |
| Rashi from name | `/rashi-by-name` | on-page calculator |
| Baby names | `/baby-names`, `/baby-names/[nakshatra]` (27) | static |
| Today's Panchang | `/panchang`, `/panchang/[city]` (81 cities) | cached hourly |
| Rahu Kaal, Choghadiya | `/rahu-kaal/[city]`, `/choghadiya/[city]` | cached hourly |
| Daily rashifal | `/rashifal`, `/rashifal/[sign]` (12) | cached hourly |
| Transit calendar | `/gochar` | cached daily |
| Festivals | `/festivals/[year]`, `/festivals/[year]/[festival]`, `/ekadashi/[year]` | static per year |
| Muhurat | `/muhurat` | on-page finder |
| Guides | `/rashi/[sign]` (12), `/nakshatra/[slug]` (27), `/planets/[planet]` (9) | static |

Technical: `sitemap.xml`, `robots.txt`, canonical URLs on `kundlinaksha.com`, JSON-LD (WebSite, Organization, FAQPage, BreadcrumbList, Event for festivals), keyword-led titles with Hindi terms (Aaj ka Panchang, Rashifal, Kundli Milan).

## Next steps not in this round

- Hindi versions of every page under `/hi/...` with `hreflang` (competitors rank heavily on Hindi queries).
- Per-date Panchang URLs (`/panchang/[city]/[date]`), weekly and monthly rashifal, yearly 2027 pages.
- Festival vidhi, katha and samagri content reviewed by an astrologer.
- Search Console and analytics once the domain is live.
