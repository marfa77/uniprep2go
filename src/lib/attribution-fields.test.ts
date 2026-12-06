import { describe, expect, it } from "vitest";
import {
  attributionFromStripeMetadata,
  attributionStripeMetadata,
  pickAttributionPayload,
} from "./attribution-fields";

describe("attribution fields", () => {
  it("maps client and Stripe metadata shapes", () => {
    expect(
      pickAttributionPayload({
        utmSource: "google",
        utm_campaign: "be_fl_mo",
        gclid: "abc123",
      }),
    ).toEqual({
      utmSource: "google",
      utmCampaign: "be_fl_mo",
      gclid: "abc123",
    });

    expect(
      attributionStripeMetadata({
        visitorId: "vis_test",
        utmSource: "google",
        utmMedium: "cpc",
        utmCampaign: "be_fl_mo",
        gclid: "click-id",
      }),
    ).toEqual({
      visitor_id: "vis_test",
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "be_fl_mo",
      gclid: "click-id",
    });

    expect(
      attributionFromStripeMetadata({
        visitor_id: "vis_test",
        utm_source: "google",
        utm_campaign: "be_fl_mo",
        gclid: "click-id",
      }),
    ).toMatchObject({
      visitorId: "vis_test",
      utmSource: "google",
      utmCampaign: "be_fl_mo",
      gclid: "click-id",
    });
  });
});