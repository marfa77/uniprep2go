import { afterEach, describe, expect, it } from "vitest";
import { resolveBankPassCheckoutUrl } from "./checkout-url";

afterEach(() => {
  delete process.env.PAYMENTS_PROVIDER;
});

describe("resolveBankPassCheckoutUrl", () => {
  it("falls back to legacy bank_pass when exam slug is unknown", () => {
    expect(resolveBankPassCheckoutUrl("/mock-exams/x/cards")).toContain("kind=bank_pass");
  });

  it("uses on-site Stripe checkout when provider is stripe", () => {
    process.env.PAYMENTS_PROVIDER = "stripe";
    expect(resolveBankPassCheckoutUrl("/mock-exams/x/cards")).toContain("kind=bank_pass");
    expect(resolveBankPassCheckoutUrl("/mock-exams/cfa-level-1-readiness-check/cards")).toContain(
      "kind=exam_pass",
    );
  });
});