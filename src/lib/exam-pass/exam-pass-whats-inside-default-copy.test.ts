import { describe, expect, it } from "vitest";
import {
  examPassFlipsBullet,
  examPassMocksBullet,
} from "./exam-pass-whats-inside-default-copy";

describe("examPassMocksBullet", () => {
  it("describes a larger bank than the mock session (Series 65 style)", () => {
    expect(examPassMocksBullet(120, 240)).toBe(
      "Full timed mocks (120 questions, drawn from a 240-question bank) with unlimited retakes",
    );
  });

  it("describes equal bank and mock session (60/60 style)", () => {
    expect(examPassMocksBullet(60, 60)).toBe(
      "Full timed mocks (60 questions) with unlimited retakes for this exam",
    );
  });

  it("falls back when bank size is unknown", () => {
    expect(examPassMocksBullet(120)).toBe(
      "Full timed mocks (120 questions) with unlimited retakes for this exam",
    );
  });
});

describe("examPassFlipsBullet", () => {
  it("names the full bank count when known", () => {
    expect(examPassFlipsBullet(240)).toBe(
      "On-site question flips across all 240 questions",
    );
  });

  it("falls back when bank size is unknown", () => {
    expect(examPassFlipsBullet()).toBe(
      "On-site question flips for this exam's bank",
    );
  });
});