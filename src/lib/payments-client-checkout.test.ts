import { describe, expect, it } from "vitest";
import {
  resolveBankPassCheckoutLinks,
  resolveMockExamCheckoutLinks,
} from "./payments-client-checkout";

describe("payments client checkout links", () => {
  it("always returns on-site Stripe checkout paths", () => {
    const mock = resolveMockExamCheckoutLinks("cfa-level-1-readiness-check");
    expect(mock.useStripeCheckout).toBe(true);
    expect(mock.mockPassCheckoutUrl).toContain("kind=exam_pass");
    expect(mock.mockPassCheckoutUrl).toContain("examSlug=cfa-level-1-readiness-check");

    const bank = resolveBankPassCheckoutLinks("cfa-level-1-readiness-check");
    expect(bank.useStripeCheckout).toBe(true);
    expect(bank.bankPassCheckoutUrl).toContain("kind=exam_pass");
    expect(bank.bankPassCheckoutUrl).toContain("returnPath");
  });
});