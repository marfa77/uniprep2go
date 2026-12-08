# CCSE España deck — where content lives (2026-12-08)

Gumroad scripts and `src/data/gumroad/civic-anki-decks.json` **metadata** are legacy catalog; **buyers do not download from Gumroad**.

## Live delivery ($25 Exam Pass)

| Step | Mechanism |
|------|-----------|
| Landing | `/decks/ccse-espana-anki-deck` — copy in `src/data/gumroad/landing-copy.json`, samples in `civic-anki-decks.json` + `deck-sample-shots.json` |
| Checkout | Stripe `exam_pass` via `src/lib/public-buy-surfaces.ts` |
| Entitlement | `src/lib/stripe/fulfillment-store.ts` + short-lived download grant → `src/app/api/stripe/download/route.ts` |
| File bytes | **Vercel Blob (private)** path **`skus/ccse-espana-anki-deck.apkg`** — `catalogSkuPath()` in `src/lib/catalog-key.ts`, read by `readCatalogSkuBytes()` in `src/lib/catalog-key-file.ts` |

Legacy catalog-key download (`/api/catalog-key/download`) uses the same blob path for migrated SKUs.

## Not used for the full 343+ card deck

| Surface | Notes |
|---------|--------|
| In-browser study (`src/data/study/*.json`) | **Skipped** — `build-report.json`: mock bank 60 &lt; 343; Anki Generator CSV not in CI |
| Mock bank | `src/data/mock-exams/ccse-espana-readiness-check.json` (60 MCQs only) |
| Supabase | No deck content tables in this repo |

## Build / upload

- Canonical authoring vault (off-repo): Anki Generator `out/prep2go_Spanish_CCSE/` per `scripts/setup-gumroad-civic-decks.mjs` (Gumroad upload path is **not** the live Stripe path).
- **Production replace:** upload `.apkg` to **`skus/ccse-espana-anki-deck.apkg`** with `BLOB_READ_WRITE_TOKEN` (`allowOverwrite: true`). No upload script in git; see `docs/deck-key-migration.md` §5.
- After 2027 audit (2026-12-08): blob holds **550**-card `CCSE España 2027 (Prep2Go / UniPrep2Go)`; JSON `cards` / `cardCount` updated to **550**; product **title** still says 343 per owner rule.