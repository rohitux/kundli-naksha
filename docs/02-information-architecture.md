# Information architecture and journeys

## Sitemap

```
/                     Public landing (SEO): live sky, accuracy, examples
/about                Methodology, privacy, credits
/start                Onboarding: welcome → language → interests → birth → generating → discovery → first question
(app shell)
  /today              Daily insights, Moon dial, Panchang slip, dasha, lesson
  /kundli?tab=…       overview | chart | planets | houses | nakshatras | dashas | yogas | doshas | vargas | transits
  /ask?q=…            AI assistant, conversations per profile
  /match              Ashtakoota report, add person inline
  /learn              Lesson list with progress
  /learn/[slug]       Lesson: interactive, sections, quiz
  /calendar           Panchang month, day sheet
  /upload             Upload → review → compare → save
  /profiles?new=1     Manage people, consent
  /settings           Language, level, theme, calculation, daily place, privacy, export, delete
/api/places           Place search (GeoNames, EN/HI aliases)
/api/chat             Grounded AI answers (Claude; 503 when not configured)
/api/extract          Kundli image/scan reading (Claude vision; 503 when not configured)
```

## Navigation

- **Phone:** bottom tabs (Today, Kundli, Ask, Match, Learn). Top bar: active profile switcher (always visible) and Simple/Advanced.
- **Desktop:** left rail with wordmark, profile switcher, primary nav, secondary nav (Panchang, Upload, Profiles, Settings) and explanation level.
- Deep links: every Kundli tab is a URL; detail sheets offer "Ask about this", which deep-links into Ask with the question prefilled.

## Feature hierarchy

1. Kundli (generate, upload, explore): the core asset everything else reads from.
2. Ask: grounded explanation on demand.
3. Today: the daily reason to return, derived from the Kundli.
4. Match: a high-intent acquisition pillar.
5. Learn and Panchang: depth and habit.

## Key journeys

**First Kundli.** Landing → Create my free Kundli → language → interests (optional) → birth details (time accuracy is a required choice; no default noon) → generating (each step shows its real result) → discovery (Lagna, Moon, Sun, nakshatra; tap to learn) → first question → answer with placements.

**Upload.** Upload → PDF text read in the browser, or image/scan sent to the AI reader → "What we found" with confidence tags → prefilled form to confirm → comparison with our calculation (matches/differences explained) → save as profile; original kept on device and deletable.

**Ask.** Ask (or a chip from anywhere) → safety screen → AI (if configured) or on-device interpreter → structured answer → placement chips link to Kundli tabs → follow-up suggestions. Conversations are per profile and never cross profiles.

**Matching.** Match → choose bride/groom roles (explained) or add a person inline with consent → report: gauge, eight kootas with inputs, doshas with exceptions, beyond-the-score facts, conversation prompts, method → ask AI or print (birth dates hidden by default).

**Daily.** Today → Chandrabala and Tarabala insights with "Why", running dasha, slow transits, Sade Sati status, Panchang for chosen place, a lesson tied to the chart.

## Screen inventory (built)

Landing, About, Onboarding ×7 states, Today, Kundli ×10 tabs + 4 detail sheets, Ask (empty, conversation, streaming, history sheet), Match (selector, report, add-person sheet), Learn list, Lesson ×8, Calendar + day sheet, Upload ×4 states + uploads list, Profiles + edit/delete sheets, Settings + delete confirmation, empty and skeleton states.
