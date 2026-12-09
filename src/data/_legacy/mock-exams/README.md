# NOT LIVE — legacy mock exam JSON

**Do not use these files for audits, agent edits, or production troubleshooting.**

These JSON arrays are **not imported** by `src/lib/mock-exams/question-bank.ts`. The live site loads question banks from:

1. **Prep2Go ops** — Supabase RPC `ops_get_live_mock_bank` when `mock_banks.review_status = ready` (primary on Vercel).
2. **Git fallback** — `src/data/mock-exams/{slug}.json` (or remaps such as `sie-full-mock.json` → `sie-quick-diagnostic`).

## What lives here

| File | Why it is legacy |
|------|------------------|
| `*-preview.json` | Thin definition-drill seeds from `scripts/build-mock-banks.py` before 2026-07 flagship rebuilds pointed money mocks at full `*-readiness-check.json` banks. |
| `sie-quick-diagnostic.json` | Duplicate of `sie-full-mock.json` stems; live `sie-quick-diagnostic` remaps the full bank in code (25Q free diagnostic). |

Canonical map: `docs/CONTENT_SOURCES.md`.