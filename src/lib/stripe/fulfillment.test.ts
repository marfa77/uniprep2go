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
import { resetStripeDownloadMemoryForTests } from "./download-token";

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

  it("derives stable mock pass license hash", () => {
    const a = mockPassLicenseHashFromStripeSession("cs_test_abc");
    const b = mockPassLicenseHashFromStripeSession("cs_test_abc");
    expect(a).toBe(b);
    expect(a).toHaveLength(64);
  });
});