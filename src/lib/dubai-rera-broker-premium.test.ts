import { describe, expect, it } from "vitest";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { certificateExamTitle } from "@/lib/certificates/certificate-exam";
import { renderCertificatePng } from "@/lib/certificates/certificate-image";
import {
  DUBAI_CERTIFICATE_DISCLAIMER,
  DUBAI_RERA_BROKER_DECK_SLUG,
  DUBAI_RERA_BROKER_MOCK_SLUG,
  isDubaiReraBrokerDeckSlug,
  isDubaiReraBrokerMockSlug,
  usesDubaiReraBrokerPremiumChrome,
} from "./dubai-rera-broker-premium";

describe("dubai premium chrome slugs", () => {
  it("matches only the Dubai broker SKU pair", () => {
    expect(isDubaiReraBrokerMockSlug(DUBAI_RERA_BROKER_MOCK_SLUG)).toBe(true);
    expect(isDubaiReraBrokerDeckSlug(DUBAI_RERA_BROKER_DECK_SLUG)).toBe(true);
    expect(usesDubaiReraBrokerPremiumChrome(DUBAI_RERA_BROKER_MOCK_SLUG)).toBe(true);
    expect(usesDubaiReraBrokerPremiumChrome("fl-real-estate-readiness-check")).toBe(false);
  });
});

describe("dubai gulf completion certificate", () => {
  it("uses the practice programme title and mandated disclaimer text", async () => {
    const config = getMockExamConfig(DUBAI_RERA_BROKER_MOCK_SLUG)!;
    const title = certificateExamTitle(config);
    expect(title).toContain("DLD / RERA");
    expect(title).toContain("Practice Programme");
    expect(title.toLowerCase()).not.toContain("official");
    expect(title.toLowerCase()).not.toContain("rera certified");

    const png = await renderCertificatePng({
      id: "SAMPLE",
      name: "Aisha Al Mansoori",
      examSlug: DUBAI_RERA_BROKER_MOCK_SLUG,
      examTitle: title,
      score: 82,
      correct: 49,
      total: 60,
      issuedAt: "2026-01-02T12:00:00.000Z",
    });
    expect(png.byteLength).toBeGreaterThan(10_000);
    expect(DUBAI_CERTIFICATE_DISCLAIMER.toLowerCase()).not.toMatch(/\brera certified\b/);
    expect(DUBAI_CERTIFICATE_DISCLAIMER).toContain("Dubai Land Department");
  });
});