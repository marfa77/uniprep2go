import { describe, expect, it } from "vitest";
import type { FunnelEvent } from "./analytics";
import {
  DAILY_KEYS,
  dailyFunnelRedisOperations,
  readDailyWindowFromMemory,
  recordDailyFunnelInMemory,
  sumCountMaps,
  unionSets,
  utcDateKey,
  windowDates,
  windowPredatesTracking,
} from "./funnel-daily";

const event = (over: Partial<FunnelEvent>): FunnelEvent =>
  ({
    eventId: "e",
    name: "page_view",
    deckSlug: "deck-a",
    occurredAt: "2026-11-30T10:00:00.000Z",
    visitorId: "v1",
    ...over,
  }) as FunnelEvent;

describe("daily key and date helpers", () => {
  it("names keys by UTC date", () => {
    expect(utcDateKey("2026-11-30T23:59:59.000Z")).toBe("2026-11-30");
    expect(DAILY_KEYS.bySource("2026-11-30")).toBe("funnel:daily:2026-11-30:bySource");
    expect(DAILY_KEYS.product("2026-11-30", "visitors", "mock:x")).toBe(
      "funnel:daily:2026-11-30:product:visitors:mock:x",
    );
  });

  it("builds windows newest first and caps at 30", () => {
    const now = new Date("2026-03-02T05:00:00Z");
    expect(windowDates(3, now)).toEqual(["2026-03-02", "2026-03-01", "2026-02-28"]);
    expect(windowDates(99, now)).toHaveLength(30);
  });

  it("detects windows before tracking started", () => {
    const dates = windowDates(7, new Date("2026-11-30T00:00:00Z"));
    expect(windowPredatesTracking(dates, "2026-11-20")).toBe(false);
    expect(windowPredatesTracking(dates, "2026-11-28")).toBe(true);
    expect(windowPredatesTracking(dates, null)).toBe(true);
  });
});

describe("windowed sum and union", () => {
  it("sums count maps, coercing strings", () => {
    expect(sumCountMaps([{ a: 1, b: "2" }, null, { a: 4 }])).toEqual({ a: 5, b: 2 });
  });

  it("unions visitor sets", () => {
    expect([...unionSets([["a", "b"], new Set(["b", "c"]), undefined])].sort()).toEqual(["a", "b", "c"]);
  });

  it("memory daily store sums sources and unions unique visitors across days", () => {
    recordDailyFunnelInMemory(event({ source: "s1", occurredAt: "2031-05-01T01:00:00Z", visitorId: "v1" }));
    recordDailyFunnelInMemory(event({ source: "s1", occurredAt: "2031-05-02T01:00:00Z", visitorId: "v1" }));
    recordDailyFunnelInMemory(event({ source: "s1", occurredAt: "2031-05-02T02:00:00Z", visitorId: "v2" }));
    const out = readDailyWindowFromMemory(["2031-05-02", "2031-05-01"]);
    expect(out.bySource.s1).toBe(3);
    expect(out.products["deck-a"].visitors).toBe(2);
    expect(readDailyWindowFromMemory(["2031-05-02"]).products["deck-a"].visitors).toBe(2);
    expect(readDailyWindowFromMemory(["2031-05-01"]).products["deck-a"].visitors).toBe(1);
  });
});

describe("daily redis operations", () => {
  it("writes source hash, product sets and a 40 day expiry", () => {
    const calls: string[] = [];
    const pipeline = {
      hincrby: (k: string) => calls.push(`hincrby ${k}`),
      sadd: (k: string) => calls.push(`sadd ${k}`),
      expire: (k: string, s: number) => calls.push(`expire ${k} ${s}`),
      set: (k: string) => calls.push(`set ${k}`),
    };
    for (const op of dailyFunnelRedisOperations(event({ source: "src", name: "checkout_click" }))) op(pipeline);
    expect(calls).toContain("hincrby funnel:daily:2026-11-30:bySource");
    expect(calls).toContain("sadd funnel:daily:2026-11-30:product:conversions:deck-a");
    expect(calls).toContain("sadd funnel:daily:2026-11-30:productIndex");
    expect(calls).toContain(`expire funnel:daily:2026-11-30:bySource ${60 * 60 * 24 * 40}`);
  });
});

import { productMetricsForEvent, resolveProductKey } from "./visitor-metrics";

describe("bank / engaged classification", () => {
  it("bank_carousel_view counts as bank and engaged on the mock key", () => {
    const e = event({ name: "bank_carousel_view", source: "mock:cfa-level-1-60:bank-carousel", deckSlug: "x" });
    expect(resolveProductKey(e)).toBe("mock:cfa-level-1-60");
    const metrics = productMetricsForEvent(e);
    expect(metrics).toContain("bank");
    expect(metrics).toContain("engaged");
    expect(metrics).not.toContain("intents");
  });

  it("mock_started is engaged but not bank; other events are neither", () => {
    const started = productMetricsForEvent(event({ name: "mock_started" }));
    expect(started).toContain("engaged");
    expect(started).not.toContain("bank");
    const other = productMetricsForEvent(event({ name: "mock_completed" }));
    expect(other).not.toContain("engaged");
    expect(other).not.toContain("bank");
  });

  it("unions engaged visitors across days in the daily memory", () => {
    recordDailyFunnelInMemory(event({ name: "mock_started", deckSlug: "q", occurredAt: "2032-01-01T00:00:00Z", visitorId: "a" }));
    recordDailyFunnelInMemory(event({ name: "bank_carousel_view", deckSlug: "q", occurredAt: "2032-01-02T00:00:00Z", visitorId: "a" }));
    recordDailyFunnelInMemory(event({ name: "bank_carousel_view", deckSlug: "q", occurredAt: "2032-01-02T00:00:00Z", visitorId: "b" }));
    const out = readDailyWindowFromMemory(["2032-01-02", "2032-01-01"]).products.q;
    expect(out.engaged).toBe(2);
    expect(out.bank).toBe(2);
  });
});
