import { afterEach, describe, expect, it, vi } from "vitest";
import { createFunnelEvent } from "./analytics";
import {
  aggregateCampaignFunnels,
  aggregatePageFunnels,
  appendFunnelEventLog,
  parseFunnelEventLogEntry,
  queryFunnelEventLog,
  utcDaysInRange,
} from "./funnel-event-log";

const { getRedisClient } = vi.hoisted(() => ({
  getRedisClient: vi.fn(),
}));

vi.mock("./redis", () => ({
  getRedisClient,
}));

describe("funnel event log", () => {
  afterEach(() => {
    getRedisClient.mockReset();
  });

  it("parses Redis list rows that Upstash auto-deserializes to objects", () => {
    const event = createFunnelEvent({
      name: "mock_landing_view",
      deckSlug: "belgium-flanders-mo-anki-deck",
      utmCampaign: "uniprep2go-flanders-mo",
      gclid: "gclid-test",
    });
    expect(parseFunnelEventLogEntry(JSON.stringify(event))).toEqual(event);
    expect(parseFunnelEventLogEntry(event)).toEqual(event);
    expect(parseFunnelEventLogEntry(null)).toBeNull();
  });

  it("reads object-shaped list entries from Redis (Upstash default)", async () => {
    const day = "2026-12-06";
    const stored = createFunnelEvent({
      name: "mock_started",
      deckSlug: "belgium-flanders-mo-anki-deck",
      utmCampaign: "uniprep2go-flanders-mo",
      occurredAt: `${day}T10:00:00.000Z`,
    });
    getRedisClient.mockReturnValue({
      lrange: vi.fn(async (key: string) => {
        expect(key).toBe(`funnel:elog:day:${day}`);
        return [stored];
      }),
    });

    const rows = await queryFunnelEventLog({ from: day, to: day });
    expect(rows).toHaveLength(1);
    expect(rows[0]?.utmCampaign).toBe("uniprep2go-flanders-mo");
  });

  it("enumerates every UTC day in the export window (not capped at daily-stats 30)", () => {
    expect(utcDaysInRange("2026-11-01", "2026-12-06")).toHaveLength(36);
    expect(utcDaysInRange("2026-12-06", "2026-12-06")).toEqual(["2026-12-06"]);
  });

  it("stores and filters events in memory", async () => {
    getRedisClient.mockReturnValue(null);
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

it("counts each visitor once per step, by page and for the whole site", () => {
  const event = (name: Parameters<typeof createFunnelEvent>[0]["name"], visitorId: string, path: string) =>
    createFunnelEvent({ name, deckSlug: "x", visitorId, path });
  const rows = aggregatePageFunnels([
    event("page_view", "a", "/mock-exams/sie"),
    event("mock_started", "a", "/mock-exams/sie"),
    event("mock_started", "a", "/mock-exams/sie"),
    event("mock_started", "b", "/mock-exams/sie"),
    event("mock_completed", "a", "/mock-exams/sie"),
    event("mock_started", "a", "/mock-exams/frm"),
    event("mock_pass_checkout_click", "a", "/mock-exams/sie"),
    event("checkout_form_shown", "a", "/mock-exams/sie"),
    event("purchase", "a", "/mock-exams/sie?paid=1"),
  ]);
  expect(rows.map((row) => row.page)).toEqual(["All pages", "/mock-exams/sie", "/mock-exams/frm"]);
  expect(rows[0]).toMatchObject({ started: 2, completed: 1, purchase: 1 });
  expect(rows[1]).toMatchObject({ started: 2, completed: 1, payClick: 1, formShown: 1, closed: 0, purchase: 1 });
});
