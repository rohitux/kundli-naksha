# Launch checklist (kundlinaksha.com)

Status on 11 Nov 2026. ✅ done in the code · 👤 needs the owner (an account, payment or decision) · ⚖️ needs a professional review.

## Website: ready in the code

- ✅ Public SEO site: about 800 pages in the sitemap (free tools, city Panchang / Rahu Kaal / Choghadiya for 81 cities, daily rashifal, Rashifal 2027, transit calendar, festivals 2026–27, Ekadashi lists, rashi / nakshatra / graha guides, baby names)
- ✅ Hindi versions under `/hi/...` for Panchang, Rahu Kaal, Choghadiya, Rashifal, Rashifal 2027 and festivals, with `hreflang` links both ways
- ✅ `sitemap.xml`, `robots.txt`, canonical URLs on `https://kundlinaksha.com`, JSON-LD (WebSite, Organization, FAQPage, BreadcrumbList, WebApplication, Event)
- ✅ Share image (`/opengraph-image`) and Twitter cards on every page
- ✅ Privacy Policy, Terms of Use, Disclaimer, Contact, styled 404 (unknown cities, signs and years return a real 404)
- ✅ Daily pages refresh hourly (Cache Components); guides and festival pages are fully static
- ✅ Kundli Pro page (`/kundli-pro`), Pro previews under every free result, "phone apps coming soon" banner on every page, Hindi home (`/hi`)
- ✅ Theme (light/dark) and language (EN/हिं) switches in the header of the site and the app

## Before launch day

1. 👤 **Buy the domains**: `kundlinaksha.com` (and optionally `kundlinaksha.in`, `nakshakundli.com`, `mykundligyan.com` to redirect).
2. 👤 **Hosting**: deploy `apps/web` to Vercel (simplest for Next.js 16 with Cache Components) or any Node 20+ server (`npm run build -w web && npx next start -p 3000` inside `apps/web`).
   - Root directory `apps/web`, install from the repo root (npm workspaces).
   - Optional env var: `ANTHROPIC_API_KEY` (Claude answers and image reading; without it the on-device interpreter answers).
3. 👤 **DNS**: point `kundlinaksha.com` (apex) and `www` to the host; redirect `www` → apex so the canonical URLs match.
4. 👤 **Email**: create `hello@kundlinaksha.com` (used on Contact, Privacy and Terms).
5. ⚖️ **Legal review** of Privacy Policy, Terms and Disclaimer (DPDP Act 2023; consumer protection).
6. 👤 **Kundli Pro checkout (₹251 per Kundli)**: create a payment page with your provider (for example a Razorpay Payment Page for ₹251), set its success redirect to `https://kundlinaksha.com/kundli-pro/welcome`, and set `NEXT_PUBLIC_PRO_CHECKOUT_URL` to the page's link in the hosting settings. Until then the buy button shows "checkout opens on launch day".
   - Note: the app itself does not check payments yet, so `/start` stays reachable by anyone who knows the address. A verified unlock (payment check on the server) is the next step after launch.
7. ⚖️ **Content review** by a Jyotish reviewer: methodology tables (`04-calculation-methodology.md`), festival rules, muhurat weights, rashifal wording, baby-name meanings.

## Launch day

1. 👤 Google Search Console: add the domain property, submit `https://kundlinaksha.com/sitemap.xml`, request indexing for `/`, `/panchang`, `/rashifal`, `/rashifal-2027`, `/festivals/2026`, `/kundli-matching`, `/free-kundli`.
2. 👤 Bing Webmaster Tools: import from Search Console.
3. ✅ Smoke test (already passing locally): every page in the sitemap returns 200, unknown slugs 404, share image renders.
4. 👤 Analytics (optional, privacy-friendly such as Plausible or a self-hosted option). Update the Privacy Policy before adding it.

## Phone apps

- ✅ iOS build installed on the owner's iPhone; Android APK at `apps/mobile/dist/Naksha-1.0.0.apk`; display name "Kundli Naksha".
- 👤 Apple Developer Program and Google Play Console accounts, then EAS Build/Submit (`eas build`, `eas submit`) for TestFlight and internal testing.
- 👤 Store listings: title "Kundli Naksha & Panchang", subtitle "Janam Kundli, Milan & Rashifal", screenshots, privacy labels (no data collected off device; AI questions optional), support URL `https://kundlinaksha.com/contact`, privacy URL `https://kundlinaksha.com/privacy`.

## Right after launch (week 1–2)

- Hindi versions of the calculators and guides (`/hi/...`), then more languages.
- Per-date Panchang URLs (`/panchang/[city]/[date]`), weekly and monthly rashifal.
- Festival vidhi, katha and samagri content written or reviewed by an astrologer.
- Watch Search Console coverage and fix any crawl errors; add internal links to pages that start ranking.
