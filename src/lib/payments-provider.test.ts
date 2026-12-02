import { describe, expect, it, afterEach } from "vitest";
import { getPaymentsProvider, isStripePayments } from "./payments-provider";

afterEach(() => {
  delete process.env.PAYMENTS_PROVIDER;
});

describe("payments provider", () => {
  it("defaults to gumroad", () => {
    expect(getPaymentsProvider()).toBe("gumroad");
    expect(isStripePayments()).toBe(false);
  });

  it("enables stripe when configured", () => {
    process.env.PAYMENTS_PROVIDER = "stripe";
    expect(getPaymentsProvider()).toBe("stripe");
    expect(isStripePayments()).toBe(true);
  });
});