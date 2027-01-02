import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { DubaiReraSiteHeader } from "@/components/dubai-rera/dubai-rera-site-header";

vi.mock("next/headers", () => ({
  cookies: () => ({
    get: () => undefined,
  }),
}));

describe("DubaiReraSiteHeader", () => {
  it("guest: renders Exam Pass purchase chip in header markup", async () => {
    const html = renderToStaticMarkup(
      await DubaiReraSiteHeader({
        cta: { href: "#deck-hero-cta", label: "Exam Pass — $25", tone: "purchase" },
        examSlug: "dubai-rera-broker-readiness-check",
        hidePurchaseCta: false,
        initialExamPassActive: false,
      }),
    );
    expect(html).toContain("Exam Pass — $25");
  });

  it("paid: omits purchase chip when hidePurchaseCta", async () => {
    const html = renderToStaticMarkup(
      await DubaiReraSiteHeader({
        cta: { href: "#deck-hero-cta", label: "Exam Pass — $25", tone: "purchase" },
        examSlug: "dubai-rera-broker-readiness-check",
        hidePurchaseCta: true,
        initialExamPassActive: true,
        initialBadgeLabels: ["Exam Pass · active"],
      }),
    );
    expect(html).not.toContain("Exam Pass — $25");
    expect(html).toContain("Exam Pass · active");
  });
});