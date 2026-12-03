import { afterEach, describe, expect, it } from "vitest";
import { BANK_PASS_CHECKOUT_URL } from "@/lib/mock-exams/bank-pass";
import { MOCK_PASS_CHECKOUT_URL } from "@/lib/mock-exams/mock-pass";
import {
  resolveBankPassCheckoutLinks,
  resolveMockExamCheckoutLinks,
} from "./payments-client-checkout";

afterEach(() => {
  delete process.env.PAYMENTS_PROVIDER;
});

describe("payments client checkout links", () => {
  it("returns gumroad urls when provider is gumroad", () => {
    const mock = resolveMockExamCheckoutLinks("cfa-level-1-readiness-check");
    expect(mock.useStripeCheckout).toBe(false);
    expect(mock.mockPassCheckoutUrl).toBe(MOCK_PASS_CHECKOUT_URL);

    const bank = resolveBankPassCheckoutLinks("cfa-level-1-readiness-check");
    expect(bank.useStripeCheckout).toBe(false);
    expect(bank.bankPassCheckoutUrl).toBe(BANK_PASS_CHECKOUT_URL);
  });

  it("returns stripe api paths when provider is stripe", () => {
    process.env.PAYMENTS_PROVIDER = "stripe";
    const mock = resolveMockExamCheckoutLinks("cfa-level-1-readiness-check");
    expect(mock.useStripeCheckout).toBe(true);
    expect(mock.mockPassCheckoutUrl).toBe(
      "/api/stripe/checkout?kind=mock_pass&returnPath=%2Fmock-exams%2Fcfa-level-1-readiness-check",
    );

    const bank = resolveBankPassCheckoutLinks("cfa-level-1-readiness-check");
    expect(bank.bankPassCheckoutUrl).toContain("kind=bank_pass");
    expect(bank.bankPassCheckoutUrl).toContain("returnPath");
  });
});