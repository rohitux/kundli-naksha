# Known issues and limitations

1. **Interpretation content is unreviewed.** Knowledge base, yoga rules, matching tables (especially Vashya and Yoni versions) must be signed off by qualified Jyotish reviewers.
2. **Hindi is a draft.** UI strings and interpreter templates are complete but need a native reviewer; lesson bodies are English with a notice.
3. **AI routes untested end to end** without `ANTHROPIC_API_KEY`; the client falls back to the on-device interpreter (verified).
4. **Upload parser** is heuristic and untested against a corpus of real Kundli PDFs from major Indian software; collect fixtures.
5. **Bombay Time (UTC+4:51) before 1955** and other local times are not in the IANA database; users must use the manual offset (supported, documented in the form).
6. **Latitudes beyond ±66°** are refused (house method undefined).
7. **No accounts/sync, payments, push, voice** in this milestone (credentials needed).
8. **Native mobile apps** not built yet; the web app is responsive and installable.
9. **Panchang** marks Ekadashi etc. by tithi at sunrise only; no festival calendar, no amanta/purnimanta month names.
10. **Near-boundary placements** (within a few arc-minutes of a sign or nakshatra edge) are not yet flagged.
11. **Rate limiting** on AI routes is per server instance; needs a shared store in production.
12. **Dev environment:** the desktop app's preview launcher lacks permission for ~/Downloads, so the dev server was started from the terminal.
