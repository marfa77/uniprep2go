import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DUBAI_RERA_BROKER_MOCK_SLUG } from "@/lib/dubai-rera-bank-meta";
import { isDubaiReraBrokerMockSlug } from "@/lib/dubai-rera-broker-premium";

describe("Dubai premium page chrome hooks", () => {
  it("scopes contrast CSS to #start-mock and practice runner", () => {
    const css = readFileSync(
      join(process.cwd(), "src/components/dubai-rera/dubai-rera-premium-styles.tsx"),
      "utf8",
    );
    expect(css).toContain("[data-dubai-premium]");
    expect(css).toContain("#start-mock");
    expect(css).toContain("nav[aria-label]");
  });

  it("enables premium chrome on mock landing shell", () => {
    const pageSource = readFileSync(
      join(process.cwd(), "src/app/mock-exams/[slug]/page.tsx"),
      "utf8",
    );
    expect(pageSource).toContain('data-dubai-premium={dubaiChrome ? "" : undefined}');
    expect(pageSource).not.toMatch(/dubaiChrome && !practice \? <DubaiReraPremiumStyles/);
  });

  it("tags the Dubai broker mock slug", () => {
    expect(isDubaiReraBrokerMockSlug(DUBAI_RERA_BROKER_MOCK_SLUG)).toBe(true);
  });
});