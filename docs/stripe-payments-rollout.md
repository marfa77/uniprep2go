# Stripe payments rollout (UniPrep2Go)

Gumroad remains the default. Set `PAYMENTS_PROVIDER=stripe` on a Vercel **preview** first; keep `gumroad` on production until cutover.

Account: **UniPrep2Go** — `acct_1UiJybCjnyK3YOqg` (statement descriptor `UNIPREP2GO.STUDY`). Use **Checkout Sessions** (Managed Payments).

## Stripe Dashboard objects to create (no values in git)

Create these in the Stripe account above. Record only price IDs in Vercel env — do not commit IDs or secrets.

| Product (name) | Type | Unit price (USD) | Suggested price lookup env var |
| --- | --- | --- | --- |
| UniPrep2Go Mock Pass | One-time | $19 | `STRIPE_PRICE_MOCK_PASS` |
| UniPrep2Go Bank Pass | One-time | $19 | `STRIPE_PRICE_BANK_PASS` |
| UniPrep2Go Exam Pass (per live exam SKU) | One-time | $25 | `STRIPE_PRICE_EXAM_PASS` |
| UniPrep2Go Anki Deck / PDF | One-time | $23 | `STRIPE_PRICE_DECK` |
| UniPrep2Go Catalog (all decks & PDFs) | One-time | $23 | Reuse `STRIPE_PRICE_DECK` (metadata `kind=catalog_key`) |

Inline `price_data` (when a price ID env var is unset) must set `product_data.tax_code` to **`txcd_10000000`** (same as the digital Product in Dashboard) — required for Managed Payments.

Optional: separate Stripe Product for the catalog SKU with its own price ID if reporting should split deck vs catalog; otherwise one $23 price ID is enough.

## Webhook

| Item | Value |
| --- | --- |
| URL | `https://uniprep2go.study/api/stripe/webhook` |
| Events | `checkout.session.completed` |
| Signing secret env | `STRIPE_WEBHOOK_SECRET` |

On preview deployments, add a second endpoint (or Stripe CLI forward) pointing at `https://<preview-host>/api/stripe/webhook` with a preview-specific `STRIPE_WEBHOOK_SECRET`.

## Environment variables (names only)

| Name | Purpose |
| --- | --- |
| `PAYMENTS_PROVIDER` | `gumroad` (default) or `stripe` |
| `STRIPE_SECRET_KEY` | Server-side Stripe API |
| `STRIPE_WEBHOOK_SECRET` | Webhook signature verification |
| `STRIPE_PRICE_MOCK_PASS` | Price ID for $19 Mock Pass |
| `STRIPE_PRICE_BANK_PASS` | Price ID for $19 Bank Pass (question-bank carousel) |
| `STRIPE_PRICE_EXAM_PASS` | Price ID for $25 Exam Pass (per exam SKU) |
| `STRIPE_PRICE_DECK` | Price ID for $23 deck / catalog / Pass Pack file SKUs (`kind=deck`) |
| `STRIPE_DOWNLOAD_SECRET` | HMAC for short-lived download tokens (falls back to `MOCK_PASS_SECRET`) |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob — private `skus/{slug}.{ext}` objects |
| `MOCK_PASS_SECRET` | Mock Pass + catalog session cookies (existing) |
| `RESEND_API_KEY` | **Not set in prod today.** Optional — if added later, purchase email is sent via Resend. Without it, buyers rely on **`/checkout/complete?session_id=…`** (bookmark / Stripe receipt link). |
| `STRIPE_PURCHASE_EMAIL_FROM` | Optional Resend `From` header when `RESEND_API_KEY` exists |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for Checkout return URLs (preview should set this) |

Existing Gumroad vars stay for rollback (`GUMROAD_*`, license redeem routes).

## Fulfillment behavior

- **Mock Pass**: fulfillment issues `UNIPREP-MOCK-…` activation key + unlimited pass (Redis) + httpOnly cookie on `/checkout/complete`. Key works in the existing Mock Pass redeem form (Gumroad keys still work).
- **Bank Pass**: fulfillment issues `UNIPREP-BANK-…` activation key + `bankpass:meta` entitlement + Bank Pass httpOnly cookie on `/checkout/complete`. Key works in `/api/mock-exams/bank-pass/redeem` (Gumroad keys still work). Carousel buy CTAs use `/api/stripe/checkout?kind=bank_pass` when `PAYMENTS_PROVIDER=stripe`.
- **Deck** (`kind=deck`): signed 15-minute download token → same-origin `GET /api/stripe/download?token=…` streams from Blob; order page shows the link and auto-starts download.
- **Catalog** (`kind=catalog_key`): `UNIPREP-CAT-…` activation key + catalog cookie; legacy internal ref `stripe:{sessionId}` still verifies. Deck file download uses `/api/catalog-key/download` when checkout started from a deck page.

Checkout sets httpOnly cookie `uniprep_stripe_cs` with the real `session.id` when redirecting to Stripe, for 100% promo returns where `session_id` may be the literal `{CHECKOUT_SESSION_ID}`. Success/cancel URLs and optional Resend email order links use `metadata.checkout_origin` (preview vs production).

Checkout creation uses Stripe **Idempotency-Key** = SHA-256 fingerprint of `{ kind, deckSlug, returnPath, customerEmail }`.

Checkout Sessions use `allow_promotion_codes: true`.

## Rollback

Set `PAYMENTS_PROVIDER=gumroad` (or unset). CTAs revert to Gumroad URLs; Stripe routes return 404 when not in stripe mode.