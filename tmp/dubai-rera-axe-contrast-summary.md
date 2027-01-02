# Dubai RERA axe `color-contrast` (local `BASE_URL=http://127.0.0.1:3000`)

Scanned: **mock** (`/mock-exams/dubai-rera-broker-readiness-check`), **deck** (`/decks/dubai-rera-broker-anki-deck`), **mock-certificate** (mock URL + `#certificate`).  
States: **guest** + **paid** (mocked `/api/exam-sku/access` + pass status). Viewports: **390×844**, **1280×900**.

| Page / state / viewport | color-contrast violations |
|-------------------------|---------------------------|
| All 12 combinations | **0** |

Raw JSON: `tmp/dubai-rera-axe-contrast-results.json`  
Command: `BASE_URL=http://127.0.0.1:3000 node scripts/dubai-rera-axe-contrast.mjs`

Non-Dubai sanity (no `[data-dubai-premium]` on page): `/decks/ptcb-anki-deck`, `/decks/sie-anki-deck` — theme CSS does not scope to these pages.