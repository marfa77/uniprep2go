import { CATALOG_KEY_PRICE_USD } from "@/lib/catalog-key-pricing";
import { BANK_PASS_PRICE_USD } from "@/lib/mock-exams/bank-pass";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { MOCK_PASS_PRICE_USD } from "@/lib/mock-exams/mock-pass";

/** Legacy deck list price — new buyer checkout is Exam Pass per SKU. */
export const STRIPE_DECK_PRICE_USD = 25;

export type StripeCheckoutKind =
  | "exam_pass"
  | "mock_pass"
  | "bank_pass"
  | "deck"
  | "catalog_key";

export function stripePublicSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.VERCEL_URL?.trim();
  if (configured) {
    return configured.startsWith("http") ? configured.replace(/\/$/, "") : `https://${configured}`;
  }
  return "https://uniprep2go.study";
}

export function stripeWebhookUrl(): string {
  return `${stripePublicSiteUrl()}/api/stripe/webhook`;
}

export function stripeCheckoutSuccessUrl(sessionPlaceholder = "{CHECKOUT_SESSION_ID}"): string {
  return `${stripePublicSiteUrl()}/checkout/complete?session_id=${sessionPlaceholder}`;
}

export function stripeCheckoutCancelUrl(returnPath = "/"): string {
  const path = returnPath.startsWith("/") ? returnPath : `/${returnPath}`;
  return `${stripePublicSiteUrl()}${path}`;
}

export function stripeSecretKey(): string | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  return key || null;
}

/** Turns on the checkout window over the page. Without it buyers go to Stripe's own page. */
export function stripePublishableKey(): string | null {
  const key = process.env.STRIPE_PUBLISHABLE_KEY?.trim();
  const mode = key?.match(/^pk_(live|test)_/)?.[1];
  // A test key next to a live secret (or the reverse) would open a broken window.
  return key && mode && stripeSecretKey()?.includes(`_${mode}_`) ? key : null;
}

export function stripeWebhookSecret(): string | null {
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  return secret || null;
}

/** Price lookup env vars — values are set in Vercel, not in git. */
export function stripePriceIdForKind(kind: StripeCheckoutKind): string | null {
  switch (kind) {
    case "exam_pass":
      // Inline price keeps the exam name, included materials and USD amount
      // in sync with the storefront, even with a historical Price ID set.
      return null;
    case "mock_pass":
      return process.env.STRIPE_PRICE_MOCK_PASS?.trim() || null;
    case "bank_pass":
      return process.env.STRIPE_PRICE_BANK_PASS?.trim() || null;
    case "deck":
    case "catalog_key":
      // STRIPE_PRICE_DECK is a legacy $23 Price with a generic "Anki Deck / PDF" name. Deck and
      // catalog checkouts now use inline price_data so Stripe shows the product name and the
      // same $25 the page shows.
      return null;
    default:
      return null;
  }
}

export function stripeUnitAmountCents(kind: StripeCheckoutKind): number {
  switch (kind) {
    case "exam_pass":
      return EXAM_PASS_PRICE_USD * 100;
    case "mock_pass":
      return MOCK_PASS_PRICE_USD * 100;
    case "bank_pass":
      return BANK_PASS_PRICE_USD * 100;
    case "deck":
    case "catalog_key":
      return CATALOG_KEY_PRICE_USD * 100;
    default:
      return STRIPE_DECK_PRICE_USD * 100;
  }
}

export function isStripeConfigured(): boolean {
  return Boolean(stripeSecretKey());
}

/**
 * Product tax code for Checkout `price_data.product_data` when no Stripe Price ID is configured.
 * Required on accounts with Stripe Managed Payments — must match the tax code on the
 * dashboard Product used for digital download SKUs (`txcd_10000000`:
 * General - Electronically Supplied Services).
 */
export const STRIPE_INLINE_PRICE_PRODUCT_TAX_CODE = "txcd_10000000";