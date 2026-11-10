# Naksha

An accurate, explainable Vedic Kundli platform: generate or upload a Kundli, understand every part of it in simple or advanced language, ask questions grounded in your own chart (English and Hindi), match two Kundlis with every point explained, follow daily insights traceable to transits, and learn Jyotish.

## Run it

```bash
npm install
npm run dev        # http://localhost:3210 if you pass -p 3210, otherwise :3000
npm test           # engine tests, incl. Swiss Ephemeris comparison
npm run build
```

Optional: set `ANTHROPIC_API_KEY` in `apps/web/.env.local` to enable Claude answers and image/scan reading. Without it, chat uses the on-device interpreter.

## Structure

```
packages/engine   Calculation engine (TypeScript, Astronomy Engine). Charts, vargas, dashas, yogas, doshas, Panchang, transits, matching.
  test/           34 tests; fixtures-swisseph.json generated with pyswisseph (dev only, not shipped)
apps/web          Next.js 16 app
  src/app         Routes: landing, start (onboarding), (app)/today|kundli|ask|match|learn|calendar|upload|profiles|settings, api/*
  src/components  Charts (Sky Dial, North/South), shell, sheets, primitives
  src/lib         Store (IndexedDB), i18n (en, hi), knowledge base, AI facts/interpreter/safety, lessons, parser
  data/places.json GeoNames-derived place database (CC BY 4.0)
docs/             Strategy, IA, architecture, methodology, design system, QA, decision log, checklists
```

## Documentation

1. [Product strategy](docs/01-product-strategy.md)
2. [Information architecture](docs/02-information-architecture.md)
3. [Technical architecture](docs/03-technical-architecture.md)
4. [Calculation methodology](docs/04-calculation-methodology.md)
5. [Design system](docs/05-design-system.md)
6. [QA and release](docs/06-qa-and-release.md)
- [Decision log](docs/decision-log.md) · [Feature checklist](docs/feature-checklist.md) · [Known issues](docs/known-issues.md)
