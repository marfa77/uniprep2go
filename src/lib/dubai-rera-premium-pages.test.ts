import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DUBAI_RERA_BROKER_MOCK_SLUG } from "@/lib/dubai-rera-bank-meta";
import { isDubaiReraBrokerMockSlug } from "@/lib/dubai-rera-broker-premium";

describe("Dubai premium page chrome hooks", () => {
  it("scopes contrast CSS to #start-mock and practice runner", () => {
    const css = readFileSync(
      join(process.cwd(), "src/lib/dubai-rera-premium-theme.ts"),
      "utf8",
    );
    expect(css).toContain("[data-dubai-premium]");
    expect(css).toContain("--dp-fg");
    expect(css).toContain("#start-mock");
    expect(css).toContain("nav[aria-label]");
    expect(css).toContain("footer");
    expect(css).toContain("data-dubai-light-surface");
    expect(css).toContain("label:has(:checked)");
  });

  it("scopes dubai premium on deck main (footer + sticky)", () => {
    const pageSource = readFileSync(
      join(process.cwd(), "src/app/decks/[slug]/page.tsx"),
      "utf8",
    );
    expect(pageSource).toMatch(
      /<main[\s\S]*data-dubai-premium=\{dubaiChrome \? "" : undefined\}/,
    );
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