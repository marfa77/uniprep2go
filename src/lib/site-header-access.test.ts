import { describe, expect, it } from "vitest";
import { siteHeaderBadgeLabels, siteHeaderCtaForExamAccess } from "@/lib/site-header-access";

describe("siteHeaderCtaForExamAccess", () => {
  it("hides purchase when Exam Pass is active", () => {
    const cta = siteHeaderCtaForExamAccess({
      snap: { examPassActive: true, mockUnlocked: true },
      practiceMockHref: "/mock-exams/dubai-rera-broker-readiness-check",
      purchase: { href: "#buy", label: "Get Exam Pass · $25", tone: "purchase" },
    });
    expect(cta.label).toBe("Exam Pass · active");
    expect(cta.tone).toBe("status");
  });

  it("routes legacy mock unlock to free practice instead of buy", () => {
    const cta = siteHeaderCtaForExamAccess({
      snap: { examPassActive: false, mockUnlocked: true },
      practiceMockHref: "/mock-exams/dubai-rera-broker-readiness-check",
      purchase: { href: "#buy", label: "Get Exam Pass · $25", tone: "purchase" },
    });
    expect(cta.label).toBe("Free practice test");
  });
});

describe("siteHeaderBadgeLabels", () => {
  it("omits legacy Mock Pass on exam-scoped chrome", () => {
    const labels = siteHeaderBadgeLabels(
      {
        examPassUnlocked: false,
        bankPassUnlocked: false,
        mockPassRemaining: 999,
        mockPassGranted: 999,
        mockPassHasSession: true,
      },
      { examSlug: "dubai-rera-broker-readiness-check" },
    );
    expect(labels).toEqual([]);
  });
});