# Post-mock Exam Pass offer (24h)

## Storage (no SQL migration)

Offer records live in **Upstash Redis** (same as Stripe fulfillment, exam-pass entitlements, and funnel metrics). Keys:

- `postmock:offer:{token}` — JSON payload, TTL **25 hours** (24h offer + 1h buffer)
- `postmock:offer:reminder-due` — sorted set (score = reminder time, member = offer token)
- `postmock:offer:email:{normalizedEmail}` — set of offer tokens for purchase/reminder suppression by email
- `postmock:offer:suppress:{normalizedEmail}` — global suppression for offer emails

If `KV_REST_API_URL` / `KV_REST_API_TOKEN` are unset, dev/test uses in-memory maps (`resetPostmockOfferMemoryForTests` and related test resets).

**Apply in production:** deploy the app — no migration script. Ensure the Vercel project already has Redis/KV env vars (required for existing purchases).

## Stripe

Create **one** Coupon in the Stripe Dashboard (or CLI) on the live account:

| Field | Value |
|-------|--------|
| `percent_off` | `25` |
| `duration` | `once` |
| Name (suggested) | `Post-mock Exam Pass 24h` |

Set on Vercel:

- `STRIPE_POSTMOCK_COUPON_ID` — the coupon id (e.g. `AbCdEfGh`)

Do **not** change Product/Price ids. Checkout still uses the normal Exam Pass line item; the coupon applies only when `postmock_offer_token` is present on the session.

## Email

Uses existing `RESEND_API_KEY` + `STRIPE_PURCHASE_EMAIL_FROM` (defaults to `orders@uniprep2go.study`). Transactional only — no marketing list flags. Do **not** use or set `RESEND_MARKETING_EMAILS_ENABLED` for this feature.

1. **Initial send** — when the user taps “Email me this offer” (one per offer).
2. **Reminder** — exactly **one** reminder ~**4 hours before expiry** (~20h after the offer is created), only if they requested email, have not purchased that Exam Pass, the offer is still valid, and they have not unsubscribed. Processed by cron (below).

Unsubscribe: `GET /api/postmock-offer/unsubscribe?t={signedToken}` — suppresses further post-mock offer emails for that address.

Optional (recommended in production): `POSTMOCK_OFFER_UNSUB_SECRET` — HMAC secret for unsubscribe links. Falls back to `STRIPE_DOWNLOAD_SECRET` / `MOCK_PASS_SECRET` if unset (dev uses a fixed test secret).

## Cron (Vercel)

`vercel.json`:

```json
{
  "path": "/api/cron/postmock-offer-reminders",
  "schedule": "*/30 * * * *"
}
```

Route: `GET /api/cron/postmock-offer-reminders`

- Protected with `Authorization: Bearer ${CRON_SECRET}` when `CRON_SECRET` is set (same pattern as `/api/cron/indexnow`).
- Idempotent via `remindedAt` on the offer record.

## Reclaim URL

`https://uniprep2go.study/offer/exam-pass/{token}` — linked from the one email per offer.

## Env summary

| Variable | Required | Purpose |
|----------|----------|---------|
| `STRIPE_POSTMOCK_COUPON_ID` | Yes (feature on) | 25% once coupon on offer checkout |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | Prod | Offer + reminder queue storage |
| `RESEND_API_KEY` | Email | Transactional offer + reminder |
| `STRIPE_PURCHASE_EMAIL_FROM` | No | From address (default orders@) |
| `CRON_SECRET` | Recommended | Vercel cron auth |
| `POSTMOCK_OFFER_UNSUB_SECRET` | Optional | Unsubscribe link signing |