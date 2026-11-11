# Feature implementation checklist

Legend: ✅ built and verified in browser · 🟡 built, partially verified or needs external review · ⬜ not started (planned)

## Phase 1 (MVP)

| Feature | Status | Notes |
|---|---|---|
| Onboarding (7 steps) | ✅ | Real calculation steps; skip where non-essential |
| Language selection, EN/HI | ✅ | Hindi needs native review |
| Birth details, place search, historical time zones, accuracy states | ✅ | DST/war-time tested; manual offset |
| Kundli generation (D1), North/South/dial | ✅ | Validated vs Swiss Ephemeris |
| Planets, houses, nakshatras, dashas (3 levels) | ✅ | |
| Yogas, doshas, Sade Sati timeline | 🟡 | Rules need astrologer review |
| Divisional charts D1–D60 | 🟡 | Interpretations minimal |
| Transits | ✅ | |
| Simple/Advanced explanations, detail sheets | ✅ | |
| Kundli upload: PDF text parsing | 🟡 | Parser built; needs real-world PDF fixtures |
| Kundli upload: images/scans via AI | 🟡 | Needs `ANTHROPIC_API_KEY` to test |
| Extraction review + recalculation comparison | 🟡 | UI built; verify with fixtures |
| AI chat: on-device interpreter | ✅ | EN/HI |
| AI chat: Claude streaming route | 🟡 | Built; needs key to verify end to end |
| Safety screen (crisis/health/death/finance/pregnancy/guarantee) | ✅ | |
| Multiple profiles, consent, strict separation | ✅ | Conversations scoped per profile |
| Kundli matching (Ashtakoota + doshas) | ✅ | Hand-verified sample; tables need review |
| Daily insights with "Why" | ✅ | |
| Panchang calendar | ✅ | With daily windows, Choghadiya, Hora and Hindu calendar frame |
| Festival and vrat calendar | ✅ | North Indian Smarta rules; 17 published dates tested; reminders on mobile |
| Muhurta finder | 🟡 | 10 activities; rules and weights need astrologer review |
| One-tap journal with personal patterns | ✅ | Mobile; stored on device |
| Baby names (Namakshar) | 🟡 | 180 names; meanings need native review |
| Ashtakavarga, Yogini dasha, Jaimini, Gulika/Mandi, Varshaphal | 🟡 | Tables in methodology doc for reviewer sign-off |
| Porutham and Papasamya | 🟡 | Vasya table and Papasamya weighting need review |
| Partner invite link and share cards | ✅ | Mobile; link opens the app and adds the partner |
| Local notifications (morning brief, festival reminders, dasha alerts) | ✅ | iOS and Android; no server |
| Learning centre (8 lessons, interactives, quizzes) | ✅ | Hindi lesson bodies pending |
| Privacy: export, delete all, delete uploads | ✅ | |
| Printable report (Kundli, match) | 🟡 | Browser print; dedicated PDF layout later |
| Public landing, About/methodology | ✅ | |
| PWA manifest + icon | ✅ | Offline caching (service worker) not yet |
| User accounts + sync | ⬜ | Needs Supabase |
| Analytics events | ⬜ | Needs provider |

## Phase 2 / 3

Expo iOS/Android apps · 8 more languages · subscriptions (IAP/Play/web) · notifications · voice · festivals and muhurta · admin and reviewer console · astrologer consultations · journal · South Indian Porutham.
