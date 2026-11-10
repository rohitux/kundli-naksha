# QA strategy and release checklist

## Automated (in repo)

| Suite | Command | Status |
|---|---|---|
| Engine accuracy vs Swiss Ephemeris + unit tests (34) | `npm test` | Passing |
| Type safety (engine + web) | `npm run typecheck` | Passing |
| Lint (Next + React compiler rules) | `npx eslint src` in `apps/web` | Passing |
| Production build | `npm run build` | Passing (28 routes) |

## To add next

- Web unit tests (Vitest) for `kundli-parser`, `interpreter` intent detection, `safety` screen, i18n key coverage.
- Playwright flows: onboarding, Kundli tabs, Ask (interpreter), Match, Upload with fixture PDFs, Settings delete-all.
- AI eval set (100 questions, EN + HI) graded for grounding, structure, safety and language quality.
- Visual regression on Sky Dial and charts at 320, 375, 768, 1280 px in both themes.

## Manual verification done in this milestone (browser pane)

- Onboarding end to end, phone width, dark theme: time-zone step shows Asia/Kolkata UTC+05:30; result matches Swiss Ephemeris.
- Kundli desktop (light and dark) and phone; detail sheets; tab deep links.
- Ask: interpreter answers in English and Hindi with structured sections, chips and follow-ups; API 503 fallback.
- Match: added a person via sheet with Hindi place search; 12/36 verified by hand per koota.
- Learn (rashi grid), landing page sections, Today, Settings language switch.

## Device matrix (release gate)

Low-end Android (2 GB RAM, Chrome), mid Android, iPhone SE (375 px), current iPhone, iPad, desktop Chrome/Safari/Firefox. Check 200% zoom and 320 px width.

## Release checklist

- [ ] Astrologer sign-off on matching tables, yoga rules and KB entries (`knowledge_entries.status = approved`)
- [ ] Native Hindi reviewer sign-off on UI strings and lesson text
- [ ] Privacy policy and terms (DPDP-aligned), grievance officer contact
- [ ] `ANTHROPIC_API_KEY` set; AI eval passing thresholds
- [ ] Rate limiter backed by shared store
- [ ] Analytics with consent; error monitoring (e.g. Sentry)
- [ ] Trademark clearance for the name
- [ ] Store assets and descriptions (Phase 2 mobile)
- [ ] Lighthouse ≥ 90 on landing (performance, accessibility, SEO)
- [ ] Backup/export and delete-all re-tested
