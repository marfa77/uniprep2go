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
import { STRIPE_INLINE_PRICE_PRODUCT_TAX_CODE, stripePublishableKey } from "./config";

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

  it("uses inline USD price_data for Belgium Flanders Exam Pass", () => {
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
    expect(item!.price_data?.tax_behavior).toBe("inclusive");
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

  it("uses USD tax-inclusive price_data for US Exam Pass", () => {
    const params = buildStripeCheckoutSessionParams({
      kind: "exam_pass",
      examSlug: "cfa-level-1-readiness-check",
      returnPath: "/mock-exams/cfa-level-1-readiness-check",
      checkoutOrigin: "https://uniprep2go.study",
    });
    const item = params.line_items?.[0];
    expect(item!.price_data?.currency).toBe("usd");
    expect(item!.price_data?.unit_amount).toBe(2500);
    expect(item!.price_data?.tax_behavior).toBe("inclusive");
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
    expect(item!.price_data?.tax_behavior).toBe("inclusive");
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

  it("charges tax-inclusive $19 inline when postmock offer token is set", () => {
    const params = buildStripeCheckoutSessionParams({
      kind: "exam_pass",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      returnPath: "/mock-exams/cfa-level-1-readiness-check",
      checkoutOrigin: "https://uniprep2go.study",
      postmockOfferToken: "offer_token_abc",
    });
    const item = params.line_items?.[0];
    expect(item!.price_data?.unit_amount).toBe(1900);
    expect(item!.price_data?.tax_behavior).toBe("inclusive");
    expect(params.discounts).toBeUndefined();
    expect(params.allow_promotion_codes).toBe(false);
    expect(params.metadata?.postmock_offer_token).toBe("offer_token_abc");
  });

  it("charges 19 € TTC inline for eurozone postmock offers", () => {
    const params = buildStripeCheckoutSessionParams({
      kind: "exam_pass",
      examSlug: "belgium-wallonie-citoyennete-readiness-check",
      returnPath: "/mock-exams/belgium-wallonie-citoyennete-readiness-check",
      checkoutOrigin: "https://uniprep2go.study",
      postmockOfferToken: "offer_token_be_wa",
    });
    const item = params.line_items?.[0];
    expect(item!.price_data?.currency).toBe("eur");
    expect(item!.price_data?.unit_amount).toBe(1900);
  });

  it("charges $19 USD inline for naturalisation française postmock offers", () => {
    const params = buildStripeCheckoutSessionParams({
      kind: "exam_pass",
      examSlug: "naturalisation-francaise-readiness-check",
      returnPath: "/mock-exams/naturalisation-francaise-readiness-check",
      checkoutOrigin: "https://uniprep2go.study",
      postmockOfferToken: "offer_token_fr",
    });
    const item = params.line_items?.[0];
    expect(item!.price_data?.currency).toBe("usd");
    expect(item!.price_data?.unit_amount).toBe(1900);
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

describe("checkout window over the page", () => {
  afterEach(() => vi.unstubAllEnvs());
  const input = { kind: "exam_pass" as const, examSlug: "cfa-level-1-readiness-check", returnPath: "/", checkoutOrigin: "https://uniprep2go.study" };

  it("uses return_url instead of the success and cancel addresses", () => {
    const params = buildStripeCheckoutSessionParams({ ...input, embedded: true });
    expect(params.ui_mode).toBe("embedded");
    expect(params.return_url).toBe("https://uniprep2go.study/checkout/complete?session_id={CHECKOUT_SESSION_ID}");
    expect(params).not.toHaveProperty("success_url");
    expect(params).not.toHaveProperty("cancel_url");
    expect(buildStripeCheckoutSessionParams(input)).not.toHaveProperty("ui_mode");
  });

  it("accepts only a publishable key of the same mode as the secret key", () => {
    vi.stubEnv("STRIPE_SECRET_KEY", "sk_live_x");
    expect(stripePublishableKey()).toBeNull();
    vi.stubEnv("STRIPE_PUBLISHABLE_KEY", "pk_test_x");
    expect(stripePublishableKey()).toBeNull();
    vi.stubEnv("STRIPE_PUBLISHABLE_KEY", "sk_live_x");
    expect(stripePublishableKey()).toBeNull();
    vi.stubEnv("STRIPE_PUBLISHABLE_KEY", "pk_live_x");
    expect(stripePublishableKey()).toBe("pk_live_x");
  });
});
