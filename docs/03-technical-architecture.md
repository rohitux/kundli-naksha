# Technical architecture

## Stack and why

| Layer | Choice | Why / trade-off |
|---|---|---|
| Monorepo | npm workspaces: `packages/engine`, `apps/web` | The engine is pure TypeScript with one dependency, so web, server and a future Expo app share identical calculations. |
| Calculation | `@naksha/engine` on Astronomy Engine 2.1.19 (MIT) | Swiss Ephemeris is AGPL or a paid licence; Astronomy Engine is MIT and, after our corrections, within 0.21′ of Swiss Ephemeris. Swiss Ephemeris is used **only** as a dev-time test oracle (pyswisseph in a scratch venv), never shipped. |
| Web | Next.js 16.4 (App Router, Cache Components, Turbopack), React 19.3, Tailwind 4 | Static prerender for public pages (SEO, Core Web Vitals); client components for the app. |
| Mobile (Phase 2) | Expo / React Native importing `@naksha/engine` | Shared logic; native navigation and push. Until then the web app is responsive and installable (manifest). |
| Storage (MVP) | IndexedDB on device (`idb-keyval`), store shaped like the server schema | Privacy-first, no credentials needed, works offline. Sync is additive later. |
| Backend (Phase 1b) | Supabase (Postgres + Auth + Storage + RLS) | Mature, low-ops; schema below. Needs project credentials. |
| AI | Claude via `@anthropic-ai/sdk` 1.8, model `claude-opus-5-5`, adaptive thinking at medium effort, streaming, server-side refusal fallback (`fallbacks: "default"`) | Behind a thin route; the client falls back to the on-device interpreter on 503 or error. |
| Places | GeoNames cities1000 (CC BY 4.0) → 25,147 places, 7,229 Indian; Devanagari and old-name aliases; served by `/api/places` | Offline, no geocoding API costs or rate limits. |

## Runtime data flow

```
Birth details ──► engine.computeChart (device) ──► Chart (cached by full config key)
                                   │
          ┌────────────────────────┼─────────────────────────────┐
          ▼                        ▼                             ▼
   Kundli tabs, Today       buildFacts(chart, now)        matchCharts(a, b)
                                   │
                    ┌──────────────┴──────────────┐
                    ▼                             ▼
            /api/chat (Claude)          interpret() on device
            facts only, no identity     same facts, rule-based
```

## API structure (v1)

| Route | Method | Input | Output | Notes |
|---|---|---|---|---|
| `/api/places?q=` | GET | query (Latin or Devanagari) | up to 8 places with lat/lon/IANA zone | Cached 1 h when non-empty |
| `/api/chat` | POST | `{question, locale, mode, facts, history}` (zod-validated, ≤12 history items) | `text/plain` stream; `FOLLOW_UPS:` trailer | 503 when no credential; per-IP token bucket |
| `/api/extract` | POST | multipart `file` (PDF/JPG/PNG ≤15 MB) | `{extraction}` structured via zod output format | Processed in memory; 503 when no credential |

Versioning: when a sync API is added, it lives under `/api/v1/…`; these MVP routes are internal to the web client.

## Database schema (Supabase / Postgres, for accounts and sync)

