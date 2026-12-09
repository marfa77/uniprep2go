# Content sources (UniPrep2Go)

## Mock exam question banks

| Source | Path | Runtime |
|--------|------|---------|
| **Supabase ops** (`ops.mock_banks`, RPC `ops_get_live_mock_bank`) | Prep2Go project | **Yes** — only source for live mocks, cards API, samples, and grading |
| **Git JSON archive** | `src/data/mock-exams/<slug>.json` | **No** — seed / export / CI bank-quality scripts only |

Do not import `src/data/mock-exams/*.json` or `src/lib/mock-exams/question-bank.ts` from client components. The git loader is marked `server-only` and is not a fallback when Supabase is empty or not `review_status = ready`.

### Ops workflow

1. Author or export banks → Supabase (`ops_get_mock_bank` / import scripts).
2. Set `review_status = ready` when the bank passes `npm run check:live-runnable` (ops copy) and `npm run check:supabase-bank-coverage`.
3. Git JSON may be updated for backup and offline QA; it does not drive production traffic.

### Coverage check

```bash
npm run check:supabase-bank-coverage
```

Prints every mock slug and whether a ready, runnable ops bank exists (read-only; no secrets logged).