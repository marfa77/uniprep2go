import { afterEach, describe, expect, it, vi } from "vitest";
import { attributionStripeMetadata } from "@/lib/attribution-fields";
import {
  buildStripeCheckoutSessionParams,
  normalizeCheckoutReturnPath,
  stripeCheckoutProductDisplayName,
  stripeExamPassLineItemDescription,
  stripeExamPassLineItemName,
} from "./create-checkout";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { STRIPE_INLINE_PRICE_PRODUCT_TAX_CODE } from "./config";

vi.mock("./client", () => ({
  getStripe: () => ({
    checkout: {
      sessions: {
        create: vi.fn(async (params: { metadata?: Record<string, string> }) => ({
          id: "cs_test",
          url: "https://checkout.stripe.test/session",
          status: "open",
          metadata: params.metadata,
        })),
      },
    },
  }),
}));

describe("buildStripeCheckoutSessionParams", () => {
  const priorExamPassPrice = process.env.STRIPE_PRICE_EXAM_PASS;
  const priorDeckPrice = process.env.STRIPE_PRICE_DECK;

  afterEach(() => {
    if (priorExamPassPrice === undefined) delete process.env.STRIPE_PRICE_EXAM_PASS;
    else process.env.STRIPE_PRICE_EXAM_PASS = priorExamPassPrice;
    if (priorDeckPrice === undefined) delete process.env.STRIPE_PRICE_DECK;
    else process.env.STRIPE_PRICE_DECK = priorDeckPrice;
  });

  it("uses inline price_data at $25 when STRIPE_PRICE_EXAM_PASS is unset", () => {
    delete process.env.STRIPE_PRICE_EXAM_PASS;
    const params = buildStripeCheckoutSessionParams({
      kind: "exam_pass",
      examSlug: "belgium-flanders-mo-readiness-check",
      deckSlug: "belgium-flanders-mo-anki-deck",
      returnPath: "/mock-exams/belgium-flanders-mo-readiness-check",
      checkoutOrigin: "https://uniprep2go.study",
    });
    const item = params.line_items?.[0];
    expect(item).toBeDefined();
    expect(item!.price).toBeUndefined();
    expect(item!.price_data?.currency).toBe("usd");
    expect(item!.price_data?.unit_amount).toBe(2500);
    expect(item!.price_data?.unit_amount).toBe(EXAM_PASS_PRICE_USD * 100);
    expect(item!.price_data?.product_data?.tax_code).toBe(STRIPE_INLINE_PRICE_PRODUCT_TAX_CODE);
    expect(item!.price_data?.product_data?.name).toBe(
      stripeExamPassLineItemName("belgium-flanders-mo-anki-deck", "belgium-flanders-mo-readiness-check"),
    );
    expect(item!.price_data?.product_data?.name).toMatch(/Exam Pass — .+ \(lifetime\)/);
    expect(item!.price_data?.product_data?.description).toBe(
      stripeExamPassLineItemDescription("belgium-flanders-mo-anki-deck", "belgium-flanders-mo-readiness-check"),
    );
    expect(item!.price_data?.product_data?.description).toMatch(/Anki deck/i);
  });

  it("adds managed-payments tax_code to deck inline price_data", () => {
    delete process.env.STRIPE_PRICE_DECK;
    const params = buildStripeCheckoutSessionParams({
      kind: "deck",
      deckSlug: "cfa-level-1-pass-pack",
      returnPath: "/decks/cfa-level-1-pass-pack",
      checkoutOrigin: "https://uniprep2go.study",
    });
    const item = params.line_items?.[0];
    expect(item!.price_data?.product_data?.tax_code).toBe(STRIPE_INLINE_PRICE_PRODUCT_TAX_CODE);
  });

  it("ignores the legacy $23 STRIPE_PRICE_DECK and names the deck at $25", () => {
    process.env.STRIPE_PRICE_DECK = "price_legacy_23";
    const params = buildStripeCheckoutSessionParams({
      kind: "deck",
      deckSlug: "cfa-level-1-pass-pack",
      returnPath: "/decks/cfa-level-1-pass-pack",
      checkoutOrigin: "https://uniprep2go.study",
    });
    const item = params.line_items?.[0];
    expect(item!.price).toBeUndefined();
    expect(item!.price_data?.unit_amount).toBe(2500);
    expect(item!.price_data?.product_data?.name).toMatch(/^CFA Level 1 Pass Pack/);
  });
});

describe("stripeCheckoutProductDisplayName", () => {
  it("names Flanders MO Exam Pass for ads SKUs", () => {
    expect(
      stripeCheckoutProductDisplayName("exam_pass", undefined, "belgium-flanders-mo-readiness-check"),
    ).toMatch(/Exam Pass — .+Flanders.* \(lifetime\)/);
    expect(stripeCheckoutProductDisplayName("deck", "belgium-flanders-mo-anki-deck")).toContain(
      "300 Dutch",
    );
  });
});

describe("normalizeCheckoutReturnPath", () => {
  it("uses single slash for default return", () => {
    expect(normalizeCheckoutReturnPath()).toBe("/");
    expect(normalizeCheckoutReturnPath("/")).toBe("/");
    expect(normalizeCheckoutReturnPath("  ")).toBe("/");
  });

  it("keeps explicit paths", () => {
    expect(normalizeCheckoutReturnPath("/mock-exams/foo")).toBe("/mock-exams/foo");
    expect(normalizeCheckoutReturnPath("mock-exams/foo")).toBe("/mock-exams/foo");
  });

  it("applies postmock coupon metadata when offer token is set", () => {
    process.env.STRIPE_POSTMOCK_COUPON_ID = "coupon_postmock_test";
    const params = buildStripeCheckoutSessionParams({
      kind: "exam_pass",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      returnPath: "/mock-exams/cfa-level-1-readiness-check",
      checkoutOrigin: "https://uniprep2go.study",
      postmockOfferToken: "offer_token_abc",
    });
    expect(params.discounts).toEqual([{ coupon: "coupon_postmock_test" }]);
    expect(params).not.toHaveProperty("allow_promotion_codes");
    expect(params.metadata?.postmock_offer_token).toBe("offer_token_abc");
    delete process.env.STRIPE_POSTMOCK_COUPON_ID;
  });

  it("merges attribution metadata into checkout sessions", async () => {
    const { createStripeCheckoutSession } = await import("./create-checkout");
    const session = await createStripeCheckoutSession({
      kind: "deck",
      deckSlug: "belgium-flanders-mo-anki-deck",
      returnPath: "/decks/belgium-flanders-mo-anki-deck",
      checkoutOrigin: "https://uniprep2go.study",
      attribution: {
        visitorId: "vis_test",
        utmSource: "google",
        utmCampaign: "be_fl_mo",
        gclid: "gclid-xyz",
      },
    });
    expect(session.metadata).toMatchObject({
      deck_slug: "belgium-flanders-mo-anki-deck",
      ...attributionStripeMetadata({
        visitorId: "vis_test",
        utmSource: "google",
        utmCampaign: "be_fl_mo",
        gclid: "gclid-xyz",
      }),
    });
  });
});