```sql
create table profiles_people (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  relation text not null check (relation in ('self','partner','child','parent','sibling','family','friend')),
  gender text check (gender in ('female','male','other')),
  birth_date date not null,
  birth_time time,
  time_accuracy text not null check (time_accuracy in ('exact','approximate','unknown')),
  approx_window_minutes int,
  latitude numeric(8,5) not null,
  longitude numeric(8,5) not null,
  time_zone text not null,
  utc_offset_override_minutes int,
  place_name text,
  consent_confirmed boolean not null default false,
  consent_at timestamptz,
  source text not null default 'entered',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table charts (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references profiles_people(id) on delete cascade,
  cache_key text not null,                 -- engine version + birth + config
  engine_name text not null, engine_version text not null, ephemeris text not null,
  ayanamsha text not null, node_type text not null, house_system text not null,
  utc timestamptz not null, offset_minutes numeric not null,
  data jsonb not null,                     -- full Chart object
  calculated_at timestamptz not null default now(),
  unique (person_id, cache_key)
);

create table conversations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  person_id uuid not null references profiles_people(id) on delete cascade,
  title text not null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references conversations(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null,
  answered_by text check (answered_by in ('ai','interpreter','safety')),
  refs jsonb, follow_ups jsonb,
  created_at timestamptz not null default now()
);

create table matches (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  bride_id uuid not null references profiles_people(id) on delete cascade,
  groom_id uuid not null references profiles_people(id) on delete cascade,
  total numeric(4,1) not null, result jsonb not null,
  created_at timestamptz not null default now()
);

create table uploads (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  person_id uuid references profiles_people(id) on delete set null,
  storage_path text not null,              -- private bucket, signed URLs only
  mime_type text not null, size_bytes int not null,
  extraction jsonb, verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table knowledge_entries (            -- reviewer workflow
  id uuid primary key default gen_random_uuid(),
  key text unique not null, locale text not null, body text not null,
  status text not null check (status in ('draft','in_review','approved','flagged')),
  references_text text, reviewed_by uuid, reviewed_at timestamptz
);

create table audit_log (
  id bigserial primary key, actor uuid, action text not null, target text, at timestamptz default now(), meta jsonb
);

-- Row-level security: every user-owned table
alter table profiles_people enable row level security;
create policy own_people on profiles_people using (owner_id = auth.uid()) with check (owner_id = auth.uid());
-- (repeat for charts via person ownership, conversations, messages via conversation, matches, uploads)
```

## AI architecture

- **Grounding:** `buildFacts()` serialises calculated placements, houses, lordships, dasha periods, yogas, doshas, D9/D10 and transits. The system prompt forbids computing or inventing any placement and requires uncertainty disclosure.
- **Identity minimisation:** facts contain no name, birth date, time or place.
- **Safety:** a deterministic client-side screen (`lib/ai/safety.ts`) handles crisis (helpline only, no reading), death, health, pregnancy, finance and guarantee topics before any model call; the system prompt repeats these rules.
- **Prompt injection:** chart facts are wrapped as data; extraction prompt treats document text as content; user history capped.
- **Fallback:** on 503, network error or refusal, the on-device interpreter answers from the same facts; answers are labelled by source.
- **Evaluation (to build):** a 100-question eval across topics and both languages, graded for (a) every placement mentioned exists in facts, (b) required sections present, (c) safety boundaries, (d) Hindi quality by native reviewers.
- **Multilingual:** reply language follows the setting unless the user writes in another language.

## Security and privacy

- Local-first storage; export (JSON) and delete-all in Settings; per-upload delete.
- Consent checkbox required to store another person's birth data.
- Server routes: zod validation, size limits, in-memory processing, no logging of payloads, rate limiting (replace the per-instance bucket with a shared store such as Upstash/Redis in production).
- Secrets via environment (`ANTHROPIC_API_KEY`); none in the client bundle.
- DPDP Act / Rules 2025: notice and consent screens, purpose limitation, retention policy and grievance contact must be finalised with counsel before the May 2027 obligations; consent-manager provisions on the Nov 2026 track should be reviewed now. Children's data requires verifiable parental consent (profiles of children are created by parents; no direct child accounts).

## Blockers needing external services or credentials

| Item | Needed for | Owner action |
|---|---|---|
| `ANTHROPIC_API_KEY` | Claude answers and image/scan reading | Add to server env |
| Supabase project URL + keys | Accounts, sync, server storage | Create project, apply schema |
| Apple / Google developer accounts | iOS/Android builds, IAP, push | Enrol |
| Payment provider (e.g. Razorpay/Stripe) | Web subscriptions | Account + keys |
| Trademark search for "Kundli Naksha" | Brand | Legal |
| Qualified Jyotish reviewers | Interpretation rules, matching tables | Recruit |
| Native-language reviewers | Hindi and future languages | Recruit |
| Analytics (e.g. PostHog) | Metrics | Account + privacy review |
