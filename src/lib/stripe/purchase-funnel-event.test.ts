import { describe, expect, it } from "vitest";
import { buildPurchaseFunnelEvent } from "./purchase-funnel-event";

describe("purchase funnel event", () => {
  it("builds purchase rows from Stripe session metadata", () => {
    const event = buildPurchaseFunnelEvent({
      id: "cs_test_123",
      metadata: {
        kind: "mock_pass",
        return_path: "/mock-exams/belgium-flanders-mo-readiness-check",
        deck_slug: "",
        utm_source: "google",
        utm_campaign: "be_fl_mo",
        gclid: "gclid-1",
        visitor_id: "vis_abc",
      },
      amount_total: 1900,
      currency: "usd",
    } as never);

    expect(event).toMatchObject({
      name: "purchase",
      deckSlug: "belgium-flanders-mo-anki-deck",
      utmCampaign: "be_fl_mo",
      gclid: "gclid-1",
      stripeSessionId: "cs_test_123",
      purchaseAmountCents: 1900,
      purchaseCurrency: "USD",
      productKind: "mock_pass",
    });
  });
});