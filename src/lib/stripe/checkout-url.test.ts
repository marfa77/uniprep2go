import { afterEach, describe, expect, it } from "vitest";
import {
  decodeStripeCheckoutHrefEntities,
  isInternalStripeCheckoutHref,
  normalizeInternalStripeCheckoutHref,
  resolveBankPassCheckoutUrl,
} from "./checkout-url";

afterEach(() => {
  delete process.env.PAYMENTS_PROVIDER;
});

describe("decodeStripeCheckoutHrefEntities", () => {
  it("normalizes HTML-encoded ampersands in checkout query strings", () => {
    const encoded =
      "/api/stripe/checkout?kind=exam_pass&amp;deckSlug=ptcb-pharmacy-technician-anki-deck&amp;examSlug=ptcb-pharmacy-technician-mock";
    const decoded = decodeStripeCheckoutHrefEntities(encoded);
    expect(decoded).toContain("kind=exam_pass&deckSlug=");
    expect(isInternalStripeCheckoutHref(encoded)).toBe(true);
    expect(normalizeInternalStripeCheckoutHref(encoded)).toBe(decoded);
  });
});

describe("isInternalStripeCheckoutHref", () => {
  it("treats absolute on-site checkout URLs as internal Stripe", () => {
    const absolute =
      "https://uniprep2go.study/api/stripe/checkout?kind=exam_pass&deckSlug=series-7-anki-deck&examSlug=series-7-readiness-check";
    expect(isInternalStripeCheckoutHref(absolute)).toBe(true);
    expect(normalizeInternalStripeCheckoutHref(absolute)).toBe(
      "/api/stripe/checkout?kind=exam_pass&deckSlug=series-7-anki-deck&examSlug=series-7-readiness-check",
    );
  });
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