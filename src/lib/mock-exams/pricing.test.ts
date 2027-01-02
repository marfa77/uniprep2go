import { describe, expect, it } from "vitest";
import {
  mockFreeAccessNotice,
  mockFreeAccessPriceLabel,
  mockFunnelNoticeForLinkedDeck,
} from "./pricing";

describe("mock pricing policy", () => {
  it("states one free mock, then the $25 Exam Pass", () => {
    expect(mockFreeAccessPriceLabel).toBe(
      "First 25 questions free · unlimited retakes · Exam Pass $25 · lifetime",
    );
    expect(mockFreeAccessNotice).toMatch(/\$25 Exam Pass/);
    expect(mockFreeAccessNotice.toLowerCase()).not.toContain("mock pass $19");
    expect(mockFreeAccessNotice).toMatch(/Anki deck/i);
  });

  it("splits buy vs waitlist funnel language by linked deck status", () => {
    const buyable = mockFunnelNoticeForLinkedDeck({
      status: "available",
      checkoutUrl: "/api/stripe/checkout?kind=exam_pass",
    });
    const planned = mockFunnelNoticeForLinkedDeck({ status: "planned" });
    const examPassOnlyHub = mockFunnelNoticeForLinkedDeck(
      { status: "available", checkoutUrl: "/api/stripe/checkout?kind=exam_pass" },
      undefined,
      "dubai-rera-broker-anki-deck",
    );

    expect(buyable.toLowerCase()).toContain("exam pass");
    expect(examPassOnlyHub.toLowerCase()).not.toContain("delivers the .apkg");
    expect(buyable.toLowerCase()).not.toContain("waitlist");
    expect(planned.toLowerCase()).toContain("no downloadable deck");
    expect(planned.toLowerCase()).not.toContain("buy the linked");
  });
});