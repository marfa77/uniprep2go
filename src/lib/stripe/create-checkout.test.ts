import { describe, expect, it, vi } from "vitest";
import { attributionStripeMetadata } from "@/lib/attribution-fields";
import {
  normalizeCheckoutReturnPath,
  stripeCheckoutProductDisplayName,
} from "./create-checkout";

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

describe("stripeCheckoutProductDisplayName", () => {
  it("names Flanders MO Exam Pass for ads SKUs", () => {
    expect(
      stripeCheckoutProductDisplayName("exam_pass", undefined, "belgium-flanders-mo-readiness-check"),
    ).toContain("Flanders");
    expect(stripeCheckoutProductDisplayName("deck", "belgium-flanders-mo-anki-deck")).toBe(
      "Belgium Flanders MO — 300 Dutch Anki flashcards (.apkg)",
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