import { afterEach, describe, expect, it } from "vitest";
import { BANK_PASS_CHECKOUT_URL } from "@/lib/mock-exams/bank-pass";
import { resolveBankPassCheckoutUrl } from "./checkout-url";

afterEach(() => {
  delete process.env.PAYMENTS_PROVIDER;
});

describe("resolveBankPassCheckoutUrl", () => {
  it("uses Gumroad when provider is gumroad", () => {
    expect(resolveBankPassCheckoutUrl("/mock-exams/x/cards")).toBe(BANK_PASS_CHECKOUT_URL);
  });

  it("uses on-site Stripe checkout when provider is stripe", () => {
    process.env.PAYMENTS_PROVIDER = "stripe";
    expect(resolveBankPassCheckoutUrl("/mock-exams/x/cards")).toBe(
      "/api/stripe/checkout?kind=bank_pass&returnPath=%2Fmock-exams%2Fx%2Fcards",
    );
  });
});