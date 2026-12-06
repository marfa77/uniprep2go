import { afterEach, describe, expect, it, vi } from "vitest";
import { attributionStripeMetadata } from "@/lib/attribution-fields";
import {
  buildStripeCheckoutSessionParams,
  normalizeCheckoutReturnPath,
  stripeCheckoutProductDisplayName,
} from "./create-checkout";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";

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

  afterEach(() => {
    if (priorExamPassPrice === undefined) delete process.env.STRIPE_PRICE_EXAM_PASS;
    else process.env.STRIPE_PRICE_EXAM_PASS = priorExamPassPrice;
  });

  it("uses inline price_data at $25 when STRIPE_PRICE_EXAM_PASS is unset", () => {
    delete process.env.STRIPE_PRICE_EXAM_PASS;
    const params = buildStripeCheckoutSessionParams({
      kind: "exam_pass",
      examSlug: "belgium-flanders-mo-readiness-check",
      returnPath: "/mock-exams/belgium-flanders-mo-readiness-check",
      checkoutOrigin: "https://uniprep2go.study",
    });
    const item = params.line_items?.[0];
    expect(item).toBeDefined();
    expect(item!.price).toBeUndefined();
    expect(item!.price_data?.currency).toBe("usd");
    expect(item!.price_data?.unit_amount).toBe(EXAM_PASS_PRICE_USD * 100);
    expect(item!.price_data?.product_data?.name).toContain("Exam Pass");
  });
});

describe("stripeCheckoutProductDisplayName", () => {
  it("names Flanders MO Exam Pass for ads SKUs", () => {
    expect(
      stripeCheckoutProductDisplayName("exam_pass", undefined, "belgium-flanders-mo-readiness-check"),
    ).toContain("Flanders");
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