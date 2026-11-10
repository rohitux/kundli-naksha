# Decision log

## Product

| # | Date | Decision | Why |
|---|---|---|---|
| P1 | 2026-11-10 | Working name **Naksha** ("map"); avoided "Dhruva" | AstroSage already ships "Dhruv Astro Software". Trademark search pending. |
| P2 | 2026-11-10 | Lead with explanation and transparency, not prediction | Research: incumbents monetise consultations and remedies; reviews mention distrust of predictions. |
| P3 | 2026-11-10 | Local-first MVP, no sign-up | Privacy positioning; no backend credentials available; zero-friction activation. |
| P4 | 2026-11-10 | Never default unknown birth time to noon; compute without Lagna and flag | Brief requirement and accuracy honesty. |
| P5 | 2026-11-10 | Matching roles shown and swappable, exceptions reported separately | Tables are asymmetric; silently adjusting scores hides reasoning. |
| P6 | 2026-11-10 | Kaal Sarp shown with "not in classical texts" label | High search demand; honesty about provenance. |
| P7 | 2026-11-11 | No paid remedies, gemstones or fear notifications, ever | Responsible-astrology pillar and differentiation. |
| P8 | 2026-11-11 | EN + HI complete; 8 languages visible as "in preparation" | Phase 1 scope; avoids fake options while signalling intent. |
| P9 | 2026-11-11 | Replaced the "Yantra" visual system with "Naksha 2026": Figtree, glass surfaces, aurora, generated 3D icons and planet art | Founder feedback: first design looked dated and generic; reference boards point to cosmic glass apps. |
| P10 | 2026-11-11 | Art assets generated in ChatGPT from the founder's own thread, sliced locally | Founder's request; consistent soft-glass style across icons, zodiac and planets. |

## Technical

| # | Date | Decision | Why |
|---|---|---|---|
| T1 | 2026-11-10 | Astronomy Engine (MIT) for positions, Swiss Ephemeris only as test oracle | AGPL/commercial licensing; measured accuracy 0.21′ worst case is far below sign/pada precision. |
| T2 | 2026-11-10 | Ayanamsha via IAU 2006 precession with calibrated A₀, plus nutation | Reproduces Swiss Ephemeris SIDM values to 0.00″ (1850–2100). |
| T3 | 2026-11-10 | True node = osculating node from lunar state vector | Meeus short series differed by up to 10′ from Swiss Ephemeris; osculating method within 0.55′. |
| T4 | 2026-11-10 | Monorepo with shared `@naksha/engine` | Same calculations on web, server and future Expo app. |
| T5 | 2026-11-10 | Next.js 16 with Cache Components; app pages client-rendered over prerendered shells | Data lives on device; public pages fully static for SEO. |
| T6 | 2026-11-10 | GeoNames offline place DB with Devanagari and old-name aliases | No geocoding cost/limits; Hindi search; "Bombay/Madras" still work. |
| T7 | 2026-11-11 | Claude `claude-opus-5-5`, adaptive thinking, effort medium, streaming, `fallbacks: "default"` | Current default model and API guidance; refusal resilience. |
| T8 | 2026-11-11 | On-device rule-based interpreter as AI fallback | Chat works without a key, offline, and with identical grounding. |
| T9 | 2026-11-11 | AI receives chart facts only, no identity | Data minimisation (DPDP principles). |
| T10 | 2026-11-11 | Clock via `useSyncExternalStore` (null on server) | Avoids hydration mismatches and React compiler purity errors. |
| T11 | 2026-11-11 | Preview launcher could not access ~/Downloads (macOS permission); dev server run from the shell instead | Environment constraint, not a code issue. |
