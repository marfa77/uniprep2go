import { describe, expect, it } from "vitest";
import {
  AGAIN_DELAY_MINUTES,
  applyGrade,
  buildSession,
  chunkProgress,
  deckStats,
  joinProgress,
  nextInterval,
  type Progress,
} from "./scheduler";

const DAY = 1440;
const NOW = 29_000_000;

describe("applyGrade", () => {
  it("schedules a new known card for tomorrow", () => {
    expect(applyGrade(undefined, "know", NOW)).toEqual([NOW + DAY, 1, 1, 0]);
  });

  it("brings a missed card back in minutes and counts a lapse only for seen cards", () => {
    expect(applyGrade(undefined, "again", NOW)).toEqual([NOW + AGAIN_DELAY_MINUTES, 0, 1, 0]);
    expect(applyGrade([NOW, 6, 3, 0], "again", NOW)).toEqual([NOW + AGAIN_DELAY_MINUTES, 0, 4, 1]);
  });

  it("grows intervals and grows them slower after lapses", () => {
    expect(nextInterval([NOW, 1, 1, 0])).toBe(3);
    expect(nextInterval([NOW, 10, 4, 0])).toBe(25);
    expect(nextInterval([NOW, 10, 4, 5])).toBe(15);
    expect(nextInterval([NOW, 300, 9, 0])).toBe(365);
    expect(nextInterval([NOW, 0, 2, 1])).toBe(1);
  });
});

describe("buildSession", () => {
  const ids = ["a", "b", "c", "d", "e"];
  const progress: Progress = {
    a: [NOW - 5, 1, 1, 0],
    b: [NOW + DAY, 1, 1, 0],
    c: [NOW - 500, 3, 2, 0],
  };

  it("puts most overdue reviews first, then new cards up to the limit", () => {
    expect(buildSession(ids, progress, NOW, 1)).toEqual(["c", "a", "d"]);
    expect(buildSession(ids, progress, NOW, 0)).toEqual(["c", "a"]);
  });

  it("counts deck stats", () => {
    expect(deckStats(ids, { ...progress, e: [NOW + DAY * 30, 30, 6, 0] }, NOW)).toEqual({
      due: 2,
      fresh: 1,
      learning: 3,
      mastered: 1,
      seen: 4,
    });
  });
});

describe("progress chunks", () => {
  it("round-trips through chunks under Telegram's 4096-char limit", () => {
    const progress: Progress = {};
    for (let i = 0; i < 400; i++) progress[`card-${i}&x(${i}`] = [NOW + i, i % 30, i % 7, i % 3];
    const chunks = chunkProgress(progress);
    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks.every((c) => c.length <= 4000)).toBe(true);
    expect(joinProgress(chunks)).toEqual(progress);
  });

  it("drops malformed data", () => {
    expect(joinProgress(['{"a":[1,2,3,4],"b":[1,2],"c":"x"}'])).toEqual({ a: [1, 2, 3, 4] });
    expect(joinProgress(["{broken"])).toEqual({});
    expect(joinProgress([null])).toEqual({});
    expect(chunkProgress({})).toEqual(["{}"]);
  });
});
