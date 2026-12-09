import { afterEach, describe, expect, it, vi } from "vitest";
import { resetPostmockOfferMemoryForTests, readPostmockOffer } from "./store";
import { createPostmockOfferAfterGrade } from "./create-after-grade";
import type { MockReport } from "@/lib/mock-exams/types";

vi.mock("@/lib/mock-exams/mock-pass", () => ({
  isMockPaywallEnabled: () => true,
}));

vi.mock("@/lib/postmock-offer/config", () => ({
  isPostmockOfferConfigured: () => true,
}));

vi.mock("@/lib/exam-sku-access", () => ({
  snapshotExamSkuAccess: vi.fn(async () => ({
    examPassActive: false,
    skuFullyOwned: false,
  })),
}));

const baseReport = (verdict: MockReport["verdict"], scorePercent: number): MockReport =>
  ({
    examSlug: "cfa-level-1-readiness-check",
    examTitle: "CFA Level 1 Readiness Check",
    verdict,
    scorePercent,
    passThresholdPercent: 70,
    repairPlan: [],
  }) as MockReport;

describe("createPostmockOfferAfterGrade", () => {
  afterEach(() => {
    resetPostmockOfferMemoryForTests();
  });

  it("stores pass/fail owner copy on the offer record", async () => {
    const pass = await createPostmockOfferAfterGrade({
      examSlug: "cfa-level-1-readiness-check",
      attemptSeed: "seed_pass",
      visitorId: "vis_1",
      report: baseReport("PASS", 80),
    });
    expect(pass?.heading).toContain("passed this mock");
    const passRecord = await readPostmockOffer(pass!.token);
    expect(passRecord?.heading).toBe(pass?.heading);

    const fail = await createPostmockOfferAfterGrade({
      examSlug: "cfa-level-1-readiness-check",
      attemptSeed: "seed_fail",
      visitorId: "vis_2",
      report: baseReport("NO PASS", 60),
    });
    expect(fail?.heading).toContain("away from a pass");
    expect(fail?.body).toContain("You've earned a personal 25% discount");
  });

  it("returns null when visitor id is missing", async () => {
    const out = await createPostmockOfferAfterGrade({
      examSlug: "cfa-level-1-readiness-check",
      attemptSeed: "seed",
      visitorId: "",
      report: baseReport("PASS", 80),
    });
    expect(out).toBeNull();
  });
});