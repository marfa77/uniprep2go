import { describe, expect, it } from "vitest";
import {
  bankEventTotals,
  buildAllDeckRows,
  buildMockRow,
  countRedemptions,
  latestRedemptions,
  maskEmail,
  parseMockFunnelSources,
  sortByColumn,
  sortRows,
  type Redemption,
} from "./admin-stats-shared";

describe("funnel source parsing", () => {
  it("parses Mock Pass sources, slugs with dashes", () => {
    const { mockPass } = parseMockFunnelSources({
      "mock:cfa-level-1-60:paywall:attempts": 5,
      "mock:cfa-level-1-60:paywall:result": 2,
      "mock:cfa-level-1-60:pass:checkout:paywall": 3,
      "mock_result:cfa-level-1-60:upsell:mock_pass": 4,
      "mock:cfa-level-1-60:pass:redeem:modal": 1,
      "mock:other:bank-pass:checkout": 9,
    });
    expect(mockPass["cfa-level-1-60"]).toEqual({ paywall: 7, checkout: 7, redeem: 1 });
    expect(mockPass.other).toBeUndefined();
  });

  it("parses bank sources and keeps them apart from Mock Pass", () => {
    const { bank, mockPass } = parseMockFunnelSources({
      "mock:ptcb-pharmacy-tech:bank-carousel": 10,
      "mock:ptcb-pharmacy-tech:bank-reveal": 40,
      "mock:ptcb-pharmacy-tech:bank-paywall": 6,
      "mock:ptcb-pharmacy-tech:bank-pass:checkout": 2,
      "mock:ptcb-pharmacy-tech:bank-pass:redeem": 1,
    });
    expect(bank["ptcb-pharmacy-tech"]).toEqual({ carousel: 10, flips: 40, paywall: 6, checkout: 2, redeem: 1 });
    expect(mockPass).toEqual({});
  });

  it("sums bank event totals", () => {
    const totals = bankEventTotals({ bank_card_reveal: 7 });
    expect(totals.find((t) => t.name === "bank_card_reveal")?.count).toBe(7);
    expect(totals.find((t) => t.name === "bank_carousel_view")?.count).toBe(0);
  });
});

describe("tables", () => {
  it("lists all available decks with zeros, sorted desc by views", () => {
    const rows = buildAllDeckRows(
      [
        { slug: "a", title: "A" },
        { slug: "b", title: "B" },
        { slug: "c", title: "C" },
      ],
      { b: { visitors: 5, intents: 1, completions: 0, conversions: 1 } },
    );
    expect(rows).toHaveLength(3);
    expect(sortRows(rows).map((r) => r.slug)[0]).toBe("b");
    expect(rows.find((r) => r.slug === "a")?.views).toBe(0);
  });

  it("adds Mock Pass clicks to mock rows and keeps click-only rows non-zero", () => {
    const row = buildMockRow("m", undefined, "M", 3);
    expect(row.mockPassClicks).toBe(3);
    expect(sortRows([buildMockRow("z", undefined), row]).map((r) => r.slug)).toEqual(["m", "z"]);
  });

  it("sorts desc by default and puts zero rows last", () => {
    const rows = [{ n: 0 }, { n: 2 }, { n: 9 }];
    const out = sortByColumn(rows, (r) => r.n, "desc", (r) => r.n === 0);
    expect(out.map((r) => r.n)).toEqual([9, 2, 0]);
    expect(sortByColumn(rows, (r) => r.n, "asc", (r) => r.n === 0).map((r) => r.n)).toEqual([2, 9, 0]);
  });
});

describe("redemptions", () => {
  const now = new Date("2026-11-30T12:00:00Z");
  const r = (product: Redemption["product"], redeemedAt: string): Redemption => ({ product, redeemedAt, email: null });

  it("counts 7/30/all windows per product", () => {
    const list = [
      r("mock_pass", "2026-11-29T00:00:00Z"),
      r("mock_pass", "2026-11-10T00:00:00Z"),
      r("mock_pass", "2026-01-10T00:00:00Z"),
      r("bank_pass", "2026-11-29T00:00:00Z"),
      r("mock_pass", "garbage"),
    ];
    expect(countRedemptions(list, "mock_pass", now)).toEqual({ week: 1, month: 2, all: 3 });
    expect(countRedemptions(list, "catalog_key", now)).toEqual({ week: 0, month: 0, all: 0 });
  });

  it("returns the latest N newest first", () => {
    const list = [r("mock_pass", "2026-01-01T00:00:00Z"), r("bank_pass", "2026-03-01T00:00:00Z")];
    expect(latestRedemptions(list, 1).map((x) => x.product)).toEqual(["bank_pass"]);
  });

  it("masks emails", () => {
    expect(maskEmail("alice@example.com")).toBe("a***@example.com");
    expect(maskEmail(null)).toBeNull();
    expect(maskEmail("nonsense")).toBeNull();
  });
});
