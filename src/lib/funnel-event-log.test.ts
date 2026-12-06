import { describe, expect, it } from "vitest";
import { createFunnelEvent } from "./analytics";
import { aggregateCampaignFunnels, appendFunnelEventLog, queryFunnelEventLog } from "./funnel-event-log";

describe("funnel event log", () => {
  it("stores and filters events in memory", async () => {
    const day = new Date().toISOString().slice(0, 10);
    await appendFunnelEventLog(
      createFunnelEvent({
        name: "mock_landing_view",
        deckSlug: "belgium-flanders-mo-anki-deck",
        utmCampaign: "be_fl_mo",
        utmSource: "google",
      }),
    );
    await appendFunnelEventLog(
      createFunnelEvent({
        name: "mock_started",
        deckSlug: "belgium-flanders-mo-anki-deck",
        utmCampaign: "be_fl_mo",
      }),
    );
    await appendFunnelEventLog(
      createFunnelEvent({
        name: "mock_landing_view",
        deckSlug: "other-deck",
        utmCampaign: "other",
      }),
    );

    const filtered = await queryFunnelEventLog({
      from: day,
      to: day,
      utmCampaign: "be_fl_mo",
    });
    expect(filtered).toHaveLength(2);
    expect(aggregateCampaignFunnels(filtered)[0]).toMatchObject({
      utmCampaign: "be_fl_mo",
      mockLandingView: 1,
      mockStarted: 1,
    });
  });
});