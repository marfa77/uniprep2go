import { createHash } from "crypto";
import type Stripe from "stripe";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { catalogKeyDownloadExtension, isCatalogKeyFileSku } from "@/lib/catalog-key";
import { redeemMockPass } from "@/lib/mock-pass-store";
import { UNLIMITED_MOCK_PASS_ATTEMPTS } from "@/lib/mock-exams/mock-pass";
import type { StripeCheckoutKind } from "./config";
import {
  readStripePurchase,
  stripeCatalogLicenseKey,
  writeStripePurchase,
} from "./fulfillment-store";
import { issueStripeDownloadToken } from "./download-token";
import { sendStripeDeckPurchaseEmail, sendStripeMockPassEmail } from "./purchase-email";

const PAID_STATUSES = new Set(["paid", "no_payment_required"]);

export function parseCheckoutKind(raw: unknown): StripeCheckoutKind | null {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (value === "mock_pass" || value === "deck" || value === "catalog_key") return value;
  return null;
}

export function mockPassLicenseHashFromStripeSession(sessionId: string): string {
  return createHash("sha256").update(`stripe-mock-pass:${sessionId}`).digest("hex");
}

export function isCheckoutSessionPaid(session: Stripe.Checkout.Session): boolean {
  const status = session.payment_status ?? "";
  return PAID_STATUSES.has(status);
}

export type FulfillCheckoutResult =
  | {
      ok: true;
      alreadyFulfilled: boolean;
      kind: StripeCheckoutKind;
      deckSlug: string | null;
      downloadToken: string | null;
      mockPassLicenseHash: string | null;
      catalogLicenseKey: string | null;
      email: string | null;
    }
  | { ok: false; reason: string };

export async function fulfillCheckoutSession(session: Stripe.Checkout.Session): Promise<FulfillCheckoutResult> {
  if (!isCheckoutSessionPaid(session)) {
    return { ok: false, reason: `payment_status_${session.payment_status ?? "unknown"}` };
  }

  const sessionId = session.id;
  const existing = await readStripePurchase(sessionId);
  if (existing) {
    return {
      ok: true,
      alreadyFulfilled: true,
      kind: existing.kind,
      deckSlug: existing.deckSlug,
      downloadToken: null,
      mockPassLicenseHash:
        existing.kind === "mock_pass" ? mockPassLicenseHashFromStripeSession(sessionId) : null,
      catalogLicenseKey: existing.kind === "catalog_key" ? stripeCatalogLicenseKey(sessionId) : null,
      email: existing.email,
    };
  }

  const kind = parseCheckoutKind(session.metadata?.kind);
  if (!kind) {
    return { ok: false, reason: "missing_kind_metadata" };
  }

  const deckSlug =
    typeof session.metadata?.deck_slug === "string" && session.metadata.deck_slug.trim()
      ? session.metadata.deck_slug.trim()
      : null;
  const email =
    session.customer_details?.email?.trim() ||
    (typeof session.customer_email === "string" ? session.customer_email.trim() : null) ||
    null;

  const record = {
    sessionId,
    kind,
    email,
    deckSlug,
    paymentStatus: session.payment_status ?? "paid",
    fulfilledAt: new Date().toISOString(),
  };

  const { created } = await writeStripePurchase(record);
  if (!created) {
    const raced = await readStripePurchase(sessionId);
    if (raced) {
      return {
        ok: true,
        alreadyFulfilled: true,
        kind: raced.kind,
        deckSlug: raced.deckSlug,
        downloadToken: null,
        mockPassLicenseHash:
          raced.kind === "mock_pass" ? mockPassLicenseHashFromStripeSession(sessionId) : null,
        catalogLicenseKey: raced.kind === "catalog_key" ? stripeCatalogLicenseKey(sessionId) : null,
        email: raced.email,
      };
    }
  }

  let downloadToken: string | null = null;
  let mockPassLicenseHash: string | null = null;
  let catalogLicenseKey: string | null = null;

  if (kind === "mock_pass") {
    mockPassLicenseHash = mockPassLicenseHashFromStripeSession(sessionId);
    await redeemMockPass({
      licenseHash: mockPassLicenseHash,
      attempts: UNLIMITED_MOCK_PASS_ATTEMPTS,
      email,
      saleId: sessionId,
    });
    if (email) {
      await sendStripeMockPassEmail({ email, sessionId });
    }
  } else if (kind === "catalog_key") {
    catalogLicenseKey = stripeCatalogLicenseKey(sessionId);
    if (email && deckSlug) {
      const deck = getCatalogDeckBySlug(deckSlug);
      await sendStripeDeckPurchaseEmail({
        email,
        deckSlug,
        sessionId,
        productTitle: "UniPrep2Go catalog (all decks & PDFs)",
      });
    }
  } else if (kind === "deck") {
    if (!deckSlug) {
      return { ok: false, reason: "missing_deck_slug" };
    }
    const deck = getCatalogDeckBySlug(deckSlug);
    if (!deck || !isCatalogKeyFileSku(deck)) {
      return { ok: false, reason: "invalid_deck_slug" };
    }
    const ext = catalogKeyDownloadExtension(deck.slug, deck.format);
    if (!ext) {
      return { ok: false, reason: "deck_not_downloadable" };
    }
    downloadToken = await issueStripeDownloadToken({ sessionId, deckSlug, email });
    if (email) {
      await sendStripeDeckPurchaseEmail({
        email,
        deckSlug,
        sessionId,
        productTitle: deck.title,
      });
    }
  }

  return {
    ok: true,
    alreadyFulfilled: false,
    kind,
    deckSlug,
    downloadToken,
    mockPassLicenseHash,
    catalogLicenseKey,
    email,
  };
}