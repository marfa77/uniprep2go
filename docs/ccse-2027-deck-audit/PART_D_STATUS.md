# CCSE 2027 — UniPrep Part D

**Status:** catalog card count updated on branch `cursor/ccse-2027-deck-uniprep-ae0d`. Blob upload still required.

## Card count on `/decks/ccse-espana-anki-deck`

- `src/data/gumroad/civic-anki-decks.json` → `cards`: **550**
- `src/data/gumroad/landing-copy.json` → `cardCount`: **550** (body facts; not title/H1/meta)

Body copy driven by `product.cards` (subtitle, FAQ “How many cards”, `facts.cards`) now shows **550**.

## Left unchanged (per owner)

| Field | Still says |
|-------|------------|
| `civic-anki-decks.json` `name` | **CCSE España Anki Deck — 343 Cards** (product title / H1 source) |
| `landing-copy.json` `title` | **CCSE Anki Deck — 343 Flashcards (Spanish Nationality Test, España)** |
| `landing-copy.json` `summary` / `hook` | still mention **343** (treated as meta/marketing snapshot — not edited) |

## Manual upload

Upload audited `ccse-2027.apkg` to Vercel Blob:

- **Path:** `skus/ccse-espana-anki-deck.apkg`
- **Local copy:** `/opt/cursor/artifacts/ccse-2027.apkg` or `/cursor/stores/bot/ccse-source/ccse-2027.apkg`

Prices ($25 Exam Pass / Gumroad) and Stripe unchanged.