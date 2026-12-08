# CCSE 2027 deck — UniPrep2Go Part D (pending)

**Blocked on Part A** in `marfa77/ciple`: the audited `ccse-2027.apkg` is not built yet because the **343-card** source file is not in git or Vercel Blob.

## When `ccse-2027.apkg` is ready

1. **Blob delivery** (`src/lib/catalog-key-file.ts`): upload to Vercel Blob as `skus/ccse-espana-anki-deck.apkg` (replace current object).
2. **Anki Generator** (owner machine): update `prep2go_Spanish_CCSE_FULL.apkg` under `out/prep2go_Spanish_CCSE/`, re-run Gumroad setup script if needed.
3. **Card count only** on `/decks/ccse-espana-anki-deck` — update `src/data/gumroad/civic-anki-decks.json` `cardCount` and matching fields in `src/lib/decks.ts` for slug `ccse-espana-anki-deck`. **Do not** change page title, H1, or meta description. If `343` appears in the visible title today, leave the title unchanged and note the mismatch in the audit report.
4. Reconcile `src/data/study/build-report.json` warning about mock bank vs deck count after the new total is known.

## Current catalog reference

- Slug: `ccse-espana-anki-deck`
- Documented count: **343** (`civic-anki-decks.json`, `decks.ts`, SEO copy)
- Storage path pattern: `skus/ccse-espana-anki-deck.apkg`

No price or Stripe changes ($25 Exam Pass unchanged).