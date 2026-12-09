import type Stripe from "stripe";
import { hashMockPassKey } from "@/lib/gumroad-mock-pass-license";
import { getCatalogDeckBySlug } from "@/lib/decks";
import { catalogKeyDownloadExtension, isCatalogKeyFileSku } from "@/lib/catalog-key";
import { hashBankPassKey, rememberBankPass } from "@/lib/bank-pass-store";
import { redeemMockPass } from "@/lib/mock-pass-store";
import { UNLIMITED_MOCK_PASS_ATTEMPTS } from "@/lib/mock-exams/mock-pass";
import type { StripeCheckoutKind } from "./config";
import { checkoutOriginFromSession } from "./checkout-origin";
import {
  formatStripeActivationKey,
  storeStripeActivationKey,
} from "./activation-key";
import {
  readStripePurchase,
  stripeCatalogLicenseKey,
  writeStripePurchase,
  type StripePurchaseRecord,
} from "./fulfillment-store";
import { issueStripeDownloadToken } from "./download-token";
import { hashExamPassKey, rememberExamPass } from "@/lib/exam-pass-store";
import {
  resolveExamSkuFromDeckSlug,
  resolveExamSkuFromExamSlug,
} from "@/lib/exam-sku";
import {
  sendStripeBankPassEmail,
  sendStripeCatalogPurchaseEmail,
  sendStripeDeckPurchaseEmail,
  sendStripeExamPassEmail,
  sendStripeMockPassEmail,
} from "./purchase-email";
import { notifyStripePurchaseCompleted } from "@/lib/telegram-notify";
import { issueTelegramStudyStartLink } from "@/lib/study/issue-telegram-study-link";
import { markPostmockOffersPurchasedForEmailExam } from "@/lib/postmock-offer/mark-purchased-for-email";
import { markPostmockOfferUsed } from "@/lib/postmock-offer/store";

const PAID_STATUSES = new Set(["paid", "no_payment_required"]);

export function parseCheckoutKind(raw: unknown): StripeCheckoutKind | null {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (
    value === "exam_pass" ||
    value === "mock_pass" ||
    value === "bank_pass" ||
    value === "deck" ||
    value === "catalog_key"
  ) {
    return value;
  }
  return null;
}

export function mockPassLicenseHashFromStripeSession(sessionId: string): string {
  return hashMockPassKey(`stripe-session:${sessionId}`);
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
      bankPassLicenseHash: string | null;
      examPassLicenseHash: string | null;
      examSlug: string | null;
      catalogLicenseKey: string | null;
      activationKey: string | null;
      email: string | null;
    }
  | { ok: false; reason: string };

function mockPassHash(record: StripePurchaseRecord): string {
  if (record.activationKey) return hashMockPassKey(record.activationKey);
  return mockPassLicenseHashFromStripeSession(record.sessionId);
}

function catalogKeyForRecord(record: StripePurchaseRecord): string {
  return record.activationKey ?? stripeCatalogLicenseKey(record.sessionId);
}

function bankPassHash(record: StripePurchaseRecord): string | null {
  if (record.kind !== "bank_pass") return null;
  return record.activationKey ? hashBankPassKey(record.activationKey) : null;
}

function examPassHash(record: StripePurchaseRecord): string | null {
  if (record.kind !== "exam_pass") return null;
  return record.activationKey ? hashExamPassKey(record.activationKey) : null;
}

async function issueDeckDownloadToken(
  record: StripePurchaseRecord,
): Promise<string | null> {
  const deckSlug = record.deckSlug;
  if (!deckSlug) return null;
  if (record.kind !== "deck" && record.kind !== "exam_pass") return null;
  return issueStripeDownloadToken({
    sessionId: record.sessionId,
    deckSlug,
    email: record.email,
  });
}

async function resultFromExistingPurchase(
  record: StripePurchaseRecord,
  alreadyFulfilled: boolean,
): Promise<FulfillCheckoutResult> {
  const downloadToken =
    record.kind === "deck" || record.kind === "exam_pass" ? await issueDeckDownloadToken(record) : null;
  return {
    ok: true,
    alreadyFulfilled,
    kind: record.kind,
    deckSlug: record.deckSlug,
    downloadToken,
    mockPassLicenseHash: record.kind === "mock_pass" ? mockPassHash(record) : null,
    bankPassLicenseHash: bankPassHash(record),
    examPassLicenseHash: examPassHash(record),
    examSlug: record.examSlug ?? null,
    catalogLicenseKey: record.kind === "catalog_key" ? catalogKeyForRecord(record) : null,
    activationKey: record.activationKey ?? null,
    email: record.email,
  };
}

