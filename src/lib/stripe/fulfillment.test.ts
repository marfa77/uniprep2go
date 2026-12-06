import { describe, expect, it, beforeEach, vi } from "vitest";
import type Stripe from "stripe";
import {
  fulfillCheckoutSession,
  isCheckoutSessionPaid,
  mockPassLicenseHashFromStripeSession,
} from "./fulfillment";
import { resetBankPassMemoryForTests } from "@/lib/bank-pass-store";
import { resetExamPassMemoryForTests } from "@/lib/exam-pass-store";
import { resetMockPassMemoryForTests } from "@/lib/mock-pass-store";
import { resetStripeActivationMemoryForTests } from "./activation-key";
import { resetStripePurchaseMemoryForTests } from "./fulfillment-store";
import { readStripeDownloadGrant, resetStripeDownloadMemoryForTests } from "./download-token";
import { examPassIsActive } from "@/lib/exam-pass-store";
import { readStripePurchase } from "./fulfillment-store";
import { STANDALONE_EXAM_PASS_DECK_SLUGS } from "@/lib/standalone-exam-pass-decks";

const { notifyStripePurchaseCompletedMock } = vi.hoisted(() => ({
  notifyStripePurchaseCompletedMock: vi.fn(async () => true),
}));
vi.mock("@/lib/telegram-notify", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/telegram-notify")>();
  return { ...actual, notifyStripePurchaseCompleted: notifyStripePurchaseCompletedMock };
});

function session(partial: Partial<Stripe.Checkout.Session>): Stripe.Checkout.Session {
  return {
    id: "cs_test_123",
    object: "checkout.session",
    payment_status: "paid",
    metadata: { kind: "mock_pass" },
    ...partial,
  } as Stripe.Checkout.Session;
}

beforeEach(() => {
  resetMockPassMemoryForTests();
  resetBankPassMemoryForTests();
  resetExamPassMemoryForTests();
  resetStripeActivationMemoryForTests();
  resetStripePurchaseMemoryForTests();
  resetStripeDownloadMemoryForTests();
  notifyStripePurchaseCompletedMock.mockClear();
  process.env.MOCK_PASS_SECRET = "test-secret";
  process.env.STRIPE_DOWNLOAD_SECRET = "test-download-secret";
});

describe("stripe fulfillment", () => {
  it("accepts paid and no_payment_required", () => {
    expect(isCheckoutSessionPaid(session({ payment_status: "paid" }))).toBe(true);
    expect(isCheckoutSessionPaid(session({ payment_status: "no_payment_required" }))).toBe(true);
    expect(isCheckoutSessionPaid(session({ payment_status: "unpaid" }))).toBe(false);
  });

  it("fulfills mock pass idempotently", async () => {
    const first = await fulfillCheckoutSession(session({}));
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.kind).toBe("mock_pass");
    expect(first.alreadyFulfilled).toBe(false);
    expect(first.activationKey).toMatch(/^UNIPREP-MOCK-/);
    expect(notifyStripePurchaseCompletedMock).toHaveBeenCalledTimes(1);

    const second = await fulfillCheckoutSession(session({}));
    expect(second.ok).toBe(true);
    if (!second.ok) return;
    expect(second.alreadyFulfilled).toBe(true);
    expect(notifyStripePurchaseCompletedMock).toHaveBeenCalledTimes(1);
  });

  it("fulfills bank pass with activation key", async () => {
    const first = await fulfillCheckoutSession(session({ metadata: { kind: "bank_pass" } }));
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.kind).toBe("bank_pass");
    expect(first.activationKey).toMatch(/^UNIPREP-BANK-/);
    expect(first.bankPassLicenseHash).toHaveLength(64);
  });

  it("fulfills exam pass with activation key and deck slug", async () => {
    const first = await fulfillCheckoutSession(
      session({
        id: "cs_flanders",
        metadata: { kind: "exam_pass", exam_slug: "belgium-flanders-mo-readiness-check" },
      }),
    );
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.kind).toBe("exam_pass");
    expect(first.activationKey).toMatch(/^UNIPREP-EXAM-/i);
    expect(first.examSlug).toBe("belgium-flanders-mo-readiness-check");
    expect(first.deckSlug).toBe("belgium-flanders-mo-anki-deck");
    expect(first.downloadToken).toBeTruthy();
  });

  it.each([
    "bench-energy-metal-trader-anki-deck",
    "commodity-trader-pack-bundle",
    "servsafe-manager-complete-study-guide",
    "delf-prim-printable-french-flashcards",
  ])(
    "fulfills deck-only exam_pass when exam_slug is the deck slug (%s)",
    async (deckSlug) => {
      const sessionId = `cs_standalone_${deckSlug.slice(0, 24)}`;
      const fulfilled = await fulfillCheckoutSession(
        session({
          id: sessionId,
          metadata: { kind: "exam_pass", exam_slug: deckSlug },
        }),
      );
      expect(fulfilled).toEqual(
        expect.objectContaining({ ok: true, kind: "exam_pass", examSlug: deckSlug, deckSlug }),
      );
      if (!fulfilled.ok) return;

      expect(fulfilled.downloadToken).toBeTruthy();
      expect(fulfilled.examPassLicenseHash).toHaveLength(64);

      const purchase = await readStripePurchase(sessionId);
      expect(purchase?.kind).toBe("exam_pass");
      expect(purchase?.examSlug).toBe(deckSlug);
      expect(purchase?.deckSlug).toBe(deckSlug);

      expect(await examPassIsActive(fulfilled.examPassLicenseHash!, deckSlug)).toBe(true);

      const grant = await readStripeDownloadGrant(fulfilled.downloadToken!);
      expect(grant?.deckSlug).toBe(deckSlug);
      expect(grant?.sessionId).toBe(sessionId);
    },
  );

  it("rejects exam_pass for an unknown exam_slug (not mock-linked or standalone deck)", async () => {
    const result = await fulfillCheckoutSession(
      session({
        metadata: { kind: "exam_pass", exam_slug: "not-a-registered-exam-sku-xyz" },
      }),
    );
    expect(result).toEqual({ ok: false, reason: "invalid_exam_slug" });
  });

  it("registers every standalone deck slug for exam_pass resolution", () => {
    expect(STANDALONE_EXAM_PASS_DECK_SLUGS).toContain("bench-energy-metal-trader-anki-deck");
    expect(STANDALONE_EXAM_PASS_DECK_SLUGS.length).toBeGreaterThanOrEqual(9);
  });

  it("derives stable mock pass license hash", () => {
    const a = mockPassLicenseHashFromStripeSession("cs_test_abc");
    const b = mockPassLicenseHashFromStripeSession("cs_test_abc");
    expect(a).toBe(b);
    expect(a).toHaveLength(64);
  });
});