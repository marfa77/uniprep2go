import { describe, expect, it } from "vitest";
import {
  decodeStripeCheckoutHrefEntities,
  isInternalStripeCheckoutHref,
  normalizeInternalStripeCheckoutHref,
} from "./checkout-href-client";

describe("checkout-href-client", () => {
  it("normalizes HTML-encoded ampersands in checkout query strings", () => {
    const encoded =
      "/api/stripe/checkout?kind=exam_pass&amp;deckSlug=ptcb-pharmacy-technician-anki-deck&amp;examSlug=ptcb-pharmacy-technician-mock";
    const decoded = decodeStripeCheckoutHrefEntities(encoded);
    expect(decoded).toContain("kind=exam_pass&deckSlug=");
    expect(isInternalStripeCheckoutHref(encoded)).toBe(true);
    expect(normalizeInternalStripeCheckoutHref(encoded)).toBe(decoded);
  });

  it("treats absolute on-site checkout URLs as internal Stripe", () => {
    const absolute =
      "https://uniprep2go.study/api/stripe/checkout?kind=exam_pass&deckSlug=series-7-anki-deck&examSlug=series-7-readiness-check";
    expect(isInternalStripeCheckoutHref(absolute)).toBe(true);
    expect(normalizeInternalStripeCheckoutHref(absolute)).toBe(
      "/api/stripe/checkout?kind=exam_pass&deckSlug=series-7-anki-deck&examSlug=series-7-readiness-check",
    );
  });
});