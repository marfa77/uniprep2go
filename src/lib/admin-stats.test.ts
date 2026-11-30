import { describe, expect, it } from "vitest";
import {
  buildDeckRow,
  buildMockRow,
  computeRate,
  computeTotals,
  nextSort,
  sortRows,
  splitProductKeys,
} from "./admin-stats-shared";

describe("admin stats helpers", () => {
  it("splits mock and deck keys", () => {
    expect(splitProductKeys(["mock:cfa-l1", "cfa-deck", "mock:", ""])).toEqual({
      mocks: ["cfa-l1"],
      decks: ["cfa-deck"],
    });
  });

  it("computes rates and guards zero views", () => {
    expect(computeRate(1, 4)).toBe(0.25);
    expect(computeRate(3, 0)).toBeNull();
  });

  it("builds rows with the right metric mapping", () => {
    const counts = { visitors: 10, intents: 4, completions: 2, conversions: 3 };
    const mock = buildMockRow("m", counts);
    expect([mock.views, mock.second, mock.third, mock.rate]).toEqual([10, 4, 2, 0.4]);
    expect(mock.title).toBe("m");
    const deck = buildDeckRow("d", counts, "Deck");
    expect([deck.second, deck.third, deck.rate]).toEqual([4, 3, 0.3]);
    expect(deck.href).toBe("/decks/d");
  });

  it("sorts by views descending by default, zero rows last", () => {
    const rows = [
      buildDeckRow("zero", undefined),
      buildDeckRow("low", { visitors: 2, intents: 0, completions: 0, conversions: 0 }),
      buildDeckRow("high", { visitors: 9, intents: 0, completions: 0, conversions: 1 }),
    ];
    expect(sortRows(rows).map((r) => r.slug)).toEqual(["high", "low", "zero"]);
    expect(sortRows(rows, "views", "asc").map((r) => r.slug)).toEqual(["low", "high", "zero"]);
  });

  it("toggles direction on repeat click, descending first", () => {
    const start = { key: "views" as const, direction: "desc" as const };
    expect(nextSort(start, "third")).toEqual({ key: "third", direction: "desc" });
    expect(nextSort(start, "views")).toEqual({ key: "views", direction: "asc" });
  });

  it("totals use starts for mocks and clicks for decks", () => {
    const mocks = [buildMockRow("a", { visitors: 10, intents: 5, completions: 1, conversions: 9 })];
    expect(computeTotals(mocks).rate).toBe(0.5);
    const decks = [buildDeckRow("a", { visitors: 10, intents: 5, completions: 0, conversions: 2 })];
    expect(computeTotals(decks).rate).toBe(0.2);
  });
});
