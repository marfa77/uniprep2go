import { describe, expect, it, beforeEach } from "vitest";
import type Stripe from "stripe";
import {
  fulfillCheckoutSession,
  isCheckoutSessionPaid,
  mockPassLicenseHashFromStripeSession,
} from "./fulfillment";
import { resetMockPassMemoryForTests } from "@/lib/mock-pass-store";
import { resetStripePurchaseMemoryForTests } from "./fulfillment-store";
import { resetStripeDownloadMemoryForTests } from "./download-token";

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
  resetStripePurchaseMemoryForTests();
  resetStripeDownloadMemoryForTests();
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

    const second = await fulfillCheckoutSession(session({}));
    expect(second.ok).toBe(true);
    if (!second.ok) return;
    expect(second.alreadyFulfilled).toBe(true);
  });

  it("derives stable mock pass license hash", () => {
    const a = mockPassLicenseHashFromStripeSession("cs_test_abc");
    const b = mockPassLicenseHashFromStripeSession("cs_test_abc");
    expect(a).toBe(b);
    expect(a).toHaveLength(64);
  });
});