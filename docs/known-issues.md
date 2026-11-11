# Known issues and limitations

1. **Interpretation content is unreviewed.** Knowledge base, yoga rules, matching tables (especially Vashya and Yoni versions) must be signed off by qualified Jyotish reviewers.
2. **Hindi is a draft.** UI strings and interpreter templates are complete but need a native reviewer; lesson bodies are English with a notice.
3. **AI routes untested end to end** without `ANTHROPIC_API_KEY`; the client falls back to the on-device interpreter (verified).
4. **Upload parser** is heuristic and untested against a corpus of real Kundli PDFs from major Indian software; collect fixtures.
5. **Bombay Time (UTC+4:51) before 1955** and other local times are not in the IANA database; users must use the manual offset (supported, documented in the form).
6. **Latitudes beyond ±66°** are refused (house method undefined).
7. **No accounts/sync, payments, remote push, voice** in this milestone (credentials needed). Notifications are local only; the iOS build removes the push entitlement on purpose (`apps/mobile/plugins/local-notifications-only.js`).
8. **Native mobile apps** are built and installed directly (no TestFlight or Play listing yet). Widgets and Live Activities are not built.
9. **Festival calendar** follows North Indian Smarta rules. Vaishnava Ekadashi, ISKCON Janmashtami and regional calendars (Bengali, Tamil, Malayalam, Gujarati) can differ by a day and are not modelled yet.
10. **Near-boundary placements** (within a few arc-minutes of a sign or nakshatra edge) are not yet flagged.
11. **Rate limiting** on AI routes is per server instance; needs a shared store in production.
12. **Dev environment:** the desktop app's preview launcher lacks permission for ~/Downloads, so the dev server was started from the terminal.
13. **Muhurta finder** does not apply Lagna shuddhi; the UI asks users to confirm wedding and griha pravesh times with an astrologer.
14. **Ashtakavarga** has no Shodhana (reductions) or Kakshya yet; **Varshaphal** has no Panchadhikari year lord, Sahams or Tajika yogas yet.
15. **Journal patterns** are simple averages over the person's own entries, shown with the sample size and a "not proof of cause" note.
16. **Web** has no journal or notifications yet (they are on mobile); festivals, muhurta, names, the new Kundli tabs and Porutham are on both.