export async function fulfillCheckoutSession(session: Stripe.Checkout.Session): Promise<FulfillCheckoutResult> {
  if (!isCheckoutSessionPaid(session)) {
    return { ok: false, reason: `payment_status_${session.payment_status ?? "unknown"}` };
  }

  const sessionId = session.id;
  const checkoutOrigin = checkoutOriginFromSession(session);
  const existing = await readStripePurchase(sessionId);
  if (existing) {
    return resultFromExistingPurchase(existing, true);
  }

  const kind = parseCheckoutKind(session.metadata?.kind);
  if (!kind) {
    return { ok: false, reason: "missing_kind_metadata" };
  }

  let deckSlug =
    typeof session.metadata?.deck_slug === "string" && session.metadata.deck_slug.trim()
      ? session.metadata.deck_slug.trim()
      : null;
  let examSlug =
    typeof session.metadata?.exam_slug === "string" && session.metadata.exam_slug.trim()
      ? session.metadata.exam_slug.trim()
      : null;
  const email =
    session.customer_details?.email?.trim() ||
    (typeof session.customer_email === "string" ? session.customer_email.trim() : null) ||
    null;

  let activationKey: string | null = null;
  let downloadToken: string | null = null;
  let mockPassLicenseHash: string | null = null;
  let bankPassLicenseHash: string | null = null;
  let examPassLicenseHash: string | null = null;
  let catalogLicenseKey: string | null = null;

  if (kind === "exam_pass") {
    const sku =
      (examSlug ? resolveExamSkuFromExamSlug(examSlug) : null) ??
      (deckSlug ? resolveExamSkuFromDeckSlug(deckSlug) : null);
    if (!sku) {
      return { ok: false, reason: "invalid_exam_slug" };
    }
    examSlug = sku.examSlug;
    deckSlug = sku.deckSlug;
    activationKey = formatStripeActivationKey("EXAM");
    examPassLicenseHash = hashExamPassKey(activationKey);
    await storeStripeActivationKey({ licenseKey: activationKey, sessionId, kind: "exam_pass" });
    await rememberExamPass({
      licenseHash: examPassLicenseHash,
      examSlug: sku.examSlug,
      deckSlug: sku.deckSlug,
      email,
      saleId: sessionId,
    });
    if (sku.deckSlug) {
      downloadToken = await issueStripeDownloadToken({ sessionId, deckSlug: sku.deckSlug, email });
    }
    let telegramStudyUrl: string | null = null;
    if (activationKey) {
      telegramStudyUrl = await issueTelegramStudyStartLink({
        examSlug: sku.examSlug,
        deckSlug: sku.deckSlug,
        activationKey,
        saleId: sessionId,
      }).catch(() => null);
    }
    if (email) {
      await sendStripeExamPassEmail({
        email,
        sessionId,
        checkoutOrigin,
        activationKey,
        productTitle: sku.productTitle,
        deckSlug: sku.deckSlug,
        examSlug: sku.examSlug,
        telegramStudyUrl,
      });
    }
  } else if (kind === "mock_pass") {
    activationKey = formatStripeActivationKey("MOCK");
    mockPassLicenseHash = hashMockPassKey(activationKey);
    await storeStripeActivationKey({ licenseKey: activationKey, sessionId, kind: "mock_pass" });
    await redeemMockPass({
      licenseHash: mockPassLicenseHash,
      attempts: UNLIMITED_MOCK_PASS_ATTEMPTS,
      email,
      saleId: sessionId,
    });
    if (email) {
      await sendStripeMockPassEmail({ email, sessionId, checkoutOrigin, activationKey });
    }
  } else if (kind === "bank_pass") {
    activationKey = formatStripeActivationKey("BANK");
    bankPassLicenseHash = hashBankPassKey(activationKey);
    await storeStripeActivationKey({ licenseKey: activationKey, sessionId, kind: "bank_pass" });
    await rememberBankPass({
      licenseHash: bankPassLicenseHash,
      email,
      saleId: sessionId,
    });
    if (email) {
      await sendStripeBankPassEmail({ email, sessionId, checkoutOrigin, activationKey });
    }
  } else if (kind === "catalog_key") {
    activationKey = formatStripeActivationKey("CAT");
    catalogLicenseKey = activationKey;
    await storeStripeActivationKey({ licenseKey: activationKey, sessionId, kind: "catalog_key" });
    if (email) {
      await sendStripeCatalogPurchaseEmail({ email, sessionId, deckSlug, checkoutOrigin, activationKey });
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
        checkoutOrigin,
        downloadToken,
      });
    }
  }

  const record: StripePurchaseRecord = {
    sessionId,
    kind,
    email,
    deckSlug,
    examSlug: kind === "exam_pass" ? examSlug : null,
    paymentStatus: session.payment_status ?? "paid",
    fulfilledAt: new Date().toISOString(),
    activationKey,
    checkoutOrigin,
  };

  const { created } = await writeStripePurchase(record);
  if (!created) {
    const raced = await readStripePurchase(sessionId);
    if (raced) return resultFromExistingPurchase(raced, true);
  }

  const postmockOfferToken =
    typeof session.metadata?.postmock_offer_token === "string"
      ? session.metadata.postmock_offer_token.trim()
      : "";
  if (postmockOfferToken && kind === "exam_pass") {
    try {
      await markPostmockOfferUsed(postmockOfferToken);
    } catch (error) {
      console.error("[stripe/fulfillment] postmock offer consume failed", error);
    }
  }

  if (kind === "exam_pass" && email && examSlug) {
    try {
      await markPostmockOffersPurchasedForEmailExam({ email, examSlug });
    } catch (error) {
      console.error("[stripe/fulfillment] postmock offer email-index consume failed", error);
    }
  }

  try {
    await notifyStripePurchaseCompleted(session, {
      kind,
      deckSlug,
      fulfilledAt: record.fulfilledAt,
    });
  } catch (error) {
    console.error("[stripe/fulfillment] telegram purchase notify failed", error);
  }

  return {
    ok: true,
    alreadyFulfilled: false,
    kind,
    deckSlug,
    downloadToken,
    mockPassLicenseHash,
    bankPassLicenseHash,
    examPassLicenseHash,
    examSlug: kind === "exam_pass" ? examSlug : null,
    catalogLicenseKey,
    activationKey,
    email,
  };
}